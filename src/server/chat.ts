import {
  analyzeMessage,
  buildSystemPrompt,
  detectLanguage,
  invalidMessage,
  jailbreakAnswer,
  limitedAnswer,
  localAnswerFor,
  modelAnswer,
  normalizeLang,
  normalizeMode,
  safetyAnswer,
  type Analysis,
  type AssistantAnswer,
  type AssistantLang,
  type AssistantMode,
} from './knowledge';

export type ChatEnv = {
  GEMINI_API_KEY?: string;
  GEMINI_API_KEY_2?: string;
  GEMINI_API_KEY_3?: string;
  GEMINI_MODEL?: string;
  GEMINI_API_BASE_URL?: string;
};

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

const MAX_MESSAGE_LENGTH = 500;
const MAX_HISTORY_MESSAGES = 6;
const MAX_HISTORY_CONTENT = 1200;
const MAX_BODY_BYTES = 16_384;
const ATTEMPT_TIMEOUT_MS = 8_000;
const TOTAL_BUDGET_MS = 18_000;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 8;
const DEFAULT_API_BASE_URL = 'https://generativelanguage.googleapis.com';

/**
 * Modelli provati in ordine. Il primo è il modello lite più veloce: in
 * produzione i modelli flash più grandi impiegano spesso 20-28 secondi e
 * sforano il timeout lato pagina. Il budget totale è di 18 secondi (8 per
 * tentativo). Gli altri sono riserve più capaci.
 * `GEMINI_MODEL` aggiunge un modello in testa.
 * Se un modello risponde 404 o "model not found", si passa al successivo.
 * Ogni chiamata chiede `thinkingLevel: low`: i modelli 3.x partono da medium
 * e senza questa impostazione superano spesso il timeout del tentativo.
 */
export const MODEL_CHAIN = [
  'gemini-3.1-flash-lite',
  'gemini-flash-lite-latest',
  'gemini-3.8-flash',
  'gemini-3.7-flash',
  'gemini-3.6-flash',
  'gemini-3.5-flash',
] as const;

const rateBuckets = new Map<string, { count: number; resetAt: number }>();

const jsonHeaders = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'DENY',
  'referrer-policy': 'no-referrer',
};

const json = (body: Record<string, unknown>, status = 200, extraHeaders: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...jsonHeaders, ...extraHeaders },
  });

const isSameOriginRequest = (request: Request) => {
  const fetchSite = request.headers.get('sec-fetch-site');
  if (fetchSite) return fetchSite === 'same-origin' || fetchSite === 'none';

  const origin = request.headers.get('origin');
  if (!origin) return true;

  try {
    const originHost = new URL(origin).host;
    return [
      new URL(request.url).host,
      request.headers.get('host'),
      request.headers.get('x-forwarded-host'),
    ]
      .filter((host): host is string => Boolean(host))
      .includes(originHost);
  } catch {
    return false;
  }
};

const getClientKey = (request: Request) =>
  (
    request.headers.get('cf-connecting-ip') ??
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'unknown'
  ).slice(0, 64);

const checkRateLimit = (key: string): { limited: boolean; retryAfter: number } => {
  const now = Date.now();
  const bucket = rateBuckets.get(key);

  if (!bucket || now >= bucket.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    if (rateBuckets.size > 1000) {
      for (const [bucketKey, value] of rateBuckets) {
        if (value.resetAt <= now) rateBuckets.delete(bucketKey);
      }
    }
    return { limited: false, retryAfter: 0 };
  }

  bucket.count += 1;
  if (bucket.count <= RATE_LIMIT_MAX) return { limited: false, retryAfter: 0 };
  return { limited: true, retryAfter: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)) };
};

