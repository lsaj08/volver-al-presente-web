// Contenido oficial del sitio.
// Los textos principales se retomaron del documento Word original del proyecto.
export const CONTACT = {
  phoneDisplay: "+506 8565 0659",
  phoneTel: "+50685650659",
  waNumber: "50685650659",
  bookingUrl: "https://api.psicoceo.com/widget/group/vtrK8EQndYn4GLXmSxQM",
};

export const CANVA_CATALOG_URL = "PENDIENTE_AGREGAR_LINK_DE_CANVA";

export const SITE_URL = "https://psicomarcelazamora.com";

// Sedes de atención presencial.
// Alimentan las tarjetas de Contacto, los enlaces de mapas y los datos
// estructurados LocalBusiness. Las coordenadas son las del marcador publicado
// en cada ficha de Google Maps; los Plus Codes quedan como referencia legible.
// Pendiente: horarios de atención por sede (no se inventan).
export const LOCATIONS = [
  {
    id: "heredia",
    photoAlt: "Entrada de Tree Cowork, la sede de atención presencial en Heredia",
    name: "Volver al Presente — Tree Cowork, Heredia",
    venue: "Tree Cowork",
    heading: "Atención Presencial en Heredia",
    neighborhood: "Barrio Corazón de Jesús",
    city: "Heredia",
    region: "Provincia de Heredia",
    country: "CR",
    addressLine: "Barrio Corazón de Jesús, Heredia, Costa Rica",
    plusCode: "2V2P+MV Heredia",
    latitude: 10.001714,
    longitude: -84.112853,
    mapsUrl: "https://maps.app.goo.gl/6eB9cJSxreBWGnp27",
    wazeUrl:
      "https://ul.waze.com/ul?venue_id=180813924.1808073704.16530836&overview=yes&utm_campaign=default&utm_source=waze_website&utm_medium=lm_share_location",
  },
  {
    id: "sanJose",
    photoAlt: "Fachada de Tree Armonioso, la sede de atención presencial en San José",
    name: "Volver al Presente — Tree Armonioso, San José",
    venue: "Tree Armonioso",
    heading: "Atención Presencial en San José",
    neighborhood: "Barrio González Lahmann, Catedral",
    city: "San José",
    region: "Provincia de San José",
    country: "CR",
    addressLine: "Barrio González Lahmann, Catedral, San José, Costa Rica",
    plusCode: "WWHJ+3R7 San José",
    latitude: 9.927675,
    longitude: -84.067964,
    mapsUrl: "https://maps.app.goo.gl/S1orV7wxxUjh2RWU9",
    wazeUrl:
      "https://ul.waze.com/ul?venue_id=180813923.1808335841.41790147&overview=yes&utm_campaign=default&utm_source=waze_website&utm_medium=lm_share_location",
  },
];

// Perfiles públicos oficiales. Se publican como `sameAs` para que Google
// vincule el sitio con la misma entidad profesional en redes.
export const SOCIAL_PROFILES = [
  "https://www.instagram.com/psicomarcelazamora/",
  "https://www.facebook.com/PsicoMarcelaZamora",
];

// Encuadre y consentimiento del Programa de Asistencia al Empleado (EAP LatinA), según el PDF entregado.
export const EAP_TERMS_CONTENT = {
  title: "Términos y condiciones EAP",
  description: "Encuadre, confidencialidad, citas y cancelaciones del servicio de Orientación Psicológica brindado a través del Programa de Asistencia al Empleado (EAP LatinA).",
  heading: "Encuadre y consentimiento para el proceso de Orientación Psicológica",
  intro: "El presente hace referencia a las características del servicio de Orientación Psicológica que recibiré a través del Programa de Asistencia al Empleado (EAP).",
  conditions: [
    "El servicio no tiene costo para mí y entiendo que el proceso incluye un número limitado de entrevistas por caso.",
    "El Programa de Asistencia al Empleado no compartirá la información con nadie fuera del Programa sin mi consentimiento por escrito. La única excepción a esta norma sería en caso de que estuviera en riesgo de dañarme a mí mismo o a otros, o si la ley lo requiriese.",
    "Los Profesionales de EAP LatinA no participarán de procesos legales, salvo que fuese requerido por un juez.",
    "Los Profesionales de EAP LatinA NO realizan evaluaciones diagnósticas, psicodiagnósticos, NI INFORMES POR ESCRITO. Entiendo que el proceso es de Orientación Psicológica y NO DE TRATAMIENTO.",
    "Para asegurar la calidad del servicio, el profesional a cargo llevará un registro del proceso de orientación, al que sólo tendrán acceso dicho profesional y el supervisor clínico de EAP LatinA.",
    "En caso de que el beneficiario sea menor de edad, la valoración realizada por el profesional será de orientación verbal exclusiva a los padres y/o tutor legal del menor.",
  ],
  procedureTitle: "Procedimiento",
  procedureIntro: "Por medio de la presente me comprometo a:",
  procedure: [
    "Aceptar que la entrevista de Admisión realizada en forma telefónica por el Profesional del Equipo Clínico de EAP LatinA, tiene una validez de un mes (30 días). En efecto, cuento con ese tiempo para contactar al Profesional asignado y coordinar la primera cita de orientación.",
    "Si pasados los 30 días quisiera retomar el proceso, deberé comunicarme nuevamente al Programa de Asistencia y se me asignará una nueva entrevista de admisión.",
    "Asistir puntualmente y en el día y horario pactado con el profesional de EAP LatinA, aceptando que hay una tolerancia de 10 minutos a partir de la hora en la que estoy citado.",
    "En caso de necesitar cancelar la cita, entiendo que debo hacerlo con un mínimo de 24 horas de antelación. En caso contrario, se tomará como entrevista utilizada. Si doy aviso de mi ausencia con más de 24 horas de anticipación del día y horario pactado, entiendo que la entrevista podrá ser reprogramada acorde a la disponibilidad del profesional de EAP LatinA.",
    "Entiendo que los profesionales de EAP LatinA NO ESTÁN AUTORIZADOS a continuar procesos con consultantes de EAP LatinA por fuera de la cobertura del Programa de Asistencia al Empleado.",
  ],
  contactText: "Si usted tiene dificultades, dudas o quejas acerca del servicio recibido por parte del profesional que lo está asesorando, puede contactarse con el Programa de Asistencia a la línea gratuita de su país o bien a",
  contactEmail: "eapconsultas@eaplatina.com",
  closing: "De no cumplir los puntos anteriores, acepto que el Profesional tratante o bien el admisor de EAP LatinA se ponga en comunicación conmigo en los teléfonos registrados buscando la continuidad y la correcta aplicación de los servicios.",
};

// Políticas transcritas de la imagen proporcionada por la clínica.
export const TERMS_CONTENT = {
  title: "Términos y condiciones",
  description: "Condiciones de confirmación de citas, métodos de pago, reembolso, puntualidad y recargo por ausencia en Volver al Presente.",
  sections: [
    {
      title: "Confirmación de cita",
      emphasis: ["pago", "día antes de la sesión"],
      paragraphs: ["Para confirmar tu espacio, el pago debe realizarse el día antes de la sesión. En caso contrario queda cancelada y con gusto te ayudamos a reagendarla."],
    },
    {
      title: "Métodos de pago",
      emphasis: ["No se recibe efectivo."],
      paragraphs: ["Aceptamos transferencia bancaria, SINPE Móvil y tarjeta. No se recibe efectivo."],
    },
    {
      title: "Política de reembolso",
      emphasis: ["no se hacen devoluciones de dinero."],
      paragraphs: ["Una vez confirmada y pagada la cita, no se hacen devoluciones de dinero."],
    },
    {
      title: "Puntualidad",
      items: [
        "Si no te presentas y no te comunicas en los primeros 15 minutos, la cita se cancela automáticamente.",
        "Si llegas tarde y avisaste con anticipación, la sesión se realizará en el tiempo restante de la cita.",
      ],
    },
    {
      title: "Recargo por ausencia",
      emphasis: ["no presentarte a la cita", "recargo de ₡15 000 o su equivalente"],
      paragraphs: ["En caso de haber confirmado tu espacio y no presentarte a la cita, se debe pagar un recargo de ₡15 000 o su equivalente en dólares para reagendar."],
    },
  ],
};

