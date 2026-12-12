import { useLayoutEffect, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { formatDocumentTitle } from '../../hooks/useDocumentTitle';
import {
  DEFAULT_SOCIAL_IMAGE,
  PAGE_METADATA,
  SITE_NAME,
  SITE_URL,
  buildStructuredDataGraph,
} from '../../constants/seo';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const setMetaTag = (attribute, value, content) => {
  let tag = document.head.querySelector(`meta[${attribute}="${value}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, value);
    tag.dataset.seo = 'true';
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
};

const setLinkTag = (rel, href) => {
  let tag = document.head.querySelector(`link[rel="${rel}"]`);
  if (!tag) {
    tag = document.createElement('link');
    tag.setAttribute('rel', rel);
    tag.dataset.seo = 'true';
    document.head.appendChild(tag);
  }
  tag.setAttribute('href', href);
};

export default function SEO({ title, description }) {
  const { pathname } = useLocation();

  useIsomorphicLayoutEffect(() => {
    const normalizedPath =
      pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;

    const metadata = PAGE_METADATA[normalizedPath] || PAGE_METADATA['/'];
    const finalPageTitle = title || metadata.pageTitle;
    const fullDocumentTitle = title ? formatDocumentTitle(finalPageTitle) : (metadata.seoTitle || formatDocumentTitle(finalPageTitle));
    const finalDescription = description || metadata.description;
    const canonicalPath = PAGE_METADATA[normalizedPath] ? normalizedPath : '/';
    const canonicalUrl = `${SITE_URL}${canonicalPath === '/' ? '/' : canonicalPath}`;

    document.title = fullDocumentTitle;

    // Primary Meta Tags
    setMetaTag('name', 'description', finalDescription);
    setMetaTag('name', 'keywords', metadata.keywords);
    setMetaTag('name', 'robots', 'index, follow');

    // Open Graph Metadata
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:title', fullDocumentTitle);
    setMetaTag('property', 'og:description', finalDescription);
    setMetaTag('property', 'og:image', DEFAULT_SOCIAL_IMAGE);
    setMetaTag('property', 'og:image:secure_url', DEFAULT_SOCIAL_IMAGE);
    setMetaTag('property', 'og:image:type', 'image/png');
    setMetaTag('property', 'og:image:width', '1200');
    setMetaTag('property', 'og:image:height', '630');
    setMetaTag('property', 'og:image:alt', `${SITE_NAME} Logo`);
    setMetaTag('property', 'og:site_name', SITE_NAME);
    setMetaTag('property', 'og:locale', 'en_US');

    // Twitter / X Metadata
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:url', canonicalUrl);
    setMetaTag('name', 'twitter:title', fullDocumentTitle);
    setMetaTag('name', 'twitter:description', finalDescription);
    setMetaTag('name', 'twitter:image', DEFAULT_SOCIAL_IMAGE);
    setMetaTag('name', 'twitter:image:alt', `${SITE_NAME} Logo`);

    // Canonical & Social Image Fallback
    setLinkTag('canonical', canonicalUrl);
    setLinkTag('image_src', DEFAULT_SOCIAL_IMAGE);

    // Update the single authoritative JSON-LD script element in place
    const structuredData = buildStructuredDataGraph(
      canonicalPath,
      metadata,
      fullDocumentTitle,
      canonicalUrl
    );

    let script =
      document.head.querySelector('#soukhya-ld-json') ||
      document.head.querySelector('script[type="application/ld+json"]');
    if (!script) {
      script = document.createElement('script');
      script.id = 'soukhya-ld-json';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(structuredData);
  }, [pathname, title, description]);

  return null;
}
