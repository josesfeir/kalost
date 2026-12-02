// Genera docs/expansion/04-prompts-spritesheets.md: un prompt completo por hoja, con las mismas reglas en todos.
const fs = require('fs');
const out = process.argv[2];

const PAL = 'Paleta nocturna de Kalost: #14122B, #221E4A, #2F2A68, #6E4BD8, #7CF0C8, #FFD166, #FFB45C, #D8B4FF, #F1EEFF';
const STYLE = acc => `ESTILO: pixel art 2D de videojuego RPG isekai, limpio y muy legible, el mismo de las imágenes adjuntas. Contorno oscuro casi negro violáceo de unos 2 px alrededor de toda la figura. Luz cálida dorada desde arriba a la izquierda y sombras violeta. ${PAL}${acc ? `, con ${acc} como color de acento` : ''}. Colores planos con 2–3 tonos de sombreado por material, sin degradados suaves, sin texturas realistas, sin aspecto de pintura ni de render 3D.`;
const GRID = `FORMATO: UNA sola imagen cuadrada 1:1 con exactamente 4 columnas × 4 filas = 16 celdas cuadradas del mismo tamaño. Cada FILA es una animación de 4 fotogramas que se lee de izquierda a derecha. No dibujes líneas, marcos, separadores, números, títulos ni texto entre las celdas: la cuadrícula es invisible.`;
const BG = `FONDO: transparente real (PNG con canal alfa). Si no puedes generar transparencia real, usa un fondo liso de un único color verde puro #00FF00 en toda la imagen, sin degradados, sin sombras y sin tablero de cuadros.`;
const NEG = extra => `PROHIBIDO: texto, letras, números, firmas o marcas de agua; tablero de cuadros dibujado; halo blanco o de color alrededor de la figura; bruma, humo o brillo semitransparente que se salga de la silueta; sombra en el suelo mayor que una pequeña sombra de contacto; fondos decorativos o paisaje${extra ? '; ' + extra : ''}; cambiar el diseño, los colores o las proporciones entre fotogramas; elementos que toquen o crucen el borde de su celda.`;
const CONS_CHAR = `CONSISTENCIA: en las 16 celdas aparece el mismo personaje con el mismo diseño, el mismo tamaño y la misma escala. Los pies o la base quedan siempre sobre la misma línea horizontal, a la misma altura dentro de cada celda, y el personaje está centrado. El personaje ocupa como máximo el 78 % del alto y del ancho de la celda y deja margen libre en los cuatro lados; armas, capas, colas, efectos y chispas también quedan dentro de ese margen.`;
const CONS_PLACE = `CONSISTENCIA: en las 16 celdas aparece el mismo diorama con la misma forma, el mismo tamaño y la misma posición: la losa de la base siempre en el mismo sitio. El diorama ocupa como máximo el 80 % de la celda y deja margen libre en los cuatro lados; la niebla, la luz y las partículas también quedan dentro de la celda.`;

let n = 0;
const sections = [];
function sheet(o) {
  n++;
  const txt = [
    `Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: ${o.title}.`,
    o.ref,
    `DESCRIPCIÓN: ${o.desc}`,
    STYLE(o.acc),
    GRID,
    `FILAS (de arriba abajo, 4 fotogramas cada una, de izquierda a derecha):\n${o.rows.map((r, i) => `${i + 1}. ${r}`).join('\n')}`,
    o.cons,
    BG,
    NEG(o.neg),
  ].filter(Boolean).join('\n\n');
  return `### ${n}. ${o.title}\n\n` +
    `| Dato | Valor |\n|---|---|\n` +
    `| Archivo para guardar | \`${o.file}.webp\` |\n` +
    `| Adjuntar | ${o.attach} |\n` +
    `| Hoja | 1:1, 4 × 4 = 16 fotogramas (≈ 313 px por celda en bruto) |\n` +
    `| Celda final tras recorte | ${o.cell} |\n` +
    `| Animaciones | ${o.anims} |\n` +
    `| Dirección | ${o.dir} |\n` +
    `| Exportación | WebP original → recorte y WebP final (calidad ${o.q || '0.92'}) en \`${o.out}\` |\n\n` +
    '```text\n' + txt + '\n```\n';
}

