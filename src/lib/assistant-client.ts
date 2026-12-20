type Role = 'user' | 'assistant';
type AssistantLang = 'it' | 'en';
type AssistantLink = { label: string; href: string };
type AssistantAction =
  | { type: 'copy'; label: string; text: string }
  | { type: 'link'; label: string; href: string }
  | { type: 'presentation'; label: string; href: string };
type ChatReply = {
  reply?: string;
  links?: AssistantLink[];
  actions?: AssistantAction[];
  nextStep?: string;
  retryAfter?: number;
};

type TrackWindow = Window & {
  __nottraAnalyticsLoaded?: boolean;
  nottraTrack?: (event: string, params?: Record<string, string | number>) => void;
  gtag?: (...args: unknown[]) => void;
};

const UI = {
  it: {
    storageKey: 'soldichiari-chat-history-v1',
    you: 'Tu',
    assistant: 'Assistente',
    fromSite: 'Dal sito',
    nextStep: 'Passo successivo',
    pending: 'Sto cercando nel catalogo…',
    ready: 'pronto',
    thinking: 'sto pensando',
    retryIn: (seconds: number) => `riprova tra ${seconds}s`,
    emptyHint: 'Scrivi una richiesta prima di inviare.',
    tooLongHint: (extra: number) => `Massimo 500 caratteri: la richiesta è più lunga di ${extra}.`,
    cooldownHint: (seconds: number) => `Aspetta ${seconds} secondi prima di inviare un’altra richiesta.`,
    timeoutReply: 'La risposta ha impiegato troppo tempo. Riprova con una domanda più breve.',
    fallbackReply: 'Riprova con la stessa domanda: nel frattempo queste pagine coprono i casi più comuni.',
    rateLimitReply: (seconds: number) => `Hai inviato troppe richieste in poco tempo. Potrai scrivere di nuovo tra ${seconds} secondi: intanto puoi leggere le pagine qui sotto.`,
    copyLabel: 'Copia il piano',
    guideLabel: 'Apri la guida',
    presentationLabel: 'Vai al calcolatore',
    copied: 'Copiato',
    copyFailed: 'Non copiato',
    announceCopied: 'Prompt copiato negli appunti.',
    announceCopyFailed: 'Copia non riuscita: seleziona il testo e copialo a mano.',
    quickFilled: 'Testo inserito: completa la richiesta e premi Invio.',
    confirmClear: 'Cancellare la cronologia di questa conversazione?',
    cleared: 'Cronologia cancellata.',
    fallbackLinks: [
      { label: 'Bollette luce e gas', href: '/bollette/' },
      { label: 'Calcolatori', href: '/calcolatori/' },
      { label: 'Guide', href: '/guide/' },
    ] as AssistantLink[],
    defaultPrompt:
      '1. Controlla i consumi reali.\n2. Confronta almeno due offerte.\n3. Cambia solo se il risparmio annuo è chiaro.',
    defaultTopic: 'Piano',
    fallbackGuide: '/guide/',
    fallbackCalc: '/calcolatori/',
  },
  en: {
    storageKey: 'soldichiari-chat-history-en-v1',
    you: 'You',
    assistant: 'Assistant',
    fromSite: 'From the site',
    nextStep: 'Next step',
    pending: 'Searching the catalogue…',
    ready: 'ready',
    thinking: 'thinking',
    retryIn: (seconds: number) => `retry in ${seconds}s`,
    emptyHint: 'Write a request before sending.',
    tooLongHint: (extra: number) => `Maximum 500 characters: your request is ${extra} characters too long.`,
    cooldownHint: (seconds: number) => `Wait ${seconds} seconds before sending another request.`,
    timeoutReply: 'The answer took too long. Try again with a shorter question.',
    fallbackReply: 'Try the same question again: in the meantime these pages cover the most common cases.',
    rateLimitReply: (seconds: number) => `You have sent too many requests in a short time. You can write again in ${seconds} seconds: in the meantime, you can read the pages below.`,
    copyLabel: 'Copy the plan',
    guideLabel: 'Open the guide',
    presentationLabel: 'Go to calculator',
    copied: 'Copied',
    copyFailed: 'Not copied',
    announceCopied: 'Prompt copied to the clipboard.',
    announceCopyFailed: 'Copy failed: select the text and copy it by hand.',
    quickFilled: 'Text inserted: complete the request and press Enter.',
    confirmClear: 'Clear the history of this conversation?',
    cleared: 'History cleared.',
    fallbackLinks: [
      { label: 'Electricity and gas bills', href: '/en/bollette/' },
      { label: 'Calculators', href: '/en/calcolatori/' },
      { label: 'Guides', href: '/en/guide/' },
    ] as AssistantLink[],
    defaultPrompt:
      '1. Check real consumption.\n2. Compare at least two offers.\n3. Switch only if yearly saving is clear.',
    defaultTopic: 'Plan',
    fallbackGuide: '/en/guide/',
    fallbackCalc: '/en/calcolatori/',
  },
} as const;

