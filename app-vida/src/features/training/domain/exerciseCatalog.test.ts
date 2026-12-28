import { EQUIPMENT, EXERCISE_CATALOG, MUSCLE_GROUPS, normalize, searchCatalog } from './exerciseCatalog';

describe('exercise catalogue', () => {
  it('has no repeated or empty names', () => {
    const names = EXERCISE_CATALOG.map((e) => normalize(e.name));
    expect(names.every((n) => n.length > 0)).toBe(true);
    expect(names.filter((n, i) => names.indexOf(n) !== i)).toEqual([]);
  });

  it('covers every group and every kind of equipment', () => {
    for (const g of MUSCLE_GROUPS) expect(EXERCISE_CATALOG.some((e) => e.group === g)).toBe(true);
    for (const q of EQUIPMENT) expect(EXERCISE_CATALOG.some((e) => e.equipment === q)).toBe(true);
  });

  it('searches without accents or case, by every word', () => {
    const found = searchCatalog({ query: 'ABDUCCION maq', group: null, equipment: null }).map((e) => e.name);
    expect(found).toEqual(['Abducción en máquina']);
  });

  it('filters by group and equipment together', () => {
    const found = searchCatalog({ query: '', group: 'Espalda', equipment: 'Calistenia' });
    expect(found.length).toBeGreaterThan(3);
    expect(found.every((e) => e.group === 'Espalda' && e.equipment === 'Calistenia')).toBe(true);
    expect(found.map((e) => e.name)).toContain('Dominada');
  });
});