// ---------- Generales ----------
const REF_BOSS = 'REFERENCIAS ADJUNTAS: úsalas solo para copiar el estilo, la escala y el contorno; no copies sus diseños. Si se adjunta otra hoja de general ya terminada, el nuevo general debe medir y verse como de la misma familia.';
const BOSSES = [
  ['susurrador', 'El Susurrador', 'Bosque de la Calma', 'turquesa #7CF0C8 y lila #D8B4FF',
    'Espíritu encapuchado, alto y delgado, flotando a ras de suelo. Túnica lila desgastada que termina en jirones sólidos (no humo). En vez de cara, una máscara pálida con solo una boca sonriente cosida. Dedos muy largos y finos. Cuelga de su cinturón un pequeño reloj de arena cuya arena SUBE. Lleva bordado en el pecho el sello del Rey Demonio: un ojo dorado.',
    'murmura: se inclina hacia delante, acerca la mano a la boca y de ella sale una pequeña cinta lila de palabras sin letras que se queda dentro de la celda'],
  ['hipnotizador', 'El Hipnotizador', 'Reino del Foco', 'ámbar #FFD166',
    'Mago de feria alto y delgado, sonrisa amplia. Sombrero de copa morado con una espiral dorada, monóculo con espiral girando sobre un ojo magenta. Capa de terciopelo violeta con espirales ámbar. En una mano balancea un reloj de bolsillo dorado como péndulo. Broche con el sello del Rey Demonio (un ojo dorado).',
    'hipnotiza: balancea el péndulo de lado a lado y de él salen anillos en espiral ámbar que crecen y se desvanecen dentro de la celda'],
  ['devorador', 'El Devorador de Recompensas', 'Cumbres del Cuerpo', 'brasa #FFB45C',
    'Cofre mímico grande y gordo de madera oscura con herrajes dorados, sobre dos patas cortas. La tapa es una boca con dientes hechos de monedas de oro y una lengua larga violeta. Encima lleva una corona hecha de cajas de regalo con lazos. Dos ojos magenta brillan en la ranura de la cerradura. El cierre tiene la forma del sello del Rey Demonio (un ojo dorado).',
    'tienta: abre la tapa de golpe, saca la lengua y escupe tres monedas y un caramelo que caen y rebotan dentro de la celda'],
  ['eterno', 'El Eterno', 'Ciudad de los Vínculos', 'rosa #FF6FD2',
    'Serpiente uróboros enroscada en círculo vertical mordiéndose la cola, de escamas violeta oscuro con reflejos rosa. Varios ojos magenta pequeños a lo largo del anillo. Una cadena de hierro rota atraviesa el círculo. En su frente, el sello del Rey Demonio (un ojo dorado).',
    'atrapa: el anillo gira y se aprieta, y la cadena se tensa con un destello rosa'],
  ['manana', 'El Señor del Mañana', 'Reino del Foco', 'ámbar #FFD166',
    'Aristócrata elegante y delgado cuya cabeza es un reloj de bronce redondo con las agujas a un minuto de la medianoche; dos ojos magenta brillan detrás de la esfera. Capa larga hecha de hojas de calendario superpuestas (sin números ni letras legibles), guantes blancos, bastón con un reloj de arena en la punta. Sello del Rey Demonio (un ojo dorado) en el pecho.',
    'pospone: hace una reverencia, levanta el bastón y una hoja de calendario en blanco sale volando y gira dentro de la celda'],
  ['perfeccionista', 'El Perfeccionista', 'Reino del Foco', 'ámbar #FFD166 y blanco mármol #F1EEFF',
    'Caballero-estatua de mármol blanco con vetas doradas. Máscara de porcelana con una grieta fina y ojos magenta. Empuña una regla larga de oro como espada y lleva un cincel enorme en la otra mano. Hombreras talladas como molduras. Sello del Rey Demonio (un ojo dorado) grabado en el peto.',
    'corrige: alza la regla y lanza un tajo recto que deja una línea dorada de medición dentro de la celda'],
  ['espectro', 'El Espectro de la Desesperanza', 'Bosque de la Calma', 'turquesa #7CF0C8 apagado y gris azulado',
    'Fantasma con forma de nube de lluvia gris azulada, con brazos largos de niebla sólida (con contorno). Sus ojos son dos gotas de agua magenta. En el centro del pecho, dentro de una jaula de nubes, brilla un pequeño sol poniente naranja. El sello del Rey Demonio (un ojo dorado) flota en su frente.',
    'apaga: se encoge, deja caer una cortina corta de lluvia gris y el sol de su pecho se oscurece un momento'],
  ['hidra', 'La Hidra del Exceso', 'Bosque de la Calma', 'lila #D8B4FF y turquesa #7CF0C8',
    'Hidra de cinco cabezas sobre un cuerpo compacto de escamas lila y vientre turquesa. Cada cabeza muerde un pergamino de tareas enrollado (sin texto legible). Ojos magenta. En el pecho, el sello del Rey Demonio (un ojo dorado).',
    'abruma: las cinco cabezas se lanzan hacia delante a la vez y los pergaminos se despliegan un poco, siempre dentro de la celda'],
  ['carcelero', 'El Carcelero', 'Cumbres del Cuerpo', 'brasa #FFB45C y hierro',
    'Carcelero enorme y robusto. Su torso es una jaula de hierro con un pequeño reloj encerrado dentro. Un llavero gigante de llaves que en lugar de cabezas tienen relojes cuelga de su cinto, y cadenas cortas rodean sus brazos. Casco de hierro con dos ojos magenta. El sello del Rey Demonio (un ojo dorado) está remachado en el cinturón.',
    'encierra: golpea el suelo con el llavero y unas cadenas cortas salen disparadas y se cruzan delante de él dentro de la celda'],
  ['titan', 'El Titán de la Inercia', 'Cumbres del Cuerpo', 'brasa #FFB45C y musgo verde',
    'Gólem de roca enorme y redondeado, sentado y medio hundido en una roca con forma de sillón. Cubierto de musgo verde y pequeñas flores. Párpados de piedra pesados, casi cerrados, con ojos magenta tenues. Una runa con el sello del Rey Demonio (un ojo dorado) brilla en su pecho.',
    'pesa: bosteza enorme y suelta una ola de aire pesado (anillos de polvo marrón con contorno) que se queda dentro de la celda'],
  ['cuervo', 'El Cuervo de la Comparación', 'Ciudad de los Vínculos', 'rosa #FF6FD2',
    'Cuervo gigante posado, de plumas negras violáceas. Algunas plumas de las alas son esquirlas de espejo que reflejan siluetas pequeñas de otros viajeros (solo siluetas, sin caras). Ojos magenta. Collar con el sello del Rey Demonio (un ojo dorado).',
    'compara: abre las alas de golpe y las plumas-espejo destellan en rosa'],
  ['espejo', 'El Espejo', 'Ciudad de los Vínculos', 'rosa #FF6FD2 y plata',
    'Espejo vivo de cuerpo entero con un marco de espinas oscuras y dos patas de garra. En el cristal se ve una silueta gris y congelada de un joven aventurero (sin rasgos detallados). Encima del marco, el sello del Rey Demonio (un ojo dorado) con un ojo magenta abierto.',
    'refleja: el cristal se ilumina y la silueta gris se estira hacia fuera como un reflejo, sin salir de la celda'],
];
const bossSecs = BOSSES.map(([id, name, region, acc, desc, attack], i) => sheet({
  title: `General ${i + 1}: ${name} (${region})`,
  file: `jefe-${id}`, out: `public/assets/bosses/${id}/jefe-${id}.webp`,
  attach: i === 0 ? '`design/sprites-src/rey-demonio.webp` y `design/sprites-src/kalost-6.webp`' : '`design/sprites-src/rey-demonio.webp`, `design/sprites-src/kalost-6.webp` y la hoja de `jefe-susurrador.webp` ya terminada (para la escala)',
  cell: '≈ 220 px de alto', anims: 'idle (bucle), ataque (una vez), golpe (una vez), derrota (una vez, se queda en el último fotograma)',
  dir: 'Cuerpo en 3/4 mirando hacia la izquierda (hacia donde está Kalost); igual en las 16 celdas',
  acc, ref: REF_BOSS, desc,
  rows: [
    'IDLE: respira despacio; el cuerpo sube y baja 1–2 px y el aura violeta ondula. El fotograma 4 enlaza con el 1.',
    `ATAQUE, ${attack}.`,
    'GOLPE: recibe un destello de luz turquesa #7CF0C8; retrocede, se encoge con los ojos entrecerrados y en el fotograma 4 vuelve a la postura del idle.',
    'DERROTA: se desarma en partículas cuadradas de luz turquesa y lila que suben; fotograma 1 con grietas de luz, 2 medio deshecho, 3 casi desaparecido, 4 solo unas pocas chispas sobre la línea del suelo.',
  ],
  cons: CONS_CHAR, neg: 'sangre, heridas o violencia gráfica; armas modernas; teléfonos o pantallas',
}));

