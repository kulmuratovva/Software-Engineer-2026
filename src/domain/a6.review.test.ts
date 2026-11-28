import { describe, it, expect } from 'vitest';
import { RECAP_RULES } from './rules';

describe('review F7: exported rules are immutable', () => {
  it('RECAP_RULES is frozen', () => {
    expect(Object.isFrozen(RECAP_RULES)).toBe(true);
  });
});