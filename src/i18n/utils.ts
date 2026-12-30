// The site is English only: this module serves the shared English text.
import common from '../locales/en/common.json';
import home from '../locales/en/home.json';
import tools from '../locales/en/tools.json';
import checklists from '../locales/en/checklists.json';
import pages from '../locales/en/pages.json';
import articles from '../locales/en/articles.json';

export const SITE_URL = 'https://www.weddingplanningchecklists.org';

const dictionaries: Record<string, any> = { common, home, tools, checklists, pages, articles };

export function localizeUrl(path: string, _lang?: string): string {
  return path || '/';
}

export function useTranslations(_lang?: string) {
  return {
    t: (namespace: string, key: string, fallback?: string): string => {
      const value = key.split('.').reduce((node: any, part) => node?.[part], dictionaries[namespace]);
      return typeof value === 'string' ? value : fallback || key;
    },
    common, home, tools, checklists, pages, articles
  };
}

export function getArticleI18n(slug: string, _lang?: string) {
  return (articles as Record<string, any>)[slug] || null;
}