// ---------- Ecos ----------
const ECOS = [
  ['susurrador', 'Murmullos', 'turquesa #7CF0C8 y lila #D8B4FF', 'Polilla pequeña hecha de niebla sólida lila con contorno, alas con un ojito magenta dibujado en cada una.'],
  ['hipnotizador', 'Destellos', 'ámbar #FFD166', 'Orbe flotante del tamaño de un puño, con una espiral ámbar que gira en su interior y una pequeña cola de chispas.'],
  ['devorador', 'Golosos', 'brasa #FFB45C', 'Diablillo de caramelo redondo y brillante, con cuernitos de azúcar, envoltorio retorcido como cola y sonrisa glotona.'],
  ['eterno', 'Eslabones', 'rosa #FF6FD2', 'Eslabón de cadena vivo con dos ojitos magenta, que se mueve enroscándose como un gusano.'],
  ['manana', 'Postergadores', 'ámbar #FFD166', 'Caracol lento y somnoliento cuya concha es un pequeño calendario enrollado (sin números).'],
  ['perfeccionista', 'Borradores', 'blanco #F1EEFF y ámbar #FFD166', 'Golem pequeño hecho de una hoja de papel arrugada, con un lápiz por brazo y cara de disgusto.'],
  ['espectro', 'Gotas grises', 'gris azulado', 'Gota de lluvia gris azulada con cara triste, que deja un pequeño charco al rebotar.'],
  ['hidra', 'Cabecitas', 'lila #D8B4FF', 'Cría de hidra de dos cabezas diminutas, cada una con un pergamino pequeño en la boca.'],
  ['carcelero', 'Grilletes vivientes', 'hierro y brasa #FFB45C', 'Grillete de hierro con un candado como cara, que salta sobre su cadena corta.'],
  ['titan', 'Piedras somnolientas', 'piedra y musgo verde', 'Piedra redonda con musgo, párpados pesados y una burbuja de sueño (sin letras).'],
  ['cuervo', 'Ojos ajenos', 'rosa #FF6FD2', 'Cuervito negro con una esquirla de espejo en el pecho que destella.'],
  ['espejo', 'Reflejos', 'plata y rosa #FF6FD2', 'Fragmento de espejo flotante con forma de rombo y un ojo magenta dibujado en el reflejo.'],
];
const ecoSecs = ECOS.map(([id, name, acc, desc]) => sheet({
  title: `Ecos de ${BOSSES.find(b => b[0] === id)[1]}: ${name}`,
  file: `eco-${id}`, out: `public/assets/bosses/${id}/eco-${id}.webp`,
  attach: `la hoja terminada \`jefe-${id}.webp\` y \`design/sprites-src/pequeno-monstruo.webp\` (para la escala de criatura pequeña)`,
  cell: '≈ 120 px de alto', anims: 'idle (bucle), acercarse (bucle), golpe (una vez), disolverse (una vez)',
  dir: 'De frente, ligeramente en 3/4 hacia la izquierda',
  acc, ref: 'REFERENCIAS ADJUNTAS: el general al que sirve esta criatura y una criatura pequeña ya existente; copia su estilo, su contorno y su paleta. Esta criatura es mucho más pequeña y menos amenazante que su general: un esbirro casi simpático.',
  desc: `${desc} Es un "eco" menor de la mentira de su general.`,
  rows: [
    'IDLE: flota o se balancea en su sitio, 1–2 px arriba y abajo.',
    'ACERCARSE: se inclina hacia la izquierda y vuelve, como si susurrara; el fotograma 4 enlaza con el 1.',
    'GOLPE: un destello turquesa #7CF0C8 lo aplasta un poco y rebota a su forma.',
    'DISOLVERSE: se deshace en 3 pasos en partículas cuadradas de luz turquesa; el fotograma 4 solo tiene 2–3 chispas.',
  ],
  cons: CONS_CHAR.replace('78 %', '55 %'), neg: 'sangre o violencia gráfica',
}));

// ---------- Mazmorras ----------
const REF_PLACE = 'REFERENCIAS ADJUNTAS: dos lugares de Magnar ya existentes. Copia exactamente su formato: un diorama isométrico pequeño que flota sobre una losa de piedra gruesa, con el mismo ángulo, contorno y tamaño.';
const DUNG = [
  ['susurrador', 'La Gruta de los Murmullos', 'turquesa #7CF0C8 y lila #D8B4FF', 'Entrada de una gruta de roca violeta entre raíces de árbol, con helechos y pequeños hongos turquesa luminosos. Sobre la entrada, el sello del Rey Demonio (un ojo dorado) tallado en la roca.'],
  ['hipnotizador', 'El Teatro de las Espirales', 'ámbar #FFD166', 'Pequeño teatro de piedra con telón violeta y focos de linterna ámbar; espirales doradas pintadas en el arco del escenario, con el sello del ojo en la cima.'],
  ['devorador', 'La Despensa Sin Fondo', 'brasa #FFB45C', 'Despensa de piedra excavada en la montaña, con barriles, sacos, montones de monedas y cajas de regalo; una gran puerta redonda con el sello del ojo.'],
  ['eterno', 'El Círculo Sin Salida', 'rosa #FF6FD2', 'Plaza circular de adoquines rodeada por un muro en anillo sin puertas, con una cadena gigante enroscada alrededor y el sello del ojo en el centro del suelo.'],
  ['manana', 'El Palacio del Reloj Parado', 'ámbar #FFD166', 'Pequeño palacio con una torre de reloj grande en el centro, con las agujas paradas a un minuto de la medianoche; hojas de calendario en blanco por el suelo.'],
  ['perfeccionista', 'El Taller de las Obras Inacabadas', 'ámbar #FFD166 y mármol', 'Taller de escultor al aire libre lleno de estatuas de mármol a medio terminar, andamios y cinceles; una gran estatua sin cabeza en el centro.'],
  ['espectro', 'El Pantano del Ocaso', 'turquesa apagado y naranja', 'Pantano gris con árboles muertos, charcos y una nube de lluvia baja; detrás, un sol poniente naranja medio tapado.'],
  ['hidra', 'El Lago de las Mil Tareas', 'lila #D8B4FF y turquesa #7CF0C8', 'Pequeño lago oscuro con montones de pergaminos flotando y un islote rocoso en el centro con el sello del ojo.'],
  ['carcelero', 'La Prisión de las Horas', 'hierro y brasa #FFB45C', 'Prisión de piedra en un risco nevado, con celdas de barrotes que guardan relojes de arena; antorchas y cadenas.'],
  ['titan', 'La Cantera Dormida', 'piedra y musgo verde', 'Cantera de piedra con bloques a medio cortar, herramientas abandonadas cubiertas de musgo y un gran asiento de roca vacío.'],
  ['cuervo', 'La Torre de los Espejos Ajenos', 'rosa #FF6FD2', 'Torre fina y alta de piedra con ventanas de espejo que reflejan siluetas; nido de ramas negras en la cima.'],
  ['espejo', 'La Sala del Reflejo', 'rosa #FF6FD2 y plata', 'Salón pequeño de mármol oscuro con un único espejo grande de marco de espinas al fondo y suelo pulido que refleja.'],
];
const dungSecs = DUNG.map(([id, name, acc, desc]) => sheet({
  title: `Mazmorra: ${name}`,
  file: `mazmorra-${id}`, out: `public/assets/bosses/${id}/mazmorra-${id}.webp`, q: '0.85',
  attach: '`design/sprites-src/lugar-1-claro.webp` y `design/sprites-src/lugar-6-torre.webp`',
  cell: '≈ 160 px de alto', anims: 'sellada, abierta, presencia (bucles) y liberada (bucle)',
  dir: 'Vista isométrica, la misma de los lugares de Magnar',
  acc, ref: REF_PLACE, desc,
  rows: [
    'SELLADA: colores apagados y desaturados, niebla violeta sólida (con contorno) cubriendo la entrada, el sello del ojo brilla tenue; solo la niebla se mueve un poco.',
    'ABIERTA: colores normales, la entrada iluminada, pequeñas animaciones de ambiente (antorchas, agua, hojas) en bucle.',
    'PRESENCIA: como ABIERTA pero con dos ojos magenta que parpadean en la oscuridad de la entrada y un aura violeta que late.',
    'LIBERADA: luz turquesa #7CF0C8 y dorada, colores vivos, el sello del ojo roto y apagado, chispas sólidas que suben en bucle.',
  ],
  cons: CONS_PLACE, neg: 'personajes, criaturas o el general (solo sus ojos en la fila 3)',
}));

