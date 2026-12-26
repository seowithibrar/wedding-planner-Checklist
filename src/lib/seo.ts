export interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  image?: string;
  type?: 'website' | 'article';
  titleIsFinal?: boolean;
}

export function getSEOMetadata({ title, description, canonical, image, type = 'website', titleIsFinal = false }: SEOProps) {
  const siteUrl = 'https://www.weddingplanningchecklists.org';
  // Add the brand only when the result still fits in a search snippet (65 characters)
  const branded = `${title} | Wedding Planning Checklists`;
  const fullTitle = titleIsFinal || title.toLowerCase().includes('wedding planning checklist') || branded.length > 65
    ? title
    : branded;
  
  const canonicalUrl = canonical || siteUrl;
  const ogImage = image ? (image.startsWith('http') ? image : `${siteUrl}${image}`) : `${siteUrl}/og-image.jpg`;

  return {
    title: fullTitle,
    description,
    canonicalUrl,
    ogImage,
    type
  };
}
