export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://identity.quenoxa.com";

export function getPortfolioUrl(slug: string): string {
  return `${SITE_URL}/${slug}`;
}