// ---------- Regiones ----------
const REGS = [
  ['foco', 'Reino del Foco', 'ámbar #FFD166', 'Ciudad-academia dorada sobre una colina, con torres de observatorio con cúpulas, faroles ámbar y un gran telescopio.'],
  ['calma', 'Bosque de la Calma', 'turquesa #7CF0C8 y lila #D8B4FF', 'Bosque de árboles turquesa y lila alrededor de un pequeño lago quieto, con luciérnagas y una cabaña de ermitaña.'],
  ['cuerpo', 'Cumbres del Cuerpo', 'brasa #FFB45C', 'Picos nevados con una forja encendida en la ladera, un puente colgante y una cascada.'],
  ['vinculos', 'Ciudad de los Vínculos', 'rosa #FF6FD2', 'Ciudad pequeña de tejados violeta alrededor de una plaza con fuente, unida por puentes y guirnaldas de faroles rosas.'],
];
const regSecs = REGS.map(([id, name, acc, desc]) => sheet({
  title: `Región: ${name}`,
  file: `region-${id}`, out: `public/assets/environments/regions/region-${id}.webp`, q: '0.85',
  attach: '`design/sprites-src/lugar-2-aldea.webp` y `design/sprites-src/lugar-6-torre.webp`',
  cell: '≈ 160 px de alto', anims: 'bloqueada, ambiente, desbloqueo (una vez), liberada',
  dir: 'Vista isométrica, la misma de los lugares de Magnar',
  acc, ref: REF_PLACE + ' Esta región es un poco más grande y rica en detalles que un lugar normal, pero cabe en la misma celda.', desc,
  rows: [
    'BLOQUEADA: cubierta por niebla violeta sólida con contorno, colores apagados; la niebla se mueve despacio.',
    'AMBIENTE: colores normales con animaciones suaves de ambiente en bucle (faroles, agua, humo de chimenea con contorno).',
    'DESBLOQUEO: la niebla se abre del centro hacia fuera en 4 pasos hasta mostrar la región completa.',
    'LIBERADA: como AMBIENTE, con una luz turquesa y dorada más intensa y chispas sólidas que suben.',
  ],
  cons: CONS_PLACE, neg: 'personajes',
}));

// ---------- Rey final y fortaleza ----------
const finalSecs = [
  sheet({
    title: 'El Rey Demonio, forma final (de pie)', file: 'rey-final', out: 'public/assets/characters/rey-demonio/anim/rey-final.webp',
    attach: '`design/sprites-src/rey-demonio.webp` (obligatorio) y `design/sprites-src/kalost-6.webp`',
    cell: '≈ 220 px de alto', anims: 'idle, ataque, golpe, derrota', dir: 'De frente, ligeramente en 3/4 hacia la izquierda',
    acc: 'magenta y violeta #6E4BD8 con oro #FFD166',
    ref: 'REFERENCIA ADJUNTA OBLIGATORIA: el Rey Demonio sentado en su trono. Es EXACTAMENTE el mismo personaje (misma corona dorada, mismos cuernos, misma cara en sombra con ojos magenta, misma capa violeta con detalles dorados y la gema del pecho), ahora DE PIE y sin trono, con un cetro coronado por el ojo dorado.',
    desc: 'El Rey Demonio de pie, alto e imponente, en su forma final. Detrás de él flotan en círculo doce pequeñas llamas violeta apagadas (las de sus generales vencidos), dentro de la celda.',
    rows: [
      'IDLE: respira, la capa ondea, los ojos laten.',
      'ATAQUE: levanta el cetro y lanza una niebla violeta sólida en espiral que se queda dentro de la celda.',
      'GOLPE: recibe luz turquesa #7CF0C8, se tapa la cara con el brazo y vuelve.',
      'DERROTA: se desarma en niebla violeta que se aclara a luz turquesa; queda solo la corona dorada cayendo y, en el fotograma 4, la corona en el suelo con unas chispas.',
    ],
    cons: CONS_CHAR, neg: 'trono; sangre o violencia gráfica',
  }),
  sheet({
    title: 'La Fortaleza del Velo', file: 'fortaleza', out: 'public/assets/environments/regions/fortaleza.webp', q: '0.85',
    attach: '`design/sprites-src/lugar-6-torre.webp` y `design/sprites-src/rey-demonio.webp`',
    cell: '≈ 160 px de alto', anims: 'sellada, abierta, presencia, liberada', dir: 'Vista isométrica, la misma de los lugares de Magnar',
    acc: 'violeta #6E4BD8 y magenta', ref: REF_PLACE,
    desc: 'Fortaleza oscura de piedra violeta sobre un risco, con torres puntiagudas, el estandarte del ojo dorado y un velo de niebla violeta sólida alrededor.',
    rows: [
      'SELLADA: rodeada de un velo violeta denso que se mueve despacio; ventanas apagadas.',
      'ABIERTA: el velo se ha retirado a la base; las ventanas brillan en magenta.',
      'PRESENCIA: dos grandes ojos magenta laten sobre la puerta y el estandarte ondea.',
      'LIBERADA: el velo desaparece, la luz turquesa y dorada baña la fortaleza, el estandarte cae y salen chispas.',
    ],
    cons: CONS_PLACE, neg: 'personajes',
  }),
];

