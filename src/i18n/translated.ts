// Pages whose text is really translated. Every other localized page still shows mostly
// English, so it is kept out of search (noindex, no hreflang, not in the sitemap).
// Add a path here once its translation is finished. '' is the home page.
//
// Only Arabic and Spanish are indexed: in Search Console they are the only translated
// versions that earn clicks (Arabic countdown tool, Spanish home page). Urdu, Hindi,
// French and German stay available to visitors but out of search until they are
// translated for real. The checklist pages are left out too: their translations are
// roughly a quarter of the English length. Add them back once expanded.
const indexedLanguages: readonly string[] = ['ar', 'es'];

const translated: Record<string, readonly string[]> = Object.fromEntries(
  [
    '',
    '/about-us',
    '/blog/20-tips-for-your-wedding-planning-checklist',
    '/tools/guest-list-manager',
    '/tools/timeline-generator',
    '/tools/wedding-checklist-generator',
    '/tools/wedding-countdown',
    '/tools/wedding-planning-calendar',
    '/tools/wedding-planning-dashboard',
    '/tools/wedding-planning-timeline',
  ].map((path) => [path, indexedLanguages]),
);
// No Arabic version of the budget calculator exists yet.
translated['/tools/budget-calculator'] = ['es'];

/** Languages (other than English) that have a real translation of this English path. */
export function translatedLanguages(path: string): readonly string[] {
  return translated[path.replace(/\/$/, '')] ?? [];
}
