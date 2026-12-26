// Single source of truth for the site author. The visible byline, the author bio box,
// the schema.org markup and the content data must all use this same name.
// Content is credited to the editorial team, not to an individual person.

export const SITE_ORIGIN = 'https://www.weddingplanningchecklists.org';

export const AUTHOR = {
  name: 'Wedding Planning Checklists Editorial Team',
  profilePath: '/about-us#author',
  description:
    'The editorial team behind the checklists, tools and guides on WeddingPlanningChecklists.org.'
} as const;

/** schema.org Organization for the author, identical on every page that has one. */
export const AUTHOR_SCHEMA = {
  '@type': 'Organization',
  '@id': `${SITE_ORIGIN}${AUTHOR.profilePath}`,
  name: AUTHOR.name,
  url: `${SITE_ORIGIN}${AUTHOR.profilePath}`,
  description: AUTHOR.description,
  parentOrganization: {
    '@type': 'Organization',
    name: 'WeddingPlanningChecklists.org',
    url: `${SITE_ORIGIN}/`
  }
} as const;