// ---------- Guardianes, objetos, efectos ----------
const extraSecs = [
  sheet({
    title: 'Guardianes de las regiones (NPC)', file: 'guardianes', out: 'public/assets/characters/guardianes/guardianes.webp',
    attach: '`design/sprites-src/lumen.webp` y `design/sprites-src/kalost-1.webp`', cell: '≈ 220 px de alto',
    anims: 'una fila por personaje: 2 fotogramas de reposo + 2 hablando, en bucle', dir: 'En 3/4 mirando hacia la derecha (hacia el usuario y Kalost)',
    ref: 'REFERENCIAS ADJUNTAS: Lumen y Kalost. Los guardianes son humanos amables del mismo mundo, con las mismas proporciones, contorno y estilo que Kalost.',
    desc: 'Cuatro personajes distintos, uno por fila, cada uno de cuerpo entero. Son guías amables, nunca amenazantes.',
    rows: [
      'ORIN, EL CARTÓGRAFO (Reino del Foco): anciano delgado con barba gris corta, anteojos redondos, túnica azul noche con bordes ámbar #FFD166, un mapa enrollado bajo el brazo. Fotogramas 1–2 reposo, 3–4 habla con la mano abierta.',
      'SAEL, LA ERMITAÑA DEL LAGO (Bosque de la Calma): mujer de mediana edad, cabello largo plateado con hojas, capa turquesa #7CF0C8, bastón de madera con una luciérnaga en la punta. 1–2 reposo, 3–4 habla.',
      'BRANN, EL HERRERO (Cumbres del Cuerpo): hombre fuerte de barba pelirroja, delantal de cuero, brazos con hollín, martillo al hombro, detalles brasa #FFB45C. 1–2 reposo, 3–4 habla.',
      'MIRA, LA POSADERA (Ciudad de los Vínculos): mujer joven y sonriente, delantal rosa #FF6FD2, pañuelo en la cabeza, sostiene un farol. 1–2 reposo, 3–4 habla.',
    ],
    cons: CONS_CHAR.replace('el mismo personaje con el mismo diseño', 'en cada fila el mismo personaje con el mismo diseño; todos los personajes con la misma altura'),
    neg: 'más de un personaje por celda',
  }),
  sheet({
    title: 'Objetos interactivos y coleccionables', file: 'objetos-rpg', out: 'public/assets/objects/rpg/objetos-rpg.webp',
    attach: '`design/sprites-src/escudo-1-camino.webp` y `design/sprites-src/campamento.webp`', cell: '≈ 160 px de alto',
    anims: 'una fila por objeto, cada una se reproduce una vez', dir: 'De frente, ligeramente desde arriba',
    acc: 'oro #FFD166 y turquesa #7CF0C8',
    ref: 'REFERENCIAS ADJUNTAS: copia su estilo, su contorno y su paleta.',
    desc: 'Cuatro objetos distintos, uno por fila, centrados en su celda.',
    rows: [
      'CÓDICE DE LAS VERDADES: libro grueso de tapas violeta con esquinas doradas y el dibujo de una llama turquesa. 1 cerrado, 2 se abre, 3 abierto con páginas en blanco, 4 abierto con una luz turquesa que sale de las páginas.',
      'PORTAL DE MAZMORRA: arco de piedra con una puerta sellada por el ojo dorado del Rey. 1 cerrado, 2 grietas de luz, 3 la puerta se abre, 4 abierto con luz dorada dentro.',
      'COFRE DE RECOMPENSA: cofre pequeño de madera con herrajes dorados (no es un monstruo, no tiene cara). 1 cerrado, 2 la tapa se levanta, 3 abierto con luz, 4 abierto con 3 monedas y chispas.',
      'SELLO DEL REY: medallón violeta con el ojo dorado. 1 entero, 2 agrietado, 3 se parte en dos, 4 los trozos se deshacen en chispas turquesa.',
    ],
    cons: CONS_PLACE.replace('el mismo diorama con la misma forma', 'en cada fila el mismo objeto con la misma forma').replace('la losa de la base siempre en el mismo sitio', 'centrado y apoyado en la misma línea').replace('El diorama', 'El objeto'),
    neg: 'personajes',
  }),
  sheet({
    title: 'Efectos visuales de combate y recompensa', file: 'fx-rpg', out: 'public/assets/fx/fx-rpg.webp',
    attach: '`design/sprites-src/kalost-6.webp` (para el estilo de los destellos)', cell: '≈ 160 px de alto',
    anims: 'una fila por efecto, cada una se reproduce una vez', dir: 'Centrado; el corte de luz va de abajo a la izquierda hacia arriba a la derecha',
    acc: 'turquesa #7CF0C8, oro #FFD166 y violeta #6E4BD8',
    ref: 'REFERENCIA ADJUNTA: copia el estilo de los brillos y del contorno.',
    desc: 'Cuatro efectos aislados, sin personajes, cada uno centrado en su celda. Formas sólidas de pixel art con contorno; nada de bruma difusa.',
    rows: [
      'LUZ DE LA VERDAD: corte diagonal de luz turquesa y blanca. 1 chispa, 2 el corte cruza, 3 el corte se ensancha y suelta chispas, 4 solo quedan 3 chispas.',
      'DISIPAR LA MENTIRA: nube violeta sólida con contorno. 1 nube compacta, 2 se agrieta, 3 se rompe en jirones, 4 jirones pequeños casi desaparecidos.',
      'IMPACTO: estrella de impacto amarilla y blanca. 1 punto, 2 estrella grande, 3 estrella con anillo, 4 anillo que se desvanece.',
      'RECOMPENSA: estallido dorado. 1 brillo pequeño, 2 explosión de rayos dorados, 3 lluvia de estrellitas y monedas pequeñas, 4 pocas estrellitas.',
    ],
    cons: 'CONSISTENCIA: cada efecto está centrado en su celda, nace en el centro y ocupa como máximo el 80 % de la celda en su fotograma más grande; nada toca ni cruza el borde.',
    neg: 'personajes u objetos',
  }),
];

// ---------- Blasones ----------
const BLREF = 'REFERENCIAS ADJUNTAS: hojas de blasones ya terminadas. La silueta del escudo, su tamaño, su contorno y su acabado deben ser IDÉNTICOS a los de las referencias.';
const blRows = 'COLUMNAS (los 4 estados del mismo escudo, en este orden):\n1. Bloqueado: piedra gris violácea, apagado, con el emblema apenas tallado.\n2. Desbloqueándose: la piedra se agrieta y sale luz dorada por las grietas.\n3. Ganado: a todo color, metal pulido, emblema nítido.\n4. Brillando: idéntico al ganado, con un destello diagonal y 3 chispas pequeñas.';
const BLS = [
  ['generales-a', 'Blasones de generales A', 'borde de PLATA, fondo azul noche', ['Ahora (El Señor del Mañana): reloj de arena dorado volcado y una flecha que sale hacia delante', 'Hecho (El Perfeccionista): estatua sencilla terminada con un cincel cruzado', 'Aún queda luz (El Espectro): sol poniente naranja que asoma bajo una nube', 'Un paso a la vez (La Hidra): tres pergaminos ordenados en fila con un sello de cera']],
  ['generales-b', 'Blasones de generales B', 'borde de PLATA, fondo azul noche', ['Quince minutos (El Carcelero): llave dorada dentro de un reloj abierto', 'En marcha (El Titán): bota en marcha sobre una roca partida', 'Mi propio camino (El Cuervo): pluma única blanca sobre un sendero', 'Quien elijo ser (El Espejo): espejo partido del que sale luz turquesa']],
  ['regiones', 'Blasones de las regiones', 'borde de ORO, fondo del color de cada región', ['Reino del Foco liberado: torre de observatorio con una estrella ámbar (fondo azul noche)', 'Bosque de la Calma liberado: árbol turquesa sobre un lago (fondo lila oscuro)', 'Cumbres del Cuerpo liberadas: pico nevado con un martillo (fondo brasa oscuro)', 'Ciudad de los Vínculos liberada: dos faroles unidos por un puente (fondo rosa oscuro)']],
  ['epilogo', 'Blasones del epílogo', 'borde de ORO ornamentado con gemas, fondo púrpura real', ['Magnar liberado: el sol saliendo sobre la Fortaleza del Velo vacía', 'Códice completo: libro abierto con una llama turquesa', 'El regreso: farol encendido sobre una puerta abierta', 'Peregrino: bastón de viajero cruzado con un mapa']],
];
const blSecs = BLS.map(([id, title, frame, rows]) => {
  n++;
  const txt = [
    `Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: ${title}.`,
    BLREF, STYLE(''),
    'CUADRÍCULA: exactamente 4 columnas × 4 filas, 16 celdas cuadradas iguales, sin líneas ni marcos entre ellas. Un solo escudo heráldico de frente, centrado en cada celda, que ocupe el 75 % de la celda, siempre con el mismo tamaño, posición y silueta (escudo clásico con punta abajo y borde metálico grueso). Nada toca ni cruza el borde de su celda.',
    blRows,
    `FILAS (un escudo por fila, ${frame}):\n${rows.map((r, i) => `${i + 1}. ${r}.`).join('\n')}`,
    BG, NEG('personajes completos'),
  ].join('\n\n');
  return `### ${n}. ${title}\n\n| Dato | Valor |\n|---|---|\n| Archivo para guardar | \`blasones-${id}.webp\` |\n| Adjuntar | \`design/sprites-src/escudo-1-camino.webp\` y \`design/sprites-src/escudo-6-leyendas.webp\` |\n| Celda final tras recorte | 185 × 212 px (igual que los 24 blasones actuales) |\n| Animaciones | columnas = estados (bloqueado → rompiéndose → ganado → brillando) |\n| Exportación | WebP original → WebP final 0.9 en \`public/assets/objects/blasones/${id}.webp\` |\n\n` + '```text\n' + txt + '\n```\n';
});

