import rss from '@astrojs/rss';
import { guide, percorso } from '../data/guide';
import { SITE } from '../data/site';

export function GET(context) {
  return rss({
    title: SITE.nome,
    description: SITE.tagline,
    site: context.site ?? SITE.url,
    items: guide.map((guida) => ({
      title: guida.titolo,
      description: guida.descrizione,
      link: percorso(guida),
      pubDate: new Date('2026-12-10'),
    })),
    customData: '<language>it-IT</language>',
  });
}
