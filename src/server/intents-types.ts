// Tipi condivisi degli intenti.

export type IntentLink = { label: string; href: string };

export type Intent = {
  id: string;
  // parole chiave normalizzate (italiano + inglese + varianti/typo)
  keywords: string[];
  title: { it: string; en: string };
  reply: { it: string; en: string };
  links: { it: IntentLink[]; en: IntentLink[] };
  plan: { it: string; en: string };
  verificato: string;
};
