import { describe, expect, it } from 'vitest';
import { Mission } from './schema';

// A smoke test so the content contract is checked from day one. A adds the real tests.
describe('Mission schema', () => {
  it('accepts a small valid mission', () => {
    const result = Mission.safeParse({
      id: 'sample-1',
      unit: 3,
      set: 'facts',
      order: 1,
      version: 1,
      steps: [
        { id: 's1', type: 'brief', text: 'Plan a weekend.' },
        { id: 's2', type: 'say', who: 'loupe', text: 'Check before you book.' },
      ],
    });
    expect(result.success).toBe(true);
  });

  it('refuses an unknown step type', () => {
    const result = Mission.safeParse({
      id: 'sample-2',
      unit: 3,
      set: 'facts',
      order: 1,
      version: 1,
      steps: [{ id: 's1', type: 'dance' }],
    });
    expect(result.success).toBe(false);
  });
});
