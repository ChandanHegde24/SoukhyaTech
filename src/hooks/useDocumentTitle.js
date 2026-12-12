import { useLayoutEffect, useEffect } from 'react';
import { PAGE_METADATA } from '../constants/seo';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export const BRAND_NAME = 'Soukhya Tech';

/**
 * Formats a given page title with the standardized brand suffix: "<title> | Soukhya Tech".
 * If already formatted or empty, handles gracefully.
 *
 * @param {string} title - The title prefix, e.g. "Home", "Services", "About"
 * @returns {string} Fully qualified browser title, e.g. "Home | Soukhya Tech"
 */
export const formatDocumentTitle = (title) => {
  if (!title) return BRAND_NAME;
  const trimmed = title.trim();
  if (trimmed.endsWith(`| ${BRAND_NAME}`) || trimmed === BRAND_NAME) {
    return trimmed;
  }
  return `${trimmed} | ${BRAND_NAME}`;
};

/**
 * Custom hook to keep document.title synchronized with canonical SEO route metadata.
 * Prevents short route prefixes from overwriting full SEO titles on lazy page mount.
 *
 * @param {string} title - Fallback page title prefix or full title
 */
export function useDocumentTitle(title) {
  useIsomorphicLayoutEffect(() => {
    const rawPath = typeof window !== 'undefined' ? window.location.pathname : '/';
    const normalizedPath = rawPath.length > 1 && rawPath.endsWith('/') ? rawPath.slice(0, -1) : rawPath;
    const seoTitle = PAGE_METADATA[normalizedPath]?.seoTitle;

    if (seoTitle) {
      document.title = seoTitle;
    } else if (title) {
      document.title = formatDocumentTitle(title);
    }
  }, [title]);
}

export default useDocumentTitle;
