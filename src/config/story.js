// =====================================================================
//  TEXTOS DEL JUEGO  (edita aquí; no hace falta tocar nada más)
//  - Lo marcado "EXACTO" no se debe cambiar.
//  - Cada línea de diálogo: { who, text, expr }
//    who: 'Juan' | 'Mariana' | 'Duende' | 'Zapatero' | 'Relojero'
//    expr: 'neutral' | 'happy' | 'sad' | 'surprised' | 'worried' | 'smug'
// =====================================================================

export const GAME_TITLE = 'Regalo de navidad de mí para tu con mucho amor'; // EXACTO

export const CHAPTERS = {
  intro:   { kicker: 'Introducción', title: 'Regalo de navidad de mí para tu con mucho amor' },          // EXACTO
  zapatos: { kicker: 'Capítulo 1: Zapatos', title: 'En tus zapatos de Santiago Cruz' },                    // EXACTO
  reloj:   { kicker: 'Capítulo 2: Reloj', title: 'Qué película mierda es La Empleada' },                   // EXACTO
  libro:   { kicker: 'Capítulo 3: Libro', title: 'Mido 1.85 y compré un libro de literatura feminista' },  // EXACTO
  epilogo: { kicker: 'Capítulo 4: Epílogo', title: 'El título del epílogo es la palabra que más dijimos en el año' }, // EXACTO
};

export const UI = {
  menuHint: 'Mueve a Juan con las flechas o WASD. Interactúa con E o la barra espaciadora. En el celular usa el joystick y el botón A.',
  itemGot: 'Obtuviste',
  items: { zapatos: 'Zapatos', reloj: 'Reloj', libro: 'Libro' },
};

// ---------------------------------------------------------------------
// INTRODUCCIÓN
// ---------------------------------------------------------------------
export const INTRO = {
  talk: [
    { who: 'Duende', text: '¡Juan! Por fin llegas. Ya casi es Navidad y todavía no tienes los regalos de Mariana.', expr: 'neutral' },
    { who: 'Juan', text: 'Eso no es cierto. Estoy… en proceso.', expr: 'worried' },
    { who: 'Duende', text: 'En proceso. Ajá. ¿Y cuántos tienes?', expr: 'neutral' },
    { who: 'Juan', text: 'Ya compré el papel de regalo. Eso cuenta, ¿no?', expr: 'happy' },
    { who: 'Duende', text: 'Cuenta como cero regalos.', expr: 'neutral' },
    { who: 'Duende', text: 'Son tres: unos zapatos, un reloj y un libro. Están en tres lugares distintos y cada uno se consigue a su manera.', expr: 'neutral' },
    { who: 'Juan', text: 'Zapatos, reloj y libro. Está bien, me los sé.', expr: 'happy' },
    { who: 'Duende', text: 'El portal está al final de la plaza. Suerte, y camina que se hace tarde.', expr: 'neutral' },
    { who: 'Juan', text: 'Voy a buscar esos tres regalos para Mariana.', expr: 'happy' },
  ],
  talkAgain: [{ who: 'Duende', text: 'El portal está al final de la plaza. Camina que se hace tarde.', expr: 'neutral' }],
  tree: [{ who: 'Juan', text: 'Un árbol enorme, lleno de luces. Navidad en todo su esplendor.', expr: 'happy' }],
  snowman: [{ who: 'Juan', text: 'Un muñeco de nieve. Me mira como juzgándome por lo de los regalos.', expr: 'worried' }],
  gifts: [{ who: 'Juan', text: 'Cajas de regalo vacías. Son de decoración nada más, qué lástima.', expr: 'neutral' }],
  portalEarly: [{ who: 'Juan', text: 'Primero debería hablar con el duende.', expr: 'neutral' }],
};

