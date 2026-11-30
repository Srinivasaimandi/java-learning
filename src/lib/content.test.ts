import { describe, expect, it } from 'vitest';
import { balanceWarnings, phases, validateContent, weeks } from './content';

describe('content', () => {
  it('loads all phases and weeks', () => {
    expect(phases).toHaveLength(7);
    expect(weeks).toHaveLength(26);
  });

  it('is valid', () => {
    expect(validateContent()).toEqual([]);
  });

  it('keeps weeks balanced', () => {
    expect(balanceWarnings()).toEqual([]);
  });
});