// Estados de disponibilidad y navegación; no sustituyen el contenido clínico.
export const SITE_MESSAGES = {
  catalogPending: "El catálogo estará disponible próximamente. Podés consultar por WhatsApp sobre los materiales.",
  catalogContact: "Consultar precios por WhatsApp",
  resourcesIntro: "Estamos preparando estos recursos. Por ahora no están disponibles para leer o descargar.",
  resourcePending: "Próximamente",
  notFoundTitle: "Página no encontrada",
  notFoundDescription: "La página que buscás no existe o cambió de dirección.",
  backHome: "Volver al inicio",
  privacyTracking: "Este sitio utiliza PsicoCEO para registrar visitas y tiempo de navegación mediante identificadores de sesión. Al usar WhatsApp o la agenda de PsicoCEO, la información que compartís se procesa en esos servicios.",
};

export const WHATSAPP_DEFAULT_TEXT =
  "Hola, me gustaría agendar una sesión. ¿Qué horarios tenés disponibles?";

// Texto base de la sección Sobre mí.
export const ABOUT_CONTENT = {
  title: "¡Hola! soy Marcela Zamora, qué lindo encontrarnos en este espacio.",
  paragraphs: [
    "Soy psicóloga con más de 12 años de experiencia acompañando a personas a buscar su bienestar y poder disfrutar de su presente.",
    "Mi trabajo nace de una convicción sencilla: todas las personas pueden volver a sentirse en casa dentro de sí mismas. Por eso, en cada sesión creo un espacio seguro, cercano y sin juicios, donde puedas Volver al Presente y recuperar claridad, calma y dirección.",
    "Hoy pongo al servicio de quienes acompaño mi experiencia, mi formación y un espacio seguro para explorar, ordenar y sanar. Caminamos juntas/os para que puedas Volver al Presente, bajar la ansiedad, recuperar disfrute y construir una vida más fiel a lo que te importa.",
  ],
};

export const VOLVER_AL_PRESENTE = [
  "Cuando empecé a trabajar y no tenía claro en que área de la psicología me quería especializar, fui identificando algo que se repetía: muchos de los malestares emocionales nacen del no disfrute de lo que se vive, incluso por el hecho de querer forzar a que las cosas ocurran de cierta manera.",
  "Durante años creí que el bienestar estaba “allá adelante”, cuando todo saliera perfecto. Con el tiempo entendí que el único lugar donde algo cambia de verdad es aquí y ahora: en el cuerpo que habito, en la emoción que nombro y en el paso pequeño que sí puedo dar hoy.",
  "Volver al Presente es aprender a navegar momentos tranquilos y turbulentos con más amabilidad y dirección.",
];

export const APPROACH_POINTS = [
  "Calidez primero: me importa que te sientas vista/o, escuchada/o y respetada/o.",
  "Basada en evidencia: integro herramientas con respaldo científico y las adapto a tu historia, ritmo y contexto.",
  "Objetivos claros: empezamos con una evaluación inicial, definimos metas realistas y un plan terapéutico paso a paso.",
  "Cuidado integral: mente, cuerpo y entorno importan. Hablamos de hábitos, límites, apoyo social y recursos cotidianos que sostienen el bienestar.",
  "Ética y respeto: lenguaje no estigmatizante, confidencialidad y límites claros. No prometo “resultados rápidos”; te ofrezco proceso, acompañamiento y herramientas que funcionan.",
];

export const FIRST_SESSION_POINTS = [
  "Un espacio para contar qué te trae aquí y qué te gustaría que cambie.",
  "Una mirada comprensiva a tus síntomas (lo que sientes) y a tus necesidades (lo que importa).",
  "Recomendaciones iniciales y un plan de trabajo claro (frecuencia, duración aproximada, próximas acciones).",
  "Si algo no te funciona, lo hablamos: la terapia es un trabajo en equipo.",
];

export const MISSION =
  "Acompañarte en tu camino hacia el bienestar emocional y el equilibrio mental, ofreciendo psicoterapia y espacios de crecimiento basados en evidencia. Quiero que encuentres un lugar seguro y compasivo para reconectar contigo y Volver al Presente, enfrentando la vida con más claridad, propósito y bienestar.";

export const VISION =
  "Ser un referente en salud mental por nuestra excelencia clínica, calidez humana e innovación, acercando el bienestar a más personas. Sueño con una comunidad conectada y empoderada, donde la salud mental sea prioridad y cada persona pueda vivir plenamente en el presente.";

export const BRAND_VALUES = [
  "Calidez y humanidad",
  "Innovación, ciencia y excelencia",
  "Conexión y comunidad",
  "Volver al Presente",
  "Ética y transparencia",
];

export const BRAND_VALUES_DETAIL = [
  {
    title: "Calidez y humanidad",
    description: "Trato cercano, empático y respetuoso. Un espacio seguro para sanar y crecer.",
  },
  {
    title: "Innovación, ciencia y excelencia",
    description: "Metodologías actualizadas y basadas en evidencia, con altos estándares éticos y de calidad.",
  },
  {
    title: "Conexión y comunidad",
    description: "El bienestar también se teje en relación: construimos redes de apoyo y pertenencia.",
  },
  {
    title: "Volver al Presente",
    description: "Habitar el aquí y el ahora para soltar la ansiedad del futuro y el peso del pasado.",
  },
  {
    title: "Ética y transparencia",
    description: "Honestidad, confidencialidad y profesionalismo en cada paso del proceso terapéutico.",
  },
];

export const TRAINING_POINTS = [
  "Licenciada en Psicología, Universidad de Costa Rica. Código 10195.",
  "Master en Terapia Breve Estratégica, Centro di Terapia Strategica.",
  "Brainspotting fase 1 y 2. Técnica para el procesamiento del trauma. Serendipitá Ecuador.",
  "Especialización en Psicoterapia Basada en Evidencia, Ductum Argentina.",
];

export const ENABLEMENTS = [
  "Habilitación para realizar pruebas de Idoneidad Mental para solicitantes de adopción.",
  "Habilitación para evaluación de idoneidad mental para laborar en centros de atención integral infantil públicos, privados y mixtos.",
];