// ---------------------------------------------------------------------
// CAPÍTULO 1: ZAPATOS
// ---------------------------------------------------------------------
export const ZAPATOS = {
  start: [
    { who: 'Juan', text: 'Qué raro. Aquí todo está gris.', expr: 'surprised' },
    { who: 'Juan', text: 'Bueno, da igual. Yo sé perfecto qué zapatos le gustan a Mariana. Esto va a ser rápido.', expr: 'smug' },
  ],
  shopkeeper1: [
    { who: 'Zapatero', text: 'Los zapatos están guardados en la bodega, pero no te los entrego así no más.', expr: 'neutral' },
    { who: 'Zapatero', text: 'Primero ponte en los zapatos de ella. Por la plaza hay varias situaciones esperándote. Busca las huellas que brillan.', expr: 'neutral' },
  ],
  shopkeeperWaiting: [{ who: 'Zapatero', text: 'Aún faltan situaciones por vivir. Busca las huellas que brillan.', expr: 'neutral' }],
  poster: [{ who: 'Juan', text: 'Un afiche de Santiago Cruz. Este nombre me suena a algo del título de este capítulo.', expr: 'worried' }],
  shoesGive: [
    { who: 'Zapatero', text: 'Eso era todo. Los zapatos son tuyos.', expr: 'neutral' },
  ],
  afterShoes: [{ who: 'Juan', text: 'Están muy bonitos. Se ve una puerta, a ver qué hay al otro lado.', expr: 'happy' }],
  fountain: [{ who: 'Juan', text: 'La fuente está seca y gris, como todo por aquí.', expr: 'neutral' }],
  marianaGone: [{ who: 'Juan', text: 'Ya viví esa situación.', expr: 'neutral' }],
  // Cada situación: Mariana habla y Juan escoge. good:true es la respuesta empática.
  situations: [
    {
      id: 'dia-dificil',
      intro: [{ who: 'Mariana', text: 'Hoy fue un día horrible. ¿Puedo contarte lo que pasó?', expr: 'sad' }],
      prompt: '¿Qué haces?',
      options: [
        { text: 'Claro, cuéntame. Te escucho.', good: true,
          reply: [{ who: 'Mariana', text: 'Gracias. Solo necesitaba soltarlo todo.', expr: 'happy' }] },
        { text: 'Uy, a mí también me fue mal hoy. Déjame contarte el mío.', good: false,
          reply: [{ who: 'Mariana', text: 'Ah… ok. Cuéntame el tuyo.', expr: 'sad' }, { who: 'Juan', text: 'Ahí cambié el tema sin darme cuenta. Mejor lo intento otra vez.', expr: 'worried' }] },
        { text: 'No creo que sea para tanto, ¿no?', good: false,
          reply: [{ who: 'Mariana', text: 'Para mí sí lo fue.', expr: 'sad' }, { who: 'Juan', text: 'Eso no cayó bien. Intento de nuevo.', expr: 'worried' }] },
      ],
    },
    {
      id: 'emocionada',
      intro: [{ who: 'Mariana', text: '¡Juan! ¡No sabes lo que me pasó! ¡Estoy feliz!', expr: 'happy' }],
      prompt: '¿Qué haces?',
      options: [
        { text: '¡Cuéntame todo! ¿Cómo así?', good: true,
          reply: [{ who: 'Mariana', text: '¡Ay, es que no vas a creerlo! Siéntate.', expr: 'happy' }] },
        { text: 'Qué bien. Eso le pasa a mucha gente.', good: false,
          reply: [{ who: 'Mariana', text: 'Ah… bueno.', expr: 'sad' }, { who: 'Juan', text: 'Le apagué la emoción. Intento de nuevo.', expr: 'worried' }] },
        { text: 'Ajá, qué bueno. Oye, ¿qué hay de comer?', good: false,
          reply: [{ who: 'Mariana', text: '¿En serio? Te estaba contando algo importante.', expr: 'sad' }, { who: 'Juan', text: 'Eso no estuvo bien. Intento de nuevo.', expr: 'worried' }] },
      ],
    },
    {
      id: 'desacuerdo',
      intro: [{ who: 'Mariana', text: 'No me gustó cómo me respondiste ayer. Me sentí ignorada.', expr: 'sad' }],
      prompt: '¿Qué haces?',
      options: [
        { text: 'Pero yo tenía la razón. Déjame explicarte por qué.', good: false,
          reply: [{ who: 'Mariana', text: 'No te estoy pidiendo que ganes la discusión.', expr: 'sad' }, { who: 'Juan', text: 'Cierto. Estaba intentando ganar. Otra vez.', expr: 'worried' }] },
        { text: 'Cuéntame por qué te sentiste así. Quiero entenderlo, y después te cuento cómo lo viví yo.', good: true,
          reply: [{ who: 'Mariana', text: 'Está bien. Te explico. Y después me cuentas lo tuyo, que seguro también hay algo ahí.', expr: 'neutral' }] },
        { text: 'Si tú lo dices…', good: false,
          reply: [{ who: 'Mariana', text: 'Eso suena a que no te importa.', expr: 'sad' }, { who: 'Juan', text: 'Me quedé a medias. Intento de nuevo.', expr: 'worried' }] },
      ],
    },
    {
      id: 'plan',
      intro: [{ who: 'Mariana', text: 'Hoy no tengo energía para salir. Sé que tenías planes…', expr: 'sad' }],
      prompt: '¿Qué haces?',
      options: [
        { text: 'Vamos aunque sea un rato. Yo ya estaba emocionado.', good: false,
          reply: [{ who: 'Mariana', text: 'Juan… de verdad estoy agotada.', expr: 'sad' }, { who: 'Juan', text: 'Pensé solo en mi plan. Intento de nuevo.', expr: 'worried' }] },
        { text: 'Dale, nos quedamos. El plan puede esperar a otro día.', good: true,
          reply: [{ who: 'Mariana', text: 'Gracias por entender. Prometo que lo compenso.', expr: 'happy' }] },
        { text: 'Bueno, ya qué. Me voy solo.', good: false,
          reply: [{ who: 'Mariana', text: 'No te pongas así…', expr: 'sad' }, { who: 'Juan', text: 'Me puse como un niño chiquito. Intento de nuevo.', expr: 'worried' }] },
      ],
    },
    {
      id: 'nervios',
      intro: [{ who: 'Mariana', text: 'Mañana tengo algo importante y estoy muy nerviosa.', expr: 'worried' }],
      prompt: '¿Qué haces?',
      options: [
        { text: 'Tranquila, no es para tanto.', good: false,
          reply: [{ who: 'Mariana', text: 'Para mí sí es para tanto.', expr: 'sad' }, { who: 'Juan', text: 'Otra vez la minimicé. Intento de nuevo.', expr: 'worried' }] },
        { text: 'Yo a esas cosas ni les paro bolas.', good: false,
          reply: [{ who: 'Mariana', text: 'Qué bueno por ti, pero yo no soy así.', expr: 'sad' }, { who: 'Juan', text: 'Hablé de mí otra vez. Intento de nuevo.', expr: 'worried' }] },
        { text: 'Ven, cuéntame qué es lo que más te preocupa y lo vemos juntos.', good: true,
          reply: [{ who: 'Mariana', text: 'Ahora sí me siento un poquito más tranquila.', expr: 'happy' }] },
      ],
    },
  ],
};

