import { NON_DEFAULT_LANGUAGES } from './config';

// Pages whose text is really translated. Every other localized page still shows mostly
// English, so it is kept out of search (noindex, no hreflang, not in the sitemap).
// Add a path here once its translation is finished. '' is the home page.
const allLanguages: readonly string[] = NON_DEFAULT_LANGUAGES;

const translated: Record<string, readonly string[]> = Object.fromEntries(
  [
    '',
    '/about-us',
    '/contact',
    '/blog/20-tips-for-your-wedding-planning-checklist',
    '/checklists/indian-wedding-checklist',
    '/checklists/pakistani-wedding-checklist',
    '/checklists/wedding-budget-calculator-10k',
    '/checklists/wedding-budget-calculator-20k',
    '/checklists/wedding-budget-calculator-30k',
    '/checklists/wedding-budget-calculator-50k',
    '/tools/guest-list-manager',
    '/tools/timeline-generator',
    '/tools/wedding-checklist-generator',
    '/tools/wedding-countdown',
    '/tools/wedding-planning-calendar',
    '/tools/wedding-planning-dashboard',
    '/tools/wedding-planning-timeline',
  ].map((path) => [path, allLanguages]),
);
translated['/tools/budget-calculator'] = ['ur', 'hi', 'es', 'fr'];

/** Languages (other than English) that have a real translation of this English path. */
export function translatedLanguages(path: string): readonly string[] {
  return translated[path.replace(/\/$/, '')] ?? [];
}