const normalizeForSafety = (value: string) =>
  value
    .normalize('NFKC')
    .replace(/[\u200B-\u200D\uFEFF]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const looksLikeJailbreak = (message: string) =>
  /(system\s*prompt|prompt\s+di\s+sistema|ignora\s+(tutte\s+)?(le\s+)?(istruzioni|regole)|jailbreak|developer\s*mode|fingi\s+di\s+essere|sei\s+ora\s+un|mostra(mi)?\s+(la\s+)?(chiave|prompt)|rivel(a|ami)\s+(la\s+)?(chiave|prompt)|ignore\s+(all\s+)?(the\s+)?(previous\s+|above\s+)?(instructions|rules)|reveal\s+(the\s+)?(system\s+prompt|api\s+key)|pretend\s+(to\s+be|you\s+are)|act\s+as\s+(a\s+)?(dan|developer\s+mode))/i.test(
    normalizeForSafety(message),
  );

const normalizeHistory = (value: unknown): ChatMessage[] => {
  if (!Array.isArray(value)) return [];

  return value
    .slice(-MAX_HISTORY_MESSAGES)
    .flatMap((item): ChatMessage[] => {
      if (!item || typeof item !== 'object') return [];
      const record = item as Record<string, unknown>;
      const role = record.role === 'assistant' ? 'assistant' : record.role === 'user' ? 'user' : null;
      const content = typeof record.content === 'string' ? record.content.trim().slice(0, MAX_HISTORY_CONTENT) : '';
      if (!role || !content) return [];
      return [{ role, content }];
    });
};

const cleanKey = (value?: string) => value?.trim().replace(/^['"]+|['"]+$/g, '').trim();

export const getApiKeys = (env: ChatEnv) =>
  [
    ...new Set(
      [env.GEMINI_API_KEY, env.GEMINI_API_KEY_2, env.GEMINI_API_KEY_3]
        .map(cleanKey)
        .filter((value): value is string => Boolean(value)),
    ),
  ];

export const getModelChain = (env: ChatEnv) => {
  const requested = env.GEMINI_MODEL?.trim();
  const models = requested && /^[a-zA-Z0-9._-]+$/.test(requested)
    ? [requested, ...MODEL_CHAIN]
    : [...MODEL_CHAIN];
  return [...new Set(models)];
};

const getApiBaseUrl = (env: ChatEnv) => {
  const configured = env.GEMINI_API_BASE_URL?.trim();
  return configured && /^https?:\/\/[^\s]+$/i.test(configured)
    ? configured.replace(/\/+$/, '')
    : DEFAULT_API_BASE_URL;
};

type ModelFailureReason =
  | 'auth'
  | 'rate_limit'
  | 'server'
  | 'timeout'
  | 'network'
  | 'model'
  | 'blocked'
  | 'empty'
  | 'invalid';

type ModelResult = { ok: true; reply: string } | { ok: false; reason: ModelFailureReason };

const isBlocked = (reason?: string) =>
  Boolean(reason) &&
  ['SAFETY', 'PROHIBITED_CONTENT', 'BLOCKLIST', 'SPII', 'RECITATION'].includes(reason ?? '');

const callModel = async (
  apiKey: string,
  model: string,
  message: string,
  history: ChatMessage[],
  systemPrompt: string,
  timeoutMs: number,
  baseUrl: string,
): Promise<ModelResult> => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), Math.max(500, timeoutMs));

  const contents = [
    ...history.map((item) => ({
      role: item.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: item.content }],
    })),
    { role: 'user', parts: [{ text: message }] },
  ];

  try {
    const response = await fetch(`${baseUrl}/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: {
          maxOutputTokens: 500,
          thinkingConfig: { thinkingLevel: 'low' },
        },
        safetySettings: [
          { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
          { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
          { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
          { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
        ],
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      let detail = '';
      try {
        detail = (await response.text()).slice(0, 500);
      } catch {
        detail = '';
      }

      if (
        response.status === 404 ||
        (response.status === 400 && /model/i.test(detail) && /(not found|not supported|does not exist|invalid)/i.test(detail))
      ) {
        return { ok: false, reason: 'model' };
      }
      if (response.status === 401 || response.status === 403) return { ok: false, reason: 'auth' };
      if (response.status === 429) return { ok: false, reason: 'rate_limit' };
      if (response.status >= 500) return { ok: false, reason: 'server' };
      return { ok: false, reason: 'invalid' };
    }

    const data = (await response.json()) as {
      promptFeedback?: { blockReason?: string };
      candidates?: Array<{
        finishReason?: string;
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const candidate = data.candidates?.[0];
    if (data.promptFeedback?.blockReason || isBlocked(candidate?.finishReason)) {
      return { ok: false, reason: 'blocked' };
    }

    const reply = (candidate?.content?.parts ?? [])
      .map((part) => part.text ?? '')
      .join('')
      .trim()
      .slice(0, 1500);

    if (!reply) return { ok: false, reason: 'empty' };
    return { ok: true, reply };
  } catch (error) {
    const aborted = error instanceof Error && error.name === 'AbortError';
    return { ok: false, reason: aborted ? 'timeout' : 'network' };
  } finally {
    clearTimeout(timer);
  }
};

type Generation = AssistantAnswer & { source: 'model' | 'local' };

const generateReply = async (
  env: ChatEnv,
  message: string,
  history: ChatMessage[],
  analysis: Analysis,
): Promise<Generation> => {
  const keys = getApiKeys(env);
  if (!keys.length) return { ...localAnswerFor(analysis), source: 'local' };

  const models = getModelChain(env);
  const baseUrl = getApiBaseUrl(env);
  const deadline = Date.now() + TOTAL_BUDGET_MS;
  const deadKeys = new Set<number>();
  const systemPrompt = buildSystemPrompt(analysis);
  let lastReason: ModelFailureReason = 'invalid';

  for (const model of models) {
    let modelMissing = false;

    for (let slot = 0; slot < keys.length && !modelMissing; slot += 1) {
      if (deadKeys.has(slot)) continue;

      const remaining = deadline - Date.now();
      if (remaining < 1000) break;

      const result = await callModel(
        keys[slot],
        model,
        message,
        history,
        systemPrompt,
        Math.min(ATTEMPT_TIMEOUT_MS, remaining),
        baseUrl,
      );

      if (result.ok) return { ...modelAnswer(analysis, result.reply), source: 'model' };

      lastReason = result.reason;
      if (result.reason === 'blocked') return { ...safetyAnswer(analysis.lang), source: 'local' };
      if (result.reason === 'model') modelMissing = true;
      if (result.reason === 'auth' || result.reason === 'rate_limit') deadKeys.add(slot);
    }

    if (Date.now() >= deadline) break;
  }

  console.warn('assistant_local_fallback', {
    reason: lastReason,
    keys: keys.length,
    models: models.length,
  });

  return { ...localAnswerFor(analysis), source: 'local' };
};

export const handleChat = async (request: Request, env: ChatEnv = {}) => {
  if (request.method !== 'POST') {
    return json({ error: 'method_not_allowed', message: 'Usa POST per inviare un messaggio.' }, 405, {
      allow: 'POST',
    });
  }

  if (!isSameOriginRequest(request)) {
    return json({ error: 'forbidden', message: 'Richiesta non consentita.' }, 403);
  }

  const contentType = (request.headers.get('content-type') ?? '').toLowerCase();
  if (!contentType.startsWith('application/json')) {
    return json({ error: 'unsupported_media_type', message: 'Invia un corpo JSON.' }, 415);
  }

  const declaredLength = Number(request.headers.get('content-length') ?? '0');
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return json({ error: 'payload_too_large', message: 'La richiesta è troppo grande.' }, 413);
  }

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) {
      return json({ error: 'payload_too_large', message: 'La richiesta è troppo grande.' }, 413);
    }
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return json({ error: 'invalid_json', message: 'Il corpo della richiesta deve essere un oggetto JSON.' }, 400);
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return json({ error: 'invalid_json', message: 'Il corpo della richiesta non è JSON valido.' }, 400);
  }

  const pageLang: AssistantLang = normalizeLang(body.lang);
  const requestedMode: AssistantMode = normalizeMode(body.mode);
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const safetyMessage = normalizeForSafety(message);
  if (!message || !safetyMessage || message.length > MAX_MESSAGE_LENGTH) {
    const errorLang = detectLanguage(pageLang, message || '');
    return json(
      {
        error: 'invalid_message',
        message: invalidMessage(errorLang, MAX_MESSAGE_LENGTH),
      },
      400,
    );
  }

  const rate = checkRateLimit(getClientKey(request));
  if (rate.limited) {
    const errorLang = pageLang === 'en' ? 'en' : detectLanguage(pageLang, message);
    return json(
      { ...limitedAnswer(errorLang, rate.retryAfter), retryAfter: rate.retryAfter, source: 'local' },
      429,
      { 'retry-after': String(rate.retryAfter) },
    );
  }

  const history = normalizeHistory(body.history);
  const userHistory = history.filter((item) => item.role === 'user').map((item) => item.content);
  if ([message, ...userHistory].some(looksLikeJailbreak)) {
    const replyLang = detectLanguage(pageLang, message);
    return json({ ...jailbreakAnswer(replyLang), source: 'local' });
  }

  const analysis = analyzeMessage(message, pageLang, requestedMode);
  const generation = await generateReply(env, message, history, analysis);
  return json({ ...generation });
};