// ---------------------------------------------------------------------
// CAPÍTULO 2: RELOJ
// ---------------------------------------------------------------------
export const RELOJ = {
  start: [
    { who: 'Juan', text: 'Una ciudad de noche. Si el reloj está en algún lado, tiene que ser por aquí.', expr: 'neutral' },
    { who: 'Relojero', text: 'La torre marca la hora cuando tiene todos sus momentos. Por el parque andan sueltos seis recuerdos. Recógelos con calma, no hay prisa.', expr: 'neutral' },
  ],
  relojeroWaiting: [{ who: 'Relojero', text: 'Aún andan recuerdos sueltos por el parque. Sin afán.', expr: 'neutral' }],
  billboard: [{ who: 'Juan', text: 'Cartelera: "La Empleada". Mi opinión sobre esa película ya está en el título del capítulo.', expr: 'smug' }],
  lake: [{ who: 'Juan', text: 'El lago está tranquilo. Se ve el reflejo de la torre.', expr: 'neutral' }],
  tower: [{ who: 'Juan', text: 'La torre del reloj. Las manecillas están quietas.', expr: 'neutral' }],
  // Cada recuerdo desbloquea una frase corta.
  memories: [
    { name: 'Una conversación que se alarga', text: 'Una conversación que se alarga hasta tarde. Uno dice "ya me voy a dormir" y sigue hablando diez minutos más. Y otros diez.' },
    { name: 'Un abrazo largo', text: 'Un abrazo que dura más de lo esperado. Ninguno quiere ser el primero en soltar.' },
    { name: 'Una salida juntos', text: 'Una salida juntos. Da casi igual a dónde, lo bueno es con quién.' },
    { name: 'Estar acostados hablando', text: 'Estar acostados hablando de lo que sea. De nada importante y de todo un poco.' },
    { name: 'Reírse por una tontería', text: 'Reírse juntos por cualquier tontería. De esas risas que ni se sabe por qué empezaron.' },
    { name: 'Simplemente estar juntos', text: 'Estar juntos sin hacer nada especial. Y que eso ya sea suficiente.' },
  ],
  // EXACTO. No cambiar.
  finalText: 'Odio separarme de ti, tener que despedirme, tener que colgarte para irme a dormir y saber que no podré estar contigo todos los días en los que quisiera estarlo, pero por eso mismo, valoro cada segundo que paso a tu lado.',
  afterText: [{ who: 'Relojero', text: 'La torre ya está completa. El reloj es tuyo.', expr: 'neutral' }],
  afterWatch: [{ who: 'Juan', text: 'Ya tengo el reloj. Se abrió una puerta, vamos.', expr: 'happy' }],
};