const MAX_MESSAGE = 500;
const REQUEST_TIMEOUT_MS = 35_000;

export const initAssistant = (lang: AssistantLang) => {
  const ui = UI[lang];
  const form = document.getElementById('chat-form') as HTMLFormElement | null;
  const input = document.getElementById('chat-input') as HTMLTextAreaElement | null;
  const submit = document.getElementById('chat-submit') as HTMLButtonElement | null;
  const messages = document.getElementById('chat-messages') as HTMLElement | null;
  const status = document.getElementById('chat-status') as HTMLElement | null;
  const live = document.getElementById('chat-live') as HTMLElement | null;
  const hint = document.getElementById('chat-hint') as HTMLElement | null;
  const count = document.getElementById('chat-count') as HTMLElement | null;
  const clearButton = document.getElementById('chat-clear') as HTMLButtonElement | null;
  if (!form || !input || !submit || !messages || !status || !hint || !count) return;

  const trackEvent = (name: string, params?: Record<string, string | number>) => {
    const w = window as TrackWindow;
    if (w.__nottraAnalyticsLoaded !== true) return;
    if (typeof w.nottraTrack === 'function') {
      w.nottraTrack(name, params ?? {});
      return;
    }
    if (typeof w.gtag !== 'function') return;
    w.gtag('event', name, params ?? {});
  };

  const announce = (text: string) => {
    if (!live) return;
    live.textContent = text;
  };

  const modeInputs = Array.from(document.querySelectorAll<HTMLInputElement>('input[name="chat-mode"]'));
  const getMode = () => modeInputs.find((radio) => radio.checked)?.value ?? 'auto';
  const setMode = (value: string) => {
    const target = modeInputs.find((radio) => radio.value === value);
    if (target) target.checked = true;
  };

  const storageKey = ui.storageKey;
  const loadHistory = (): Array<{ role: Role; content: string }> => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as unknown;
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter((item): item is { role: Role; content: string } =>
          Boolean(item && typeof item === 'object' && (item as { role?: unknown }).role && (item as { content?: unknown }).content),
        )
        .slice(-12);
    } catch {
      return [];
    }
  };
  const saveHistory = (items: Array<{ role: Role; content: string }>) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(items.slice(-12)));
    } catch {}
  };
  const history = loadHistory();
  let busy = false;
  let cooldownUntil = 0;
  let cooldownTimer = 0;

  const cooldownRemaining = () => Math.max(0, Math.ceil((cooldownUntil - Date.now()) / 1000));

  const updateCount = () => {
    count.textContent = String(input.value.length);
  };

  const setHint = (message: string) => {
    hint.textContent = message;
    hint.classList.toggle('hidden', !message);
    if (message) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  };

  const isInternalHref = (href: unknown): href is string =>
    typeof href === 'string' && href.startsWith('/') && !href.startsWith('//');

  const sanitizeLinks = (value: unknown): AssistantLink[] => {
    if (!Array.isArray(value)) return [];
    return value
      .filter((link): link is AssistantLink => Boolean(link && typeof link === 'object' && isInternalHref((link as AssistantLink).href) && typeof (link as AssistantLink).label === 'string'))
      .map((link) => ({ label: link.label.slice(0, 120), href: link.href }))
      .slice(0, 3);
  };

  const sanitizeActions = (value: unknown): AssistantAction[] => {
    if (!Array.isArray(value)) return [];
    const actions: AssistantAction[] = [];
    for (const item of value) {
      if (!item || typeof item !== 'object') continue;
      const record = item as Record<string, unknown>;
      const label = typeof record.label === 'string' ? record.label.slice(0, 80) : '';
      if (!label) continue;
      if (record.type === 'copy' && typeof record.text === 'string' && record.text.trim()) {
        actions.push({ type: 'copy', label, text: record.text });
      } else if ((record.type === 'link' || record.type === 'presentation') && isInternalHref(record.href)) {
        actions.push({ type: record.type, label, href: record.href });
      }
    }
    return actions;
  };

  const fallbackActions = (): AssistantAction[] => {
    return [
      { type: 'copy', label: ui.copyLabel, text: ui.defaultPrompt },
      { type: 'link', label: ui.guideLabel, href: ui.fallbackGuide },
      { type: 'link', label: ui.presentationLabel || (lang === 'en' ? 'Go to calculator' : 'Vai al calcolatore'), href: ui.fallbackCalc },
    ];
  };

  const appendLinks = (bubble: HTMLElement, links: AssistantLink[]) => {
    const valid = sanitizeLinks(links);
    if (!valid.length) return;

    const wrapper = document.createElement('div');
    wrapper.className = 'mt-3 min-w-0 border-t border-rule pt-2';

    const label = document.createElement('p');
    label.className = 'font-mono text-[9px] uppercase tracking-wide text-ink-500';
    label.textContent = ui.fromSite;

    const list = document.createElement('ul');
    list.className = 'mt-1.5 min-w-0 space-y-1';

    valid.forEach((link) => {
      const item = document.createElement('li');
      item.className = 'min-w-0';
      const anchor = document.createElement('a');
      anchor.href = link.href;
      anchor.className =
        'inline-flex min-h-11 max-w-full items-center break-words text-xs leading-relaxed text-brand-700 underline decoration-brand-600/40 underline-offset-4 [overflow-wrap:anywhere] hover:text-brand-900';
      anchor.textContent = link.label;
      anchor.addEventListener('click', () => trackEvent('azione_assistente', { azione: 'link', lingua: lang }));
      item.append(anchor);
      list.append(item);
    });

    wrapper.append(label, list);
    bubble.append(wrapper);
  };

  const appendNextStep = (bubble: HTMLElement, actions: AssistantAction[], nextStep?: string) => {
    const valid = sanitizeActions(actions);
    if (!valid.length) return;

    const wrapper = document.createElement('div');
    wrapper.className = 'mt-3 min-w-0 border-t border-rule pt-2';

    const intro = document.createElement('p');
    intro.className = 'text-xs leading-relaxed text-ink-700';
    intro.textContent = nextStep?.trim() || ui.nextStep;

    const row = document.createElement('div');
    row.className = 'mt-2 flex min-w-0 flex-wrap gap-2';

    valid.forEach((action) => {
      if (action.type === 'copy') {
        const button = document.createElement('button');
        button.type = 'button';
        button.className =
          'inline-flex min-h-11 max-w-full items-center border border-rule bg-paper-raised px-3 py-2 text-left text-xs leading-snug text-ink-800 transition-colors hover:border-brand-600 hover:text-ink-950';
        button.textContent = action.label;
        button.addEventListener('click', async () => {
          trackEvent('azione_assistente', { azione: 'copia', lingua: lang });
          try {
            await navigator.clipboard.writeText(action.text);
            button.textContent = ui.copied;
            announce(ui.announceCopied);
            window.setTimeout(() => {
              button.textContent = action.label;
            }, 1800);
          } catch {
            button.textContent = ui.copyFailed;
            announce(ui.announceCopyFailed);
            window.setTimeout(() => {
              button.textContent = action.label;
            }, 1800);
          }
        });
        row.append(button);
      } else {
        const anchor = document.createElement('a');
        anchor.href = action.href;
        anchor.className =
          'inline-flex min-h-11 max-w-full items-center border border-rule bg-paper-raised px-3 py-2 text-left text-xs leading-snug text-ink-800 transition-colors hover:border-brand-600 hover:text-ink-950';
        anchor.textContent = action.label;
        anchor.addEventListener('click', () =>
          trackEvent('azione_assistente', { azione: action.type === 'presentation' ? 'presentazioni' : 'guida', lingua: lang }),
        );
        row.append(anchor);
      }
    });

    wrapper.append(intro, row);
    bubble.append(wrapper);
  };

  const escapeHtml = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const inlineFormat = (s: string): string => {
    let out = escapeHtml(s);
    // bold **text**
    out = out.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    // markdown links [label](url)
    out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label, url) => {
      const safeUrl = /^https?:\/\//.test(url) || url.startsWith('/') ? url : '#';
      return `<a href="${safeUrl}" class="underline text-brand-700 hover:text-brand-900" target="_blank" rel="noopener">${label}</a>`;
    });
    // bare urls
    out = out.replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" class="underline text-brand-700 hover:text-brand-900" target="_blank" rel="noopener">$1</a>');
    return out;
  };

  const renderRichText = (container: HTMLElement, text: string, isUser: boolean) => {
    const colorClass = isUser ? 'text-white' : 'text-ink-700';
    // code blocks ```...```
    const parts = text.split(/(```[\s\S]*?```)/g);
    for (const part of parts) {
      if (part.startsWith('```') && part.endsWith('```')) {
        const code = part.slice(3, -3).replace(/^\w*\n/, '');
        const pre = document.createElement('pre');
        pre.className = 'mt-2 overflow-x-auto border border-rule bg-paper-raised p-2 text-xs';
        const codeEl = document.createElement('code');
        codeEl.textContent = code.trim();
        pre.append(codeEl);
        container.append(pre);
        continue;
      }
      const lines = part.split('\n');
      let i = 0;
      while (i < lines.length) {
        const line = lines[i];
        if (/^\d+\.\s/.test(line)) {
          const ol = document.createElement('ol');
          ol.className = 'mt-2 list-decimal pl-5 space-y-1';
          while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
            const li = document.createElement('li');
            li.className = colorClass;
            li.innerHTML = inlineFormat(lines[i].replace(/^\d+\.\s/, ''));
            ol.append(li);
            i++;
          }
          container.append(ol);
          continue;
        }
        if (line.trim() === '') {
          i++;
          continue;
        }
        const p = document.createElement('p');
        p.className = 'mt-1 whitespace-pre-wrap';
        p.innerHTML = inlineFormat(line);
        container.append(p);
        i++;
      }
    }
  };

  const appendMessage = (
    role: Role,
    text: string,
    links: AssistantLink[] = [],
    actions: AssistantAction[] = [],
    nextStep = '',
  ) => {
    const row = document.createElement('div');
    row.className = role === 'user' ? 'flex min-w-0 justify-end' : 'flex min-w-0 justify-start';

    const bubble = document.createElement('div');
    bubble.className =
      role === 'user'
        ? 'min-w-0 max-w-[92%] border border-brand-700 bg-brand-600 p-3 text-white sm:max-w-[88%]'
        : 'min-w-0 max-w-[92%] border border-rule border-l-2 border-l-brand-600 bg-paper p-3 sm:max-w-[88%]';

    const label = document.createElement('p');
    label.className =
      role === 'user'
        ? 'font-mono text-[9px] uppercase tracking-wide text-brand-100'
        : 'font-mono text-[9px] uppercase tracking-wide text-ink-500';
    label.textContent = role === 'user' ? ui.you : ui.assistant;

    const body = document.createElement('div');
    body.className =
      role === 'user'
        ? 'mt-1 break-words text-sm leading-relaxed text-white [overflow-wrap:anywhere]'
        : 'mt-1 break-words text-sm leading-relaxed text-ink-700 [overflow-wrap:anywhere]';
    renderRichText(body, text, role === 'user');

    bubble.append(label, body);
    if (role === 'assistant') {
      appendLinks(bubble, links);
      appendNextStep(bubble, actions, nextStep);
    }
    row.append(bubble);
    messages.append(row);
    messages.scrollTop = messages.scrollHeight;
    return row;
  };

  const refreshStatus = () => {
    const remaining = cooldownRemaining();
    submit.disabled = busy || remaining > 0;
    if (busy) status.textContent = ui.thinking;
    else if (remaining > 0) status.textContent = ui.retryIn(remaining);
    else status.textContent = ui.ready;
    messages.setAttribute('aria-busy', String(busy));
  };

  const startCooldown = (seconds: number) => {
    cooldownUntil = Date.now() + Math.max(1, seconds) * 1000;
    if (cooldownTimer) window.clearInterval(cooldownTimer);
    cooldownTimer = window.setInterval(() => {
      if (Date.now() >= cooldownUntil) {
        window.clearInterval(cooldownTimer);
        cooldownTimer = 0;
        cooldownUntil = 0;
      }
      refreshStatus();
    }, 500);
    refreshStatus();
  };

  const setBusy = (value: boolean) => {
    busy = value;
    refreshStatus();
  };

  const requestChat = async (payload: {
    message: string;
    history: Array<{ role: Role; content: string }>;
    mode: string;
    lang: AssistantLang;
  }) => {
    const attempt = async () => {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
        const data = (await response.json().catch(() => ({}))) as ChatReply;
        if (response.status === 429) {
          const rawWait = Number(response.headers.get('retry-after') || data.retryAfter || 60);
          const wait = Number.isFinite(rawWait) && rawWait > 0 ? rawWait : 60;
          const error = new Error('rate_limited') as Error & { wait?: number; data?: ChatReply; noRetry?: boolean };
          error.wait = wait;
          error.data = data;
          error.noRetry = true;
          throw error;
        }
        if (!response.ok && !(typeof data.reply === 'string' && data.reply.trim())) {
          const error = new Error('empty_response') as Error & { noRetry?: boolean };
          error.noRetry = true;
          throw error;
        }
        return data;
      } finally {
        window.clearTimeout(timer);
      }
    };

    try {
      return await attempt();
    } catch (error) {
      if (error instanceof Error && (error.name === 'AbortError' || (error as Error & { noRetry?: boolean }).noRetry)) throw error;
      await new Promise((resolve) => window.setTimeout(resolve, 600));
      return attempt();
    }
  };

  const record = (message: string, reply: string) => {
    history.push({ role: 'user', content: message }, { role: 'assistant', content: reply });
    if (history.length > 12) history.splice(0, history.length - 12);
    saveHistory(history);
  };

  const send = async (raw: string, origin = 'scritta') => {
    const message = raw.trim();
    if (busy) return;
    const remaining = cooldownRemaining();
    if (remaining > 0) {
      setHint(ui.cooldownHint(remaining));
      return;
    }

    if (!message) {
      setHint(ui.emptyHint);
      input.focus();
      return;
    }

    if (message.length > MAX_MESSAGE) {
      setHint(ui.tooLongHint(message.length - MAX_MESSAGE));
      input.focus();
      return;
    }

    setHint('');
    const mode = getMode();
    trackEvent('usa_assistente', { modalita: mode, lingua: lang, origine: origin });
    appendMessage('user', message);
    input.value = '';
    updateCount();
    setBusy(true);
    const pendingRow = appendMessage('assistant', ui.pending);

    try {
      const data = await requestChat({ message, history: history.slice(-6), mode, lang });
      pendingRow.remove();
      const reply = typeof data.reply === 'string' ? data.reply.trim() : '';
      const links = sanitizeLinks(data.links);
      const actions = sanitizeActions(data.actions);
      if (!reply) {
        record(message, ui.fallbackReply);
        appendMessage('assistant', ui.fallbackReply, ui.fallbackLinks, fallbackActions());
        return;
      }
      record(message, reply);
      appendMessage('assistant', reply, links, actions, typeof data.nextStep === 'string' ? data.nextStep : '');
    } catch (error) {
      pendingRow.remove();
      if (error instanceof Error && error.name === 'AbortError') {
        trackEvent('errore_assistente', { tipo: 'timeout', lingua: lang });
        record(message, ui.timeoutReply);
        appendMessage('assistant', ui.timeoutReply, ui.fallbackLinks, fallbackActions());
        return;
      }
      if (error instanceof Error && error.message === 'rate_limited') {
        const wait = (error as Error & { wait?: number }).wait ?? 60;
        const payload = (error as Error & { data?: ChatReply }).data ?? {};
        trackEvent('errore_assistente', { tipo: 'rate_limit', lingua: lang });
        const reply = typeof payload.reply === 'string' && payload.reply.trim() ? payload.reply.trim() : ui.rateLimitReply(wait);
        const links = sanitizeLinks(payload.links);
        const actions = sanitizeActions(payload.actions);
        appendMessage('assistant', reply, links.length ? links : ui.fallbackLinks, actions.length ? actions : fallbackActions(), payload.nextStep);
        startCooldown(wait);
        return;
      }
      trackEvent('errore_assistente', { tipo: 'rete', lingua: lang });
      record(message, ui.fallbackReply);
      appendMessage('assistant', ui.fallbackReply, ui.fallbackLinks, fallbackActions());
    } finally {
      setBusy(false);
      if (cooldownRemaining() <= 0) input.focus();
    }
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    void send(input.value);
  });

  input.addEventListener('input', () => {
    updateCount();
    if (!hint.classList.contains('hidden')) setHint('');
  });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      void send(input.value);
    }
  });

  const quickButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-quick]'));
  quickButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const mode = button.dataset.mode;
      if (mode) setMode(mode);
      const fill = button.dataset.fill;
      const immediate = button.dataset.send;
      if (typeof immediate === 'string' && immediate) {
        input.value = immediate.slice(0, MAX_MESSAGE);
        updateCount();
        void send(immediate, 'rapida');
        return;
      }
      let value = fill ?? '';
      if (value && !/\s$/.test(value)) value += ' ';
      input.value = value.slice(0, MAX_MESSAGE);
      updateCount();
      setHint('');
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
      announce(ui.quickFilled);
    });
  });

  const helpDialog = document.getElementById('chat-help-dialog') as HTMLDialogElement | null;
  const helpOpen = document.getElementById('chat-help-open') as HTMLButtonElement | null;
  const helpClose = document.getElementById('chat-help-close') as HTMLButtonElement | null;
  if (helpDialog && helpOpen) {
    helpOpen.addEventListener('click', () => {
      if (typeof helpDialog.showModal === 'function') helpDialog.showModal();
      else helpDialog.setAttribute('open', '');
    });
    helpClose?.addEventListener('click', () => helpDialog.close());
    helpDialog.addEventListener('click', (event) => {
      if (event.target === helpDialog) helpDialog.close();
    });
    helpDialog.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        helpDialog.close();
      }
    });
    helpDialog.addEventListener('close', () => helpOpen.focus());
  }

  const prefill = new URLSearchParams(window.location.search).get('q');
  if (prefill) {
    input.value = prefill.slice(0, MAX_MESSAGE);
    updateCount();
    input.focus();
  }

  history.forEach((item) => {
    appendMessage(item.role, item.content);
  });
  messages.scrollTop = messages.scrollHeight;

  if (clearButton) {
    clearButton.addEventListener('click', () => {
      if (!window.confirm(ui.confirmClear)) return;
      try {
        localStorage.removeItem(storageKey);
      } catch {}
      history.length = 0;
      const children = Array.from(messages.children);
      children.forEach((child, index) => {
        if (index > 0) child.remove();
      });
      messages.scrollTop = messages.scrollHeight;
      announce(ui.cleared);
      input.focus();
    });
  }

  refreshStatus();
  updateCount();
};