// ---------- Gremio de Aventureros ----------
// Formato banner: igual que el de Hoy (1536×1024, 2×2 fotogramas que se funden).
function banner(o) {
  n++;
  const txt = [
    `Crea UNA hoja de animación en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: ${o.title}.`,
    'REFERENCIA ADJUNTA: el banner animado de Hoy, ya terminado. Copia su estilo, su luz, su paleta y su forma de animar: 4 fotogramas casi idénticos con pequeños cambios de luz y movimiento.',
    `ESCENA: ${o.desc}`,
    STYLE(o.acc).replace('alrededor de toda la figura', 'en personajes y objetos principales'),
    'FORMATO: UNA imagen horizontal 3:2 (1536 × 1024) dividida en exactamente 2 columnas × 2 filas = 4 fotogramas del mismo tamaño, sin líneas ni marcos entre ellos. Los 4 fotogramas son LA MISMA escena, con el mismo encuadre y cada objeto en la misma posición al píxel; solo cambian los detalles animados. Orden de lectura: arriba izquierda, arriba derecha, abajo izquierda, abajo derecha.',
    `QUÉ SE ANIMA (cambios sutiles entre los 4 fotogramas, en bucle): ${o.anim}`,
    'ENCUADRE: lo importante va en la franja horizontal central; la franja superior y la inferior de cada fotograma (un 12 % de cada una) pueden recortarse, así que no pongas ahí nada esencial. Deja el tercio izquierdo un poco más tranquilo y oscuro para que se lea encima un título de la app.',
    'FONDO: la escena llena todo el fotograma (aquí no hay transparencia).',
    'PROHIBIDO: texto, letras, números, carteles legibles, firmas o marcas de agua; cambiar el encuadre, la cámara, la posición de los objetos o los colores entre fotogramas; marcos o separadores entre los fotogramas; estilo de pintura, 3D o fotográfico.',
  ].join('\n\n');
  return `### ${n}. ${o.title}\n\n| Dato | Valor |\n|---|---|\n| Archivo para guardar | \`${o.file}.webp\` |\n| Adjuntar | \`design/sprites-src/banner-hoy.webp\`${o.attach ? ' y ' + o.attach : ''} |\n| Hoja | 3:2 (1536 × 1024), 2 × 2 = 4 fotogramas |\n| Fotograma final tras recorte | ≈ 764 × 393 px; se muestra a 852 px de ancho como los banners actuales, con fundido entre fotogramas |\n| Animación | Bucle de 4 fotogramas con fundido (como el banner de Hoy) |\n| Exportación | WebP original → WebP final 0.88 en \`public/img/${o.file}.webp\` (el primer fotograma también se guarda como imagen fija) |\n\n` + '```text\n' + txt + '\n```\n';
}
const GBAN = [
  ['gremio-interior', 'Interior del Gremio de Aventureros (vestíbulo)', 'ámbar #FFD166 y madera cálida',
    'El gran salón de un gremio de aventureros de fantasía, de noche: vigas de madera, una chimenea encendida a la derecha, mesas largas con jarras, estandartes violeta con el emblema del gremio (una brújula dorada sobre una espada), escalera al fondo, ventanales con la luna. Al fondo, pequeños y sin protagonismo, dos o tres aventureros sentados.',
    'fuego de la chimenea, llamas de las velas, un estandarte que ondea, humo de una jarra caliente con contorno'],
  ['gremio-recepcion', 'Recepción y mostrador del gremio', 'ámbar #FFD166',
    'Mostrador de madera pulida con una campanilla de latón, libros de registro, un tintero con pluma y una lámpara de aceite. Detrás, estanterías con pergaminos y un tablón pequeño con el emblema del gremio. El sitio del recepcionista queda vacío (el personaje se pone encima por separado).',
    'llama de la lámpara, brillo de la campanilla, una pluma que se mueve con la corriente'],
  ['gremio-tablero', 'Tablero de misiones del gremio', 'ámbar #FFD166 y rojo de lacre',
    'Un gran tablón de corcho y madera clavado en una pared de piedra, lleno de pergaminos y carteles de contrato sujetos con clavos y lacre rojo (sin texto legible, solo garabatos). Algunos carteles llevan el sello de un ojo dorado (amenazas del Rey Demonio). Antorchas a los lados.',
    'llamas de las antorchas, un cartel que se agita un poco, el sello de un contrato que brilla'],
  ['gremio-sala', 'Sala de recompensas del gremio', 'oro #FFD166 y turquesa #7CF0C8',
    'Sala de trofeos con vitrinas de cristal y paredes con escudos heráldicos colgados en fila, un pedestal central con un cofre abierto que brilla, alfombra violeta y ventanales con luz de luna.',
    'destellos que recorren los escudos, el brillo del cofre que late, polvo dorado flotando (partículas sólidas)'],
  ['gremio-archivo', 'Archivo de expediciones del gremio', 'lila #D8B4FF y ámbar #FFD166',
    'Biblioteca alta y circular con estanterías hasta el techo, escaleras de madera, mapas enrollados, un atril con un libro enorme abierto (el Códice) que emite luz turquesa, y velas.',
    'luz del Códice que late, llamas de las velas, una página que pasa sola'],
];
const gBanSecs = GBAN.map(([file, title, acc, desc, anim]) => banner({ file, title, acc, desc, anim }));

const gExtSec = sheet({
  title: 'Exterior del Gremio de Aventureros (Claro del Despertar)', file: 'gremio-exterior', out: 'public/assets/environments/magnar/anim/gremio.webp', q: '0.88',
  attach: '`design/sprites-src/lugar-1-claro.webp` y `design/sprites-src/lugar-2-aldea.webp`',
  cell: '≈ 160 px de alto', anims: 'ambiente, aviso, por cobrar, rango nuevo (bucles)', dir: 'Vista isométrica, la misma de los lugares de Magnar',
  acc: 'ámbar #FFD166 y violeta #6E4BD8', ref: REF_PLACE,
  desc: 'Edificio de gremio de aventureros de dos plantas en un claro del bosque: muros de piedra y entramado de madera, tejado violeta oscuro, una torre pequeña con una campana, la puerta doble abierta con luz cálida dentro, un estandarte con el emblema del gremio (una brújula dorada sobre una espada) y un tablón de anuncios junto a la puerta.',
  rows: [
    'AMBIENTE: ventanas cálidas, humo de chimenea con contorno, el estandarte ondea.',
    'AVISO (hay un contrato nuevo): la campana de la torre se balancea y destella, y aparece un pergamino nuevo en el tablón.',
    'POR COBRAR (hay una recompensa): un brillo dorado sale por la puerta y suben chispas sólidas.',
    'RANGO NUEVO: fuegos artificiales pequeños y sólidos sobre el tejado, en turquesa y dorado.',
  ],
  cons: CONS_PLACE, neg: 'personajes; texto en el cartel',
});

