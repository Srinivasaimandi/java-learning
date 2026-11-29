/** Maps a resource URL to a short source label and a CSS modifier. */
export function sourceOf(url: string): { label: string; cls: string; rank: number } {
  const host = new URL(url).hostname.replace(/^www\./, '');
  if (host.endsWith('geeksforgeeks.org')) return { label: 'GfG', cls: 'src-gfg', rank: 0 };
  if (host === 'dev.java') return { label: 'dev.java', cls: 'src-devjava', rank: 1 };
  if (host === 'docs.oracle.com') return { label: 'Oracle', cls: 'src-oracle', rank: 2 };
  if (host === 'visualgo.net') return { label: 'VisuAlgo', cls: 'src-visualgo', rank: 3 };
  if (host === 'leetcode.com') return { label: 'LeetCode', cls: 'src-lc', rank: 4 };
  return { label: host, cls: '', rank: 9 };
}
