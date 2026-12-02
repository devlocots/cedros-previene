/** Categorías de autoidentificación étnica basadas en el INEI (Perú) + privacidad (Ley N.° 29733). */
export const ETNIAS = [
  'Mestizo',
  'Quechua / Aimara / Andino',
  'Afroperuano / Afrodescendiente',
  'Blanco',
  'Nativo de la Amazonía',
  'Otro / Ascendencia asiática',
  'Prefiero no responder',
] as const;

export type Etnia = (typeof ETNIAS)[number];

const POBLACION_ADA: Record<string, string> = {
  Mestizo: 'mestiza e hispanoamericana',
  'Quechua / Aimara / Andino': 'andina / originaria',
  'Afroperuano / Afrodescendiente': 'afrodescendiente',
  'Nativo de la Amazonía': 'amazónica / originaria',
};

/**
 * Nota clínica contextual según guías de la American Diabetes Association (ADA).
 * Enriquece las recomendaciones y reportes sin alterar los pesos calibrados del modelo ML de 8 variables.
 */
export function notaClinicaEtnia(etnia: string | null | undefined): string | null {
  if (!etnia || etnia === 'Prefiero no responder') return null;
  if (etnia === 'Otro / Ascendencia asiática') {
    return 'Contexto clínico (ADA/OMS): en población de ascendencia asiática el umbral preventivo de tamizaje de diabetes tipo 2 inicia desde IMC ≥ 23 kg/m².';
  }
  if (etnia === 'Blanco') {
    return 'Contexto clínico (ADA): aplicar umbrales antropométricos estándar de tamizaje preventivo (IMC ≥ 25 kg/m²) en conjunto con edad y linaje familiar.';
  }
  const grupo = POBLACION_ADA[etnia];
  if (!grupo) return null;
  return `Contexto clínico (ADA): en población ${grupo} existe mayor predisposición basal a resistencia a la insulina; se recomienda vigilancia preventiva ante IMC ≥ 25 kg/m² o antecedentes familiares.`;
}
