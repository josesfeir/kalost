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
    trial: { c: 'gran', n: 5, go: 'hoy', text: 'La Gran Expedición: completa una misión de Foco, una de Calma, una de Cuerpo, una de Vínculos y una expedición de enfoque.' },
    reward: { xp: 200, km: 5 } };

  // Fuera de la campaña de los 13: no cuentan para generales vencidos, regiones ni el Códice.
  // kind 'jinete': el Dullahan aparece de improviso (un día cualquiera tras vencer a 8 generales) y es opcional.
  // kind 'lord': el Lord Vampiro sale tras los 12 generales y el Rey no aparece hasta vencerlo.
  // ally: las bestias despiertan de una en una tras la Coronación; al vencerlas se unen al Bestiario.
  var EXTRA = [
    { id: 'dullahan', n: 14, kind: 'jinete', region: null, where: 'El camino', scene: 'lugar-claro', name: 'El Dullahan', dungeon: 'El Camino sin Cabeza', ecos: 'Galopes',
      ann: '¡Un jinete sin cabeza cruza el camino!',
      say: '«Ya lo hiciste sin darte cuenta. ¿Para qué parar ahora?»', truth: 'Puedo frenar y elegir, aunque haya empezado en automático.', trap: 'Si ya empecé, da igual seguir.',
      story: 'Cabalga sin cabeza porque nunca se detuvo a pensar hacia dónde iba. Aparece sin avisar, como el piloto automático, y se desvanece cuando alguien frena.',
      trial: { c: 'rests', n: 3, go: 'enfoque', text: 'Termina 3 descansos completos en el campamento de Enfoque. Frenar a tiempo también es avanzar.' },
      reward: { xp: 120, km: 3 } },
    { id: 'vampiro', n: 22, kind: 'lord', region: null, where: 'La puerta de la Torre', scene: 'lugar-torre', name: 'El Lord Vampiro', dungeon: 'El Salón de la Medianoche', ecos: 'Murciélagos',
      ann: '¡El segundo al mando del Rey te corta el paso!',
      say: '«La noche ya está perdida. Mañana empiezas.»', truth: 'La noche también es mía. Un paso pequeño todavía cuenta.', trap: 'Si ya es de noche, el día no tiene arreglo.',
      story: 'Mano derecha del Rey Demonio. Mientras los doce generales te robaban el día, él se quedaba con tus noches. Guarda la última puerta antes del trono.',
      trial: { c: 'late', n: 3, go: 'hoy', text: 'Completa 3 misiones o expediciones de enfoque después de las 18:00. No hace falta que sean el mismo día.' },
      reward: { xp: 150, km: 3 } },
    { id: 'grifo', n: 15, ally: true, region: 'foco', scene: 'lugar-torre', name: 'El Grifo', dungeon: 'El Nido de las Alturas',
      say: '«Desde aquí arriba nadie se pierde. ¿Podrás seguirme con la mirada?»', truth: 'Desde las alturas, el Grifo te recuerda mirar el camino entero antes de dar el siguiente paso.',
      story: 'Guardián de las alturas del Reino del Foco. Solo confía en quien mantiene la mirada en lo que importa.',
      trial: { c: 'qfoco', n: 7, go: 'hoy', text: 'Cumple 7 misiones de Foco.' }, reward: { xp: 100, km: 2 } },
    { id: 'coloso', n: 16, ally: true, region: 'calma', scene: 'lugar-lago', name: 'El Coloso', dungeon: 'Las Marismas Hondas',
      say: '«Nada me mueve. ¿Podrás quedarte en calma conmigo?»', truth: 'El Coloso te enseña que la calma también es fuerza: lenta, pero imparable.',
      story: 'Duerme bajo el musgo de las marismas del Bosque de la Calma. Despierta con el ruido y solo se apacigua con quien sabe bajar el ritmo.',
      trial: { c: 'qcalma', n: 7, go: 'hoy', text: 'Cumple 7 misiones de Calma.' }, reward: { xp: 100, km: 2 } },
    { id: 'wyvern', n: 17, ally: true, region: 'cuerpo', scene: 'lugar-bosque', name: 'La Wyvern', dungeon: 'El Pico de las Tormentas',
      say: '«Mis alas nunca se cansan. ¿Y las tuyas?»', truth: 'La Wyvern te recuerda que el cuerpo va primero: muévelo y la mente lo sigue.',
      story: 'Vuela entre los picos nevados de las Cumbres del Cuerpo. Respeta a quien entrena, aunque sea un poco cada día.',
      trial: { c: 'qcuerpo', n: 7, go: 'hoy', text: 'Cumple 7 misiones de Cuerpo.' }, reward: { xp: 100, km: 2 } },
    { id: 'oso', n: 18, ally: true, region: 'vinculos', scene: 'lugar-aldea', name: 'El Oso Colosal', dungeon: 'La Cueva del Guardián',
      say: '«Protejo a los míos. ¿Quiénes son los tuyos?»', truth: 'El Oso Colosal protege lo que construiste: nadie sana solo, y tú tampoco tienes que hacerlo.',
      story: 'Guarda la entrada de la Ciudad de los Vínculos. Solo baja la guardia ante quien cuida de los demás.',
      trial: { c: 'qvinculos', n: 7, go: 'hoy', text: 'Cumple 7 misiones de Vínculos.' }, reward: { xp: 100, km: 2 } },
    { id: 'sleipnir', n: 19, ally: true, region: null, where: 'Los caminos de Magnar', scene: 'lugar-puente', name: 'Sleipnir', dungeon: 'Los Establos del Viento',
      say: '«Ocho patas y ningún descanso. ¿Me alcanzas?»', truth: 'Sleipnir te lleva lejos, pero a su ritmo: una expedición cada vez.',
      story: 'El corcel de ocho patas recorre todos los caminos de Magnar. Solo deja que lo monte quien sabe sostener el enfoque.',
      trial: { c: 'sessions', n: 5, go: 'enfoque', text: 'Completa 5 expediciones de enfoque.' }, reward: { xp: 100, km: 2 } },
    { id: 'kitsune', n: 21, ally: true, region: null, where: 'El claro de los espejismos', scene: 'lugar-claro', name: 'El Kitsune', dungeon: 'El Santuario de las Nueve Colas',
      say: '«Nueve colas, nueve caminos. ¿Seguro que no los quieres todos?»', truth: 'El Kitsune te recuerda que no hace falta seguir todos los caminos: elige pocos y termínalos.',
      story: 'Zorro de nueve colas que llena el claro de espejismos brillantes. Solo se inclina ante quien elige poco y lo termina.',
      trial: { c: 'calmday', n: 3, go: 'hoy', text: 'Ten 3 días con 3 misiones o menos en Hoy y cúmplelas todas. No hace falta que sean seguidos.' }, reward: { xp: 100, km: 2 } },
    { id: 'kirin', n: 23, ally: true, region: null, where: 'La pradera sin huellas', scene: 'lugar-bosque', name: 'El Kirin', dungeon: 'El Jardín del Amanecer',
      say: '«Camino sin aplastar la hierba. ¿Sabes ir así de suave contigo?»', truth: 'El Kirin te recuerda que ir suave también es avanzar.',
      story: 'Dicen que solo aparece donde alguien se trata con amabilidad. Sus llamas no queman: dan calor.',
      trial: { c: 'rests', n: 5, go: 'enfoque', text: 'Termina 5 descansos completos de 5 minutos en Enfoque, sin saltarlos.' }, reward: { xp: 100, km: 2 } },
    { id: 'manticora', n: 24, ally: true, region: null, where: 'El paso de los rugidos', scene: 'lugar-puente', name: 'La Mantícora', dungeon: 'El Desfiladero del Aguijón',
      say: '«Rugiré hasta que te distraigas. ¿Cuánto aguantas?»', truth: 'La Mantícora te enseña que puedes seguir, aunque algo ruja alrededor.',
      story: 'Guarda un desfiladero donde todo hace ruido. Respeta a quien la oye rugir y sigue con lo suyo.',
      trial: { c: 's25', n: 5, go: 'enfoque', text: 'Completa 5 expediciones de enfoque de 25 minutos o más.' }, reward: { xp: 100, km: 2 } },
    { id: 'fenrir', n: 20, ally: true, region: null, where: 'Las ruinas del lobo', scene: 'lugar-torre', name: 'Fenrir', dungeon: 'Las Ruinas Encadenadas',
      say: '«Mis cadenas no me sujetan a mí. Te sujetan a ti.»', truth: 'El lobo que antes te cazaba ahora cuida tu puerta.',
      story: 'El hambre más antigua del monstruo, encadenada bajo las ruinas. Despierta cuando las demás bestias ya caminan a tu lado.',
      trial: { c: 'gran', n: 5, go: 'hoy', text: 'La gran prueba: completa una misión de Foco, una de Calma, una de Cuerpo, una de Vínculos y una expedición de enfoque.' },
      reward: { xp: 200, km: 3 } }
  ];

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

  // La Forja de Brann: el mithril se gana entrenando en mazmorras vencidas. Las piezas son solo adorno de la bestia que acompaña.
  // Cada id es también su fila en la hoja 'mithril'.
  var FORGE = [
    { id: 'collar', name: 'Collar de mithril', cost: 3 },
    { id: 'alforjas', name: 'Alforjas de mithril', cost: 5 },
    { id: 'corona', name: 'Corona de mithril', cost: 10 }
  ];

  var DATA = { REGIONS: REGIONS, BOSSES: BOSSES, REY: REY, EXTRA: EXTRA, RANKS: RANKS, REQ_TEXT: REQ_TEXT, WEEKLY: WEEKLY, WEEKLY_XP: WEEKLY_XP,
    WEEKLY_BONUS: WEEKLY_BONUS, SPECIAL_TIERS: SPECIAL_TIERS, SPECIAL_XP: SPECIAL_XP, NPC: NPC, FORGE: FORGE, BOSS_XP: 60, BOSS_KM: 2 };
  if (typeof module !== 'undefined' && module.exports) module.exports = DATA; else root.KALOST_RPG_DATA = DATA;
})(this);
