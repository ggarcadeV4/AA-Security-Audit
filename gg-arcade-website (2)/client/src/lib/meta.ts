// Dynamic meta tag management for SEO and AI crawlers

export interface PageMeta {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  canonicalUrl?: string;
}

export function setPageMeta(meta: PageMeta) {
  if (typeof document === 'undefined') return;

  // Update title
  document.title = meta.title;

  // Update or create meta description
  updateMetaTag('name', 'description', meta.description);

  // Update or create meta keywords
  if (meta.keywords) {
    updateMetaTag('name', 'keywords', meta.keywords);
  }

  // Update Open Graph tags
  updateMetaTag('property', 'og:title', meta.title);
  updateMetaTag('property', 'og:description', meta.description);
  if (meta.ogImage) {
    updateMetaTag('property', 'og:image', meta.ogImage);
  }
  if (meta.canonicalUrl) {
    updateMetaTag('property', 'og:url', meta.canonicalUrl);
  }

  // Update Twitter Card tags
  updateMetaTag('property', 'twitter:title', meta.title);
  updateMetaTag('property', 'twitter:description', meta.description);
  if (meta.ogImage) {
    updateMetaTag('property', 'twitter:image', meta.ogImage);
  }

  // Update canonical URL
  if (meta.canonicalUrl) {
    updateCanonicalLink(meta.canonicalUrl);
  }
}

function updateMetaTag(attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector(`meta[${attribute}="${key}"]`);
  
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  
  tag.setAttribute('content', content);
}

function updateCanonicalLink(url: string) {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
  
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  
  link.href = url;
}