// Áreas de acompañamiento y detalle de servicios.
// Evitar duplicar estos textos directamente en páginas o componentes.
export const SERVICE_AREAS = [
  {
    slug: "terapia-ansiedad",
    title: "Ansiedad",
    h1: "Terapia para la ansiedad",
    shortTitle: "Ansiedad",
    subtitle: "Cuando la alarma no se apaga, puedes aprender a bajar el volumen.",
    intro:
      "La ansiedad es como una alarma de humo: está para protegerte y avisarte peligro. El problema aparece cuando la alarma se queda encendida todo el día aunque no haya fuego. Suena en el trabajo, en la casa, con amigos y terminás viviendo en modo alerta.",
    metaphor:
      "La alarma puede saltar por dinero, salud, pareja, familia, el futuro o el miedo a que te miren, a equivocarte o a “quedar mal”.",
    isForYou: [
      "Te preocupás “por todo” y te cuesta apagar la mente.",
      "Evitás reuniones, clases, presentaciones o llamadas por temor a “quedar mal”.",
      "Repasás conversaciones buscando “errores”.",
      "Dormís mal, sentís tensión corporal o molestias en el estómago.",
      "Te angustia enfermarte aunque no tengas síntomas claros; chequeás tu cuerpo, googleás señales y la preocupación vuelve.",
    ],
    impact:
      "Puede llevar a aislamiento, cansancio mental y físico, irritabilidad, problemas de sueño y concentración, decisiones guiadas por el miedo y menos conexión con lo que te importa.",
    howWeWork: [
      "Herramientas para calmar cuerpo y mente.",
      "Pasos concretos para retomar actividades y vínculos.",
      "Prácticas simples entre sesiones que se adaptan a tu semana.",
    ],
    outcomes: [
      "Más seguridad para hablar, pedir, proponer y disfrutar.",
      "Más claridad para identificar metas y revisar avances.",
      "Un proceso gradual, con contención y dirección.",
    ],
    faq: [
      {
        q: "¿Cuántas sesiones necesito?",
        a: "Depende de tu caso; acordamos metas y revisamos avances.",
      },
      {
        q: "¿Hay tareas entre sesiones?",
        a: "Sugerimos prácticas simples que se adaptan a tu semana.",
      },
      {
        q: "¿Y si me da miedo exponerme?",
        a: "Lo hacemos de a poco, con contención y dirección.",
      },
    ],
    ctaLabel: "Quiero empezar a manejar mi ansiedad",
    seoTitle: "Terapia para ansiedad en Costa Rica | Marcela Zamora",
    seoDescription:
      "Terapia para ansiedad. Herramientas para bajar la alarma interna, recuperar calma y retomar actividades con más seguridad.",
    primaryKeyword: "terapia para ansiedad",
    secondaryKeywords: ["ansiedad generalizada", "ansiedad social", "rumia", "evitación"],
    relatedSlugs: ["estres-perfeccionismo", "terapia-depresion"],
  },
  {
    slug: "imagen-corporal-conducta-alimentaria",
    title: "Imagen corporal y conducta alimentaria",
    h1: "Terapia para imagen corporal y conducta alimentaria",
    shortTitle: "Imagen corporal y alimentación",
    subtitle: "Reconectá con tu cuerpo y con la comida desde el cuidado, no la culpa.",
    intro:
      "Imaginá que un alien se metió en tu nave y empezó a dar órdenes: “No comas eso”, “compensá aquello”, “tu valor depende del número”. Ese alien promete seguridad, pero te roba energía, alegría y tiempo.",
    metaphor:
      "Convierte la comida en enemiga, el espejo en juez y los momentos compartidos en campo de batalla. Cuanto más hablás, pedís ayuda y traés aliados, más pequeño se vuelve.",
    isForYou: [
      "Vivís comparándote o evitando fotos.",
      "Tu ánimo depende del número en la balanza o de “cómo te queda” la ropa.",
      "Atravesás ciclos de dieta, culpa, restricción o atracones.",
      "Evitás comer con otras personas o cuentas calorías de forma rígida.",
      "En familia: tensión en la mesa, comentarios sobre cuerpos o comidas “prohibidas”.",
    ],
    impact:
      "Puede generar aislamiento, vergüenza, pensamientos obsesivos, efecto rebote, desgaste físico y emocional, además de conflictos familiares y sociales.",
    howWeWork: [
      "Psicoeducación en imagen corporal y nutrición sin dietas punitivas.",
      "Trabajo con valores para que tu valor no dependa del cuerpo.",
      "Regulación emocional para cortar el ciclo restricción-atracón-culpa.",
      "Lenguaje respetuoso del cuerpo propio y familiar, y límites a comentarios.",
      "Coordinación con nutrición cuando es necesario; foco en salud integral.",
    ],
    outcomes: [
      "Herramientas para comer con menos ansiedad y más presencia.",
      "Recursos para responder a comparaciones y comentarios.",
      "En familia: acuerdos de comunicación y apoyo sin control ni críticas.",
    ],
    faq: [
      {
        q: "¿Mostrás “dietas”?",
        a: "No. Trabajamos salud y bienestar sostenibles, sin cultura de dieta.",
      },
      {
        q: "¿Acompañás TCA?",
        a: "Sí, con enfoque clínico y derivaciones.",
      },
      {
        q: "¿Puede venir mi familia?",
        a: "Sí, hay sesiones de apoyo para el entorno.",
      },
    ],
    ctaLabel: "Quiero una relación más amable con mi cuerpo y la comida",
    seoTitle: "Imagen corporal y conducta alimentaria | Marcela Zamora",
    seoDescription:
      "Imagen corporal y relación con la comida. Terapia compasiva y basada en evidencia para salir del ciclo de culpa y recuperar bienestar.",
    primaryKeyword: "imagen corporal",
    secondaryKeywords: ["conducta alimentaria", "relación con la comida", "TCA"],
    relatedSlugs: ["autocuidado-limites-autoestima", "terapia-depresion"],
  },
  {
    slug: "terapia-trauma",
    title: "Trauma y experiencias difíciles",
    h1: "Terapia para trauma y experiencias difíciles",
    shortTitle: "Trauma y experiencias difíciles",
    subtitle: "Lo que te pasó no define quién eres.",
    intro:
      "Cuando pasa algo que te sobrepasa, tu mente y tu cuerpo empaquetan a la carrera para poder seguir. Guardan recuerdos, emociones y sensaciones en cajas con rótulos confusos: “frágil”, “no abrir”, “pendiente”.",
    metaphor:
      "La terapia es ordenar la mudanza: estabilizar la casa, abrir cajas de a una con cuidado y decidir qué se queda y qué se va.",
    isForYou: [
      "Hechos que te sobrepasaron: pérdidas, accidentes, abusos, violencia, enfermedades o muchos “pequeños golpes” en el tiempo.",
      "Pesadillas, recuerdos intrusivos, sobresaltos o “vivir en alerta”.",
      "Evitas lugares o personas, te sientes desconectada/o.",
    ],
    impact:
      "Puede traer dificultad para confiar, disfrutar y concentrarte; uso de anestésicos como trabajo de más, comida o sustancias; culpa, vergüenza y problemas de sueño.",
    howWeWork: [
      "Psicoeducación sobre respuestas del cuerpo al estrés: no es debilidad.",
      "Estabilización y seguridad: anclajes, respiración, rutinas protectoras.",
      "Procesamiento gradual de recuerdos con enfoques basados en evidencia.",
      "Reconstrucción: vínculos, límites, proyectos y placer sin culpa.",
    ],
    outcomes: [
      "Lenguaje y herramientas para entender lo que sentís.",
      "Más sensación de seguridad en tu cuerpo y en el presente.",
      "Pasos reales para recuperar confianza y disfrute.",
    ],
    faq: [
      {
        q: "¿Tengo que contarlo todo?",
        a: "No. Vamos a tu ritmo y con el nivel de detalle que elijas.",
      },
      {
        q: "¿Volveré a sentirme “como antes”?",
        a: "Buscamos que puedas vivir con más calma y sentido hoy.",
      },
      {
        q: "¿Cuándo derivas?",
        a: "Si hace falta atención médica/psiquiátrica o intervención de otro profesional.",
      },
    ],
    ctaLabel: "Quiero trabajar lo que viví con cuidado y dirección",
    seoTitle: "Terapia para trauma en Costa Rica | Marcela Zamora",
    seoDescription:
      "Terapia para trauma. Seguridad, regulación y procesamiento gradual para volver a sentir calma, confianza y presencia.",
    primaryKeyword: "terapia para trauma",
    secondaryKeywords: ["experiencias difíciles", "trauma psicológico", "regulación"],
    relatedSlugs: ["terapia-ansiedad", "terapia-depresion"],
  },
  {
    slug: "autocuidado-limites-autoestima",
    title: "Autocuidado, límites, autoestima y relaciones",
    h1: "Terapia de autoestima, límites y autocuidado",
    shortTitle: "Autocuidado, límites y autoestima",
    subtitle: "Aprendé a cuidarte sin culpa y a construir vínculos más sanos.",
    intro:
      "Imaginá que tu vida emocional es un jardín. El autocuidado es regar, dar sol y podar; la autoestima es el suelo fértil; los límites son una cerca con puertas, no un muro.",
    metaphor:
      "Cuando el jardín se descuida, aparecen malezas como culpa y autoexigencia, plagas como comentarios hirientes, sequía por autoabandono o encharcamiento por decir “sí” a todo.",
    isForYou: [
      "Decís “sí” cuando querés decir “no”.",
      "Te cuesta descansar o pedir ayuda; buscás aprobación.",
      "Sostenés relaciones que duelen o tolerás faltas de respeto.",
      "Te cuesta expresar emociones y necesidades.",
    ],
    impact:
      "Puede generar desgaste, resentimiento, sensación de “no soy suficiente”, conflictos repetidos y soledad incluso estando acompañada/o.",
    howWeWork: [
      "Autoobservación amable: identificar necesidades y prioridades reales.",
      "Habilidades de comunicación: pedidos claros, escucha y negociación.",
      "Límites con respeto y manejo del conflicto.",
      "Fortalecer la autoestima desde acciones y valores, no desde la perfección.",
    ],
    outcomes: [
      "Frases y prácticas para decir “no” y pedir lo que necesitás.",
      "Mapas simples para decidir con qué relaciones avanzar, pausar o cerrar.",
      "Rutinas de autocuidado posibles, no ideales.",
    ],
    faq: [
      {
        q: "¿Y si la otra persona se enoja?",
        a: "Trabajamos cómo sostener el límite y cuidar el vínculo.",
      },
      {
        q: "¿Esto es coaching?",
        a: "Es terapia: exploramos historia, patrones y emociones.",
      },
      {
        q: "¿Sirve si ya hice terapia antes?",
        a: "Sí; lo adaptamos a tu proceso actual.",
      },
    ],
    ctaLabel: "Quiero poner límites y cuidarme mejor",
    seoTitle: "Terapia de autoestima y límites | Marcela Zamora",
    seoDescription:
      "Autocuidado, límites y autoestima. Terapia práctica y humana para expresarte, poner límites y cuidar tus relaciones.",
    primaryKeyword: "autoestima",
    secondaryKeywords: ["límites", "autocuidado", "relaciones"],
    relatedSlugs: ["estres-perfeccionismo", "imagen-corporal-conducta-alimentaria"],
  },
  {
    slug: "estres-perfeccionismo",
    title: "Estrés, perfeccionismo y rumia",
    h1: "Terapia para estrés, perfeccionismo y rumia",
    shortTitle: "Estrés y perfeccionismo",
    subtitle: "Menos vuelta en la cabeza, más foco y descanso real.",
    intro:
      "Imaginá que vas manejando con el acelerador a fondo (estrés) mientras tenés el freno de mano puesto (perfeccionismo). El motor ruge, gastás mucha gasolina y, aun así, avanzás a tirones.",
    metaphor:
      "El estrés te grita “¡más rápido, más cosas, ya!”; el perfeccionismo susurra “no arranqués hasta que esté perfecto”. La terapia es aprender a bajar el pie, soltar el freno y usar cambios reales.",
    isForYou: [
      "Sentís que “no te alcanza el día” o que todo tiene que salir perfecto.",
      "Procrastinás por miedo a equivocarte; revisás mil veces.",
      "Tenés dificultad para dormir o desconectar; dolores de cabeza o estómago.",
    ],
    impact:
      "Puede sentirse como mucho esfuerzo con poca satisfacción, ansiedad o depresión, conflictos y agotamiento.",
    howWeWork: [
      "Mapeo de exigencias: diferenciar alto estándar de perfeccionismo paralizante.",
      "Técnicas antirrumia y gestión del tiempo amable.",
      "Tolerancia al error y exposición a “lo suficientemente bueno”.",
      "Higiene del sueño y microdescansos que sí recuperan.",
    ],
    outcomes: [
      "Un método sencillo para priorizar y cerrar tareas.",
      "Rituales de cierre del día y del fin de semana.",
      "Más libertad para crear, aprender y disfrutar.",
    ],
    faq: [
      {
        q: "¿Voy a bajar mi rendimiento?",
        a: "No; buscamos rendimiento sostenible.",
      },
      {
        q: "¿Sirven las listas y apps?",
        a: "Sí, si respetan tus ritmos y no suman presión.",
      },
      {
        q: "¿Cómo empezamos?",
        a: "Ordenamos exigencias, prioridades y hábitos para que el descanso también tenga lugar.",
      },
    ],
    ctaLabel: "Quiero menos exigencia y más calma",
    seoTitle: "Terapia para estrés y perfeccionismo | Marcela Zamora",
    seoDescription:
      "Estrés, perfeccionismo y rumia. Terapia práctica para ordenar tu mente, priorizar y descansar sin culpa.",
    primaryKeyword: "estrés",
    secondaryKeywords: ["perfeccionismo", "rumia", "descanso"],
    relatedSlugs: ["terapia-ansiedad", "autocuidado-limites-autoestima"],
  },
  {
    slug: "terapia-depresion",
    title: "Depresión",
    h1: "Terapia para la depresión",
    shortTitle: "Depresión",
    subtitle: "Cuando todo pesa, no tenés por qué cargar sola/o.",
    intro:
      "Imaginá que tu mente y tu cuerpo son un teléfono en modo ahorro extremo: la batería marca 1%, el brillo baja, las apps se cierran solas y todo tarda.",
    metaphor:
      "No es flojera ni falta de ganas: es tu sistema intentando sobrevivir apagando funciones para ahorrar energía. La terapia no te pide correr con 1%; primero conectamos el cargador con pasos posibles.",
    isForYou: [
      "Tristeza o vacío persistente, apatía, falta de energía.",
      "Cambios en sueño y apetito, culpa, pensamientos negativos que vuelven.",
      "Aislamiento, lentitud, dificultad para concentrarte.",
      "Alerta: ideas de no valer o de no querer vivir.",
    ],
    impact:
      "Puede dificultar estudiar, trabajar y cuidar tu salud. La vida pierde color y aparece la sensación de que nada tiene sentido.",
    howWeWork: [
      "Evaluación cuidadosa y plan de seguridad si hace falta.",
      "Terapia basada en evidencia, por ejemplo activación conductual, TCC o ACT.",
      "Rutinas de apoyo: sueño, movimiento, alimentación y conexión social.",
      "Construcción de sentido: volver a lo que importa, paso a paso.",
      "Coordinación con medicina o psiquiatría cuando corresponde.",
    ],
    outcomes: [
      "Un mapa claro para atravesar el día, incluso en días difíciles.",
      "Acciones pequeñas que vuelven a encender interés y energía.",
      "Acompañamiento constante y sin juicios.",
    ],
    faq: [
      {
        q: "¿Y si no tengo ganas de nada?",
        a: "Empezamos con pasos mínimos, acompañados.",
      },
      {
        q: "¿Necesito medicación?",
        a: "A veces sí; lo valoramos y coordinamos en equipo.",
      },
      {
        q: "¿Qué digo a mi familia?",
        a: "Trabajamos cómo pedir ayuda y qué límites poner.",
      },
    ],
    ctaLabel: "Quiero empezar a sentirme mejor",
    seoTitle: "Terapia para depresión en Costa Rica | Marcela Zamora",
    seoDescription:
      "Depresión. Terapia con calidez y evidencia para recuperar energía, sentido y acompañamiento real.",
    primaryKeyword: "terapia para depresión",
    secondaryKeywords: ["depresión", "activación conductual", "acompañamiento"],
    relatedSlugs: ["terapia-ansiedad", "terapia-trauma"],
  },
];

