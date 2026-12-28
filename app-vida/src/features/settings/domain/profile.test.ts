import { cleanName } from './profile';

describe('cleanName', () => {
  it('trims and collapses spaces', () => expect(cleanName('  Ana   María ')).toBe('Ana María'));
  it('rejects empty names', () => expect(cleanName('   ')).toBeNull());
  it('caps the length', () => expect(cleanName('a'.repeat(60))).toHaveLength(40));
});
