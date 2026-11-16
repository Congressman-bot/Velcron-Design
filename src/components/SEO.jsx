import React, { useEffect } from 'react';

export default function SEO({ title, description, path = '' }) {
  const siteUrl = 'https://velcron-design.vercel.app/'; // Replace with your live domain
  const fullUrl = `${siteUrl}${path}`;

  useEffect(() => {
    document.title = title;

    const setMeta = (attr, key, content) => {
      let element = document.querySelector(`meta[${attr}="${key}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', fullUrl);
    setMeta('property', 'og:type', 'website');
  }, [title, description, fullUrl]);

  return null;
}
