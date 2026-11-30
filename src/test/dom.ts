// Shared setup for component tests. Import it first in any test that renders.
import { afterEach, beforeEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import { resetProgress } from '../lib/progress';
import { replaceNotes } from '../lib/notes';

beforeEach(() => {
  localStorage.clear();
  resetProgress();
  replaceNotes({});
});
afterEach(cleanup);
