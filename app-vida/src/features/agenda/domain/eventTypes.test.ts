import { DEFAULT_EVENT_TYPES } from './eventTypes';

describe('default event types', () => {
  it('have unique keys and unique letters', () => {
    const keys = DEFAULT_EVENT_TYPES.map((t) => t.key);
    const letters = DEFAULT_EVENT_TYPES.map((t) => t.letter);
    expect(new Set(keys).size).toBe(keys.length);
    expect(new Set(letters).size).toBe(letters.length);
  });

  it('never repeat a field inside a type', () => {
    for (const type of DEFAULT_EVENT_TYPES) {
      const fieldKeys = type.fields.map((x) => x.key);
      expect(new Set(fieldKeys).size).toBe(fieldKeys.length);
    }
  });
});
