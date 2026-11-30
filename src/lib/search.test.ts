import { describe, expect, it } from 'vitest';
import { MAX_HITS, search } from './search';

describe('search', () => {
  it('returns nothing for an empty query', () => {
    expect(search([])).toEqual([]);
  });

  it('ranks title matches first and links to the right week', () => {
    const [first] = search(['jdbc']);
    expect(first).toMatchObject({ id: 'jdbc', week: 26, kind: 'Concept', title: 'JDBC' });
  });

  it('requires every term to match', () => {
    const hits = search(['garbage', 'collection']);
    expect(hits.map((h) => h.id)).toContain('garbage-collection');
    expect(search(['garbage', 'zzzz-not-a-word'])).toEqual([]);
  });

  it('finds exercises by their prompt text and strips backticks from titles', () => {
    const hit = search(['xor']).find((h) => h.id === 'w02-xor-swap');
    expect(hit?.kind).toBe('Exercise');
    expect(search(['hashmap']).every((h) => !h.title.includes('`'))).toBe(true);
  });

  it(`caps results at ${MAX_HITS}`, () => {
    expect(search(['a']).length).toBe(MAX_HITS);
  });
});
