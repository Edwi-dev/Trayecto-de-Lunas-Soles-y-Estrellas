/* =========================================================================
   TRAYECTO DE LUNAS, SOLES Y ESTRELLAS — CONTENIDO DE LA PLATAFORMA
   -------------------------------------------------------------------------
   Este archivo es el ÚNICO que hay que editar para cambiar textos, agregar
   actividades, colaboradores o patrocinadores. No requiere programar:
   copie un bloque { ... } existente, péguelo debajo y cambie los textos.

   Idiomas: es (español), en (inglés), nl (holandés), lac (lacandón / hach t'an).
   Si un texto no existe en un idioma, se muestra en español automáticamente.
   ========================================================================= */

window.SITE = {
  // --- Interruptores generales ------------------------------------------
  config: {
    // Mientras dure el auspicio del FONCA 2026 la tienda permanece oculta.
    // Cambie a true cuando se autorice la venta de contenidos y productos.
    tiendaActiva: false,
    // Correo de contacto que aparece en el pie de página.
    correo: "contacto@trayectos.mx",
    portonUrl: "#/porton",
  },

  idiomas: [
    { code: "es", label: "Español", short: "ES" },
    { code: "en", label: "English", short: "EN" },
    { code: "nl", label: "Nederlands", short: "NL" },
    { code: "lac", label: "Hach t'an (lacandón)", short: "LAC" },
  ],

  // --- Textos de la interfaz --------------------------------------------
  ui: {
    es: {
      skip: "Saltar al contenido",
      menu: "Menú",
      nav_home: "Inicio",
      nav_chapters: "Capítulos",
      nav_collab: "Colaboradores",
      nav_porton: "Portón de Atrás",
      nav_sponsors: "Patrocinadores",
      nav_store: "Tienda",
      a11y: "Accesibilidad",
      a11y_title: "Ajustes de accesibilidad",
      text_size: "Tamaño de texto",
      smaller: "Reducir texto",
      larger: "Aumentar texto",
      contrast: "Alto contraste",
      underline: "Subrayar enlaces",
      motion: "Detener animaciones",
      reset: "Restablecer",
      close: "Cerrar",
      language: "Idioma",
      intro: "Introducción",
      index: "Índice",
      history: "Historia de Trayectos",
      howto: "Cómo usar la plataforma",
      chapter: "Capítulo",
      enter: "Entrar al capítulo",
      sec_publicaciones: "Publicaciones",
      sec_obras: "Obras artísticas",
      sec_cursos: "Cursos",
      sec_envivo: "Transmisión en vivo",
      sec_tienda: "Productos de este capítulo",
      read: "Leer como libro",
      download: "Descargar",
      watch: "Ver video",
      listen: "Escuchar",
      transcript: "Transcripción",
      open_link: "Abrir enlace",
      live_next: "Próxima transmisión",
      live_none: "No hay transmisiones programadas por ahora.",
      empty: "Contenido en preparación. Vuelva pronto.",
      store_off: "La venta de contenidos y productos estará disponible al concluir el periodo del estímulo FONCA 2026.",
      collab_intro: "Personas y colectivos que dan vida a cada trayecto.",
      sponsors_intro: "Este proyecto es posible gracias al apoyo de instituciones y personas. Si desea sumarse, escríbanos.",
      sponsor_cta: "Quiero apoyar",
      porton_intro: "Espacio físico vinculado a la plataforma.",
      back: "Volver",
      prev: "Capítulo anterior",
      next: "Capítulo siguiente",
      footer_support: "Proyecto beneficiario del Sistema Creación, Secretaría de Cultura de México — Creadores Escénicos con Trayectoria, Interdisciplina 2026–2029.",
      lac_notice: "La traducción al hach t'an (lacandón) se está elaborando con hablantes de la lengua. Mientras tanto se muestra el texto en español.",
      cv: "Semblanza",
      chapter_in: "Participa en",
      book_reader: "Lector de libro",
      page_of: "Página",
      not_found: "Página no encontrada",
    },
    en: {
      skip: "Skip to content",
      menu: "Menu",
      nav_home: "Home",
      nav_chapters: "Chapters",
      nav_collab: "Collaborators",
      nav_porton: "Portón de Atrás",
      nav_sponsors: "Sponsors",
      nav_store: "Shop",
      a11y: "Accessibility",
      a11y_title: "Accessibility settings",
      text_size: "Text size",
      smaller: "Smaller text",
      larger: "Larger text",
      contrast: "High contrast",
      underline: "Underline links",
      motion: "Stop animations",
      reset: "Reset",
      close: "Close",
      language: "Language",
      intro: "Introduction",
      index: "Contents",
      history: "The story of Trayectos",
      howto: "How to use this platform",
      chapter: "Chapter",
      enter: "Enter chapter",
      sec_publicaciones: "Publications",
      sec_obras: "Artworks",
      sec_cursos: "Courses",
      sec_envivo: "Live stream",
      sec_tienda: "Products from this chapter",
      read: "Read as a book",
      download: "Download",
      watch: "Watch video",
      listen: "Listen",
      transcript: "Transcript",
      open_link: "Open link",
      live_next: "Next stream",
      live_none: "No streams scheduled at the moment.",
      empty: "Content in preparation. Please come back soon.",
      store_off: "Content and products will be available for sale once the FONCA 2026 grant period ends.",
      collab_intro: "The people and collectives who bring each journey to life.",
      sponsors_intro: "This project is made possible by institutions and individuals. If you would like to join, write to us.",
      sponsor_cta: "I want to support",
      porton_intro: "The physical space linked to this platform.",
      back: "Back",
      prev: "Previous chapter",
      next: "Next chapter",
      footer_support: "Project supported by Sistema Creación, Mexico's Ministry of Culture — Established Performing Artists, Interdisciplinary 2026–2029.",
      lac_notice: "The Hach t'an (Lacandon) translation is being prepared with native speakers. Spanish text is shown meanwhile.",
      cv: "Biography",
      chapter_in: "Takes part in",
      book_reader: "Book reader",
      page_of: "Page",
      not_found: "Page not found",
    },
    nl: {
      skip: "Naar de inhoud",
      menu: "Menu",
      nav_home: "Home",
      nav_chapters: "Hoofdstukken",
      nav_collab: "Medewerkers",
      nav_porton: "Portón de Atrás",
      nav_sponsors: "Sponsors",
      nav_store: "Winkel",
      a11y: "Toegankelijkheid",
      a11y_title: "Toegankelijkheidsinstellingen",
      text_size: "Tekstgrootte",
      smaller: "Kleinere tekst",
      larger: "Grotere tekst",
      contrast: "Hoog contrast",
      underline: "Links onderstrepen",
      motion: "Animaties stoppen",
      reset: "Herstellen",
      close: "Sluiten",
      language: "Taal",
      intro: "Inleiding",
      index: "Inhoud",
      history: "Het verhaal van Trayectos",
      howto: "Hoe gebruik je dit platform",
      chapter: "Hoofdstuk",
      enter: "Naar het hoofdstuk",
      sec_publicaciones: "Publicaties",
      sec_obras: "Kunstwerken",
      sec_cursos: "Cursussen",
      sec_envivo: "Livestream",
      sec_tienda: "Producten uit dit hoofdstuk",
      read: "Lezen als boek",
      download: "Downloaden",
      watch: "Video bekijken",
      listen: "Luisteren",
      transcript: "Transcriptie",
      open_link: "Link openen",
      live_next: "Volgende uitzending",
      live_none: "Er zijn momenteel geen uitzendingen gepland.",
      empty: "Inhoud in voorbereiding. Kom snel terug.",
      store_off: "Inhoud en producten zijn te koop zodra de FONCA 2026-subsidieperiode is afgelopen.",
      collab_intro: "De mensen en collectieven die elk traject tot leven brengen.",
      sponsors_intro: "Dit project wordt mogelijk gemaakt door instellingen en personen. Wilt u meedoen? Schrijf ons.",
      sponsor_cta: "Ik wil steunen",
      porton_intro: "De fysieke ruimte die aan dit platform verbonden is.",
      back: "Terug",
      prev: "Vorig hoofdstuk",
      next: "Volgend hoofdstuk",
      footer_support: "Project ondersteund door Sistema Creación, Ministerie van Cultuur van Mexico — Gevestigde podiumkunstenaars, Interdisciplinair 2026–2029.",
      lac_notice: "De vertaling naar het Hach t'an (Lacandon) wordt met moedertaalsprekers voorbereid. Intussen wordt de Spaanse tekst getoond.",
      cv: "Biografie",
      chapter_in: "Neemt deel aan",
      book_reader: "Boeklezer",
      page_of: "Pagina",
      not_found: "Pagina niet gevonden",
    },
    // Lacandón: pendiente de traducción por hablantes. Lo que falte se toma del español.
    lac: {},
  },

  // --- Introducción -------------------------------------------------------
  intro: {
    titulo: "Trayecto de Lunas, Soles y Estrellas",
    lema: {
      es: "Narrativas que migran, se cruzan y brillan.",
      en: "Narratives that migrate, cross paths and shine.",
      nl: "Verhalen die migreren, elkaar kruisen en stralen.",
    },
    historia: {
      es: [
        "Trayecto de Lunas, Soles y Estrellas son narrativas históricas, cruces y entrecruces directos e indirectos de artistas: los seres humanos que las viven y crean, su disciplina, su espacio y su tiempo.",
        "Las historias inician entre juegos, sueños, pensamientos, dichos populares y sentires; se desarrollan en los cambios, la asimilación y la ubicación, reflejando y brillando en una red entretejida de mariposas conductoras de metamorfosis.",
        "El proyecto toca tres líneas —la conceptual, la psicoafectiva y la sensorial— y es interdisciplinar. Su eje temático son las personas migrantes y desplazadas.",
      ],
      en: [
        "Trayecto de Lunas, Soles y Estrellas (A Journey of Moons, Suns and Stars) gathers historical narratives: the direct and indirect crossings of artists — the human beings who live and create them, their discipline, their space and their time.",
        "The stories begin among games, dreams, thoughts, popular sayings and feelings; they unfold through change, assimilation and finding one's place, reflecting and shining in a woven web of butterflies that carry metamorphosis.",
        "The project follows three lines — conceptual, psycho-affective and sensory — and is interdisciplinary. Its central theme is migrant and displaced people.",
      ],
      nl: [
        "Trayecto de Lunas, Soles y Estrellas (Een traject van manen, zonnen en sterren) bundelt historische verhalen: de directe en indirecte kruisingen van kunstenaars — de mensen die ze beleven en scheppen, hun discipline, hun ruimte en hun tijd.",
        "De verhalen beginnen tussen spelletjes, dromen, gedachten, volkszegswijzen en gevoelens; ze ontwikkelen zich in verandering, aanpassing en het vinden van een plek, weerspiegelend en stralend in een geweven netwerk van vlinders die metamorfose dragen.",
        "Het project volgt drie lijnen — conceptueel, psycho-affectief en zintuiglijk — en is interdisciplinair. Het centrale thema is migranten en ontheemden.",
      ],
    },
    ficha: [
      { k: { es: "Eje temático", en: "Theme", nl: "Thema" }, v: { es: "Personas migrantes y desplazadas", en: "Migrant and displaced people", nl: "Migranten en ontheemden" } },
      { k: { es: "Dirigido a", en: "Aimed at", nl: "Doelgroep" }, v: { es: "Adultos (18–60 años)", en: "Adults (18–60)", nl: "Volwassenen (18–60 jaar)" } },
      { k: { es: "Público espectador", en: "Audience", nl: "Publiek" }, v: { es: "General", en: "General", nl: "Algemeen" } },
      { k: { es: "Duración", en: "Duration", nl: "Looptijd" }, v: { es: "2026 – 2029", en: "2026 – 2029", nl: "2026 – 2029" } },
      { k: { es: "Beneficiaria", en: "Grantee", nl: "Begunstigde" }, v: { es: "Rita del Carmen Cifuentes González", en: "Rita del Carmen Cifuentes González", nl: "Rita del Carmen Cifuentes González" } },
    ],
    comoUsar: {
      es: [
        "Recorra el camino: cada capítulo es una parada del trayecto, de las lunas a las estrellas.",
        "Dentro de cada capítulo encontrará publicaciones, obras, cursos y transmisiones en vivo.",
        "Los libros se pueden leer en pantalla o descargar. Los videos tienen subtítulos y los audios, transcripción.",
        "Use el botón «Accesibilidad» para agrandar el texto, aumentar el contraste o detener animaciones.",
        "Cambie de idioma en cualquier momento desde la parte superior.",
      ],
      en: [
        "Follow the path: each chapter is a stop on the journey, from the moons to the stars.",
        "Inside each chapter you will find publications, artworks, courses and live streams.",
        "Books can be read on screen or downloaded. Videos have captions and audio has transcripts.",
        "Use the “Accessibility” button to enlarge text, increase contrast or stop animations.",
        "Change the language at any time from the top bar.",
      ],
      nl: [
        "Volg het pad: elk hoofdstuk is een halte op het traject, van de manen naar de sterren.",
        "In elk hoofdstuk vindt u publicaties, kunstwerken, cursussen en livestreams.",
        "Boeken kunt u op het scherm lezen of downloaden. Video's hebben ondertitels en audio heeft een transcriptie.",
        "Gebruik de knop ‘Toegankelijkheid’ om de tekst te vergroten, het contrast te verhogen of animaties te stoppen.",
        "Wissel op elk moment van taal via de bovenbalk.",
      ],
    },
  },

  // --- Capítulos ----------------------------------------------------------
  // etapa: "luna" | "sol" | "estrella"  (define el símbolo y el color)
  // Tipos de actividad admitidos:
  //   libro   -> { tipo:"libro", titulo, descripcion, pdf:"media/archivo.pdf", portada:"media/portada.jpg" }
  //   video   -> { tipo:"video", titulo, src:"media/video.mp4", subtitulos:"media/video.es.vtt", poster }
  //              o bien { tipo:"video", titulo, youtube:"ID_DEL_VIDEO" }  /  vimeo:"ID"
  //   audio   -> { tipo:"audio", titulo, src:"media/audio.mp3", transcripcion:"texto..." }
  //   imagen  -> { tipo:"imagen", titulo, src:"media/foto.jpg", alt:"descripción de la imagen" }
  //   enlace  -> { tipo:"enlace", titulo, url:"https://...", descripcion }
  //   envivo  -> { tipo:"envivo", titulo, fecha:"2027-03-15T19:00", youtube:"ID" (opcional) }
  //   producto-> { tipo:"producto", titulo, precio, url }   (solo visible con tiendaActiva)
  capitulos: [
    {
      id: 1,
      etapa: "luna",
      titulo: { es: "Me lo dijo un pajarito", en: "A Little Bird Told Me", nl: "Een vogeltje vertelde het me" },
      resumen: {
        es: "Los dichos populares como primeras semillas del viaje: lo que se escucha, se recuerda y se lleva consigo.",
        en: "Popular sayings as the first seeds of the journey: what is heard, remembered and carried along.",
        nl: "Volkszegswijzen als de eerste zaadjes van de reis: wat je hoort, onthoudt en meeneemt.",
      },
      publicaciones: [
        { tipo: "libro", titulo: "Cuaderno de dichos (muestra)", descripcion: "Ejemplo de publicación legible en pantalla y descargable.", pdf: "media/ejemplo.pdf" },
      ],
      obras: [
        { tipo: "audio", titulo: "Voces del camino (muestra)", src: "", transcripcion: "Aquí irá la transcripción completa del audio para personas con debilidad auditiva." },
      ],
      cursos: [
        { tipo: "enlace", titulo: "Taller de narrativa oral", url: "#/porton", descripcion: "Curso presencial en Portón de Atrás." },
      ],
      envivo: [],
      tienda: [],
    },
    {
      id: 2,
      etapa: "luna",
      titulo: { es: "Tengo una muñeca vestida de…", en: "I Have a Doll Dressed in…", nl: "Ik heb een pop gekleed in…" },
      resumen: {
        es: "El juego y la infancia como territorio: lo que vestimos, lo que heredamos, lo que dejamos atrás.",
        en: "Play and childhood as territory: what we wear, what we inherit, what we leave behind.",
        nl: "Spel en kindertijd als territorium: wat we dragen, wat we erven, wat we achterlaten.",
      },
      publicaciones: [], obras: [], cursos: [], envivo: [], tienda: [],
    },
    {
      id: 3,
      etapa: "sol",
      titulo: { es: "Quemados", en: "Quemados", nl: "Quemados" },
      resumen: {
        es: "El calor del cambio: el juego de los quemados, el sol que marca la piel y el tránsito.",
        en: "The heat of change: the game of dodgeball (“quemados”), the sun that marks skin and passage.",
        nl: "De hitte van verandering: het spel ‘quemados’ (trefbal), de zon die huid en doortocht tekent.",
      },
      publicaciones: [], obras: [], cursos: [],
      envivo: [{ tipo: "envivo", titulo: "Conversatorio: cuerpo y frontera", fecha: "2027-03-15T19:00" }],
      tienda: [],
    },
    {
      id: 4,
      etapa: "estrella",
      titulo: { es: "Papalotl", en: "Papalotl", nl: "Papalotl" },
      resumen: {
        es: "Papalotl, mariposa en náhuatl: la transformación y el vuelo compartido.",
        en: "Papalotl, “butterfly” in Nahuatl: transformation and shared flight.",
        nl: "Papalotl, ‘vlinder’ in het Nahuatl: transformatie en gedeelde vlucht.",
      },
      publicaciones: [], obras: [], cursos: [], envivo: [], tienda: [],
    },
    {
      id: 5,
      etapa: "estrella",
      titulo: { es: "Monarca", en: "Monarch", nl: "Monarch" },
      resumen: {
        es: "La migración de la monarca: el regreso, la memoria colectiva y la red que brilla.",
        en: "The monarch's migration: return, collective memory and the web that shines.",
        nl: "De trek van de monarchvlinder: terugkeer, collectief geheugen en het stralende netwerk.",
      },
      publicaciones: [], obras: [], cursos: [], envivo: [], tienda: [],
    },
  ],

  // --- Colaboradores ------------------------------------------------------
  grupos: [
    { id: "direccion", nombre: { es: "Dirección", en: "Direction", nl: "Regie" } },
    { id: "creativos", nombre: { es: "Trayectos creativos", en: "Creative journeys", nl: "Creatieve trajecten" } },
    { id: "porton", nombre: { es: "Portón de Atrás", en: "Portón de Atrás", nl: "Portón de Atrás" } },
    { id: "penipak", nombre: { es: "Colaboradores de Casa Penipak", en: "Casa Penipak collaborators", nl: "Medewerkers van Casa Penipak" } },
    { id: "gestores", nombre: { es: "Gestores · innovación · tecnología", en: "Management · innovation · technology", nl: "Beheer · innovatie · technologie" } },
  ],
  // foto: "media/personas/nombre.jpg"  ·  capitulos: [1,3]  ·  enlace: sitio o red social
  colaboradores: [
    { grupo: "direccion", nombre: "Rita del Carmen Cifuentes González", rol: { es: "Dirección general y creación escénica", en: "General direction and stage creation", nl: "Algemene leiding en podiumcreatie" }, semblanza: { es: "Creadora escénica con trayectoria. Semblanza completa por agregar." }, capitulos: [1, 2, 3, 4, 5] },
    { grupo: "creativos", nombre: "Carlos Cifuentes", rol: { es: "Imagen corporativa y diseño de capítulos", en: "Visual identity and chapter design", nl: "Huisstijl en hoofdstukontwerp" }, semblanza: { es: "Semblanza por agregar." }, capitulos: [1, 2, 3, 4, 5] },
    { grupo: "gestores", nombre: "Edgar J. Anguiano Ponce", rol: { es: "Desarrollo de la plataforma", en: "Platform development", nl: "Platformontwikkeling" }, semblanza: { es: "Semblanza por agregar." }, capitulos: [] },
  ],

  // --- Portón de Atrás ----------------------------------------------------
  porton: {
    servicios: [
      { icono: "📚", titulo: { es: "Cursos presenciales", en: "In-person courses", nl: "Fysieke cursussen" }, texto: { es: "Talleres y cursos impartidos en el espacio.", en: "Workshops and courses held on site.", nl: "Workshops en cursussen ter plaatse." } },
      { icono: "🏠", titulo: { es: "Renta de espacios", en: "Space rental", nl: "Ruimteverhuur" }, texto: { es: "Salas disponibles para ensayos, presentaciones y actividades.", en: "Rooms available for rehearsals, performances and activities.", nl: "Zalen beschikbaar voor repetities, voorstellingen en activiteiten." } },
      { icono: "🎭", titulo: { es: "Desarrollo de actividades", en: "Activities", nl: "Activiteiten" }, texto: { es: "Programación cultural abierta al público.", en: "Cultural programme open to the public.", nl: "Cultureel programma, open voor publiek." } },
      { icono: "🌙", titulo: { es: "Residencia artística, académica y cultural", en: "Artistic, academic and cultural residency", nl: "Artistieke, academische en culturele residentie" }, texto: { es: "Convocatorias para residir y crear en Portón de Atrás.", en: "Open calls to stay and create at Portón de Atrás.", nl: "Open oproepen om te verblijven en te creëren in Portón de Atrás." } },
    ],
    contacto: "porton@trayectos.mx",
  },

  // --- Patrocinadores -----------------------------------------------------
  // logo: "media/logos/archivo.png"
  patrocinadores: [
    { nombre: "Secretaría de Cultura · Sistema Creación (FONCA)", tipo: { es: "Estímulo principal 2026–2029", en: "Main grant 2026–2029", nl: "Hoofdsubsidie 2026–2029" }, url: "https://www.gob.mx/cultura" },
  ],
};
