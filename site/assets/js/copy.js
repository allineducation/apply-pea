/* ==================================================================
   PEA Applicant Hub — COPY DICTIONARY  (v0.16.0)
   ------------------------------------------------------------------
   Every user-visible string, in two complete languages with identical
   keys (AIE Hub Design System §3). ES and EN are parallel originals,
   not translations of each other.

   v0.15.0 voice pass (2026-09-29): warm, natural, concise and clear,
   per PEA Brand Voice & Tone Guide §11 — dignity, clarity (lead with
   the action, date or time), community. Pages follow the family's
   path: learn about PEA → apply → get ready → join class → get help.
   Human native-speaker sign-off is not claimed.

   Entry path (Danny Hernández, 2026-09-29): the interest form is the
   application. The welcome email carries a personal Zoom link used for
   every class. There is no class Zoom registration link and no
   certificate or minimum-attendance detail on this site.

   Controlled vocabulary: never "empower"/"empoderar"; "salón" or
   "clase", never "aula"; "ustedes", never "vosotros"; "familias" or
   "padres y cuidadores", never "padres" alone; "maestros", never
   "docentes".
   ================================================================== */
(function (root) {
  var T = {
    es: {
      _lang: "es",
      meta: {
        title: "Únase a PEA — Academia de Padres Educadores",
        description: "Todo lo que necesita para unirse a la Academia de Padres Educadores de ALL In Education: cómo inscribirse, fechas, temas y ayuda."
      },
      toolTitle: "Academia de Padres Educadores",
      toolSub: function (c) { return "Centro de inscripción · " + c; },
      langSwitch: { toEn: "Switch to English", toEs: "Cambiar a español", group: "Idioma", announced: "Página en español" },

      nav: { home: "Inicio", menu: "Menú", groups: { join: "Unirse", about: "Conozca PEA", help: "Ayuda" } },
      sections: {
        participar: { label: "Cómo participar", time: "3 min" },
        "esta-semana": { label: "Esta semana", time: "2 min" },
        calendario: { label: "Calendario y temas", time: "3 min" },
        recursos:   { label: "Materiales y recursos", time: "3 min" },
        ayuda:      { label: "Información y ayuda", time: "5 min" }
      },

      ui: {
        skip: "Saltar al contenido",
        back: "Volver", backLabel: "Volver al inicio",
        show: "▼ Ver", hide: "▲ Ocultar",
        searchPh: "Buscar una pregunta…",
        clear: "Borrar búsqueda",
        noResults: "No encontramos esa palabra. Pruebe con otra o escríbanos.",
        noResultsLabel: "Sin resultados",
        count: function (n) { return n === 1 ? "1 pregunta" : n + " preguntas"; },
        optional: "Opcional",
        minutes: function (t) { return "Lectura: " + t; },
        quick: "Acciones rápidas"
      },

      actions: {
        home: "Inicio",
        cal: "Ver calendario", calShort: "Calendario",
        info: "Registro a la sesión informativa",
        wa: "WhatsApp al equipo", waShort: "WhatsApp"
      },

      home: {
        h: "Su próximo paso con PEA",
        upNextH: "Lo que viene", upNextCta: "Ver detalles →",
        whatH: "¿Qué es PEA?",
        what: "La Academia de Padres Educadores (PEA) de ALL In Education es un programa introductorio de liderazgo y participación en la educación, dirigido principalmente a madres, padres y cuidadores de Arizona. Las familias comparten experiencias y adquieren conocimientos y herramientas para comprender y navegar el sistema escolar, abogar con confianza por sus hijos y apoyar su aprendizaje y éxito académico desde casa.",
        what2: "También damos la bienvenida al personal escolar y a los enlaces comunitarios que desean aprender junto a las familias y fortalecer la colaboración entre el hogar y la escuela.",
        chipFree: "Gratis",
        chipZoom: "En línea, por Zoom",
        chipLang: "En español y en inglés",
        audienceH: "¿Dónde está usted con PEA?",
        audience: [
          ["Quiero unirme", "Cómo inscribirse, paso a paso."],
          ["Ya estoy inscrito/a", "Esta semana: clases, materiales y encuesta de salida."],
          ["Ya terminé PEA", "Cómo seguir en contacto."]
        ],
        fitH: "¿PEA es para mí?",
        fitLead: "PEA es para madres, padres y cuidadores que quieren acompañar a sus hijos y abogar por ellos en el sistema escolar de Arizona. El personal escolar también es bienvenido.",
        fitItems: [
          ["Su relación con el estudiante", "¿Es abuela, abuelo, tutor u otra persona que cuida a un estudiante? Usted también puede participar. Si tiene dudas, con gusto le orientamos."],
          ["Su escuela o su trabajo", "Si trabaja en una escuela —por ejemplo, como enlace con las familias o maestro—, es bienvenido. Si tiene preguntas sobre el tipo de escuela o el grado de su estudiante, escríbanos."],
          ["Su idioma", "PEA se ofrece en español y en inglés. Las opciones y el formato de cada cohorte pueden ajustarse según la capacidad de nuestro equipo y el interés de las personas inscritas. Indique su idioma preferido en el formulario de interés; nuestro equipo le atiende en español y en inglés."]
        ],
        askCta: "Preguntarle al equipo →",
        timeH: "El tiempo que necesita",
        timeText: "18 clases de 90 minutos: 27 horas en vivo en total.",
        timeNote: "No incluye la sesión informativa opcional ni el grupo de enfoque. Si quiere saber cuánto tiempo toman los materiales o actividades fuera de clase, pregúntenos.",
        stepsH: "Cómo unirse, en cuatro pasos",
        stepsCta: "Ver los pasos completos →"
      },

      steps: {
        h: "Cómo participar",
        lead: "Del formulario de interés a su primera clase. No hay proceso de selección ni formulario de compromiso: el formulario de interés es su solicitud.",
        items: [
          { t: "Llene el formulario de interés", short: "Es su solicitud para PEA.",
            d: "El formulario de interés es su solicitud para PEA. Complételo con su nombre, correo electrónico, idioma preferido y la demás información que se le pide. Use un correo que revise con frecuencia: ahí le enviaremos novedades e información importante sobre PEA.",
            link: "apply", cta: "Llenar el formulario", key: true },
          { t: "Busque su correo de bienvenida", short: "Trae su enlace personal de Zoom para todas las clases.",
            d: "Después de recibir su formulario, preparamos su acceso a Zoom y le enviamos un correo de bienvenida con:",
            list: [
              "Su enlace personal de Zoom. Es el mismo para todas las clases de PEA de este otoño, y también nos ayuda a registrar su asistencia.",
              "Las fechas y el horario del programa.",
              "La guía para solicitantes de PEA.",
              "Maneras opcionales de hacer preguntas y conectar con otras familias y cuidadores."
            ],
            after: "Su enlace es solo para usted, así que le pedimos no compartirlo. No necesita registrarse aparte en Zoom ni pedir un enlace nuevo cada semana." },
          { t: "Prepárese para el programa", short: "Descargue Zoom y pruebe su cámara, micrófono y conexión.",
            d: "Antes de la primera clase y durante la primera semana:",
            list: [
              "Lea la guía para solicitantes y agregue las fechas de clase a su calendario.",
              "Descargue la aplicación de Zoom en su dispositivo y confirme que puede iniciar sesión.",
              "Pruebe su cámara, micrófono y conexión a Wi-Fi.",
              { t: "Opcional: venga a la sesión informativa el jueves 1 de octubre, de 5:00 a 6:30 p. m., para conocer más el programa y hacer sus preguntas.", whileInfo: true },
              "Opcional: únase al grupo de WhatsApp de su cohorte para conocer a sus compañeros de clase."
            ] },
          { t: "Entre a su primera clase", short: "Martes 6 de octubre, 5:00 p. m., hora de Arizona.",
            d: "Las clases de otoño de 2026 empiezan el martes 6 de octubre a las 5:00 p. m. Nos reunimos los martes y jueves, de 5:00 a 6:30 p. m., hasta el martes 8 de diciembre. No hay clase el jueves 26 de noviembre, Día de Acción de Gracias. Unos minutos antes de cada clase:",
            list: [
              "Abra la aplicación de Zoom e inicie sesión.",
              "Haga clic en su enlace personal de Zoom.",
              "Espere en la sala de espera virtual de PEA."
            ], ordered: true,
            after: "Cuando el equipo de PEA esté listo, Zoom le pasará a la clase automáticamente. Ahí podrá ver y escuchar a las personas facilitadoras y a las demás familias de su cohorte." }
        ],
        helpText: "¿Tiene preguntas? Estamos para ayudarle, en español o en inglés.",
        helpEmail: "Escribir al equipo",
        helpCall: "Llamar al",
        helpSms: "Mandar texto",
        infoH: "Sesión informativa (opcional)",
        infoPastNote: "La sesión informativa de este otoño ya pasó. ¿Tiene preguntas sobre el programa? Llame o mande un texto o WhatsApp al 602-759-0619; con gusto le ayudamos.",
        infoNote: "Venga a conocer más el programa y a hacer sus preguntas. Este registro es solo para la sesión informativa; no lo necesita para las clases. El enlace también viene en su correo de bienvenida. ¿No puede venir o tiene preguntas? Llame o mande un texto o WhatsApp al 602-759-0619.",
        zoomH: "¿Necesita ayuda con Zoom?",
        zoomLead: "Estos videos cortos, en español, le muestran cómo prepararse.",
        vids: [
          ["vidAccount", "Crear una cuenta de Zoom", "Para iniciar sesión en la aplicación."],
          ["vidName", "Cambiar el nombre que se muestra", "Use su nombre y apellido para que le reconozcamos al entrar."]
        ],
        lostLabel: "¿No encuentra su correo de bienvenida?",
        lost: "Revise la carpeta de spam o correo no deseado. Si aún no aparece, escríbanos a pea@allineducation.org o llame, mande un texto o WhatsApp al 602-759-0619. Con gusto le volvemos a enviar su enlace.",
        resendCta: "Pedir que me reenvíen mi enlace",
        deviceLabel: "¿Computadora, tableta o teléfono?",
        device: "Con una computadora o tableta es más fácil ver los materiales y participar. Si solo tiene teléfono, también funciona.",
        staffH: "Para el personal escolar",
        staffText: "Gracias por acompañar a las familias. Puede ayudarles a llenar el formulario de interés, a encontrar su correo de bienvenida y a comunicarse con nuestro equipo si necesitan apoyo. Cada persona recibe su propio enlace personal de Zoom."
      },

      cal: {
        h: "Calendario y temas",
        tapHint: "Toque una clase para ver sus materiales, recursos y enlaces: encuesta de salida, reenvío de su enlace de Zoom y aviso de ausencia.",
        scheduleLabel: "Otoño de 2026",
        scheduleNote: "18 clases, los martes y jueves, del 6 de octubre al 8 de diciembre de 2026, de 5:00 a 6:30 p. m., hora de Arizona. No hay clase el jueves 26 de noviembre (Día de Acción de Gracias). Sesión informativa opcional: jueves 1 de octubre. Grupo de enfoque: jueves 10 de diciembre. ¿Las clases ya empezaron? Escríbanos y vemos cómo puede unirse.",
        filterLabel: "Mostrar",
        filters: { all: "Todo", milestone: "Fechas clave", info: "Sesión informativa", cls: "Clases" },
        kinds: { info: "Sesión informativa", cls: "Clase", holiday: "No hay clase", focus: "Grupo de enfoque", grad: "Graduación", milestone: "Fecha clave" },
        topics: { info: "Conozca el programa y haga sus preguntas", holiday: "Día de Acción de Gracias", focus: "Conversación sobre su experiencia en PEA" },
        infoWording: "Opcional. Para conocer el programa y hacer sus preguntas",
        infoJoin: "Registrarse solo para la sesión informativa",
        today: "Hoy", done: "Ya pasó",
        allDay: "Todo el día",
        mStart: "Inicio del curso", mEnd: "Cierre del curso",
        applyOpens: function (next) { return "Abre la solicitud para " + next; },
        applyOpensDesc: function (next, adds) { return "El formulario de interés siempre está abierto. Desde este día, recibe solicitudes para " + next + " como opción principal y agrega " + adds + " como opción."; },
        note: "Hora de Arizona. Todas las clases son por Zoom.",
        full: "Ver en calendario público",
        ics: "Descargar todas las fechas (.ics)",
        icsHelp: "Agregue todas las fechas al calendario de su teléfono o computadora.",
        resCta: "Ver todos los materiales y recursos por tema →",
        icsName: "PEA",
        detail: {
          open: "Ver detalles de la clase", close: "Ocultar detalles", openInfo: "Ver detalles de la sesión",
          about: "Sobre esta clase", aboutInfo: "Sobre la sesión", aboutMilestone: "Sobre esta fecha", openMilestone: "Ver detalles de esta fecha",
          zoomNote: "Entre con el enlace personal de Zoom de su correo de bienvenida; es el mismo para todas las clases.",
          addCal: "Agregar a mi calendario",
          materials: "Materiales de la sesión", resources: "Recursos", soon: "Disponible pronto",
          exit: "Encuesta de salida", resend: "Reenviar enlace de Zoom", absence: "Avisar una ausencia",
          absenceSubject: function (d) { return "Ausencia / Absence — " + d; },
          past: "La clase ya pasó",
          opens: function (d) { return "Se abre el " + d; },
          actions: "Enlaces de esta clase",
          objectives: "Objetivos de aprendizaje", objectivesLead: "Al final de la sesión, las familias podrán:",
          secFeatured: "⭐ Destacado", secAie: "Materiales de ALL In Education", secMore: "Recursos adicionales",
          secOther: "Otros recursos", secOtherLead: "Disponibles solo en inglés.",
          allRes: "Ver todos los materiales y recursos →"
        },
        classNote: "Entre a clase con el enlace personal de Zoom de su correo de bienvenida. Es el mismo para todas las clases; por favor, no lo comparta.",
        holidayNote: "No hay clase este día.",
        projectedLabel: "Por confirmar",
        projected: "Fechas proyectadas, aún por confirmar.",
        springH: "Próximas fechas",
        spring: "Estas son las fechas de las próximas cohortes. Todas las clases son por Zoom, hora de Arizona. Ya puede llenar el formulario de interés.",
        cohorts: [
          "Primavera de 2027: martes y jueves, de 5:00 a 6:30 p. m., del 16 de marzo al 13 de mayo.",
          "Otoño de 2027: martes y jueves, de 5:00 a 6:30 p. m., del 5 de octubre al 7 de diciembre.",
          "Primavera de 2028: martes y jueves, de 5:00 a 6:30 p. m., del 14 de marzo al 11 de mayo."
        ],
        interestCta: "Llenar el formulario de interés →",
        mapLabel: "Abrir en Google Maps"
      },

      week: {
        lead: "Todo lo de esta semana en un solo lugar: sus clases, los materiales, la encuesta de salida y los avisos.",
        range: function (a, b) { return "Semana del " + a + " al " + b; },
        todayLabel: "Hoy hay clase",
        today: function (t, time) { return t + ", de " + time + ", hora de Arizona. Entre con el enlace personal de Zoom de su correo de bienvenida."; },
        notesLabel: "Avisos de esta semana",
        nextH: "La próxima semana",
        cohortH: "Enlaces de su cohorte",
        calCta: "Ver el calendario completo →",
        resCta: "Ver todos los materiales y recursos →",
        beforeLabel: "Pronto empezamos",
        before: function (d) { return "Las clases empiezan el " + d + ". Aquí verá cada semana sus clases, materiales y enlaces."; },
        emptyLabel: "Sin clases esta semana",
        empty: "No hay clases esta semana. Abajo están las fechas de la próxima semana.",
        doneLabel: "Terminamos el curso",
        done: "Las clases de este curso ya terminaron. Gracias por ser parte de PEA.",
        doneCta: "Ver qué sigue después de PEA →"
      },

      hist: {
        h: "Experiencias e historia",
        originH: "Nuestras raíces",
        cohortH: "Lo que deja cada cohorte",
        evalLine: "Al terminar el programa, las familias de una cohorte anterior dijeron sentirse más capaces de comunicarse con los maestros.",
        footnote: "Parent Educator Academy Evaluation Report, LeCroy & Milligan, agosto de 2022, página 25; encuestas antes y después del programa, cohorte de primavera de 2022, 109 participantes.",
        noteLabel: "Nota",
        missionLead: "Todo esto responde a la misión de ALL In Education:",
        mediaH: "En los medios",
        mediaLead: "Lo que otros han contado sobre PEA y ALL In Education.",
        mediaLang: { es: "en español", en: "en inglés" },
        mediaVideo: "video",
        mediaAlt: { es: "Leer en español", en: "Leer en inglés" },
        p: [
          "PEA nació durante la pandemia. ALL In Education vio que la distancia entre las escuelas y las familias se había vuelto el mayor obstáculo, y creó la Academia de Padres Educadores para que madres, padres y cuidadores pudieran navegar el aprendizaje virtual, entender el sistema escolar y abogar por sus hijos con confianza.",
          "Cada cohorte ha dejado algo: preguntas que hoy son parte del currículo, lecciones sobre dónde se atora el sistema, y personas que terminaron PEA y ahora acompañan a las familias que llegan."
        ],
        stats: {
          alumni: "Personas que han terminado PEA",
          alumniNote: function (cohorts, years, date) { return "Registro histórico al " + date + ". No es la matrícula actual."; },
          cohort: "Número de cohorte"
        },
        videoH: "Conozca ALL In Education",
        videoText: "Video «ALL In Education — Who We Are» (6 minutos y 44 segundos). Está en inglés, con subtítulos automáticos en inglés en YouTube. Presenta a la organización y su misión.",
        videoCta: "Ver el video en YouTube",
        missionH: "La misión de ALL In Education",
        mission: "Asegurar que las personas de las comunidades más afectadas por las desigualdades educativas sean quienes toman las decisiones que dan forma a los sistemas educativos, para que todos los estudiantes y las familias de Arizona puedan prosperar."
      },

      help: {
        contactH: "Hable con nuestro equipo",
        contactLead: "Le respondemos en español y en inglés. Escríbanos antes de decidir, antes de la primera clase o en cualquier momento del programa: con gusto le ayudamos con Zoom, su conexión, subtítulos u otra necesidad de accesibilidad.",
        teamCta: "Conozca al equipo de PEA →",
        labels: { email: "Correo", phone: "Teléfono (llamada o texto)", wa: "WhatsApp", web: "Sitio web" },
        waCta: "Mandar un mensaje",
        smsCta: "Mandar texto",
        webLabel: "allineducation.org",
        faqH: "Preguntas frecuentes",
        linksH: "Enlaces útiles",
        linkGroups: [
          { h: "Para unirse", items: [
            ["apply", "Formulario de interés", "Su solicitud para PEA."],
            ["info", "Registro solo para la sesión informativa", "Opcional. Jueves 1 de octubre, de 5:00 a 6:30 p. m. No es el registro para las clases."],
            ["cal", "Calendario publicado", "Todas las fechas del programa."]
          ]},
          { h: "Zoom", items: [
            ["resend", "Reenviar mi enlace de Zoom", "Se lo enviamos de nuevo al correo con el que se inscribió."],
            ["vidAccount", "Crear una cuenta de Zoom", "Video corto, en español."],
            ["vidName", "Cambiar el nombre que se muestra", "Video corto, en español."]
          ]},
          { h: "Durante el programa", items: [
            ["whatsapp", "Grupo de WhatsApp de otoño de 2026", "Opcional. Para conectar con sus compañeros de clase."],
            ["exit", "Encuesta de salida", "Tres veces por cohorte: al inicio, a mitad y al final."]
          ]},
          { h: "Para compartir", items: [
            ["flyer", "Volante del programa", "Para imprimir o compartir por mensaje."]
          ]}
        ],
        alumniH: "Después de PEA",
        alumniText: "Su relación con PEA sigue después de la graduación. Pregúntenos por los grupos de enfoque, las oportunidades de liderazgo y cómo recibir esos avisos.",
        alumniCta: "Ver oportunidades de liderazgo →"
      },

      faq: {
        items: [
          ["¿Cómo me inscribo en PEA?", "Llene el formulario de interés: es su solicitud. No hay proceso de selección ni formulario de compromiso. Después de recibirlo, preparamos su acceso a Zoom y le enviamos su enlace personal en un correo de bienvenida.", ["apply", "Llenar el formulario de interés"]],
          ["¿Quién puede participar?", "Madres, padres y cuidadores que quieren acompañar a sus hijos y abogar por ellos en el sistema escolar de Arizona. El personal escolar, como enlaces con las familias y maestros, también es bienvenido. Si tiene dudas sobre su caso, escríbanos."],
          ["¿Cuánto cuesta?", "Nada. PEA es gratuito para todas las personas participantes."],
          ["¿En qué idioma son las clases?", "PEA se ofrece en español y en inglés. Las opciones y el formato de cada cohorte pueden ajustarse según la capacidad de nuestro equipo y el interés de las personas inscritas, así que indique su idioma preferido en el formulario de interés. Nuestro equipo le atiende en español y en inglés."],
          ["¿Cómo sé que ya tengo mi lugar?", "Recibirá un correo de bienvenida con su enlace personal de Zoom, las fechas del programa y la guía para solicitantes. Guarde ese enlace: lo usará para entrar a todas las clases."],
          ["¿Es obligatoria la sesión informativa?", function (c) { return c.infoOpen ? "No. Es opcional y no afecta su lugar. Es el jueves 1 de octubre, de 5:00 a 6:30 p. m., hora de Arizona: un espacio para conocernos y resolver sus dudas. Si no puede venir, llame o mande un mensaje al 602-759-0619." : "No. Es opcional y no afecta su lugar."; }],
          ["¿Necesito una cuenta de Zoom?", "Sí. Necesita poder iniciar sesión en la aplicación de Zoom, y la cuenta es gratuita. Para entrar a clase, use el enlace personal de su correo de bienvenida; no necesita registrarse aparte en Zoom."],
          ["No encuentro mi correo de bienvenida. ¿Qué hago?", "Revise la carpeta de spam o correo no deseado. Si aún no aparece, escríbanos a pea@allineducation.org o llame, mande un texto o WhatsApp al 602-759-0619. Con gusto le volvemos a enviar su enlace.", ["resend", "Reenviar mi enlace de Zoom"]],
          ["¿Puedo participar desde el teléfono?", "Sí. Con una computadora o tableta es más fácil ver los materiales y participar, pero si solo tiene teléfono, también funciona."],
          ["¿Qué pasa si mi conexión falla o no puedo encender la cámara?", "Avísenos y le orientamos. Antes de empezar, pruebe su conexión, cámara y micrófono."],
          ["¿Cómo es una clase de PEA?", "Nos reunimos en vivo por Zoom para conversar, hacer preguntas y trabajar en actividades con otras familias. En cada clase conocemos el tema del día y lo relacionamos con su experiencia en familia o en la escuela, y compartimos preguntas e ideas en grupo. El formato cambia un poco según el tema."],
          ["¿Cuánto tiempo debo reservar?", "Las 18 clases de 90 minutos suman 27 horas en vivo, los martes y jueves de 5:00 a 6:30 p. m., hora de Arizona. La sesión informativa y el grupo de enfoque son aparte."],
          ["¿Qué pasa si falto a una clase?", "Avísenos con anticipación. No ofrecemos clases de reposición, y las grabaciones de clase no están disponibles para las personas participantes."],
          ["¿Se graban las clases?", "A veces grabamos las clases solo para uso interno del equipo, con fines de evaluación y planificación. Como algunos temas de clase pueden ser personales, las grabaciones no están disponibles para ningún otro uso."],
          ["¿Puedo pedir subtítulos u otro apoyo de accesibilidad?", "Sí. Todas las clases tienen subtítulos y subtítulos traducidos de forma predeterminada. Avísenos si necesita otro apoyo."],
          ["¿Qué es la encuesta de salida?", "En varios momentos de la cohorte, pedimos a las personas participantes que respondan una encuesta de salida. Así medimos el impacto del programa y, según sus comentarios, sabemos qué cambiar en las próximas cohortes. Son tres encuestas: al inicio, a mitad y al final de la cohorte, siempre con el mismo enlace."],
          ["¿Hay algo después del programa?", "Sí. Quienes terminan PEA siguen en contacto con ALL In Education: hay grupos de enfoque, oportunidades de liderazgo y la oportunidad de acompañar a las familias nuevas. La graduación cierra el curso, no la relación."]
        ]
      },

      res: {
        lead: "Todos los materiales y recursos de las clases de PEA, en un solo lugar y ordenados por tema. Agregamos enlaces nuevos a medida que avanzan las clases.",
        topicsLabel: "Temas",
        searchLabel: "Buscar un recurso",
        searchPh: "Buscar por nombre, tema o palabra (por ejemplo: FAFSA, becas, lectura)",
        exactH: "Coincidencias",
        relatedH: "También podría interesarle",
        relatedNote: "Recursos parecidos a lo que escribió: contienen algunas de las palabras, una palabra relacionada o una escritura parecida.",
        results: function (n, m) { return (n === 1 ? "1 coincidencia" : n + " coincidencias") + (m ? " y " + m + (m === 1 ? " resultado parecido" : " resultados parecidos") : ""); },
        suggestH: "Pruebe con:",
        filtersLabel: "Filtrar recursos", fTopic: "Tema", fLang: "Idioma", fType: "Tipo", fAll: "Todos",
        fLangEs: "En español", fLangEn: "En inglés", fLangBoth: "En ambos idiomas",
        fTypeAie: "ALL In Education", fTypeRes: "Otras organizaciones", fReset: "Quitar filtros",
        filtered: function (n) { return n === 1 ? "1 recurso" : n + " recursos"; },
        noneLabel: "Sin resultados",
        none: "No encontramos esa palabra ni algo parecido. Pruebe con otra palabra o con un tema, o escríbanos.",
        count: function (n) { return n + (n === 1 ? " enlace" : " enlaces"); },
        seeCal: "Ver la clase en el calendario:",
        emptyLabel: "Muy pronto",
        empty: "Todavía no hay materiales publicados. Vuelva cuando empiecen las clases.",
        addH: "¿Conoce un recurso útil?",
        addLead: "Si usted es egresado/a de PEA, comparta un sitio web, video o documento gratuito que le haya ayudado. El equipo de PEA lo revisa antes de publicarlo.",
        addCta: "Sugerir un recurso",
        addNone: "¿Conoce un recurso que debería estar aquí?",
        weekCta: "Ver esta semana →",
        calCta: "Ver el calendario →",
        opp: {
          lead: "Programas de liderazgo, becas y talleres de otras organizaciones para exalumnos de PEA y sus familias, en Arizona y en todo el país. Verificamos cada dato en la página oficial del programa; confirme fechas y costos antes de solicitar.",
          scopeH: { az: "Arizona", us: "Programas nacionales" },
          scope: { az: "Arizona", us: "Nacional" },
          scopeWords: { az: "arizona", us: "nacional national" },
          nextH: "Próximo ciclo",
          nextLead: "La fecha límite ya pasó o la próxima convocatoria todavía no se anuncia. Revise la página oficial o regístrese para recibir aviso.",
          alsoH: "Talleres y oportunidades",
          eduH: "Para maestros y personal escolar",
          eduLead: "Para exalumnos que trabajan en escuelas o se preparan para hacerlo.",
          youthH: "Para jóvenes de familias exalumnas",
          youthLead: "Programas y becas para hijos de exalumnos y otros jóvenes que cumplan los requisitos. No son programas para adultos.",
          resH: "Recursos y organizaciones",
          resLead: "Redes y materiales para seguir aprendiendo. No tienen fecha límite ni son convocatorias.",
          state: { open: "Abierta", soon: "Abre pronto", next: "Próximo ciclo", resource: "Recurso" },
          deadline: "Fecha límite", priority: "Fecha prioritaria", opens: "Abre el", dates: "Fechas", cost: "Costo",
          who: "Para quién", lang: "Idioma", note: "Bueno saber",
          langNames: { es: "Español", en: "Inglés" },
          daysLeft: function (n) { return n <= 0 ? "¡Hoy es el último día!" : n === 1 ? "Queda 1 día" : "Quedan " + n + " días"; },
          pastNote: "La fecha límite de este ciclo ya pasó.",
          apply: "Solicitar", details: "Ver detalles", official: "Página oficial", notify: "Recibir aviso del próximo ciclo"
        }
      },

      learn: {
        onPage: "En esta página",
        parts: { preguntas: "Preguntas y ayuda", equipo: "Equipo de PEA", historia: "Nuestra historia" },
        intros: {
          preguntas: "Hable con nosotros, encuentre respuestas y enlaces útiles.",
          historia: "De dónde venimos, lo que construye cada cohorte y lo que otros han contado."
        }
      },

      team: {
        lead: "Estas son las personas que coordinan PEA. Escríbanos cuando quiera: le respondemos en español y en inglés.",
        photoAlt: function (n) { return "Foto de " + n; }
      },

      foot: {
        rights: "© ALL In Education. Todos los derechos reservados.",
        version: function (v, d) { return "Versión " + v + " · Actualizado el " + d; },
        logoAlt: "ALL In Education — Leadership · Power · Justice"
      },

      days: { names: ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],
              short: ["dom","lun","mar","mié","jue","vie","sáb"],
              months: ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],
              and: "y" }
    },

    en: {
      _lang: "en",
      meta: {
        title: "Join PEA — Parent Educator Academy",
        description: "Everything you need to join ALL In Education's Parent Educator Academy: how to apply, dates, topics and help."
      },
      toolTitle: "Parent Educator Academy",
      toolSub: function (c) { return "Registration hub · " + c; },
      langSwitch: { toEn: "Switch to English", toEs: "Cambiar a español", group: "Language", announced: "Page in English" },

      nav: { home: "Home", menu: "Menu", groups: { join: "Join", about: "About PEA", help: "Help" } },
      sections: {
        participar: { label: "How to take part", time: "3 min" },
        "esta-semana": { label: "This week", time: "2 min" },
        calendario: { label: "Calendar & topics", time: "3 min" },
        recursos:   { label: "Materials & resources", time: "3 min" },
        ayuda:      { label: "Info & help", time: "5 min" }
      },

      ui: {
        skip: "Skip to content",
        back: "Back", backLabel: "Back to home",
        show: "▼ Show", hide: "▲ Hide",
        searchPh: "Search the questions…",
        clear: "Clear search",
        noResults: "We couldn't find that word. Try another one, or write to us.",
        noResultsLabel: "No matches",
        count: function (n) { return n === 1 ? "1 question" : n + " questions"; },
        optional: "Optional",
        minutes: function (t) { return t + " read"; },
        quick: "Quick actions"
      },

      actions: {
        home: "Home",
        cal: "View calendar", calShort: "Calendar",
        info: "Info session registration",
        wa: "WhatsApp the team", waShort: "WhatsApp"
      },

      home: {
        h: "Your next step with PEA",
        upNextH: "Up next", upNextCta: "See details →",
        whatH: "What is PEA?",
        what: "ALL In Education’s Parent Educator Academy (PEA) is an introductory leadership and family engagement program designed primarily for parents and caregivers in Arizona. Families share experiences and gain knowledge and practical tools to understand and navigate the school system, confidently advocate for their children, and support their learning and academic success at home.",
        what2: "We also welcome school staff and community liaisons who want to learn alongside families and strengthen the connection between home and school.",
        chipFree: "Free",
        chipZoom: "Online, on Zoom",
        chipLang: "In Spanish and English",
        audienceH: "Where are you with PEA?",
        audience: [
          ["I want to join", "How to sign up, step by step."],
          ["I’m registered", "This week: classes, materials, and exit ticket."],
          ["I finished PEA", "How to stay connected."]
        ],
        fitH: "Is PEA a fit for me?",
        fitLead: "PEA is for parents and caregivers who want to support their children and advocate for them in Arizona’s school system. School staff are welcome too.",
        fitItems: [
          ["Your relationship to the student", "Are you a grandparent, guardian, or another caregiver? You can take part too. If you have questions, we’re happy to help."],
          ["Your school or role", "If you work at a school — for example, as a family liaison or teacher — you’re welcome to join. If you have questions about your student’s school type or grade level, write to us."],
          ["Your language", "PEA is offered in Spanish and English. Each cohort’s options and format may be adjusted based on our team’s capacity and participant interest. Share your preferred language on the interest form; our team supports you in Spanish and English."]
        ],
        askCta: "Ask the team →",
        timeH: "The time you’ll need",
        timeText: "18 classes of 90 minutes: 27 live hours in all.",
        timeNote: "This doesn’t include the optional information session or the focus group. If you’d like to know how much time materials or activities outside class take, just ask.",
        stepsH: "How to join, in four steps",
        stepsCta: "See the full steps →"
      },

      steps: {
        h: "How to take part",
        lead: "From your interest form to your first class. There is no selection process and no commitment form: the interest form is your application.",
        items: [
          { t: "Complete the interest form", short: "It’s your PEA application.",
            d: "The interest form is your PEA application. Complete the form with your name, email address, preferred language, and the other information requested. Be sure to use an email address you check regularly — we’ll use it to send you important updates and information about PEA.",
            link: "apply", cta: "Complete the form", key: true },
          { t: "Find your welcome email", short: "It has your personal Zoom link for every class.",
            d: "Once we receive your form, we set up your Zoom access and send you a welcome email with:",
            list: [
              "Your personal Zoom link. It’s the same link for every PEA class this fall, and it also helps us record attendance.",
              "The program dates and schedule.",
              "The PEA applicant guide.",
              "Optional ways to ask questions and connect with other parents and caregivers."
            ],
            after: "Your link is just for you, so please don’t share it. You don’t need to register separately in Zoom or get a new link each week." },
          { t: "Get ready for the program", short: "Download Zoom and test your camera, microphone, and connection.",
            d: "Before your first class and during the first week:",
            list: [
              "Read the applicant guide and add the class dates to your calendar.",
              "Download the Zoom app to your device and make sure you can sign in.",
              "Test your camera, microphone, and Wi-Fi connection.",
              { t: "Optional: come to the information session on Thursday, October 1, 5:00–6:30 PM, to learn more and ask your questions.", whileInfo: true },
              "Optional: join your cohort’s WhatsApp group to meet your classmates."
            ] },
          { t: "Join your first class", short: "Tuesday, October 6, 5:00 PM Arizona time.",
            d: "Fall 2026 classes begin on Tuesday, October 6, at 5:00 PM. We meet Tuesdays and Thursdays, 5:00–6:30 PM, through Tuesday, December 8. There is no class on Thanksgiving, Thursday, November 26. A few minutes before each class:",
            list: [
              "Open the Zoom app and sign in.",
              "Click your personal Zoom link.",
              "Wait in the PEA Virtual Waiting Room."
            ], ordered: true,
            after: "When the PEA team is ready, Zoom will move you into class automatically. You’ll be able to see and hear the facilitators and the other parents and caregivers in your cohort." }
        ],
        helpText: "Have questions? We’re here to help, in Spanish or English.",
        helpEmail: "Email the team",
        helpCall: "Call",
        helpSms: "Send a text",
        infoH: "Information session (optional)",
        infoPastNote: "This fall’s information session has already taken place. Have questions about the program? Call, text, or WhatsApp 602-759-0619 — we’re happy to help.",
        infoNote: "Come learn more about the program and ask your questions. This registration is only for the information session; you don’t need it for classes. The link is also in your welcome email. Can’t make it, or have questions? Call, text, or WhatsApp 602-759-0619.",
        zoomH: "Need help with Zoom?",
        zoomLead: "These short videos, in Spanish, show you how to get set up.",
        vids: [
          ["vidAccount", "Create a Zoom account", "So you can sign in to the app."],
          ["vidName", "Change your display name", "Use your first and last name so we recognize you when you join."]
        ],
        lostLabel: "Can’t find your welcome email?",
        lost: "Check your spam or junk folder. If it’s still not there, email pea@allineducation.org or call, text, or WhatsApp 602-759-0619. We’re happy to send your link again.",
        resendCta: "Ask us to resend my link",
        deviceLabel: "Computer, tablet, or phone?",
        device: "A computer or tablet makes it easier to see the materials and take part. If a phone is what you have, a phone works.",
        staffH: "For school personnel",
        staffText: "Thank you for supporting families. You can help them complete the interest form, find their welcome email, and contact our team if they need help. Each applicant receives their own personal Zoom link."
      },

      cal: {
        h: "Calendar & topics",
        tapHint: "Tap a class to see its materials, resources, and links: exit ticket, Zoom link resend, and absence notice.",
        scheduleLabel: "Fall 2026",
        scheduleNote: "18 classes on Tuesdays and Thursdays, October 6–December 8, 2026, 5:00–6:30 PM Arizona time. No class Thursday, November 26 (Thanksgiving). Optional information session: Thursday, October 1. Focus group: Thursday, December 10. Have classes already started? Write to us and we’ll see how you can join.",
        filterLabel: "Show",
        filters: { all: "All", milestone: "Milestones", info: "Information session", cls: "Classes" },
        kinds: { info: "Information session", cls: "Class", holiday: "No class", focus: "Focus group", grad: "Graduation", milestone: "Milestone" },
        topics: { info: "Get to know the program and ask your questions", holiday: "Thanksgiving", focus: "A conversation about your time in PEA" },
        infoWording: "Optional. Get to know the program and ask your questions",
        infoJoin: "Register for the info session only",
        today: "Today", done: "Past",
        allDay: "All day",
        mStart: "Cohort begins", mEnd: "Cohort ends",
        applyOpens: function (next) { return "Applications open for " + next; },
        applyOpensDesc: function (next, adds) { return "The interest form is always open. Starting this day, it takes applications for " + next + " as the main option and adds " + adds + " as an option."; },
        note: "Arizona time. All classes meet on Zoom.",
        full: "View the public calendar",
        ics: "Download every date (.ics)",
        icsHelp: "Add every date to the calendar on your phone or computer.",
        resCta: "See all materials and resources by topic →",
        icsName: "PEA",
        detail: {
          open: "See class details", close: "Hide details", openInfo: "See session details",
          about: "About this class", aboutInfo: "About the session", aboutMilestone: "About this date", openMilestone: "See details for this date",
          zoomNote: "Join with the personal Zoom link in your welcome email; it’s the same for every class.",
          addCal: "Add to my calendar",
          materials: "Session materials", resources: "Resources", soon: "Available soon",
          exit: "Exit Ticket", resend: "Resend Zoom link", absence: "Report an absence",
          absenceSubject: function (d) { return "Ausencia / Absence — " + d; },
          past: "This class has passed",
          opens: function (d) { return "Opens " + d; },
          actions: "Links for this class",
          objectives: "Learning objectives", objectivesLead: "By the end of the session, families will be able to:",
          secFeatured: "⭐ Featured", secAie: "ALL In Education materials", secMore: "Additional resources",
          secOther: "Other resources", secOtherLead: "Available in English only.",
          allRes: "See all materials and resources →"
        },
        classNote: "Join class with the personal Zoom link in your welcome email. It’s the same for every class; please don’t share it.",
        holidayNote: "There is no class this day.",
        projectedLabel: "To be confirmed",
        projected: "Projected dates, not yet confirmed.",
        springH: "Coming up",
        spring: "Here are the dates for upcoming cohorts. All classes are on Zoom, Arizona time. The interest form is open now.",
        cohorts: [
          "Spring 2027: Tuesdays and Thursdays, 5:00–6:30 PM, March 16–May 13.",
          "Fall 2027: Tuesdays and Thursdays, 5:00–6:30 PM, October 5–December 7.",
          "Spring 2028: Tuesdays and Thursdays, 5:00–6:30 PM, March 14–May 11."
        ],
        interestCta: "Fill out the interest form →",
        mapLabel: "Open in Google Maps"
      },

      week: {
        lead: "Everything for this week in one place: your classes, materials, exit ticket, and announcements.",
        range: function (a, b) { return "Week of " + a + " – " + b; },
        todayLabel: "Class today",
        today: function (t, time) { return t + ", " + time + " Arizona time. Join with the personal Zoom link in your welcome email."; },
        notesLabel: "This week’s announcements",
        nextH: "Next week",
        cohortH: "Your cohort links",
        calCta: "See the full calendar →",
        resCta: "See all materials and resources →",
        beforeLabel: "Starting soon",
        before: function (d) { return "Classes begin " + d + ". Each week, this page shows your classes, materials, and links."; },
        emptyLabel: "No classes this week",
        empty: "There are no classes this week. Next week’s dates are below.",
        doneLabel: "The course is complete",
        done: "This course’s classes have ended. Thank you for being part of PEA.",
        doneCta: "See what comes after PEA →"
      },

      hist: {
        h: "Stories & history",
        originH: "Our roots",
        cohortH: "What every cohort leaves behind",
        evalLine: "When they finished the program, families in an earlier cohort said they felt more able to communicate with teachers.",
        footnote: "Parent Educator Academy Evaluation Report, LeCroy & Milligan, August 2022, page 25; pre- and post-program surveys, spring 2022 cohort, 109 participants.",
        noteLabel: "Note",
        missionLead: "All of this serves ALL In Education’s mission:",
        mediaH: "In the media",
        mediaLead: "What others have reported about PEA and ALL In Education.",
        mediaLang: { es: "in Spanish", en: "in English" },
        mediaVideo: "video",
        mediaAlt: { es: "Read in Spanish", en: "Read in English" },
        p: [
          "PEA began during the pandemic. ALL In Education saw that the distance between schools and families had become the biggest barrier, and created the Parent Educator Academy so parents and caregivers could navigate virtual learning, understand the school system, and advocate for their children with confidence.",
          "Every cohort has left something behind: questions that are now part of the curriculum, lessons about where the system gets stuck, and people who finished PEA and now walk alongside the families coming in."
        ],
        stats: {
          alumni: "People who have finished PEA",
          alumniNote: function (cohorts, years, date) { return "Historical record as of " + date + ". This is not current enrollment."; },
          cohort: "Cohort number"
        },
        videoH: "Get to know ALL In Education",
        videoText: "“ALL In Education — Who We Are” (6 minutes, 44 seconds). In English, with automatic English captions on YouTube. It introduces the organization and its mission.",
        videoCta: "Watch on YouTube",
        missionH: "The ALL In Education mission",
        mission: "To ensure that individuals from the communities most impacted by education inequities are the ones making decisions that shape education systems, so all students and families in Arizona can thrive."
      },

      help: {
        contactH: "Talk with our team",
        contactLead: "We answer in Spanish and English. Reach out before you decide, before your first class, or any time during the program — we’re glad to help with Zoom, your connection, captions, or any accessibility need.",
        teamCta: "Meet the PEA team →",
        labels: { email: "Email", phone: "Phone (call or text)", wa: "WhatsApp", web: "Website" },
        waCta: "Send a message",
        smsCta: "Send a text",
        webLabel: "allineducation.org",
        faqH: "Frequently asked questions",
        linksH: "Useful links",
        linkGroups: [
          { h: "To join", items: [
            ["apply", "Interest form", "Your PEA application."],
            ["info", "Information session registration only", "Optional. Thursday, October 1, 5:00–6:30 PM. This isn’t class registration."],
            ["cal", "Published calendar", "Every date in the program."]
          ]},
          { h: "Zoom", items: [
            ["resend", "Resend my Zoom link", "We’ll send it again to the email you signed up with."],
            ["vidAccount", "Create a Zoom account", "Short video, in Spanish."],
            ["vidName", "Change your display name", "Short video, in Spanish."]
          ]},
          { h: "During the program", items: [
            ["whatsapp", "Fall 2026 WhatsApp group", "Optional. Connect with your classmates."],
            ["exit", "Exit Ticket", "Three times per cohort: at the start, midpoint, and end."]
          ]},
          { h: "To share", items: [
            ["flyer", "Program flyer", "To print or share by message."]
          ]}
        ],
        alumniH: "After PEA",
        alumniText: "Your connection with PEA continues after graduation. Ask us about focus groups, leadership opportunities, and how to hear about them.",
        alumniCta: "See leadership opportunities →"
      },

      faq: {
        items: [
          ["How do I sign up for PEA?", "Complete the interest form — it’s your application. There is no selection process and no commitment form. Once we receive it, we set up your Zoom access and send your personal link in a welcome email.", ["apply", "Complete the interest form"]],
          ["Who can take part?", "Parents and caregivers who want to support their children and advocate for them in Arizona’s school system. School staff, such as family liaisons and teachers, are welcome too. If you’re unsure about your situation, write to us."],
          ["What does it cost?", "Nothing. PEA is free for everyone who takes part."],
          ["What language are classes in?", "PEA is offered in Spanish and English. Each cohort’s options and format may be adjusted based on our team’s capacity and participant interest, so share your preferred language on the interest form. Our team supports you in Spanish and English."],
          ["How do I know I have a place?", "You’ll receive a welcome email with your personal Zoom link, the program dates, and the applicant guide. Save that link — you’ll use it to join every class."],
          ["Do I have to attend the information session?", function (c) { return c.infoOpen ? "No. It’s optional and doesn’t affect your place. It’s on Thursday, October 1, 5:00–6:30 PM Arizona time — a chance to meet us and get your questions answered. If you can’t make it, call or text 602-759-0619." : "No. It’s optional and doesn’t affect your place."; }],
          ["Do I need a Zoom account?", "Yes. You need to be able to sign in to the Zoom app, and the account is free. To join class, use the personal link in your welcome email; you don’t need to register separately in Zoom."],
          ["I can’t find my welcome email. What should I do?", "Check your spam or junk folder. If it’s still not there, email pea@allineducation.org or call, text, or WhatsApp 602-759-0619. We’re happy to send your link again.", ["resend", "Resend my Zoom link"]],
          ["Can I take part from my phone?", "Yes. A computer or tablet makes it easier to see the materials and take part, but if a phone is what you have, a phone works."],
          ["What if my connection drops or I can’t turn on my camera?", "Let us know and we’ll help. Before you start, test your connection, camera, and microphone."],
          ["What is a PEA class like?", "We meet live on Zoom to talk, ask questions, and work through activities with other families. In each class, we explore the day’s topic and connect it to your experience at home or at school, and share questions and ideas with the group. The format shifts a little with each topic."],
          ["How much time should I set aside?", "The 18 classes of 90 minutes add up to 27 live hours, Tuesdays and Thursdays, 5:00–6:30 PM Arizona time. The information session and focus group are separate."],
          ["What if I miss a class?", "Let us know ahead of time. We don’t offer make-up classes, and class recordings aren’t available to participants."],
          ["Are classes recorded?", "Classes are sometimes recorded for internal staff use only, for assessment and planning. Because some class topics can be personal, recordings aren’t made available for any other use."],
          ["Can I ask for captions or other accessibility support?", "Yes. Every class has captions and translated captions by default. Let us know if you need other support."],
          ["What is the exit ticket?", "At different points during a cohort, we ask participants to complete an exit survey. It’s how we measure the program’s impact and, based on your feedback, learn what to change in future cohorts. There are three surveys — at the start, midpoint, and end of the cohort — and the link is always the same."],
          ["Is there anything after the program?", "Yes. People who finish PEA stay connected with ALL In Education through focus groups, leadership opportunities, and the chance to walk alongside new families. Graduation ends the course, not the relationship."]
        ]
      },

      res: {
        lead: "Every material and resource from PEA classes, in one place and sorted by topic. We add new links as classes go on.",
        topicsLabel: "Topics",
        searchLabel: "Search for a resource",
        searchPh: "Search by name, topic or word (for example: FAFSA, scholarships, reading)",
        exactH: "Matches",
        relatedH: "You might also be interested in",
        relatedNote: "Resources close to what you typed: they contain some of the words, a related word or a similar spelling.",
        results: function (n, m) { return (n === 1 ? "1 match" : n + " matches") + (m ? " and " + m + (m === 1 ? " close result" : " close results") : ""); },
        suggestH: "Try:",
        filtersLabel: "Filter resources", fTopic: "Topic", fLang: "Language", fType: "Type", fAll: "All",
        fLangEs: "In Spanish", fLangEn: "In English", fLangBoth: "Both languages",
        fTypeAie: "ALL In Education", fTypeRes: "Other organizations", fReset: "Clear filters",
        filtered: function (n) { return n === 1 ? "1 resource" : n + " resources"; },
        noneLabel: "No results",
        none: "We couldn’t find that word or anything close to it. Try another word or a topic, or write to us.",
        count: function (n) { return n + (n === 1 ? " link" : " links"); },
        seeCal: "See the class on the calendar:",
        emptyLabel: "Coming soon",
        empty: "No materials are published yet. Check back once classes begin.",
        addH: "Know a helpful resource?",
        addLead: "PEA alumni: share a free website, video or document that helped you. The PEA team reviews it before it is published.",
        addCta: "Suggest a resource",
        addNone: "Know a resource that should be here?",
        weekCta: "See this week →",
        calCta: "See the calendar →",
        opp: {
          lead: "Leadership programs, fellowships and workshops from other organizations for PEA alumni and their families, in Arizona and across the country. We check every detail on the program's official page; confirm dates and costs before you apply.",
          scopeH: { az: "Arizona", us: "National programs" },
          scope: { az: "Arizona", us: "National" },
          scopeWords: { az: "arizona", us: "nacional national" },
          nextH: "Next cycle",
          nextLead: "The deadline has passed or the next round has not been announced yet. Check the official page or sign up to hear when it opens.",
          alsoH: "Workshops & opportunities",
          eduH: "For teachers and school staff",
          eduLead: "For alumni who work in schools or are preparing to.",
          youthH: "For youth in alumni families",
          youthLead: "Programs and scholarships for alumni's children and other eligible young people. These are not adult programs.",
          resH: "Resources and organizations",
          resLead: "Networks and materials to keep learning. No deadline and not an application.",
          state: { open: "Open", soon: "Opens soon", next: "Next cycle", resource: "Resource" },
          deadline: "Deadline", priority: "Priority deadline", opens: "Opens", dates: "Dates", cost: "Cost",
          who: "Who it's for", lang: "Language", note: "Good to know",
          langNames: { es: "Spanish", en: "English" },
          daysLeft: function (n) { return n <= 0 ? "Today is the last day!" : n === 1 ? "1 day left" : n + " days left"; },
          pastNote: "This cycle's deadline has passed.",
          apply: "Apply", details: "See details", official: "Official page", notify: "Get notified of the next cycle"
        }
      },

      learn: {
        onPage: "On this page",
        parts: { preguntas: "Questions & help", equipo: "PEA team", historia: "Our story" },
        intros: {
          preguntas: "Talk with us, find answers and useful links.",
          historia: "Where we started, what each cohort builds, and what others have said."
        }
      },

      team: {
        lead: "These are the people who run PEA. Write to us anytime — we answer in Spanish and English.",
        photoAlt: function (n) { return "Photo of " + n; }
      },

      foot: {
        rights: "© ALL In Education. All rights reserved.",
        version: function (v, d) { return "Version " + v + " · Updated " + d; },
        logoAlt: "ALL In Education — Leadership · Power · Justice"
      },

      days: { names: ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
              short: ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],
              months: ["January","February","March","April","May","June","July","August","September","October","November","December"],
              and: "and" }
    }
  };

  root.T = T;
  if (typeof module !== "undefined" && module.exports) module.exports = { T: T };
})(typeof window !== "undefined" ? window : globalThis);