const RANKS = [['E', 'Aspirante', 'bronce gastado', 'una semilla brotando'], ['D', 'Aventurero', 'bronce', 'una bota de viaje'], ['C', 'Explorador', 'plata', 'una brújula'], ['B', 'Veterano', 'plata con remaches', 'dos espadas cruzadas'], ['A', 'Élite', 'oro', 'un grifo de perfil'], ['S', 'Leyenda', 'oro ornamentado con gemas turquesa', 'una corona sobre una estrella de ocho puntas']];
function emblemSheet(id, title, rows) {
  n++;
  const txt = [
    `Crea UNA spritesheet en pixel art para mi juego RPG "Kalost" (reino de Magnar). Recurso: ${title}.`,
    'REFERENCIAS ADJUNTAS: hojas de blasones ya terminadas. Copia su estilo, su contorno, su acabado metálico y la misma forma de animar los 4 estados. Estos emblemas NO son escudos: son medallones redondos de rango de gremio, con una cinta debajo.',
    STYLE(''),
    'CUADRÍCULA: exactamente 4 columnas × 4 filas, 16 celdas cuadradas iguales, sin líneas ni marcos entre ellas. Un solo medallón redondo de frente, centrado en cada celda, que ocupe el 72 % de la celda, siempre con el mismo tamaño, posición y forma, con una cinta corta debajo (sin texto). Nada toca ni cruza el borde de su celda.',
    blRows.replace('del mismo escudo', 'del mismo medallón'),
    `FILAS (un medallón por fila; el emblema del gremio, una brújula dorada sobre una espada, aparece pequeño en la cinta de todos):\n${rows.map((r, i) => `${i + 1}. ${r}.`).join('\n')}`,
    BG, NEG('letras grandes de rango; la letra del rango solo puede aparecer como un relieve pequeño y simple en la parte de arriba del medallón'),
  ].join('\n\n');
  return `### ${n}. ${title}\n\n| Dato | Valor |\n|---|---|\n| Archivo para guardar | \`${id}.webp\` |\n| Adjuntar | \`design/sprites-src/escudo-6-leyendas.webp\` y \`design/sprites-src/escudo-5-atributos.webp\` |\n| Celda final tras recorte | ≈ 185 × 212 px, alineado por la base, como los blasones |\n| Animaciones | columnas = estados (bloqueado → rompiéndose → ganado → brillando) |\n| Exportación | WebP original → WebP final 0.9 en \`public/assets/objects/rangos/${id}.webp\` |\n\n` + '```text\n' + txt + '\n```\n';
}
const rankRow = r => `Rango ${r[0]}, ${r[1]}: medallón de ${r[2]} con ${r[3]} en el centro y una pequeña letra ${r[0]} en relieve arriba`;
const gEmbSecs = [
  emblemSheet('rangos-1', 'Emblemas de rango E, D, C y B', RANKS.slice(0, 4).map(rankRow)),
  emblemSheet('rangos-2', 'Emblemas de rango A y S, sello del gremio e insignia de contrato', [rankRow(RANKS[4]), rankRow(RANKS[5]),
    'Sello del Gremio de Aventureros: medallón de plata y violeta con la brújula dorada sobre una espada (el emblema del gremio), grande en el centro',
    'Insignia de contrato cumplido: medallón de bronce con un pergamino enrollado y un sello de lacre rojo con una marca de visto bueno']),
];

const gNpcSecs = [
  sheet({
    title: 'Personal del gremio (NPC principales)', file: 'gremio-personal', out: 'public/assets/characters/gremio/personal.webp',
    attach: '`design/sprites-src/lumen.webp` y `design/sprites-src/kalost-1.webp`', cell: '≈ 220 px de alto',
    anims: 'una fila por personaje: 2 fotogramas de reposo + 2 hablando, en bucle', dir: 'En 3/4 mirando hacia la derecha (hacia el usuario)',
    ref: 'REFERENCIAS ADJUNTAS: Lumen y Kalost. El personal del gremio son personas del mismo mundo, con las mismas proporciones, contorno y estilo que Kalost. Son amables y acogedores.',
    desc: 'Cuatro personajes distintos de cuerpo entero, uno por fila.',
    rows: [
      'ALDARA, MAESTRA DEL GREMIO: mujer madura y fuerte, pelo corto canoso, parche en un ojo, capa azul noche #2F2A68 con el emblema del gremio (brújula dorada sobre una espada), espada envainada. 1–2 reposo con los brazos cruzados, 3–4 habla con un gesto de la mano.',
      'PIP, RECEPCIONISTA: joven medio elfo alegre de orejas puntiagudas, pecas, chaleco ámbar #FFB45C, camisa blanca y una pluma tras la oreja. 1–2 reposo sonriendo, 3–4 saluda con la mano.',
      'GARRICK, ENCARGADO DEL TABLERO: enano robusto, barba castaña trenzada, delantal de cuero con clavos y un martillo pequeño en la mano. 1–2 reposo, 3–4 señala hacia la izquierda con el martillo.',
      'VELL, ARCHIVISTA: anciano alto y delgado, gafas redondas, túnica gris violácea #D8B4FF apagada, un libro enorme abrazado. 1–2 reposo, 3–4 abre el libro y habla.',
    ],
    cons: CONS_CHAR.replace('el mismo personaje con el mismo diseño', 'en cada fila el mismo personaje con el mismo diseño; los adultos con la altura de Kalost y el enano más bajo'),
    neg: 'más de un personaje por celda',
  }),
  sheet({
    title: 'Aventureros secundarios del gremio', file: 'gremio-aventureros', out: 'public/assets/characters/gremio/aventureros.webp',
    attach: '`design/sprites-src/kalost-1.webp` y la hoja terminada `gremio-personal.webp`', cell: '≈ 220 px de alto',
    anims: 'una fila por personaje: 2 fotogramas de reposo + 2 de saludo, en bucle', dir: 'En 3/4 mirando hacia la derecha',
    ref: 'REFERENCIAS ADJUNTAS: Kalost y el personal del gremio. Mismo estilo y proporciones.',
    desc: 'Cuatro aventureros de distintos rangos, de cuerpo entero, uno por fila.',
    rows: [
      'RINA, ARQUERA (rango C): joven con capucha verde, arco a la espalda, carcaj, botas de cuero. Saluda levantando dos dedos.',
      'BORS, EL NOVATO (rango E): chico grandote con una armadura de hierro que le queda grande y un escudo de madera. Saluda con entusiasmo y se le ladea el casco.',
      'TEO, MAGO APRENDIZ (rango D): niño mago con un sombrero puntiagudo enorme, túnica azul y una varita con una chispa. Saluda y salta una chispa de la varita.',
      'NADIA, PALADINA (rango A): mujer alta con armadura plateada, capa blanca y espada larga apoyada en el suelo. Saluda con una inclinación de cabeza.',
    ],
    cons: CONS_CHAR.replace('el mismo personaje con el mismo diseño', 'en cada fila el mismo personaje con el mismo diseño'),
    neg: 'más de un personaje por celda; armas en posición de ataque',
  }),
];