// ---------------------------------------------------------------------
// CAPÍTULO 3: LIBRO
// ---------------------------------------------------------------------
export const LIBRO = {
  start: [
    { who: 'Juan', text: 'Una biblioteca. Mido 1.85 y casi me llevo la lámpara con la cabeza.', expr: 'happy' },
    { who: 'Juan', text: 'El libro tiene que estar en el centro, sobre ese pedestal que brilla.', expr: 'neutral' },
  ],
  shelf1: [{ who: 'Juan', text: 'Sección de literatura feminista. Aquí queda claro por qué el título del capítulo es el que es.', expr: 'smug' }],
  shelf2: [{ who: 'Juan', text: 'Estantes hasta el techo. Hasta yo, con 1.85, llego justo.', expr: 'happy' }],
  shelf3: [{ who: 'Juan', text: 'Libros de todo tipo. Ninguno es el que busco.', expr: 'neutral' }],
  desk: [{ who: 'Juan', text: 'Un escritorio con una lámpara. Ahí se podría escribir muy cómodo.', expr: 'neutral' }],
  bookIntro: [
    { who: 'Juan', text: 'El libro tiene nueve páginas sueltas y todas revueltas.', expr: 'surprised' },
    { who: 'Juan', text: 'Hay que ponerlas en orden, de la primera a la última, para reconstruir nuestra historia.', expr: 'neutral' },
  ],
  bookHead: 'Toca una página y luego otra para intercambiarlas. Ordénalas de la primera a la última.',
  bookFoot: 'Cuando una página queda en su lugar se bloquea y se abre su recuerdo.',
  bookDone: [
    { who: 'Juan', text: 'Somos exageradamente distintos. Y aun así, mira cómo encajamos.', expr: 'happy' },
    { who: 'Juan', text: 'Ya tengo el libro. Se abrió una puerta.', expr: 'happy' },
  ],
  // ------------- LOS NUEVE RECUERDOS (en orden cronológico correcto) -------------
  // Edita 'text' para añadir detalles personales. 'hint' es la pista corta de la carta.
  // 'scene' enlaza con la animación en src/art/memoryScenes.js (no lo cambies).
  memories: [
    { id: 'fiesta', title: 'La fiesta', hint: 'Una fiesta y un asiento libre', scene: 'fiesta',
      text: 'La fiesta. Te sentaste a mi lado casi por casualidad. Los dos nos estábamos riendo con la historia impactante que contaba otro muchacho. Ahí nos conocimos.' },
    { id: 'primera-cita', title: 'La primera cita', hint: 'Dentro del carro', scene: 'cita',
      text: 'La primera cita. Estábamos dentro del carro y me preguntaste cuáles eran mis intenciones contigo.' },
    { id: 'llamada', title: 'La primera llamada larga', hint: 'Un matrimonio falso', scene: 'llamada',
      text: 'La primera llamada larga. Te conté la historia de un matrimonio falso al que yo había asistido.' },
    { id: 'san-valentin', title: 'El primer San Valentín juntos', hint: 'Dos peluches', scene: 'sanvalentin',
      text: 'El primer San Valentín juntos. Yo te regalé un osito de peluche y tú me regalaste un peluche de Hollow Knight.' },
    { id: 'noviazgo', title: 'El noviazgo', hint: 'La pregunta importante', scene: 'noviazgo',
      text: 'El noviazgo. El día en que te pedí que fueras mi novia.' },
    { id: 'honduras', title: 'El viaje a Honduras', hint: 'Diez días lejos', scene: 'honduras',
      text: 'El viaje a Honduras. Me fui diez días y estuvimos separados. Nos extrañamos muchísimo y estar lejos se sintió difícil.' },
    { id: 'punta-cana', title: 'Punta Cana', hint: 'Un viaje juntos', scene: 'puntacana',
      text: 'Punta Cana. Viajamos juntos, fuimos felices compartiendo el viaje y descubriendo lugares juntos.' },
    { id: 'amor-amistad', title: 'Amor y Amistad', hint: 'Flores', scene: 'amoramistad',
      text: 'Amor y Amistad. Te regalé flores.' },
    { id: 'presente', title: 'El presente', hint: 'Frente al computador', scene: 'presente',
      text: 'El presente. Estoy sentado frente a mi computador, en mi escritorio, haciendo este videojuego que ahora estás jugando. Todo lo anterior nos trajo hasta acá, y lo hago porque te amo muchísimo.' },
  ],
};

