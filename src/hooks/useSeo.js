import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE = (import.meta.env.VITE_SITE_URL || '').replace(/\/$/, '');

function upsert(tag, key, name, attribute, value) {
  let element = document.head.querySelector(`${tag}[${key}="${name}"]`);
  if (!element) {
    element = document.createElement(tag);
    element.setAttribute(key, name);
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
}

const meta = (name, value, key = 'name') => upsert('meta', key, name, 'content', value);

export function useSeo(title, description, { noindex = false } = {}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title ? `${title} | SHINEPEB SOLUTIONS` : 'SHINEPEB SOLUTIONS | Engineering Smarter Buildings';
    document.title = fullTitle;
    if (description) {
      meta('description', description);
      meta('og:description', description, 'property');
    }
    meta('og:title', fullTitle, 'property');
    meta('robots', noindex ? 'noindex, nofollow' : 'index, follow');
    const url = `${SITE || window.location.origin}${pathname}`;
    meta('og:url', url, 'property');
    upsert('link', 'rel', 'canonical', 'href', url);
  }, [title, description, noindex, pathname]);
}