const gObjSecs = [
  sheet({
    title: 'Objetos interactivos del gremio', file: 'gremio-objetos', out: 'public/assets/objects/gremio/objetos.webp',
    attach: '`design/sprites-src/escudo-1-camino.webp` y `design/sprites-src/campamento.webp`', cell: '≈ 160 px de alto',
    anims: 'una fila por objeto, cada una se reproduce una vez', dir: 'De frente, ligeramente desde arriba', acc: 'ámbar #FFD166 y rojo lacre',
    ref: 'REFERENCIAS ADJUNTAS: copia su estilo, su contorno y su paleta.',
    desc: 'Cuatro objetos distintos, uno por fila, centrados en su celda.',
    rows: [
      'CAMPANILLA DE RECEPCIÓN: campanilla de latón sobre una base de madera. 1 quieta, 2 golpeada con destello, 3 vibra con dos ondas sólidas, 4 vuelve a quieta.',
      'CARTEL DE CONTRATO: pergamino con garabatos y un sello de ojo dorado. 1 enrollado, 2 se despliega, 3 se clava con un clavo, 4 el sello del ojo brilla en magenta.',
      'SELLO DE CUMPLIDO: sello de madera con mango. 1 en el aire, 2 baja, 3 estampa un sello de lacre rojo con una marca de visto bueno en un pergamino, 4 el pergamino sellado brilla en dorado.',
      'BOLSA DE RECOMPENSA: bolsa de cuero atada con cordón. 1 cerrada, 2 se desata, 3 se abre con luz dorada, 4 salen monedas y una estrellita.',
    ],
    cons: CONS_PLACE.replace('el mismo diorama con la misma forma', 'en cada fila el mismo objeto con la misma forma').replace('la losa de la base siempre en el mismo sitio', 'centrado y apoyado en la misma línea').replace('El diorama', 'El objeto'),
    neg: 'personajes',
  }),
  sheet({
    title: 'Decoración animada del gremio', file: 'gremio-decoracion', out: 'public/assets/objects/gremio/decoracion.webp',
    attach: '`design/sprites-src/campamento.webp`', cell: '≈ 160 px de alto',
    anims: 'una fila por objeto, cada una en bucle', dir: 'De frente, ligeramente desde arriba', acc: 'ámbar #FFD166 y violeta #6E4BD8',
    ref: 'REFERENCIA ADJUNTA: copia su estilo de fuego, contorno y paleta.',
    desc: 'Cuatro elementos decorativos distintos, uno por fila, centrados en su celda.',
    rows: [
      'CHIMENEA PEQUEÑA de piedra con fuego encendido: las llamas se mueven en bucle.',
      'ESTANDARTE DEL GREMIO: tela violeta con la brújula dorada sobre una espada, colgado de una barra: ondea en bucle.',
      'FAROL DE PARED de hierro con vela: la llama parpadea y el halo de luz (sólido, con borde) late en bucle.',
      'VITRINA DE TROFEOS de madera con cristal y un escudo pequeño dentro: un destello recorre el cristal en bucle.',
    ],
    cons: CONS_PLACE.replace('el mismo diorama con la misma forma', 'en cada fila el mismo elemento con la misma forma').replace('la losa de la base siempre en el mismo sitio', 'centrado y apoyado en la misma línea').replace('El diorama', 'El elemento'),
    neg: 'personajes',
  }),
];
const gremioSecs = [gExtSec, ...gBanSecs, ...gEmbSecs, ...gNpcSecs, ...gObjSecs];

const md = `# D. Paquete de prompts para spritesheets

## Cómo usar este paquete (léelo antes de generar)

**Lo que ChatGPT puede y no puede garantizar.** Ninguna herramienta de generación de imágenes garantiza una cuadrícula alineada al píxel ni medidas exactas por fotograma. Por eso estos prompts **no piden medidas en píxeles**, sino lo que sí cumple bien:
- una imagen cuadrada de 4 × 4;
- la misma figura y escala en todas las celdas;
- márgenes amplios;
- nada fuera de su celda.

La precisión la pone la etapa siguiente.

**Procedimiento por etapas (el mismo que ya usamos con éxito):**
1. **Una hoja por chat**, con las referencias indicadas adjuntas.
2. **El primer general primero.** Cuando esté bien, adjúntalo como referencia de escala en los otros 11, para que todos parezcan del mismo juego.
3. **Guárdala** en WebP con el nombre indicado y mándamela (si ChatGPT la entrega en PNG, también sirve: yo la paso a WebP). La herramienta de recorte:
   - quita el fondo (también el verde #00FF00 y la bruma blanca);
   - alinea las 16 celdas a una caja común (o por la base);
   - reduce a la celda final y exporta WebP.
4. **Si una hoja sale mal**, pide en el mismo chat: *«Repite la hoja con 4 × 4 celdas exactas, la misma figura del mismo tamaño en la misma posición en todas, márgenes amplios y fondo transparente real.»*
5. **Lo que no se puede arreglar recortando**: hay que regenerarlo. Esto incluye diseños distintos entre fotogramas, una figura cortada por el borde o 3 × 4 celdas.

**Lo que tienes que aceptar del formato:**
- Las celdas finales son de ~220 px (personajes) o ~160 px (escenarios) y se reducen con suavizado, igual que las hojas actuales; no es pixel art de escalado entero.
- **4 animaciones por hoja.** Por eso cada recurso lleva solo las 4 que tienen sentido: los jefes no caminan, porque no hay mapa por el que moverse.

**Lo que NO hace falta generar:**
- **Kalost:** sus 6 hojas (idle, walk, attack, levelup) cubren todo; no recibe daño, porque en Kalost no hay castigo.
- **Lumen** (idle, talk, happy, point).
- **El Rey Demonio en el trono.**
- **Los 4 blasones de las verdades del Acto I**, que ya existen.

## Resumen de las 61 hojas

| Grupo | Hojas | Prioridad |
|---|---|---|
| Generales | 12 | Fase 5a (imprescindible) |
| Blasones nuevos | 4 | Fase 5a |
| Mazmorras | 12 | Fase 5b |
| Regiones | 4 | Fase 5b |
| Rey final + Fortaleza | 2 | Fase 5b |
| Ecos (enemigos menores) | 12 | Fase 5c (opcional) |
| Guardianes, objetos y efectos | 3 | Fase 5c |
| Gremio de Aventureros: exterior, 5 banners de sala, 2 de emblemas de rango, 2 de NPC y 2 de objetos | 12 | Fase 4 (exterior, banners y emblemas) y 5c (el resto) |

Mientras falte arte, la app muestra el sprite de la mazmorra o la silueta del general, para que el sistema se pueda implementar y probar antes de tener las 49 hojas.

## 1. Generales (12)

${bossSecs.join('\n')}
## 2. Blasones nuevos (4)

${blSecs.join('\n')}
## 3. Mazmorras (12)

${dungSecs.join('\n')}
## 4. Regiones (4)

${regSecs.join('\n')}
## 5. Rey Demonio final y Fortaleza (2)

${finalSecs.join('\n')}
## 6. Ecos de las mazmorras (12)

${ecoSecs.join('\n')}
## 7. Guardianes, objetos y efectos (3)

${extraSecs.join('\n')}`;
let k = 0; const NL = String.fromCharCode(10); const md2 = (md + NL + "## 8. Gremio de Aventureros (12)" + NL + NL + gremioSecs.join(NL)).replace(/^### [0-9]+[.]/gm, () => `### ${++k}.`);
fs.writeFileSync(out, md2);
console.log('hojas:', n, 'bytes:', md.length);
