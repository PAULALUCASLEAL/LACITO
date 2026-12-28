export const MUSCLE_GROUPS = ['Glúteo', 'Pierna', 'Espalda', 'Pecho', 'Hombro', 'Bíceps', 'Tríceps', 'Core', 'Cardio'] as const;
export const EQUIPMENT = ['Máquina', 'Polea', 'Barra', 'Mancuernas', 'Kettlebell', 'Calistenia'] as const;
export type MuscleGroup = (typeof MUSCLE_GROUPS)[number];
export type Equipment = (typeof EQUIPMENT)[number];
export type CatalogExercise = { name: string; group: MuscleGroup; equipment: Equipment };

const list = (group: MuscleGroup, equipment: Equipment, names: string): CatalogExercise[] =>
  names.split('|').map((name) => ({ name: name.trim(), group, equipment }));

/**
 * Base catalogue offered to every account: common gym machines, free weights and calisthenics.
 * Names only; it carries no loads, sets or advice. Each person can add their own exercises.
 */
export const EXERCISE_CATALOG: readonly CatalogExercise[] = [
  ...list('Glúteo', 'Máquina', 'Hip thrust en máquina|Patada de glúteo en máquina|Abducción en máquina|Prensa de glúteo|Hiperextensión a 45°|Glute ham raise'),
  ...list('Glúteo', 'Polea', 'Patada de glúteo en polea|Abducción en polea|Pull through'),
  ...list('Glúteo', 'Barra', 'Hip thrust con barra|Puente de glúteo con barra|Buenos días'),
  ...list('Glúteo', 'Mancuernas', 'Hip thrust con mancuerna|Step up con mancuernas|Zancada inversa con mancuernas'),
  ...list('Glúteo', 'Kettlebell', 'Swing con kettlebell'),
  ...list('Glúteo', 'Calistenia', 'Puente de glúteo|Puente de glúteo a una pierna|Patada de burro|Abducción lateral tumbada|Frog pump'),

  ...list('Pierna', 'Máquina', 'Prensa de piernas|Prensa inclinada|Hack squat|Sentadilla en multipower|Extensión de cuádriceps|Curl femoral tumbado|Curl femoral sentado|Aducción en máquina|Gemelo en máquina de pie|Gemelo sentado|Sentadilla pendular|Zancada en multipower'),
  ...list('Pierna', 'Barra', 'Sentadilla con barra|Sentadilla frontal|Peso muerto|Peso muerto rumano|Peso muerto sumo|Peso muerto piernas rígidas|Zancada con barra|Sentadilla búlgara con barra'),
  ...list('Pierna', 'Mancuernas', 'Sentadilla goblet|Sentadilla búlgara con mancuernas|Zancada con mancuernas|Zancada caminando|Peso muerto rumano con mancuernas|Peso muerto a una pierna|Gemelo con mancuernas'),
  ...list('Pierna', 'Kettlebell', 'Sentadilla goblet con kettlebell|Peso muerto con kettlebell'),
  ...list('Pierna', 'Calistenia', 'Sentadilla|Sentadilla búlgara|Zancada|Sentadilla pistol|Sentadilla sissy|Curl nórdico|Sentadilla isométrica en pared|Elevación de gemelo|Salto al cajón'),

  ...list('Espalda', 'Máquina', 'Jalón en máquina|Remo en máquina|Remo en T|Dominada asistida|Pullover en máquina|Extensión lumbar en máquina'),
  ...list('Espalda', 'Polea', 'Jalón al pecho|Jalón agarre estrecho|Jalón agarre neutro|Remo sentado en polea|Remo unilateral en polea|Pullover en polea|Face pull'),
  ...list('Espalda', 'Barra', 'Remo con barra|Remo Pendlay|Remo en punta|Encogimiento con barra'),
  ...list('Espalda', 'Mancuernas', 'Remo con mancuerna|Remo inclinado con mancuernas|Pullover con mancuerna|Encogimiento con mancuernas'),
  ...list('Espalda', 'Calistenia', 'Dominada|Dominada supina|Dominada neutra|Dominada australiana|Dominada con lastre|Colgarse de la barra|Retracción escapular en barra|Front lever|Superman'),

  ...list('Pecho', 'Máquina', 'Press de pecho en máquina|Press inclinado en máquina|Contractora de pecho|Press en multipower|Fondos asistidos'),
  ...list('Pecho', 'Polea', 'Cruce de poleas|Cruce de poleas bajo|Press en polea'),
  ...list('Pecho', 'Barra', 'Press de banca|Press inclinado con barra|Press declinado con barra'),
  ...list('Pecho', 'Mancuernas', 'Press con mancuernas|Press inclinado con mancuernas|Aperturas con mancuernas|Aperturas inclinadas'),
  ...list('Pecho', 'Calistenia', 'Flexión|Flexión de rodillas|Flexión inclinada|Flexión declinada|Flexión diamante|Flexión arquera|Fondos en paralelas|Fondos con lastre'),

  ...list('Hombro', 'Máquina', 'Press de hombro en máquina|Elevación lateral en máquina|Pájaro en máquina|Press de hombro en multipower'),
  ...list('Hombro', 'Polea', 'Elevación lateral en polea|Elevación frontal en polea|Pájaro en polea'),
  ...list('Hombro', 'Barra', 'Press militar|Remo al mentón|Push press'),
  ...list('Hombro', 'Mancuernas', 'Press de hombro con mancuernas|Press Arnold|Elevación lateral|Elevación frontal|Pájaro con mancuernas'),
  ...list('Hombro', 'Calistenia', 'Flexión pica|Pino contra la pared|Flexión en pino'),

  ...list('Bíceps', 'Máquina', 'Curl en máquina|Curl predicador en máquina'),
  ...list('Bíceps', 'Polea', 'Curl en polea|Curl bayesian'),
  ...list('Bíceps', 'Barra', 'Curl con barra|Curl con barra Z|Curl predicador'),
  ...list('Bíceps', 'Mancuernas', 'Curl con mancuernas|Curl martillo|Curl inclinado|Curl concentrado|Curl araña'),

  ...list('Tríceps', 'Máquina', 'Extensión de tríceps en máquina|Fondos en máquina'),
  ...list('Tríceps', 'Polea', 'Extensión de tríceps en polea|Extensión con cuerda|Extensión sobre la cabeza en polea'),
  ...list('Tríceps', 'Barra', 'Press francés|Press de banca agarre cerrado'),
  ...list('Tríceps', 'Mancuernas', 'Extensión sobre la cabeza con mancuerna|Patada de tríceps'),
  ...list('Tríceps', 'Calistenia', 'Fondos en banco'),

  ...list('Core', 'Máquina', 'Crunch en máquina|Giro de torso en máquina'),
  ...list('Core', 'Polea', 'Crunch en polea|Press Pallof|Leñador en polea'),
  ...list('Core', 'Calistenia', 'Plancha|Plancha lateral|Crunch|Crunch inverso|Elevación de piernas tumbada|Elevación de piernas colgada|Elevación de rodillas colgada|Rueda abdominal|Hollow hold|Dead bug|Bird dog|Escalador|Giro ruso|Bicicleta|L-sit|Dragon flag|Toes to bar'),

  ...list('Cardio', 'Máquina', 'Cinta inclinada|Cinta de correr|Elíptica|Bicicleta estática|Escaladora|Remo ergómetro|Bicicleta de aire|Ski erg'),
  ...list('Cardio', 'Calistenia', 'Comba|Burpee|Jumping jacks'),
];

/** Lower-case and accent-free, so `abduccion` finds `Abducción`. */
export function normalize(text: string): string {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

export type CatalogFilter = { query: string; group: MuscleGroup | null; equipment: Equipment | null };

export function searchCatalog(filter: CatalogFilter, catalog: readonly CatalogExercise[] = EXERCISE_CATALOG): CatalogExercise[] {
  const words = normalize(filter.query).split(/\s+/).filter(Boolean);
  return catalog.filter((e) => {
    if (filter.group && e.group !== filter.group) return false;
    if (filter.equipment && e.equipment !== filter.equipment) return false;
    const name = normalize(e.name);
    return words.every((w) => name.includes(w));
  });
}