// Terapia en línea (IMP-022). Borrador pendiente de revisión clínica y ética:
// docs/seo-audit/contenido/terapia-en-linea.md lista los marcadores y las fuentes.
// Solo resume lo ya publicado (FAQ, Contacto, Términos); lo no confirmado queda fuera.
export const ONLINE_THERAPY = {
  slug: "terapia-en-linea",
  title: "Terapia en línea",
  h1: "Terapia psicológica en línea",
  seoTitle: "Terapia psicológica en línea en Costa Rica | Marcela Zamora",
  seoDescription:
    "Sesiones de terapia por videollamada con Marcela Zamora, psicóloga en Costa Rica. Cómo funcionan, qué necesitás y cómo agendar.",
  primaryKeyword: "terapia psicológica en línea",
  // Fechas del borrador: actualizarlas al aprobar y publicar.
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  dateLabel: "9 de diciembre de 2026",
  whatsappText: "Hola, quiero información sobre terapia en línea.",
  subtitle:
    "Sesiones por videollamada con Marcela Zamora, psicóloga en Costa Rica, para llevar tu proceso desde un espacio privado donde te sintás cómoda.",
  howItWorks: [
    "La sesión es una conversación en tiempo real por videollamada, con el mismo encuadre de una sesión presencial.",
    "Generalmente dura alrededor de 50 minutos. La frecuencia se acuerda según tus objetivos y tu momento.",
    "Los detalles de conexión se coordinan al agendar.",
    "Si no te presentás ni te comunicás en los primeros 15 minutos, la cita se cancela. Si avisaste que llegarías tarde, la sesión se realiza en el tiempo restante.",
  ],
  evidence:
    "Las revisiones de estudios que comparan ambas modalidades encuentran que, para varios motivos de consulta como la ansiedad o la depresión, la terapia guiada por una profesional a distancia tiene resultados parecidos a los de la terapia presencial, y que el vínculo terapéutico se valora de forma similar. Eso no quiere decir que sea la mejor opción para todas las personas: lo conversamos en el primer contacto.",
  isForYou: [
    "Vivís lejos de Heredia o San José, o te cuesta desplazarte.",
    "Tu horario hace difícil llegar a un consultorio.",
    "Te sentís más cómoda hablando desde tu propio espacio.",
  ],
  inPerson:
    "Si en tu casa no hay un lugar para hablar con privacidad, si la conexión falla seguido o si preferís el encuentro cara a cara, también podés atenderte en Heredia o San José. En el primer contacto vemos juntas qué modalidad se ajusta mejor.",
  needs: [
    "Un espacio privado y tranquilo, donde nadie escuche la conversación.",
    "Conexión a internet estable.",
    "Un dispositivo con cámara y micrófono: computadora, tableta o celular.",
    "Auriculares, para cuidar tu privacidad.",
  ],
  privacy:
    "Lo que conversamos está protegido por el secreto profesional, igual que en una sesión presencial (Código de Ética del Colegio de Profesionales en Psicología de Costa Rica, art. 32). Para cuidar esa confidencialidad, conectate desde una red de confianza y no desde una red wifi pública.",
  payments:
    "Para confirmar tu espacio, el pago se hace el día antes de la sesión por transferencia bancaria, SINPE Móvil o tarjeta. Una vez confirmada y pagada la cita no hay devoluciones, y si no te presentás se cobra un recargo para reagendar.",
  faq: [
    {
      q: "¿La terapia en línea es tan seria como la presencial?",
      a: "Es el mismo proceso terapéutico, con el mismo encuadre, la misma confidencialidad y la misma responsabilidad profesional. Lo que cambia es el medio.",
    },
    {
      q: "¿Puedo cambiar de modalidad más adelante?",
      a: "Ambas modalidades están disponibles. Si en algún momento preferís cambiar, lo conversamos.",
    },
    {
      q: "¿Puedo contar mi situación por WhatsApp?",
      a: "Por WhatsApp coordinamos la cita y resolvemos dudas sobre el servicio. Lo que querés trabajar lo conversamos en sesión, donde se puede abordar con el cuidado que merece.",
    },
  ],
  crisis:
    "La terapia en línea y el WhatsApp no son canales de emergencia. Si estás en peligro o pensando en hacerte daño, llamá al 9-1-1. También podés llamar gratis a la línea Aquí Estoy del Colegio de Profesionales en Psicología: 800-2737869 (lunes a viernes de 2 p. m. a 10 p. m., sábados de 9 a. m. a 4 p. m.).",
  disclaimer: "Este contenido es informativo y no sustituye una evaluación profesional.",
  sources: [
    {
      label: "Zandieh y colaboradores (2024). Terapia cognitivo-conductual a distancia guiada por terapeuta frente a presencial: revisión sistemática y metaanálisis. CMAJ.",
      url: "https://doi.org/10.1503/cmaj.230274",
    },
    {
      label: "Giovanetti y colaboradores (2022). Teleterapia frente a psicoterapia presencial para la depresión: metaanálisis. Telemedicine and e-Health.",
      url: "https://pubmed.ncbi.nlm.nih.gov/35007437/",
    },
    {
      label: "Seuling y colaboradores (2024). Alianza terapéutica en psicoterapia por videollamada frente a presencial: revisión sistemática y metaanálisis. Journal of Telemedicine and Telecare.",
      url: "https://pubmed.ncbi.nlm.nih.gov/36974478/",
    },
    {
      label: "Colegio de Profesionales en Psicología de Costa Rica. Código de Ética y Deontológico.",
      url: "https://psicologiacr.com/wp-content/uploads/2017/05/RE-F-002_Codigo_de_etica_CPPCR.pdf",
    },
    {
      label: "Colegio de Profesionales en Psicología de Costa Rica. Línea Aquí Estoy: 800-2737869.",
      url: "https://psicologiacr.com/actualiza-tu-agenda-aqui-estoy-ahora-es-800-aqestoy-800-273-7869/",
    },
    {
      label: "Oficina de Bienestar y Salud, Universidad de Costa Rica. Directorio de Salud Mental (actualizado en mayo de 2026).",
      url: "https://obs.ucr.ac.cr/wp-content/uploads/2026/08/Directorio-agosto-2026.pdf",
    },
  ],
};