// ---------------------------------------------------------------------
// CAPÍTULO 4: EPÍLOGO
// ---------------------------------------------------------------------
export const EPILOGO = {
  start: [
    { who: 'Juan', text: 'Ya tengo los tres regalos. Pero aquí está oscuro y no se oye nada.', expr: 'worried' },
    { who: 'Juan', text: 'Se ven unas lucecitas repartidas por todo el lugar. Voy a buscarlas.', expr: 'neutral' },
  ],
  // Cada luz: etiqueta que aparece al recogerla.
  lights: [
    'Más navidades juntos',
    'Más viajes',
    'Más cumpleaños',
    'Más experiencias',
    'Más días cotidianos',
    'Superar juntos los momentos difíciles',
    'Envejecer a tu lado',
  ],
  allLit: [{ who: 'Juan', text: 'Ya están todas. Falta llegar al árbol.', expr: 'happy' }],
  treeEarly: [{ who: 'Juan', text: 'Todavía está apagado. Faltan luces por recoger.', expr: 'neutral' }],
  noBox: [{ who: 'Juan', text: 'No hay ninguna caja debajo del árbol.', expr: 'surprised' }],
  // EXACTO: estos dos párrafos, juntos, en un mismo cuadro.
  finalParagraphs:
`He pasado todo este tiempo buscando tres regalos para ti. Algo que pudieras abrir, tocar y conservar. Pero al llegar aquí entendí que estaba buscando algo mucho más grande.

Este es nuestro primer diciembre juntos. Y no quiero que sea el único. Quiero que sean tantos como la vida nos permita compartir.`,
  // EXACTO: pantalla separada, es lo último que aparece en el juego.
  finalLine: 'Te amo, corazoncito.',
};
