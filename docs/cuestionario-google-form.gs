/**
 * Crea en Google Forms el "Cuestionario para definir la plataforma Trayectos".
 *
 * Cómo usarlo:
 * 1. Entre a https://script.google.com con su cuenta de Google y pulse "Nuevo proyecto".
 * 2. Borre lo que aparece en el editor y pegue TODO este archivo.
 * 3. Pulse "Guardar" y luego "Ejecutar" (función crearFormulario).
 * 4. La primera vez Google pide permisos: "Revisar permisos" → elija su cuenta → "Permitir".
 * 5. Abra "Registro de ejecución": ahí aparecen el enlace para editar y el enlace para enviar a la clienta.
 *    El formulario también queda guardado en su Google Drive.
 */

var SN = ['Sí', 'No', 'No sé'];

// detalle: texto de un campo opcional para que escriban un dato (fecha, nombre, dirección, cantidad).
// opciones: respuestas distintas a Sí / No / No sé.
var SECCIONES = [
  {
    titulo: '1. Lo básico',
    preguntas: [
      { p: '1.1 ¿Hay una fecha en la que la página TIENE que estar en internet (una presentación, un informe al FONCA, un estreno)?',
        por: 'Define el calendario y qué se hace primero.', detalle: '¿Qué fecha?' },
      { p: '1.2 ¿Es suficiente tener al principio solo una parte (por ejemplo, la portada y el capítulo 1) e ir agregando lo demás?',
        por: 'Permite publicar antes y repartir el pago en etapas.' },
      { p: '1.3 ¿Una sola persona aprueba los cambios y da el visto bueno final?',
        por: 'Si opinan varias personas, las revisiones tardan más.', detalle: '¿Quién? (nombre)' },
      { p: '1.4 ¿Alguien de su equipo, además de mí, va a subir o cambiar contenido?',
        por: 'Si es así, hay que capacitar a esa persona o hacer la edición más sencilla.' },
      { p: '1.5 ¿El FONCA o la Secretaría de Cultura le piden algo específico de la página (logos, leyendas, informes de visitas)?',
        por: 'Son requisitos obligatorios que hay que incluir desde el inicio.', detalle: '¿Qué le piden?' }
    ]
  },
  {
    titulo: '2. Contenido e idiomas',
    preguntas: [
      { p: '2.1 ¿Ya tiene escritos los textos (introducción, historia de Trayectos, descripción de cada capítulo)?',
        por: 'Si faltan, hay que esperar a que estén o contratar a alguien que los redacte.' },
      { p: '2.2 ¿Usted me entrega los textos listos y revisados, sin faltas de ortografía?',
        por: 'Corregir textos es un trabajo aparte.' },
      { p: '2.3 ¿Tiene las fotos, semblanzas y roles de cada colaborador?',
        por: 'Cada ficha de colaborador necesita esa información.' },
      { p: '2.4 ¿Los cinco capítulos estarán en la página desde el inicio?',
        por: 'Si alguno todavía no existe, se deja como «Próximamente».' },
      { p: '2.5 ¿Necesita la página en inglés?',
        por: 'Cada idioma multiplica el trabajo de revisar y actualizar.' },
      { p: '2.6 ¿Necesita la página en holandés?',
        por: 'Cada idioma multiplica el trabajo de revisar y actualizar.' },
      { p: '2.7 ¿Necesita la página en lacandón (hach t\'an)?',
        por: 'Requiere traductores hablantes de la lengua y su permiso.' },
      { p: '2.8 Si respondió «Sí» a algún idioma: ¿usted consigue y paga a quien traduzca?',
        por: 'Las traducciones no están incluidas en el desarrollo de la página.' },
      { p: '2.9 ¿Cada vez que se agregue algo nuevo, debe aparecer en todos los idiomas?',
        por: 'Si basta con el español para lo nuevo, el mantenimiento cuesta menos.' }
    ]
  },
  {
    titulo: '3. Videos, audios, libros y transmisiones',
    preguntas: [
      { p: '3.1 ¿Va a mostrar videos en la página?',
        por: 'Hay que decidir dónde se guardan y cómo se ven.' },
      { p: '3.2 ¿Está de acuerdo en subir los videos a YouTube o Vimeo (pueden ser privados, visibles solo con el enlace)?',
        por: 'Es gratis y la página carga rápido. Guardarlos en la propia página cuesta más y la hace lenta.' },
      { p: '3.3 ¿Los videos necesitan subtítulos para personas sordas?',
        por: 'Alguien tiene que escribir o revisar esos subtítulos.' },
      { p: '3.4 ¿Va a publicar audios (entrevistas, música, relatos)?',
        por: 'Cada audio necesita su transcripción escrita para personas sordas.' },
      { p: '3.5 ¿Va a publicar libros o documentos en PDF para leer en la página?',
        por: 'El lector de libros ya existe; solo hay que saber cuántos son.', detalle: '¿Cuántos, aproximadamente?' },
      { p: '3.6 ¿Esos libros se pueden descargar gratis?',
        por: 'Si no, hay que limitar la descarga o venderlos (ver sección 5).' },
      { p: '3.7 ¿Habrá transmisiones en vivo (funciones, charlas, talleres)?',
        por: 'Se hacen desde YouTube, Facebook o Zoom y la página solo las muestra.' },
      { p: '3.8 ¿Habrá cursos o talleres en línea con inscripción?',
        por: 'Inscribir personas es otro sistema y cuesta más. Un simple enlace a otra plataforma cuesta poco.' },
      { p: '3.9 ¿Los cursos requieren que la gente entre con usuario y contraseña?',
        por: 'Las cuentas de usuario elevan bastante el costo y requieren aviso de privacidad.' }
    ]
  },
  {
    titulo: '4. Aspecto y diseño',
    preguntas: [
      { p: '4.1 ¿Carlos Cifuentes ya tiene listo el logotipo, los colores y el diseño de los capítulos?',
        por: 'Sin ese material no se puede dar el aspecto final.' },
      { p: '4.2 ¿Carlos me entrega los archivos en formato digital editable (no solo imágenes o fotos de bocetos)?',
        por: 'Con archivos editables el trabajo es más rápido y queda mejor.' },
      { p: '4.3 ¿Cada capítulo debe verse distinto (su propio color o imagen)?',
        por: 'Un diseño por capítulo es más trabajo que uno igual para todos.' },
      { p: '4.4 ¿Hay alguna página web que le guste y quiera que se le parezca?',
        por: 'Ayuda a entender lo que imagina.', detalle: 'Escriba la dirección (por ejemplo, www.ejemplo.com)' },
      { p: '4.5 ¿Le importa que la página se vea bien en celular?',
        por: 'La mayoría de la gente entra desde el celular. Recomiendo que sí.' },
      { p: '4.6 ¿Es importante que la puedan usar personas con discapacidad visual, auditiva o motriz?',
        por: 'Ya está considerado; confirmarlo evita quitarlo por error.' },
      { p: '4.7 ¿Está de acuerdo con 2 rondas de cambios antes de aprobar?',
        por: 'Cada ronda adicional se cobra aparte.', detalle: 'Si quiere más rondas, ¿cuántas?' }
    ]
  },
  {
    titulo: '5. Tienda, cobros y contacto con el público',
    preguntas: [
      { p: '5.1 ¿Quiere vender algo en la página (libros, videos, artesanías, entradas)?',
        por: 'Una tienda es otra etapa con su propio costo.', detalle: '¿Qué quiere vender?' },
      { p: '5.2 Si vende: ¿puede esperar a que termine el periodo del FONCA para empezar a vender?',
        por: 'La página ya tiene la tienda oculta por esa razón. Hay que confirmar qué permite el estímulo.' },
      { p: '5.3 Si vende: ¿le basta con un botón que lleve a pagar en Mercado Pago, PayPal o Stripe?',
        por: 'Es la opción más barata. Una tienda completa con carrito cuesta mucho más.' },
      { p: '5.4 Si vende: ¿va a enviar productos físicos por paquetería?',
        por: 'Hay que calcular envíos y definir devoluciones.' },
      { p: '5.5 Si vende: ¿está dada de alta en el SAT para emitir facturas de esas ventas?',
        por: 'Es obligatorio para cobrar en línea de forma legal.' },
      { p: '5.6 ¿Quiere recibir donativos o apoyos de patrocinadores por la página?',
        por: 'Necesita una cuenta para recibir pagos y, según el caso, recibos deducibles.' },
      { p: '5.7 ¿Quiere un formulario de contacto en la página? (Si responde «No», solo se muestra su correo.)',
        por: 'Un formulario guarda datos de personas y requiere aviso de privacidad.' },
      { p: '5.8 ¿Quiere que la gente se suscriba para recibir noticias por correo?',
        por: 'Requiere un servicio de correos (hay opciones gratuitas) y aviso de privacidad.' },
      { p: '5.9 ¿Quiere saber cuántas personas visitan la página y desde qué países?',
        por: 'Sirve para los informes al FONCA y a patrocinadores. Hay opciones que no rastrean a las personas.' },
      { p: '5.10 ¿Quiere enlaces a sus redes sociales (Instagram, Facebook, YouTube)?',
        por: 'Solo hay que saber las direcciones.', detalle: '¿Cuáles? (escriba las direcciones)' }
    ]
  },
  {
    titulo: '6. Dirección web, cuentas y mantenimiento',
    preguntas: [
      { p: '6.1 ¿Ya tiene una dirección web propia (por ejemplo, trayectos.mx)?',
        por: 'Si no la tiene, hay que comprarla. Cuesta aprox. 300–800 MXN al año.', detalle: '¿Cuál?' },
      { p: '6.2 ¿Está de acuerdo en que la dirección web y las cuentas queden a su nombre y yo solo tenga acceso?',
        por: 'Es lo más seguro para usted: la página siempre será suya.' },
      { p: '6.3 ¿Quiere un correo con su dirección web (por ejemplo, contacto@trayectos.mx)?',
        por: 'Tiene un costo mensual aparte, o hay opciones gratuitas con límites.' },
      { p: '6.4 ¿Le parece bien usar un hospedaje gratuito (Netlify o GitHub Pages)?',
        por: 'Para esta página es suficiente y no paga renta mensual.' },
      { p: '6.5 Después de publicar, ¿quiere que yo me encargue de subir el contenido nuevo de cada capítulo?',
        por: 'Sería un servicio de mantenimiento mensual o por horas.' },
      { p: '6.6 ¿Prefiere aprender a subir el contenido usted misma?',
        por: 'Incluyo una capacitación y una guía paso a paso.' },
      { p: '6.7 ¿Con qué frecuencia cree que agregará contenido?',
        por: 'Define el tamaño del plan de mantenimiento.',
        opciones: ['Cada semana', 'Cada mes', 'Una vez por capítulo', 'No sé'] },
      { p: '6.8 ¿La página debe seguir en línea después de 2029, cuando termine el estímulo?',
        por: 'Hay que dejar todo listo para que no dependa de mí ni de pagos que se olviden.' }
    ]
  },
  {
    titulo: '7. Permisos, derechos y presupuesto',
    preguntas: [
      { p: '7.1 ¿Tiene permiso por escrito de los autores de la música, los videos y las fotos que se publicarán?',
        por: 'Sin permiso, la página se expone a reclamos y a que bajen los videos.' },
      { p: '7.2 ¿Tiene autorización de cada colaborador para publicar su nombre, foto y semblanza?',
        por: 'La ley pide su consentimiento para usar su imagen.' },
      { p: '7.3 ¿La comunidad lacandona está de acuerdo en que se use su lengua y su cultura en la página?',
        por: 'La ley de protección del patrimonio cultural indígena pide su consentimiento previo.' },
      { p: '7.4 ¿Tiene permiso de los patrocinadores para poner sus logotipos?',
        por: 'Algunas instituciones tienen reglas sobre el uso de su logo.' },
      { p: '7.5 ¿Necesita factura por mis servicios?',
        por: 'Si es así, al precio se le suma el IVA (16 %).' },
      { p: '7.6 ¿En el proyecto aprobado por el FONCA hay una cantidad destinada a la página web?',
        por: 'Ayuda a ajustar la propuesta a lo que ya tiene aprobado.', detalle: 'Si la hay, ¿cuánto es?' },
      { p: '7.7 ¿Está de acuerdo en pagar por etapas (anticipo, avance y entrega)?',
        por: 'Es la forma habitual y protege a ambas partes.' },
      { p: '7.8 ¿Está de acuerdo en firmar un contrato sencillo que diga qué incluye el trabajo, fechas, pagos y que la página pasa a ser suya al terminar de pagar?',
        por: 'Evita malentendidos para las dos partes.' }
    ]
  }
];