// Artículos de /recursos (IMP-027). Cada uno es un borrador hasta su revisión clínica:
// docs/seo-audit/contenido/<slug>.md lista los marcadores y las fuentes.
// `serviceSlug` agrega el enlace desde la página de servicio relacionada.
export const ARTICLES = [
  {
    slug: "limites-sin-culpa",
    draft: true, // TODO: quitar al aprobar (y su entrada de noindexFiles en scripts/seo.config.mjs)
    title: "Límites sin culpa",
    resourceTitle: "Guía para poner límites sin culpa",
    serviceSlug: "autocuidado-limites-autoestima",
    workshop: "Taller de Límites",
    h1: "Cómo poner límites sin culpa",
    seoTitle: "Cómo poner límites sin culpa: guía breve | Marcela Zamora",
    seoDescription:
      "Qué es un límite personal, por qué aparece la culpa al ponerlo y una práctica sencilla para empezar a decir que no con respeto.",
    // Fechas del borrador: actualizarlas al aprobar y publicar.
    datePublished: "2026-12-09",
    dateModified: "2026-12-09",
    dateLabel: "9 de diciembre de 2026",
    whatsappText: "Hola, quiero información sobre el Taller de Límites o sobre una consulta.",
    intro:
      "Poner un límite es decir hasta dónde sí y desde dónde no: con tu tiempo, tu energía, tu cuerpo o tus emociones. A muchas personas no les cuesta tanto saber qué quieren decir como sostener la culpa que aparece justo después. Esta guía explica de dónde puede venir esa culpa y propone una práctica sencilla para empezar.",
    sections: [
      {
        h2: "Qué es un límite personal",
        paragraphs: [
          "Un límite es una forma de cuidar lo que necesitás sin dejar de respetar a la otra persona. Una imagen que ayuda: los límites son una cerca con puertas, no un muro. Dejan claro dónde empieza tu espacio y, al mismo tiempo, tienen puertas para que entren las personas y las cosas que elegís.",
          "Poner límites tiene mucho que ver con la asertividad: expresar lo que pensás y necesitás de forma directa, respetando también los derechos de los demás.",
        ],
        items: [
          "Tu tiempo: cuánto podés dar sin descuidar tu descanso.",
          "Tu trabajo: qué tareas podés asumir y cuáles no.",
          "Tu cuerpo: qué comentarios o contactos aceptás.",
          "Tus conversaciones: de qué temas querés hablar y de cuáles no.",
        ],
      },
      {
        h2: "Por qué aparece la culpa",
        paragraphs: [
          "La culpa es una emoción que aparece cuando evaluamos que hicimos algo mal, y suele venir con ganas de repararlo. Al decir que no, la mente puede leer ese «no» como una falta, aunque no lo sea: no asumir algo que no podés sostener no es lo mismo que hacerle daño a alguien. Sentir culpa no significa, por sí solo, que hiciste algo malo.",
          "La forma de comunicarnos se construye con nuestras experiencias de vida y tiende a mantenerse en el tiempo, pero se puede aprender otra. Decir siempre que sí también tiene un costo: puede llevar a estrés, resentimiento y enojo que se acumula, y con el tiempo daña las relaciones.",
        ],
      },
      {
        h2: "Ejemplos cotidianos",
        paragraphs: ["Son situaciones generales, no casos reales. Las frases son solo una idea: lo importante es que suenen a vos."],
        items: [
          "En el trabajo, te piden otra tarea y ya tenés la semana llena: «Esta semana no puedo asumirlo. Si es urgente, veamos qué otra tarea se puede mover».",
          "En la familia, te piden favores todos los días: «Me gusta ayudarte, y esta semana solo puedo el sábado».",
          "Con amistades, hay comentarios sobre tu cuerpo o tu comida: «Prefiero que no hablemos de mi cuerpo».",
          "Con tu tiempo, te escriben del trabajo de noche: «Te respondo mañana en horario laboral».",
        ],
      },
      {
        h2: "Una práctica sencilla para empezar",
        ordered: true,
        items: [
          "Elegí una situación de bajo riesgo, con alguien de confianza, antes de una conversación difícil.",
          "Escribí lo que querés decir en primera persona: «no estoy de acuerdo», «me gustaría que…», en lugar de «vos siempre…».",
          "Hacelo corto. «No, no puedo hacerlo ahora» es suficiente; si querés explicar, que sea breve.",
          "Practicalo en voz alta, frente al espejo o con alguien que te dé su opinión.",
          "Después, notá qué pasó y qué sentiste. Si aparece culpa, preguntate si de verdad hiciste daño o si solo dijiste que no.",
        ],
        paragraphs: ["Poner límites se aprende con tiempo y práctica. Si llevás años sin hacerlo, es esperable que no salga de un día para otro."],
      },
      {
        h2: "Cuándo conviene pedir ayuda profesional",
        items: [
          "Lo intentaste varias veces y no lográs sostener los límites.",
          "El miedo, la ansiedad, el enojo o la culpa te paralizan o te desbordan.",
          "Sostenés relaciones que te duelen o en las que no te respetan.",
          "Decir que sí a todo te está dejando sin energía.",
        ],
      },
    ],
    crisis:
      "Si en una relación hay violencia o sentís que estás en peligro, no es un tema de límites: llamá al 9-1-1. La línea Aquí Estoy del Colegio de Profesionales en Psicología, 800-2737869, es gratuita y también atiende situaciones de violencia (lunes a viernes de 2 p. m. a 10 p. m., sábados de 9 a. m. a 4 p. m.).",
    therapy:
      "En terapia, los límites se trabajan identificando lo que necesitás, practicando pedidos claros y aprendiendo a sostener el límite cuidando el vínculo. También podés empezar por el Taller de Límites, un formato breve de 2 a 3 horas para personas, equipos o grupos.",
    disclaimer: "Este contenido es informativo y no sustituye una evaluación profesional.",
    sources: [
      {
        label: "Mayo Clinic. Ser asertivo: reduzca el estrés, comuníquese mejor (actualizado el 11 de mayo de 2026).",
        url: "https://www.mayoclinic.org/es/healthy-lifestyle/stress-management/in-depth/assertive/art-20044644",
      },
      {
        label: "American Psychological Association. APA Dictionary of Psychology: guilt (culpa).",
        url: "https://dictionary.apa.org/guilt",
      },
      {
        label: "Colegio de Profesionales en Psicología de Costa Rica. Línea Aquí Estoy: 800-2737869.",
        url: "https://psicologiacr.com/actualiza-tu-agenda-aqui-estoy-ahora-es-800-aqestoy-800-273-7869/",
      },
      {
        label: "Oficina de Bienestar y Salud, Universidad de Costa Rica. Directorio de Salud Mental (actualizado en mayo de 2026).",
        url: "https://obs.ucr.ac.cr/wp-content/uploads/2026/08/Directorio-agosto-2026.pdf",
      },
    ],
  },
  {
    slug: "relacion-con-la-comida",
    draft: true, // TODO: quitar al aprobar (y su entrada de noindexFiles en scripts/seo.config.mjs)
    title: "Relación con la comida",
    resourceTitle: "Guía: relación con la comida",
    serviceSlug: "imagen-corporal-conducta-alimentaria",
    workshop: "Taller BIP",
    h1: "Cómo mejorar tu relación con la comida",
    seoTitle: "Cómo mejorar la relación con la comida | Marcela Zamora",
    seoDescription:
      "Culpa al comer, reglas rígidas y señales para consultar, sin dietas ni tests. Cuándo hace falta un equipo y cómo se acompaña en terapia.",
    // Fechas del borrador: actualizarlas al aprobar y publicar.
    datePublished: "2026-12-09",
    dateModified: "2026-12-09",
    dateLabel: "9 de diciembre de 2026",
    whatsappText: "Hola, quiero información sobre el acompañamiento en imagen corporal y relación con la comida.",
    intro:
      "Comer no es solo nutrirse: también es compartir, celebrar, descansar y, a veces, calmar lo que sentimos. Cuando la comida se llena de reglas, culpa o miedo, ocupa cada vez más espacio en el día. Esta guía no trae dietas ni tests: explica qué se entiende por relación con la comida, qué señales vale la pena conversar con una profesional y cómo se acompaña en terapia.",
    sections: [
      {
        h2: "Qué se entiende por relación con la comida",
        paragraphs: [
          "Hablamos de relación con la comida para referirnos a cómo vivís el comer: qué pensás y sentís antes, durante y después, y cuánto espacio ocupan la comida y el cuerpo en tu cabeza. No se trata de comer «perfecto», sino de cómo te trata la forma en que comés.",
        ],
      },
      {
        h2: "La culpa y las reglas rígidas",
        paragraphs: [
          "Quizás te pasa que hay comidas «prohibidas», que contás o compensás lo que comés, o que después de comer aparece la culpa y te prometés empezar de nuevo el lunes. La culpa es una emoción que aparece cuando sentimos que hicimos algo mal; pero comer no es una falta moral.",
          "Sentir angustia, vergüenza o culpa por comer, y hacer dietas una y otra vez, están entre las señales que conviene mirar con atención. Y algo importante: las personas con un trastorno de la alimentación no eligieron tenerlo.",
        ],
      },
      {
        h2: "Señales para consultar",
        paragraphs: [
          "Esta lista no es un test ni sirve para diagnosticar. Si te reconocés en alguna de estas situaciones, vale la pena conversarlo con una profesional:",
        ],
        items: [
          "La comida, el peso o la forma de tu cuerpo ocupan gran parte de tus pensamientos.",
          "Hacés dietas una y otra vez, o seguís reglas muy rígidas sobre qué y cuánto comer.",
          "Sentís culpa, angustia o vergüenza después de comer.",
          "Comés a escondidas o evitás comer con otras personas.",
          "A veces sentís que perdés el control con la comida.",
          "Intentás compensar lo que comiste, por ejemplo con ayunos o ejercicio en exceso.",
          "Tu ánimo depende del número en la balanza o de cómo te queda la ropa.",
        ],
      },
      {
        h2: "Por qué a veces hace falta un equipo",
        paragraphs: [
          "Los trastornos de la alimentación pueden afectar la salud física y mental, y pueden presentarse con cualquier peso: no se reconocen con solo mirar a alguien. Por eso su tratamiento suele combinar psicoterapia, seguimiento médico de la salud física y acompañamiento nutricional, y en algunos casos medicación o atención hospitalaria.",
          "En el acompañamiento psicológico no se indican dietas ni medicamentos: cuando hace falta, se coordina con medicina, nutrición o psiquiatría. La familia también puede ayudar a buscar ayuda y a sostener el tratamiento.",
        ],
      },
    ],
    crisis:
      "Si tenés síntomas físicos que te asustan, como desmayos o dolor en el pecho, buscá atención médica de inmediato o llamá al 9-1-1. Si estás en una crisis emocional o pensando en hacerte daño, también podés llamar gratis a la línea Aquí Estoy del Colegio de Profesionales en Psicología: 800-2737869 (lunes a viernes de 2 p. m. a 10 p. m., sábados de 9 a. m. a 4 p. m.).",
    therapy:
      "En terapia se trabaja sin cultura de dieta: psicoeducación sobre imagen corporal y nutrición sin dietas punitivas, trabajo con valores para que tu valor no dependa del cuerpo y un lenguaje más respetuoso con el cuerpo propio y el de tu familia. También hay sesiones de apoyo para el entorno, y el taller BIP (Body Image Positive), un formato breve de 2 a 3 horas.",
    disclaimer: "Este contenido es informativo y no sustituye una evaluación profesional.",
    sources: [
      {
        label: "National Institute of Mental Health (NIMH). Trastornos de la alimentación: lo que debe saber.",
        url: "https://www.nimh.nih.gov/health/publications/espanol/los-trastornos-de-la-alimentacion",
      },
      {
        label: "NICE. Eating disorders: recognition and treatment (NG69).",
        url: "https://www.nice.org.uk/guidance/ng69",
      },
      {
        label: "American Psychological Association. APA Dictionary of Psychology: guilt (culpa).",
        url: "https://dictionary.apa.org/guilt",
      },
      {
        label: "Colegio de Profesionales en Psicología de Costa Rica. Línea Aquí Estoy: 800-2737869.",
        url: "https://psicologiacr.com/actualiza-tu-agenda-aqui-estoy-ahora-es-800-aqestoy-800-273-7869/",
      },
      {
        label: "Oficina de Bienestar y Salud, Universidad de Costa Rica. Directorio de Salud Mental (actualizado en mayo de 2026).",
        url: "https://obs.ucr.ac.cr/wp-content/uploads/2026/08/Directorio-agosto-2026.pdf",
      },
    ],
  },
  {
    slug: "primera-sesion",
    draft: true, // TODO: quitar al aprobar (y su entrada de noindexFiles en scripts/seo.config.mjs)
    title: "La primera sesión",
    // Sin servicio asociado: los botones del cierre salen de `links`.
    links: [
      { to: "/terapia-en-linea", label: "Terapia en línea" },
      { to: "/terminos-y-condiciones", label: "Términos y condiciones" },
      { to: "/contacto", label: "Contacto" },
    ],
    h1: "Cómo es la primera sesión con una psicóloga",
    seoTitle: "Cómo es la primera sesión con una psicóloga | Marcela Zamora",
    seoDescription:
      "Qué pasa en la primera sesión, cuánto dura, cómo se acuerda la frecuencia, qué podés preparar y cómo se agenda y se paga la cita.",
    // Fechas del borrador: actualizarlas al aprobar y publicar.
    datePublished: "2026-12-10",
    dateModified: "2026-12-10",
    dateLabel: "10 de diciembre de 2026",
    whatsappText: "Hola, quiero agendar una primera sesión.",
    intro:
      "Pedir una primera cita puede traer dudas: qué se habla, cuánto dura o qué hay que llevar. Esta guía cuenta cómo es la primera sesión conmigo, para que llegués sabiendo qué esperar.",
    sections: [
      {
        h2: "Qué pasa en la primera sesión",
        paragraphs: [
          "La primera sesión es para conocernos y entender qué te trae. No hace falta llegar con todo ordenado ni saber por dónde empezar: contás lo que querés contar, a tu ritmo.",
        ],
        items: [
          "Un espacio para contar qué te trae aquí y qué te gustaría que cambie.",
          "Una mirada comprensiva a tus síntomas (lo que sentís) y a tus necesidades (lo que importa).",
          "Recomendaciones iniciales y un plan de trabajo claro: frecuencia, duración aproximada y próximas acciones.",
          "Si algo no te funciona, lo hablamos: la terapia es un trabajo en equipo.",
        ],
      },
      {
        h2: "Cuánto dura y cada cuánto nos vemos",
        paragraphs: [
          "Generalmente la sesión dura alrededor de 50 minutos. La frecuencia se acuerda según tus objetivos y tu momento.",
          "No hay una duración única para todo el proceso: depende de tu motivo de consulta, tus objetivos y tu ritmo. Los avances se revisan periódicamente para que el proceso tenga dirección.",
        ],
      },
      {
        h2: "En línea o presencial",
        paragraphs: [
          "La primera sesión puede ser por videollamada o presencial en Heredia o San José. En el primer contacto vemos qué modalidad se ajusta mejor a tu momento.",
          "Si es en línea, buscá un espacio privado donde nadie escuche la conversación, con buena conexión y, si podés, con auriculares.",
        ],
      },
      {
        h2: "Qué podés preparar",
        paragraphs: ["No es obligatorio preparar nada. Si te ayuda a llegar más tranquila o tranquilo, podés:"],
        items: [
          "Anotar en pocas palabras qué te trae y desde cuándo.",
          "Pensar qué te gustaría que cambie.",
          "Apuntar las preguntas que tengas sobre la forma de trabajo.",
        ],
      },
      {
        h2: "Confidencialidad",
        paragraphs: [
          "Lo que conversamos está protegido por el secreto profesional (Código de Ética del Colegio de Profesionales en Psicología de Costa Rica, art. 32).",
        ],
      },
      {
        h2: "Cómo se agenda y se paga",
        items: [
          "Podés escribir por WhatsApp o reservar en la agenda en línea. Si no sabés qué servicio elegir, empezá con un mensaje breve y lo vemos.",
          "Para confirmar tu espacio, el pago se hace el día antes de la sesión, por transferencia bancaria, SINPE Móvil o tarjeta. No se recibe efectivo.",
          "Una vez confirmada y pagada la cita, no hay devoluciones.",
          "Si no te presentás ni te comunicás en los primeros 15 minutos, la cita se cancela. Si avisaste que llegarías tarde, la sesión se hace en el tiempo restante.",
        ],
        paragraphs: ["Estas son las condiciones principales; el detalle completo está en los términos y condiciones."],
      },
    ],
    crisis:
      "La primera sesión y el WhatsApp no son canales de emergencia. Si estás en peligro o pensando en hacerte daño, llamá al 9-1-1. También podés llamar gratis a la línea Aquí Estoy del Colegio de Profesionales en Psicología: 800-2737869 (lunes a viernes de 2 p. m. a 10 p. m., sábados de 9 a. m. a 4 p. m.).",
    therapy:
      "Si querés empezar, escribime por WhatsApp con un mensaje breve y coordinamos tu primera sesión, en línea o presencial.",
    disclaimer: "Este contenido es informativo y no sustituye una evaluación profesional.",
    sources: [
      {
        label: "Colegio de Profesionales en Psicología de Costa Rica. Código de Ética y Deontológico.",
        url: "https://psicologiacr.com/wp-content/uploads/2017/05/RE-F-002_Codigo_de_etica_CPPCR.pdf",
      },
      {
        label: "Colegio de Profesionales en Psicología de Costa Rica. Línea Aquí Estoy: 800-2737869.",
        url: "https://psicologiacr.com/actualiza-tu-agenda-aqui-estoy-ahora-es-800-aqestoy-800-273-7869/",
      },
      {
        label: "Oficina de Bienestar y Salud, Universidad de Costa Rica. Directorio de Salud Mental (actualizado en mayo de 2026).",
        url: "https://obs.ucr.ac.cr/wp-content/uploads/2026/08/Directorio-agosto-2026.pdf",
      },
    ],
  },
  {
    slug: "imagen-corporal-positiva",
    draft: true, // TODO: quitar al aprobar (y su entrada de noindexFiles en scripts/seo.config.mjs)
    title: "Imagen corporal positiva",
    resourceTitle: "Relación amable con el cuerpo",
    serviceSlug: "imagen-corporal-conducta-alimentaria",
    workshop: "Taller BIP",
    h1: "Imagen corporal positiva: una relación más amable con tu cuerpo",
    seoTitle: "Imagen corporal positiva: qué es y cómo empezar",
    seoDescription:
      "Qué es la imagen corporal positiva, qué no es, prácticas sencillas con respaldo en investigación y cuándo conviene pedir ayuda profesional.",
    // Fechas del borrador: actualizarlas al aprobar y publicar.
    datePublished: "2026-12-10",
    dateModified: "2026-12-10",
    dateLabel: "10 de diciembre de 2026",
    whatsappText: "Hola, quiero información sobre el Taller BIP o sobre el acompañamiento en imagen corporal.",
    intro:
      "La imagen corporal es la forma en que pensás, sentís y mirás tu cuerpo. Tener una imagen corporal positiva no es verse de cierta manera ni estar conforme con todo: es poder tratar a tu cuerpo con respeto, también en los días difíciles. Esta guía explica qué significa y propone algunas prácticas para empezar.",
    sections: [
      {
        h2: "Qué es una imagen corporal positiva",
        paragraphs: [
          "En la investigación, la imagen corporal positiva no es solo la ausencia de una imagen negativa: es algo propio, con varias partes. Incluye cosas como estas:",
        ],
        items: [
          "Apreciar tu cuerpo por lo que es y por lo que te permite hacer.",
          "Aceptarlo y respetarlo, aunque haya partes que te gustaría cambiar.",
          "Entender la belleza de una forma amplia, no con un solo modelo.",
          "Cuidar tu apariencia sin que defina tu valor.",
          "Filtrar los mensajes sobre el cuerpo: dejar pasar los que te cuidan y no quedarte con los que te dañan.",
        ],
      },
      {
        h2: "Qué no es",
        items: [
          "No es pensar que tu cuerpo es perfecto ni sentirte bien con él todo el tiempo.",
          "No es descuidar tu salud ni dejar de cuidarte.",
          "No es algo fijo: la forma en que te relacionás con tu cuerpo puede cambiar con el tiempo.",
        ],
      },
      {
        h2: "Prácticas sencillas para empezar",
        paragraphs: [
          "No son un tratamiento ni una receta: son ideas generales que algunas personas encuentran útiles. Tomá las que te sirvan.",
        ],
        items: [
          "Notá lo que tu cuerpo hace por vos: caminar, abrazar, descansar, sentir. En un estudio con mujeres que tenían una imagen corporal negativa, escribir sobre lo que su cuerpo les permite hacer mejoró la apreciación de su cuerpo.",
          "Hablate como le hablarías a alguien que querés. La autocompasión se asocia con una imagen corporal más positiva, y las intervenciones de autocompasión mostraron beneficios en estudios controlados.",
          "Elegí qué mensajes dejás entrar: revisá qué cuentas o conversaciones te llevan a compararte y cuáles te hacen bien.",
          "Poné límites a los comentarios sobre tu cuerpo o el de otras personas, y cuidá cómo hablás del cuerpo en tu casa.",
        ],
      },
      {
        h2: "Cuándo conviene pedir ayuda profesional",
        paragraphs: ["Esta lista no es un test. Si te reconocés en alguna de estas situaciones, vale la pena conversarlo con una profesional:"],
        items: [
          "Vivís comparándote o evitando fotos.",
          "Tu ánimo depende del número en la balanza o de cómo te queda la ropa.",
          "Pensar en tu cuerpo te quita tiempo, energía o ganas de compartir con otras personas.",
          "Además del cuerpo, la comida se volvió una fuente de culpa, reglas o angustia.",
        ],
      },
    ],
    crisis:
      "Si tenés síntomas físicos que te asustan, como desmayos o dolor en el pecho, buscá atención médica de inmediato o llamá al 9-1-1. Si estás en una crisis emocional o pensando en hacerte daño, también podés llamar gratis a la línea Aquí Estoy del Colegio de Profesionales en Psicología: 800-2737869 (lunes a viernes de 2 p. m. a 10 p. m., sábados de 9 a. m. a 4 p. m.).",
    therapy:
      "En terapia se trabaja con psicoeducación sobre imagen corporal, trabajo con valores para que tu valor no dependa del cuerpo y un lenguaje más respetuoso con el cuerpo propio y el de tu familia, sin cultura de dieta. El taller BIP (Body Image Positive) es un formato breve de 2 a 3 horas para trabajar una relación más amable con el cuerpo.",
    disclaimer: "Este contenido es informativo y no sustituye una evaluación profesional.",
    sources: [
      {
        label: "Tylka y Wood-Barcalow (2015). Qué es y qué no es la imagen corporal positiva: bases conceptuales y definición. Body Image.",
        url: "https://doi.org/10.1016/j.bodyim.2015.04.001",
      },
      {
        label: "Alleva y colaboradores (2015). Expand Your Horizon: un programa que mejora la imagen corporal enfocándose en la funcionalidad del cuerpo. Body Image.",
        url: "https://doi.org/10.1016/j.bodyim.2015.07.001",
      },
      {
        label: "Turk y Waller (2020). Autocompasión en problemas de alimentación e imagen corporal: revisión sistemática y metaanálisis. Clinical Psychology Review.",
        url: "https://doi.org/10.1016/j.cpr.2020.101856",
      },
      {
        label: "Colegio de Profesionales en Psicología de Costa Rica. Línea Aquí Estoy: 800-2737869.",
        url: "https://psicologiacr.com/actualiza-tu-agenda-aqui-estoy-ahora-es-800-aqestoy-800-273-7869/",
      },
      {
        label: "Oficina de Bienestar y Salud, Universidad de Costa Rica. Directorio de Salud Mental (actualizado en mayo de 2026).",
        url: "https://obs.ucr.ac.cr/wp-content/uploads/2026/08/Directorio-agosto-2026.pdf",
      },
    ],
  },
  {
    slug: "ansiedad-cuando-pedir-ayuda",
    draft: true, // TODO: quitar al aprobar (y su entrada de noindexFiles en scripts/seo.config.mjs)
    title: "Ansiedad: cuándo pedir ayuda",
    resourceTitle: "Guía: ansiedad, cuándo pedir ayuda",
    serviceSlug: "terapia-ansiedad",
    h1: "Ansiedad: cuándo pedir ayuda profesional",
    seoTitle: "Ansiedad: cuándo pedir ayuda profesional | Marcela Zamora",
    seoDescription:
      "Cuándo la ansiedad deja de ser útil, señales para consultar sin tests, una respiración lenta para empezar y qué se trabaja en terapia.",
    // Fechas del borrador: actualizarlas al aprobar y publicar.
    datePublished: "2026-12-10",
    dateModified: "2026-12-10",
    dateLabel: "10 de diciembre de 2026",
    whatsappText: "Hola, quiero información sobre terapia para la ansiedad.",
    intro:
      "Todas las personas sentimos ansiedad en algún momento: es una alarma que nos prepara ante lo que puede salir mal. El problema aparece cuando la alarma no se apaga. Esta guía explica cuándo conviene consultar, propone una respiración sencilla para los momentos difíciles y cuenta qué se trabaja en terapia.",
    sections: [
      {
        h2: "Cuándo la ansiedad deja de ser útil",
        paragraphs: [
          "Sentir ansiedad antes de una entrevista, un examen o una conversación difícil es esperable. Deja de ser útil cuando el miedo o la preocupación son intensos y excesivos para la situación, cuesta controlarlos, duran mucho tiempo y empiezan a dificultar tu día a día: el trabajo, el estudio, la familia o la vida social.",
          "Los trastornos de ansiedad son los problemas de salud mental más comunes en el mundo, y existen tratamientos eficaces. Pedir ayuda no es exagerar.",
        ],
      },
      {
        h2: "Señales para consultar",
        paragraphs: ["Esta lista no es un test ni sirve para diagnosticar. Si te reconocés en varias de estas situaciones y se mantienen en el tiempo, vale la pena conversarlo con una profesional:"],
        items: [
          "Te preocupás por muchas cosas y te cuesta apagar la mente.",
          "Evitás lugares, personas o situaciones por miedo a lo que pueda pasar.",
          "Te cuesta concentrarte, tomar decisiones o dormir.",
          "Te sentís con tensión, inquietud o irritabilidad casi todo el tiempo.",
          "Tenés molestias físicas como palpitaciones, malestar en el estómago, sudoración o temblores.",
          "Hay momentos de pánico o una sensación de que algo malo va a pasar.",
          "La ansiedad te está quitando tiempo, energía o cosas que antes disfrutabas.",
        ],
      },
      {
        h2: "Una respiración lenta para empezar",
        paragraphs: [
          "Las técnicas de relajación, como la respiración lenta, pueden ayudar a manejar los síntomas. No reemplazan un tratamiento, pero son una herramienta que podés usar en cualquier lugar:",
        ],
        ordered: true,
        items: [
          "Ponete en una posición cómoda: de pie, sentada o sentado con la espalda apoyada, o acostada o acostado.",
          "Dejá que el aire baje hasta el abdomen, sin forzarlo.",
          "Inhalá por la nariz de forma suave y pareja. Si te ayuda, contá despacio del 1 al 5.",
          "Exhalá por la boca, también suave, contando otra vez del 1 al 5.",
          "Repetilo durante al menos 5 minutos. Funciona mejor si lo practicás todos los días, no solo en los momentos difíciles.",
        ],
      },
      {
        h2: "Otros cuidados que ayudan",
        items: [
          "Evitar o reducir el alcohol y no consumir drogas, porque pueden empeorar la ansiedad.",
          "Moverte con frecuencia, aunque sea salir a caminar.",
          "Mantener, en lo posible, horarios regulares para comer y dormir.",
          "Practicar unos minutos de atención plena (mindfulness) al día.",
        ],
      },
      {
        h2: "Qué se trabaja en terapia",
        paragraphs: [
          "La terapia psicológica es una parte esencial del tratamiento de la ansiedad. Ayuda a aprender otras formas de pensar, de afrontar la ansiedad y de relacionarte con ella, para volver poco a poco a las situaciones que hoy evitás. Las intervenciones con más respaldo científico se basan en la terapia cognitivo-conductual, que incluye la exposición gradual a lo que da miedo.",
          "Puede hacerse de forma presencial o en línea. Si en algún momento hace falta medicación, la valora y la indica un médico.",
        ],
      },
    ],
    crisis:
      "Si tenés dolor en el pecho, falta de aire o no sabés si lo que sentís es una crisis de ansiedad u otra cosa, buscá atención médica de inmediato o llamá al 9-1-1. Si estás en una crisis de ansiedad o pensando en hacerte daño, podés llamar gratis a la línea Aquí Estoy del Colegio de Profesionales en Psicología: 800-2737869 (lunes a viernes de 2 p. m. a 10 p. m., sábados de 9 a. m. a 4 p. m.).",
    therapy:
      "En terapia trabajamos herramientas para calmar cuerpo y mente, pasos concretos para retomar actividades y vínculos, y prácticas simples entre sesiones que se adaptan a tu semana. Si te da miedo exponerte, lo hacemos de a poco, con contención y dirección.",
    disclaimer: "Este contenido es informativo y no sustituye una evaluación profesional.",
    sources: [
      {
        label: "Organización Mundial de la Salud. Trastornos de ansiedad, nota descriptiva (15 de septiembre de 2026).",
        url: "https://www.who.int/es/news-room/fact-sheets/detail/anxiety-disorders",
      },
      {
        label: "NHS (Reino Unido). Breathing exercises for stress (revisada el 12 de junio de 2026).",
        url: "https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/",
      },
      {
        label: "Colegio de Profesionales en Psicología de Costa Rica. Línea Aquí Estoy: 800-2737869.",
        url: "https://psicologiacr.com/actualiza-tu-agenda-aqui-estoy-ahora-es-800-aqestoy-800-273-7869/",
      },
      {
        label: "Oficina de Bienestar y Salud, Universidad de Costa Rica. Directorio de Salud Mental (actualizado en mayo de 2026).",
        url: "https://obs.ucr.ac.cr/wp-content/uploads/2026/08/Directorio-agosto-2026.pdf",
      },
    ],
  },
];
