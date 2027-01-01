import { defineMiddleware } from 'astro:middleware';
import { projectPath } from './data/studio';

// Keep old bookmarks usable while publishing only the company profile.
const redirects: [RegExp, string][] = [
  [/^\/(?:archive-[1-4]|blog-details|panduan\/[^/]+|services-details)\/$/, '/about-2/'],
  [/^\/(?:services-[23]|product-(?:archive|details))\/$/, '/services-1/'],
  [/^\/(?:pricing|faqs|product-(?:cart|checkout))\/$/, '/contact-1/'],
  [/^\/portfolio-(?:cinema|curtain|gallery|horizontal|split|stack|vista|zstack)\/$/, '/portfolio-1/'],
  [/^\/coming-soon\/$/, projectPath(12)],
];

export const onRequest = defineMiddleware(({ url, redirect }, next) => {
  const variant = url.pathname.match(/^\/index-([2-9]|1[0-5])\/$/);
  if (variant) return redirect(projectPath(Number(variant[1]) - 1), 301);

  const match = redirects.find(([pattern]) => pattern.test(url.pathname));
  return match ? redirect(match[1], 301) : next();
});