function crearFormulario() {
  var form = FormApp.create('Cuestionario para definir la plataforma Trayectos');
  form.setDescription(
    'Este cuestionario sirve para saber qué necesita su plataforma y qué no, antes de definir el costo y las fechas. ' +
    'No hace falta saber nada de tecnología.\n\n' +
    '• Conteste Sí, No o No sé. «No sé» es una respuesta válida: lo platicamos después.\n' +
    '• Debajo de cada pregunta se explica por qué se pregunta.\n' +
    '• No se trata de contestar «Sí» a todo, sino de elegir lo que de verdad necesita ahora. Lo demás se puede agregar más adelante.'
  );
  form.setProgressBar(true);
  form.setAllowResponseEdits(true);
  form.setConfirmationMessage('¡Gracias! Con sus respuestas preparo una propuesta con lo que sí entra, el costo y las fechas.');

  form.addTextItem().setTitle('Su nombre').setRequired(true);

  SECCIONES.forEach(function (sec, i) {
    if (i > 0) form.addPageBreakItem().setTitle(sec.titulo);
    else form.addSectionHeaderItem().setTitle(sec.titulo);

    sec.preguntas.forEach(function (q) {
      form.addMultipleChoiceItem()
        .setTitle(q.p)
        .setHelpText('Por qué lo pregunto: ' + q.por)
        .setChoiceValues(q.opciones || SN)
        .setRequired(true);
      if (q.detalle) {
        form.addTextItem().setTitle(q.detalle).setHelpText('Opcional').setRequired(false);
      }
    });

    form.addParagraphTextItem()
      .setTitle('¿Algo más que quiera aclarar sobre «' + sec.titulo.replace(/^\d+\.\s*/, '') + '»?')
      .setHelpText('Opcional')
      .setRequired(false);
  });

  Logger.log('Enlace para EDITAR el formulario: ' + form.getEditUrl());
  Logger.log('Enlace para ENVIAR a la clienta: ' + form.getPublishedUrl());
}
