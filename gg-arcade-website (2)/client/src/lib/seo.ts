// SEO utilities for schema markup and meta tags

export interface ProductSchema {
  name: string;
  description: string;
  image?: string;
  price?: string;
  priceCurrency?: string;
}

export interface OrganizationSchema {
  name: string;
  url: string;
  logo?: string;
  description: string;
  telephone?: string;
  email?: string;
  address?: {
    streetAddress?: string;
    addressLocality?: string;
    addressRegion?: string;
    postalCode?: string;
    addressCountry?: string;
  };
  sameAs?: string[];
}

export function generateProductSchema(product: ProductSchema) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "description": product.description,
    ...(product.image && { "image": product.image }),
    ...(product.price && {
      "offers": {
        "@type": "Offer",
        "price": product.price,
        "priceCurrency": product.priceCurrency || "USD",
        "availability": "https://schema.org/InStock",
        "url": typeof window !== 'undefined' ? window.location.href : ''
      }
    })
  };
}

export function generateOrganizationSchema(org: OrganizationSchema) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": org.url,
    "name": org.name,
    "url": org.url,
    ...(org.logo && { "logo": org.logo }),
    "description": org.description,
    ...(org.telephone && { "telephone": org.telephone }),
    ...(org.email && { "email": org.email }),
    "priceRange": "$$$",
    "areaServed": {
      "@type": "Country",
      "name": "United States"
    },
    ...(org.address && { "address": {
      "@type": "PostalAddress",
      ...org.address
    }}),
    ...(org.sameAs && { "sameAs": org.sameAs })
  };
}

export function injectJsonLd(data: Record<string, any>) {
  if (typeof document === 'undefined') return;
  
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.text = JSON.stringify(data);
  document.head.appendChild(script);
}

export function setCanonicalUrl(url: string) {
  if (typeof document === 'undefined') return;
  
  // Remove existing canonical tag if present
  const existing = document.querySelector('link[rel="canonical"]');
  if (existing) {
    existing.remove();
  }
  
  // Add new canonical tag
  const link = document.createElement('link');
  link.rel = 'canonical';
  link.href = url;
  document.head.appendChild(link);
}
