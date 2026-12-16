// Datos de la expansión RPG de Kalost: generales del Rey Demonio, regiones, rangos y encargos del gremio.
// Solo configuración: la lógica está en rpg.js y el dibujo en index.html. Diseño en docs/expansion/.
(function (root) {
  var REGIONS = [
    { id: 'foco', name: 'Reino del Foco', attr: 'foco', km: 120, need: 4, color: '#FFD166', guardian: 'Orin, el cartógrafo', spr: 'lugar-torre',
      desc: 'Una ciudad-academia dorada de observatorios y faroles ámbar.' },
    { id: 'calma', name: 'Bosque de la Calma', attr: 'calma', km: 165, need: 6, color: '#7CF0C8', guardian: 'Sael, la ermitaña del lago', spr: 'lugar-lago',
      desc: 'Un bosque turquesa y lila con luciérnagas y niebla baja.' },
    { id: 'cuerpo', name: 'Cumbres del Cuerpo', attr: 'cuerpo', km: 215, need: 8, color: '#FFB45C', guardian: 'Brann, el herrero', spr: 'lugar-bosque',
      desc: 'Picos nevados con forjas encendidas y puentes colgantes.' },
    { id: 'vinculos', name: 'Ciudad de los Vínculos', attr: 'vinculos', km: 270, need: 10, color: '#FF6FD2', guardian: 'Mira, la posadera', spr: 'lugar-aldea',
      desc: 'Una ciudad de puentes y faroles rosas alrededor de una plaza.' }
  ];

  // trial.c: contador que mide la prueba (ver KalostRPG.val). Los 4 del Acto I son las 4 mentiras originales (S.lies[lie]).
  var BOSSES = [
    { id: 'susurrador', n: 1, region: 'calma', act: 1, lie: 0, km: 10, name: 'El Susurrador', dungeon: 'La Gruta de los Murmullos', ecos: 'Murmullos',
      say: '«Solo es un rato, no pasa nada.»', truth: 'Nunca es solo un rato. Después me cuesta más volver a lo mío.', trap: 'Sí, un rato no le hace daño a nadie.',
      story: 'Fue el eco de un viajero que «solo descansaba un rato» y nunca volvió a levantarse. Habla bajito, con amabilidad, y no se cansa de insistir.',
      trial: { c: 'slept', n: 1, go: 'impulso', text: 'Haz que el Pequeño Monstruo se duerma 1 vez.' } },
    { id: 'hipnotizador', n: 2, region: 'foco', act: 1, lie: 1, km: 25, name: 'El Hipnotizador', dungeon: 'El Teatro de las Espirales', ecos: 'Destellos',
      say: '«Conmigo te relajas y te concentras mejor después.»', truth: 'Da un pico rápido y luego más estrés y dispersión. Es como quitarse unos zapatos apretados: solo alivia lo que él mismo causó.', trap: 'Sí, un rato me relaja y luego puedo concentrarme mejor.',
      story: 'Era el maestro de ceremonias del Teatro de Magnar. Nunca te prohíbe nada: solo te distrae «un momento» mientras su espiral te hace olvidar a qué venías.',
      trial: { c: 's25', n: 1, go: 'enfoque', text: 'Completa 1 expedición de enfoque de 25 minutos o más.' } },
    { id: 'devorador', n: 3, region: 'cuerpo', act: 1, lie: 2, km: 45, name: 'El Devorador de Recompensas', dungeon: 'La Despensa Sin Fondo', ecos: 'Golosos',
      say: '«Ese vacío es hambre de verdad. Necesitas tu recompensa.»', truth: 'Ese vacío no es una necesidad: es el grifo que gotea del ciclo anterior. Mi recompensa es descansar de verdad.', trap: 'Si lo siento tanto, es que lo necesito.',
      story: 'Guarda la despensa de las Cumbres y parece generoso. Cada «premio» que regala lo cobra con la energía del día siguiente.',
      trial: { c: 'rests', n: 1, go: 'enfoque', text: 'Termina 1 descanso completo de 5 minutos en el campamento, sin saltarlo.' } },
    { id: 'eterno', n: 4, region: 'vinculos', act: 1, lie: 3, km: 65, name: 'El Eterno', dungeon: 'El Círculo Sin Salida', ecos: 'Eslabones',
      say: '«Dejarlo es un sacrificio. Mejor modéralo: solo de vez en cuando.»', truth: 'No hay nada que sacrificar. Moderarlo lo mantiene vivo, y cada vez pide más novedad. Cada día libre suma.', trap: 'Tiene razón, con moderarlo basta.',
      story: 'Rodea la Ciudad para que nadie crea que puede salir del círculo. Es tranquilo y fatalista: «así ha sido siempre».',
      trial: { c: 'days', n: 3, go: 'hoy', text: 'Completa misiones en 3 días distintos (no hace falta que sean seguidos).' } },
    { id: 'manana', n: 5, region: 'foco', act: 2, order: 1, name: 'El Señor del Mañana', dungeon: 'El Palacio del Reloj Parado', ecos: 'Postergadores',
      say: '«Mañana empiezo, hoy no es el día.»', truth: 'El único momento para empezar es ahora, aunque sea con un paso pequeño.', trap: 'Mejor mañana, con más energía.',
      story: 'Gobierna un palacio donde todos los relojes se pararon la víspera de algo importante. Es cortés y paciente: «no hay prisa».',
      trial: { c: 'sessions', n: 1, sameDay: true, go: 'enfoque', text: 'Completa 1 expedición de enfoque el mismo día que aceptas el desafío. Si el día termina, mañana vuelve a ser «hoy» sin perder nada.' } },
    { id: 'perfeccionista', n: 6, region: 'foco', act: 2, order: 2, name: 'El Perfeccionista', dungeon: 'El Taller de las Obras Inacabadas', ecos: 'Borradores',
      say: '«Si no sale perfecto, no vale la pena.»', truth: 'Hecho es mejor que perfecto. Una versión pequeña ya cuenta.', trap: 'Prefiero esperar a poder hacerlo bien.',
      story: 'Lleva siglos esculpiendo la misma estatua y nunca la ha terminado. Exigente y elegante, nunca está satisfecho.',
      trial: { c: 'fresh', n: 1, go: 'hoy', text: 'Crea una misión nueva en Hoy y complétala ese mismo día.' } },
    { id: 'espectro', n: 7, region: 'calma', act: 2, order: 1, name: 'El Espectro de la Desesperanza', dungeon: 'El Pantano del Ocaso', ecos: 'Gotas grises',
      say: '«Ya arruiné el día, da igual lo que haga.»', truth: 'Lo que queda del día todavía cuenta.', trap: 'Hoy ya no tiene arreglo.',
      story: 'Apaga los atardeceres de Magnar para que nadie note que aún queda luz. Melancólico y dramático, todo lo ve terminado.',
      trial: { c: 'late', n: 1, go: 'hoy', text: 'Completa una misión o una expedición después de las 18:00.' } },
    { id: 'hidra', n: 12, region: 'calma', act: 2, order: 2, name: 'La Hidra del Exceso', dungeon: 'El Lago de las Mil Tareas', ecos: 'Cabecitas',
      say: '«Tengo que cambiarlo todo de una vez.»', truth: 'Un paso a la vez. Tres misiones cumplidas valen más que diez pendientes.', trap: 'Si no lo cambio todo ya, no sirve.',
      story: 'Nació en el Lago de las Mil Tareas el día en que alguien juró cambiar su vida entera en una mañana. Por cada cabeza que cortas, salen dos.',
      trial: { c: 'calmday', n: 1, go: 'hoy', text: 'Ten un día con 3 misiones o menos en Hoy y cúmplelas todas.' } },
    { id: 'carcelero', n: 8, region: 'cuerpo', act: 2, order: 1, name: 'El Carcelero', dungeon: 'La Prisión de las Horas', ecos: 'Grilletes vivientes',
      say: '«No tengo tiempo para esto.»', truth: 'Quince minutos sí caben. Y si hoy de verdad no hay tiempo, descansar también está bien.', trap: 'Cuando tenga una tarde libre, empiezo.',
      story: 'Encierra las horas libres de Magnar y vende las llaves a cambio de prisa. Gruñón y ocupadísimo, siempre está «a punto de terminar».',
      trial: { c: 's15', n: 1, go: 'enfoque', text: 'Completa 1 expedición de enfoque de 15 minutos, la más corta.' } },
    { id: 'titan', n: 10, region: 'cuerpo', act: 2, order: 2, name: 'El Titán de la Inercia', dungeon: 'La Cantera Dormida', ecos: 'Piedras somnolientas',
      say: '«No tengo ganas.»', truth: 'Las ganas llegan después de empezar, no antes.', trap: 'Cuando tenga ganas, lo hago.',
      story: 'Era el guardián de la cantera hasta que se sentó «solo un momento» hace cien años. Perezoso y amable, bosteza mientras habla.',
      trial: { c: 'cuerpo', n: 2, go: 'hoy', text: 'Completa 2 misiones de Cuerpo (pueden ser en días distintos).' } },
    { id: 'cuervo', n: 9, region: 'vinculos', act: 2, order: 1, name: 'El Cuervo de la Comparación', dungeon: 'La Torre de los Espejos Ajenos', ecos: 'Ojos ajenos',
      say: '«Los demás avanzan mucho más rápido que yo.»', truth: 'Mi único rival es quien era ayer.', trap: 'Voy demasiado atrás, no vale la pena.',
      story: 'Roba los reflejos de la gente para que nadie se mire a sí mismo. Chismoso y altivo, siempre trae noticias de otros.',
      trial: { c: 'vin', n: 2, go: 'hoy', text: 'Completa 2 misiones de Vínculos: conectar en lugar de compararte.' } },
    { id: 'espejo', n: 11, region: 'vinculos', act: 2, order: 2, name: 'El Espejo', dungeon: 'La Sala del Reflejo', ecos: 'Reflejos',
      say: '«Yo soy así. No puedo cambiar.»', truth: 'Cada acción pequeña es un voto por quien quiero ser.', trap: 'Es mi forma de ser, no hay nada que hacer.',
      story: 'Cada habitante de la Ciudad se miró en él una vez y se quedó con la primera imagen. Frío y convencido, repite tus peores días como si fueran tu nombre.',
      trial: { c: 'days', n: 7, go: 'hoy', text: 'Completa misiones en 7 días distintos, sin plazo.' } }
  ];

  var REY = { id: 'rey', n: 13, region: null, act: 3, km: 340, name: 'El Rey Demonio', dungeon: 'La cima de la Torre', ecos: 'Velos',
    say: '«Tú eres tus pensamientos.»', truth: 'No tengo que creer todo lo que pienso.', trap: 'Si lo pienso, debe ser verdad.',
    story: 'Alimentó las doce mentiras desde su trono. Sin sus generales, solo le queda el velo que cubre su torre.',
    trial: { c: 'gran', n: 5, go: 'hoy', text: 'La Gran Expedición: completa una misión de Foco, una de Calma, una de Cuerpo, una de Vínculos y una expedición de enfoque. Sin plazo.' },
    reward: { xp: 200, km: 5 } };

  var RANKS = [
    { id: 'E', name: 'Aspirante', req: [] },
    { id: 'D', name: 'Aventurero', req: [['level', 5], ['won', 1], ['attrsum', 20]] },
    { id: 'C', name: 'Explorador', req: [['level', 10], ['won', 3], ['sessions', 10]] },
    { id: 'B', name: 'Veterano', req: [['level', 20], ['won', 6], ['regions', 1], ['attrs25', 2]] },
    { id: 'A', name: 'Élite', req: [['level', 35], ['won', 10], ['regions', 3], ['blasones', 30]] },
    { id: 'S', name: 'Leyenda', req: [['level', 50], ['rey', 1]] }
  ];
  var REQ_TEXT = { level: 'Nivel', won: 'Generales vencidos', days: 'Días con misiones', sessions: 'Expediciones de enfoque',
    attrsum: 'Puntos de atributos en total', regions: 'Regiones liberadas', attrs25: 'Atributos con 25 puntos', blasones: 'Blasones', rey: 'Rey Demonio vencido' };

  // Semanales: se calculan con el registro diario de la semana (lunes a domingo). Nunca incluyen el Pequeño Monstruo ni el Diario.
  var WEEKLY = [
    { id: 'dias3', text: 'Cumple misiones en 3 días distintos', k: 'days', n: 3 },
    { id: 'exp2', text: 'Completa 2 expediciones de enfoque', k: 's', n: 2 },
    { id: 'min60', text: 'Suma 60 minutos de enfoque', k: 'm', n: 60 },
    { id: 'cuerpo2', text: 'Cumple 2 misiones de Cuerpo', k: 'qa.cuerpo', n: 2 },
    { id: 'vin2', text: 'Cumple 2 misiones de Vínculos', k: 'qa.vinculos', n: 2 },
    { id: 'calma2', text: 'Cumple 2 misiones de Calma', k: 'qa.calma', n: 2 },
    { id: 'rest1', text: 'Termina un descanso completo en el campamento', k: 'r', n: 1 },
    { id: 'late1', text: 'Haz una misión o expedición después de las 18:00', k: 'late', n: 1 }
  ];
  var WEEKLY_XP = 25, WEEKLY_BONUS = 50;

  // Especiales: tramos acumulados sobre los puntos de cada atributo; sin plazo.
  var SPECIAL_TIERS = [5, 15, 30, 50, 80], SPECIAL_XP = 40;

  var NPC = {
    pip: { name: 'Pip', role: 'Recepcionista', color: '#FFB45C' },
    garrick: { name: 'Garrick', role: 'Encargado del tablero', color: '#FFD166' },
    vell: { name: 'Vell', role: 'Archivista', color: '#D8B4FF' },
    aldara: { name: 'Aldara', role: 'Maestra del Gremio', color: '#7CF0C8' }
  };

  var DATA = { REGIONS: REGIONS, BOSSES: BOSSES, REY: REY, RANKS: RANKS, REQ_TEXT: REQ_TEXT, WEEKLY: WEEKLY, WEEKLY_XP: WEEKLY_XP,
    WEEKLY_BONUS: WEEKLY_BONUS, SPECIAL_TIERS: SPECIAL_TIERS, SPECIAL_XP: SPECIAL_XP, NPC: NPC, BOSS_XP: 60, BOSS_KM: 2 };
  if (typeof module !== 'undefined' && module.exports) module.exports = DATA; else root.KALOST_RPG_DATA = DATA;
})(this);
