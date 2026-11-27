export const SITE = {
  name: 'Wychwood Partners',
  url: 'https://wychwood-partners.com',
  twitter: null, // set to '@handle' if you have one
};

/**
 * <title> for a page: the brand goes on only if the whole thing stays within
 * 60 characters, which is roughly what Google shows before truncating.
 */
export function pageTitle(title: string): string {
  const branded = `${title} | ${SITE.name}`;
  return branded.length <= 60 ? branded : title;
}
