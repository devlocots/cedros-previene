export interface OpcionEtnia {
  valor: string;
  titulo: string;
  sub: string;
}

/** Categorías de autoidentificación étnica basadas en el INEI (Perú) + privacidad (Ley N.° 29733). */
export const OPCIONES_ETNIA: OpcionEtnia[] = [
  { valor: 'Mestizo', titulo: 'Mestizo', sub: 'Autoidentificación mayoritaria nacional' },
  { valor: 'Quechua / Aimara / Andino', titulo: 'Quechua / Aimara / Andino', sub: 'Origen andino u originario' },
  { valor: 'Afroperuano / Afrodescendiente', titulo: 'Afroperuano / Afrodescendiente', sub: 'Pardo, zambo o afrodescendiente' },
  { valor: 'Blanco', titulo: 'Blanco', sub: 'Ascendencia europea' },
  { valor: 'Nativo de la Amazonía', titulo: 'Nativo de la Amazonía', sub: 'Pueblo indígena u originario amazónico' },
  { valor: 'Otro / Ascendencia asiática', titulo: 'Otro / Ascendencia asiática', sub: 'Tusán, nikkei u otra ascendencia' },
  { valor: 'Prefiero no responder', titulo: 'Prefiero no responder', sub: 'Omitir por privacidad (Ley N.° 29733)' },
];
