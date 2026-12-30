// Single source of truth for the site author. The visible byline, the author bio box,
// the schema.org markup and the content data must all use this same person.
// "Emily Carter" is an editorial pen name used by the Wedding Planning Checklists team;
// the disclosure shown in the bio box (AuthorBio.astro) stays with it.

export const SITE_ORIGIN = 'https://www.weddingplanningchecklists.org';

export const AUTHOR = {
  name: 'Emily Carter',
  jobTitle: 'Wedding Planning Editor',
  profilePath: '/about-us#author',
  imagePath: '/images/authors/emily-carter.webp',
  description:
    'Emily Carter is a pen name used by the Wedding Planning Checklists editorial team.'
} as const;

/** schema.org Person for the author, identical on every page that has one. */
export const AUTHOR_SCHEMA = {
  '@type': 'Person',
  '@id': `${SITE_ORIGIN}${AUTHOR.profilePath}`,
  name: AUTHOR.name,
  jobTitle: AUTHOR.jobTitle,
  url: `${SITE_ORIGIN}${AUTHOR.profilePath}`,
  image: `${SITE_ORIGIN}${AUTHOR.imagePath}`,
  description: AUTHOR.description,
  worksFor: {
    '@type': 'Organization',
    name: 'WeddingPlanningChecklists.org',
    url: `${SITE_ORIGIN}/`
  }
} as const;
