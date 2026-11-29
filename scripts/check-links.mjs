#!/usr/bin/env node
// Checks every link in content/ and reports the ones that are broken.
//   node scripts/check-links.mjs            # report failures only
//   node scripts/check-links.mjs --titles   # also print each page's <title> to spot wrong-topic links
// LeetCode and a few others block automated requests (HTTP 403); those are listed as unverified.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { load } from 'js-yaml';

const showTitles = process.argv.includes('--titles');
const UNVERIFIABLE = ['leetcode.com'];
const CONCURRENCY = 6;

const files = readdirSync('content/weeks').map((f) => join('content/weeks', f));
const links = [];
for (const file of files) {
  const w = load(readFileSync(file, 'utf8'));
  for (const c of w.concepts ?? []) for (const r of c.resources ?? []) links.push({ url: r.url, where: `${file} › ${c.id}` });
  for (const e of w.exercises ?? []) for (const r of e.resources ?? []) links.push({ url: r.url, where: `${file} › ${e.id}` });
  for (const p of w.problems ?? []) {
    if (p.gfg) links.push({ url: p.gfg, where: `${file} › ${p.id}` });
    if (p.leetcode) links.push({ url: p.leetcode, where: `${file} › ${p.id}` });
  }
}

const unique = [...new Map(links.map((l) => [l.url, l])).values()];
const toCheck = unique.filter((l) => !UNVERIFIABLE.some((h) => new URL(l.url).hostname.endsWith(h)));
const skipped = unique.length - toCheck.length;

async function check({ url, where }) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, {
        redirect: 'follow',
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; java-learning-link-checker)' },
        signal: AbortSignal.timeout(20000),
      });
      const body = res.ok ? await res.text() : '';
      const title = (body.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1] ?? '').trim();
      if (res.status === 429 || res.status >= 500) throw new Error(`HTTP ${res.status}`);
      return { url, where, status: res.status, final: res.url, title };
    } catch (e) {
      if (attempt === 2) return { url, where, status: 0, error: e.message };
      await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
    }
  }
}

const results = [];
let i = 0;
await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
  while (i < toCheck.length) results.push(await check(toCheck[i++]));
}));

const bad = results.filter((r) => r.status !== 200);
if (showTitles) {
  for (const r of results.filter((r) => r.status === 200).sort((a, b) => a.where.localeCompare(b.where)))
    console.log(`ok   ${r.where}\n     ${r.url}${r.final !== r.url ? `\n  -> ${r.final}` : ''}\n     "${r.title}"`);
}
for (const r of bad) console.log(`FAIL ${r.where}\n     ${r.url}  (${r.status || r.error})`);
console.log(`\n${results.length - bad.length}/${results.length} links OK, ${bad.length} broken, ${skipped} unverified (${UNVERIFIABLE.join(', ')}).`);
process.exit(bad.length ? 1 : 0);
