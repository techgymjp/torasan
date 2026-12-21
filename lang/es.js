/* 表示言語：Español（es）。画面の文言（ui）と、人物・場面・結末などの訳（data）。日本語の原文は data/*.js */
(function (root) {
  "use strict";
  (root.TankaLangs = root.TankaLangs || {})["es"] = {
 "name": "Español",
 "dir": "ltr",
 "ui": {
  "product.label": "Producto del día",
  "doc.title": "Vendedor ambulante: Japón",
  "doc.desc": "Vende, haz reír, mete la pata y conquista a todos con tu corazón. Un juego de comedia con decisiones sobre un vendedor ambulante, para jugar en el navegador.",
  "title.kicker": "Una comedia de la era Showa — {town}",
  "title.main": "¡Tankabai!",
  "title.sub": "La calle comercial Showa",
  "title.copy": "Vende, haz reír, mete la pata… y conquístalos con el corazón.",
  "title.shop1": "Dulces",
  "title.shop2": "Dango",
  "title.shop3": "Ferretería",
  "title.shop4": "Verdulería",
  "title.menu": "Menú principal",
  "title.start": "Abrir el puesto",
  "title.howto": "Cómo jugar",
  "title.records": "Registros",
  "title.note": "* Obra original inspirada en los puestos callejeros de la era Showa y en las comedias de buen corazón. Todos los personajes y diálogos son ficticios.",
  "opt.music": "Música",
  "opt.sfx": "Efectos",
  "opt.motion": "Reducir efectos",
  "legal.privacy": "Política de privacidad",
  "store.playSmall": "También disponible como app",
  "store.play": "Disponible en Google Play",
  "store.howto": "En tu celular también puedes jugar la versión app: ",
  "store.howtoLink": "Android (Google Play)",
  "legal.adSettings": "Ajustes de anuncios",
  "url.privacy": "https://techgym.jp/privacy-policy-en/",
  "act.1": "Acto 1",
  "act.2": "Acto 2",
  "act.3": "Acto 3",
  "act.4": "Acto 4",
  "act.5": "Acto 5",
  "hud.of": " / 5 actos",
  "hud.params": "Estado",
  "hud.sep": "·",
  "hud.momentum": "Racha",
  "hud.momentumFull": "¡Al máximo! Otro cuentazo y se arma el alboroto",
  "hud.momentumAria": "Racha {n} / 3",
  "stat.revenue": "Ventas",
  "stat.customers": "Clientes",
  "stat.customersLong": "Clientes",
  "stat.laughter": "Risas",
  "stat.humanity": "Corazón",
  "stat.trouble": "Líos",
  "money": "¥{n}",
  "people": "{n}",
  "times": "{n}",
  "mute.off": "Silenciar",
  "mute.on": "Activar sonido",
  "type.bluff": "Cuentazo",
  "type.wit": "Ingenio",
  "type.honest": "Honestidad",
  "type.flatter": "Halago",
  "type.help": "Ayudar",
  "play.trait": "Notas: {t}",
  "play.known": "Libreta de clientes — {list}",
  "play.learned": "Anotaste los gustos de {name} en tu libreta de clientes.",
  "choice.knownLike": "◎ Le gusta",
  "choice.knownDislike": "× No le gusta",
  "records.regulars": "Libreta de clientes",
  "records.regularsEmpty": "Aún no conoces los gustos de nadie. Se anotan cuando aciertas de lleno o fallas feo.",
  "records.likes": "Le gusta",
  "stock.heading": "Surtir antes de abrir",
  "stock.headingTown": "Surtir en {town}",
  "title.journey": "Salir de viaje",
  "journey.stockHeading": "Pueblo {n}: {town}",
  "journey.hud": "Viaje {n}/{total}: {town}",
  "journey.hudDetour": "Desvío: {town}",
  "journey.stockHeadingDetour": "Desvío: {town}",
  "journey.logDetour": "Desvío {town} — Ventas {revenue} · Corazón {humanity} (no cuenta)",
  "journey.townDone": "Terminaste de vender en {town}",
  "journey.townText": "Con tu fama (Corazón {humanity}) y tus lazos a cuestas, partes hacia el siguiente pueblo.",
  "journey.townTextBack": "Con tu fama (Corazón {humanity}) y tus lazos a cuestas, regresas a {town}. Podrás volver aquí cuando le toque su turno.",
  "journey.nextTown": "Siguiente pueblo ▶",
  "map.heading": "Pueblos del viaje",
  "map.lead": "El viaje recorre los 10 pueblos en orden: termínalos todos para el gran final. Si vuelves al título a medio camino, seguirás donde lo dejaste.",
  "map.step": "Próximo pueblo: {town}",
  "map.progress": "Avance del viaje {n} / {total}",
  "map.num": "{n}.",
  "map.go": "Vender aquí ▶",
  "map.back": "Volver a los pueblos",
  "map.done": "Hecho · Ventas {revenue}",
  "map.locked": "🔒 Se abre cuando le toque",
  "map.detourDone": "Desvío hecho · Ventas {revenue} (juega de nuevo cuando le toque)",
  "map.unlock": "📺 Ve un anuncio para desbloquear (una vez por viaje)",
  "map.unlocked": "¡Desbloqueado! Ya puedes viajar a ese pueblo.",
  "map.unlockSkipped": "Ve el anuncio completo para desbloquearlo.",
  "journey.again": "Salir de viaje otra vez",
  "journey.logLine": "{n}. {town} — Ventas {revenue} · Corazón {humanity}",
  "journey.total": "Ventas totales del viaje: {revenue}",
  "journey.best": "(¡Nuevo récord de viaje!)",
  "journey.ending": "Fin del viaje: “{name}”",
  "records.journeys": "Finales de viaje",
  "records.journeyBest": "Mejores ventas de viaje: {revenue}",
  "records.towns": "Pueblos visitados",
  "records.townBest": "Mejores ventas {revenue}",
  "records.townUnseen": "Aún sin visitar",
  "share.journeyText": "Recorrí 10 pueblos en Vendedor ambulante: Japón y llegué al final “{name}” — título: “{title}”, ventas del viaje: {revenue}.",
  "howto.journey": "<strong>Salir de viaje</strong>: Visita los 10 pueblos en orden y termínalos todos para el gran final. Surte mercancía en cada pueblo y llévate la mitad de tu Corazón (tu fama) y tus lazos al siguiente. Si te detienes a medio camino, seguirás donde lo dejaste. En la app, una vez por viaje puedes ver un anuncio para hacer un desvío de 3 actos a un pueblo antes de su turno (después vuelves a donde estabas; cuando le toque a ese pueblo, te esperará gente que te recuerda, con escenas nuevas). \"Abrir el puesto\" monta un puesto de un día en el pueblo donde estás (el último donde vendiste durante el viaje).",
  "stock.lead": "Elige hasta 3 productos sin pasarte del presupuesto. Cada uno ayuda con distintos tipos de labia o clientes.",
  "stock.budget": "Presupuesto {budget} · Quedan {left} ({n} / {max} productos)",
  "stock.open": "Abrir con esta mercancía ▶",
  "stock.cost": "Costo",
  "play.goods": "¡Tus {names} dieron resultado!",
  "records.dislikes": "No le gusta",
  "play.choices": "Elige tu labia (también sirven las teclas 1–3)",
  "play.deltas": "Cambios de este turno",
  "play.voice": "{name}: {text}",
  "play.like": "¡Acierto total! A {name} le encanta ese tipo de labia.",
  "play.dislike": "Mal tino… {name} no soporta ese tipo de labia.",
  "play.overheat": "Demasiados cuentazos seguidos: ¡te emocionaste de más! Líos extra.",
  "play.echo": "¡Un encuentro anterior da frutos! {text}",
  "play.tie": "Este encuentro podría volver en un acto posterior…",
  "play.followUpTag": "Lazo",
  "play.momentumUp": "¡Vas en racha! (Racha {n})",
  "play.momentumBonus": "La racha sube las ventas +{amount}",
  "play.cashOut": "¡Cobraste tu racha! +{amount}",
  "play.momentumLost": "Tu racha se apagó…",
  "play.bust": "La racha te desbocó: ¡alboroto! Los líos se disparan y pierdes la racha.",
  "stamp.bust": "¡Alboroto total!",
  "howto.stock": "<strong>Surtir</strong>: Antes de abrir, elige hasta 3 productos con un presupuesto de ¥3,000. Cada uno ayuda con distintos tipos de labia o clientes.",
  "howto.momentum": "<strong>Racha</strong>: Sube cuando haces reír (máx. 3) y aumenta las ventas de los cuentazos. Si cuentas un cuentazo con la racha al máximo, se arma el alboroto. Cambia a Honestidad o Ayudar para cobrar tu racha en ventas.",
  "play.customers": "Clientes +{n}",
  "play.next": "Siguiente acto ▶",
  "play.result": "Ver resultados del día ▶",
  "play.quit": "¿Cerrar el puesto y volver a la pantalla de título?",
  "stamp.overheat": "¡Te pasaste!",
  "stamp.flop": "¡Fracaso total!",
  "stamp.hit": "¡Carcajadas!",
  "stamp.uproar": "¡Alboroto!",
  "stamp.ninjo": "¡Qué ternura!",
  "stamp.sale": "¡Gracias!",
  "result.kicker": "Y así baja el telón de la venta de hoy",
  "result.new": "¡Nuevo final descubierto!",
  "result.ending": "“{name}”",
  "result.honor": "Título: ",
  "result.best": "¡Nuevo récord!",
  "result.log": "Repasa la labia de hoy",
  "result.logHead": "{act}: {title}",
  "result.retry": "Vender otra vez",
  "result.toTitle": "Volver al título",
  "redo.button": "📺 Ve un anuncio para repetir tu labia",
  "redo.done": "Elige tu labia de nuevo.",
  "redo.loading": "Cargando anuncio…",
  "redo.unavailable": "No se pudo cargar el anuncio. Inténtalo de nuevo en un momento.",
  "redo.skipped": "Ve el anuncio completo para repetirla.",
  "share.heading": "Comparte tu resultado",
  "share.native": "📤 Compartir",
  "share.x": "𝕏 Publicar",
  "share.copy": "🔗 Copiar URL",
  "share.copied": "¡URL copiada!",
  "share.copyFail": "No se pudo copiar. URL: {url}",
  "share.title": "Vendedor ambulante: Japón",
  "share.text": "Llegué al final “{name}” en Vendedor ambulante: Japón — título: “{title}”, ventas: {revenue}.",
  "share.hashtag": "Tankabai",
  "share.dialog": "Comparte tu resultado",
  "howto.heading": "Cómo jugar",
  "howto.1": "Eres <strong>Makoto Kazama</strong>, un vendedor ambulante. Monta un puesto en la calle comercial de Hiyori durante <strong>cinco actos</strong>. (El <em>tankabai</em> es la labia veloz de los antiguos vendedores callejeros de Japón).",
  "howto.2": "Cada acto trae un cliente o un alboroto. Elige una de <strong>tres formas de labia</strong><span class=\"kbd-only\"> (o pulsa las teclas 1–3)</span>.",
  "howto.3": "Cada labia tiene un tipo:",
  "howto.bluff": "Muchas risas y ventas, pero más líos.",
  "howto.wit": "Buen equilibrio entre ventas y risas.",
  "howto.honest": "Sube el corazón. Ventas modestas.",
  "howto.flatter": "Conquista a la gente… a menos que te descubran.",
  "howto.help": "Sube mucho el corazón, pero puede costarte ventas.",
  "howto.4": "Cada cliente tiene <strong>labias que ama y odia</strong>. Al principio no lo sabrás, pero los aciertos y fallos se anotan en tu <strong>libreta de clientes</strong>, y la próxima vez las opciones aparecen marcadas.",
  "howto.5": "<strong>Contar cuentazos uno tras otro hace que “te pases”</strong> y suma líos extra.",
  "howto.6": "Al final, el balance de ventas, risas, corazón y líos decide el <strong>final</strong>. ¡Colecciona los 5 finales!",
  "howto.ok": "¡Entendido!",
  "records.heading": "Libro de cuentas (Registros)",
  "records.plays": "Partidas jugadas",
  "records.best": "Mejores ventas",
  "records.lastTitle": "Último título",
  "records.zukan": "Finales",
  "records.count": "({n} / {total})",
  "records.num": "N.º {n}",
  "records.unknown": "???",
  "records.unseen": "Aún no visto",
  "records.honor": "Título: {t}",
  "records.warning": "* No se pueden guardar registros en este navegador. Aun así puedes jugar.",
  "records.close": "Cerrar",
  "sep.list": ", ",
  "sep.colon": ": ",
  "sep.slash": " / ",
  "sep.space": " "
 },
 "data": {
  "characters": {
   "makoto": {
    "name": "Makoto Kazama",
    "role": "Vendedor ambulante (tú)",
    "trait": "Un pico de oro con un corazón blando que no puede pasar de largo ante alguien en apuros."
   },
   "toki": {
    "name": "Toki Hanamura",
    "role": "Jefa de la calle comercial",
    "hint": "Dirige la asociación de comerciantes. No soporta nada chueco.",
    "trait": "Dura para los negocios, pero blanda con quien juega limpio.",
    "reactions": {
     "like": "\"Hmph. Por una vez dices algo sensato.\"",
     "dislike": "\"¡Pura boca y nada de modales, eso eres!\""
    }
   },
   "genzo": {
    "name": "Genzo Ono",
    "role": "Relojero terco",
    "hint": "Un artesano que ha vivido de su oficio. No se fía de los habladores.",
    "trait": "Odia los cuentazos y los halagos. Respeta la honestidad y el buen oficio.",
    "reactions": {
     "like": "\"Vaya. Este muchacho tiene sesera.\"",
     "dislike": "\"¡No te burles de un artesano!\""
    }
   },
   "koharu": {
    "name": "Koharu",
    "role": "Clienta curiosa",
    "hint": "Una clienta a la que todo le parece divertido.",
    "trait": "Le encanta todo lo divertido… y contarlo por ahí todavía más.",
    "reactions": {
     "like": "\"¡Jajaja! ¡Se lo voy a contar a todo el mundo!\""
    }
   },
   "matsuko": {
    "name": "Matsuko",
    "role": "Campeona del regateo",
    "hint": "Maestra del regateo. Nunca abre el monedero porque sí.",
    "trait": "La mejor regateadora del barrio. Débil ante las ofertas ingeniosas y los cumplidos.",
    "reactions": {
     "like": "\"¡Ay, ahora sí hablamos el mismo idioma!\"",
     "dislike": "\"¡Ni se te ocurra endulzarme el oído para zafarte!\""
    }
   },
   "ginji": {
    "name": "Ginji",
    "role": "Vendedor rival",
    "hint": "El dueño del puesto rival de al lado.",
    "trait": "Es tu rival, pero nunca le dice que no a un buen duelo de ingenio.",
    "reactions": {
     "like": "\"Je. Nada mal, compadre.\"",
     "dislike": "\"¿Ah, así nos vamos a llevar? ¡Pues yo tampoco me voy a contener!\""
    }
   },
   "kenta": {
    "name": "Kenta",
    "role": "Niño del barrio",
    "hint": "Un niño del barrio con olfato para las excusas de los adultos.",
    "trait": "Desarma los trucos con preguntas filosas. Le gustan las respuestas directas.",
    "reactions": {
     "like": "\"¡Jeje, señor, usted es buena onda!\"",
     "dislike": "\"¡Eso es trampa!\""
    }
   },
   "sayori": {
    "name": "Sayori",
    "role": "Viajera perdida",
    "hint": "Una viajera callada que perdió el camino.",
    "trait": "Callada y sincera. Nunca olvida un favor en un apuro.",
    "reactions": {
     "like": "\"Qué amable… de verdad, muchas gracias.\"",
     "dislike": "\"Eh… eso es un poco demasiado.\""
    }
   },
   "crowd": {
    "name": "Los mirones",
    "role": "Gente de la calle comercial",
    "hint": "La gente que mira desde la calle.",
    "trait": "Aplauden una buena ocurrencia y abuchean al que se pasa de la raya.",
    "reactions": {
     "like": "\"¡Bien dicho!\" \"¡Dale, compadre!\""
    }
   },
   "tamura": {
    "name": "Oficial Tamura",
    "role": "Policía del barrio",
    "hint": "El policía de la zona. Estricto con las reglas.",
    "trait": "No deja pasar un rodeo, pero se ablanda con una respuesta franca o una buena acción.",
    "reactions": {
     "like": "\"Hm. Una actitud digna de elogio.\"",
     "dislike": "\"¿Pretende burlarse de un oficial?\""
    }
   },
   "ume": {
    "name": "La abuela Ume",
    "role": "La memoria viva de la calle",
    "hint": "Una señora mayor muy platicadora.",
    "trait": "Adora a quien aguanta sus historias y un buen chiste. Calcula los halagos a la primera.",
    "reactions": {
     "like": "\"Jo, jo, tú tienes lo tuyo, mijo.\"",
     "dislike": "\"Halagar a una vieja no te va a servir de nada.\""
    }
   },
   "shinji": {
    "name": "Shinji",
    "role": "Oficinista que solo mira",
    "hint": "Nunca sabes si este cliente de verdad quiere comprar.",
    "trait": "Se engancha con un cuentazo animado o con ingenio, pero se aburre con tanta honestidad.",
    "reactions": {
     "like": "\"Ja, qué chistoso eres. Me llevo uno.\"",
     "dislike": "\"Mmm. Qué aburrido.\""
    }
   },
   "tatsu": {
    "name": "Tatsugoro",
    "role": "Jefe de pescadores",
    "hint": "El líder de los pescadores del puerto de Shiomi.",
    "trait": "Le encantan las charlas grandes y alegres y la gente que suda la camiseta. Odia los halagos.",
    "reactions": {
     "like": "\"¡Ja! ¡Me caes bien!\"",
     "dislike": "\"A los zalameros los tiramos al mar.\""
    }
   },
   "minami": {
    "name": "Minami",
    "role": "Buceadora del puerto",
    "hint": "Una buceadora a la que adoran los niños de la playa.",
    "trait": "Cuida a los niños. Le gusta hablar claro y un buen chiste; no soporta las exageraciones.",
    "reactions": {
     "like": "\"Je. Eres de los buenos.\"",
     "dislike": "\"Los niños se creen esas cosas. Ya párale.\""
    }
   },
   "seikichi": {
    "name": "Seikichi",
    "role": "Joven posadero",
    "hint": "El joven heredero de una vieja posada de Yunosawa.",
    "trait": "Débil ante los halagos y fan de una buena frase de venta. Tanta honestidad le baja el ánimo.",
    "reactions": {
     "like": "\"Ah, eso me gusta.\"",
     "dislike": "\"Uf, qué manera de cortar el rollo.\""
    }
   },
   "shige": {
    "name": "Shigezo",
    "role": "Anciano en las termas",
    "hint": "Un señor mayor que vino a remojar su espalda adolorida.",
    "trait": "Se ablanda con la honestidad y la amabilidad. No cree en remedios mágicos.",
    "reactions": {
     "like": "\"Hm. En ti sí puedo confiar.\"",
     "dislike": "\"No le tomes el pelo a un viejo.\""
    }
   },
   "oshin": {
    "name": "Oshin",
    "role": "Dueña de la casa de té",
    "hint": "Atiende sola la casa de té de la montaña.",
    "trait": "Aprecia la amabilidad con los viajeros y el trato honesto. No soporta los cuentazos.",
    "reactions": {
     "like": "\"Para ser viajero, eres muy considerado.\"",
     "dislike": "\"Cuenta cuentos en este paso y el tengu te llevará.\""
    }
   },
   "genta": {
    "name": "Genta",
    "role": "Camionero",
    "hint": "Un conductor gritón que recorre el camino del paso a diario.",
    "trait": "Le encantan las fanfarronadas y los chistes filosos. Odia a los lambiscones.",
    "reactions": {
     "like": "\"¡Ja! Me caes bien, ¡súbete!\"",
     "dislike": "\"Con halagos no te llevo a ningún lado.\""
    }
   },
   "mido": {
    "name": "El viejo señor Mido",
    "role": "Anciano de familia samurái",
    "hint": "Un anciano orgulloso que vive en una vieja mansión al pie del castillo.",
    "trait": "Aprecia los elogios corteses y la sinceridad. Las bromas le parecen vulgares.",
    "reactions": {
     "like": "\"Hm. Conoces los buenos modales.\"",
     "dislike": "\"Cuida esa lengua tan ligera.\""
    }
   },
   "chiyo": {
    "name": "Chiyo",
    "role": "Hija de la dulcería",
    "hint": "La cara alegre de una vieja dulcería de la ciudad castillo.",
    "trait": "Le gustan la charla ingeniosa y echar la mano. Descubre los cuentazos al instante.",
    "reactions": {
     "like": "\"Je, qué gracioso eres.\"",
     "dislike": "\"Eso es mentira, ¿verdad?\""
    }
   },
   "fumi": {
    "name": "Fumi",
    "role": "Vendedora del mercado",
    "hint": "Una vendedora recia que llega al mercado antes del amanecer.",
    "trait": "Le gustan el trato honesto y los buenos chistes. Nunca se fía de los zalameros.",
    "reactions": {
     "like": "\"¡Así se habla!\"",
     "dislike": "\"Hace un frío que pela, pero tu boca sí que anda calentita.\""
    }
   },
   "fuyukichi": {
    "name": "Fuyukichi",
    "role": "Joven que volvió de la ciudad",
    "hint": "Un joven bonachón que acaba de volver de trabajar en la ciudad.",
    "trait": "Se derrite con los elogios y no sabe decir que no a ayudar. Ya se hartó de los cuentazos.",
    "reactions": {
     "like": "\"Je, me vas a hacer sonrojar.\"",
     "dislike": "\"En la ciudad me engañaron con palabras así…\""
    }
   },
   "chinnen": {
    "name": "Chinnen",
    "role": "Aprendiz del guardián",
    "hint": "El travieso aprendiz del guardián del viejo salón.",
    "trait": "Le encantan las historias chistosas y los cuentazos. Dice que los halagos estorban su aprendizaje.",
    "reactions": {
     "like": "\"¡Guau, increíble! No le digas al guardián.\"",
     "dislike": "\"Los halagos no me van a acortar las tareas.\""
    }
   },
   "kakunen": {
    "name": "Don Kakunen",
    "role": "Guardián del salón Komyo",
    "hint": "Un hombre amable que cuida del pueblo del viejo salón.",
    "trait": "Le agradan las palabras sinceras y las manos que ayudan. Frunce el ceño en silencio ante los cuentazos.",
    "reactions": {
     "like": "\"Un espíritu noble. La buena suerte te acompaña.\"",
     "dislike": "\"Una mentirita cómoda, estirada demasiado, ya es una mentira.\""
    }
   },
   "iwao": {
    "name": "Iwao",
    "role": "Minero",
    "hint": "Un minero orgulloso de su fuerza.",
    "trait": "Le gustan las palabras audaces y la gente que suda. No soporta los juegos de palabras.",
    "reactions": {
     "like": "\"¡Ja! ¡Me caes bien, muchacho!\"",
     "dislike": "\"¡Habla claro, no entiendo tus palabras rebuscadas!\""
    }
   },
   "tome": {
    "name": "Tome",
    "role": "Matriarca de las casas mineras",
    "hint": "La mamá de gran corazón que cuida las casas de los mineros.",
    "trait": "Le gusta la gente honesta y amable con niños y ancianos. Harta de las palabras dulces.",
    "reactions": {
     "like": "\"Eres un buen muchacho.\"",
     "dislike": "\"Guárdate eso para los hombres el día de paga.\""
    }
   },
   "manabu": {
    "name": "Manabu",
    "role": "Estudiante en apuros",
    "hint": "Un estudiante amante de la lógica que vive con una mesada mínima.",
    "trait": "Le gustan los argumentos sólidos y el ingenio rápido. Inmune a los halagos.",
    "reactions": {
     "like": "\"Ya veo, eso es lógico.\"",
     "dislike": "\"Los halagos no abren mi cartera. Igual está vacía.\""
    }
   },
   "poem": {
    "name": "El dueño del Poem",
    "role": "Dueño de una cafetería",
    "hint": "Dueño del Café Poem en el barrio estudiantil.",
    "trait": "No resiste una frase con estilo ni un cumplido. Los cuentazos le parecen corrientes.",
    "reactions": {
     "like": "\"Muy elegante. El café va por mi cuenta.\"",
     "dislike": "\"Qué corriente.\""
    }
   },
   "kaizo": {
    "name": "Kaizo",
    "role": "Capitán del ferry",
    "hint": "Capitán del ferry que une la isla con tierra firme.",
    "trait": "Le gustan la franqueza y las charlas grandes y alegres. Tira los halagos por la borda.",
    "reactions": {
     "like": "\"Bien, me caes bien. Te rebajo el pasaje de regreso.\"",
     "dislike": "\"Que las olas se lleven tus halagos.\""
    }
   },
   "kame": {
    "name": "La abuela Kame",
    "role": "La sabelotodo de la isla",
    "hint": "Una anciana que lo sabe todo sobre la isla.",
    "trait": "Le gusta la gente amable y los buenos chistes. Riega cualquier cuentazo por toda la isla.",
    "reactions": {
     "like": "\"Ay, qué gracioso eres.\"",
     "dislike": "\"Miente en esta isla y mañana lo sabe todo el mundo.\""
    }
   }
  },
  "towns": {
   "hiyori": {
    "name": "Calle comercial de Hiyori",
    "blurb": "Una calle comercial a la antigua, llena de caras conocidas."
   },
   "shiomi": {
    "name": "Puerto de Shiomi",
    "blurb": "Un pueblo portuario de pescadores y buceadoras. Las fanfarronadas caen bien."
   },
   "yunosawa": {
    "name": "Termas de Yunosawa",
    "blurb": "Un pueblo de aguas termales lleno de vapor. Los huéspedes aflojan la cartera."
   },
   "touge": {
    "name": "Casa de té del paso Toge",
    "blurb": "Un pueblo de posadas en un paso de montaña donde los viajeros paran a tomar té. Viajeros con prisa, casa de té sin prisa."
   },
   "joka": {
    "name": "Ciudad castillo de Tsurumi",
    "blurb": "Una ciudad castillo famosa por sus dulces. Abunda la gente quisquillosa con la tradición."
   },
   "yukimi": {
    "name": "Mercado matutino de Yukimi",
    "blurb": "Un pueblo nevado del norte. El mercado abre antes del amanecer."
   },
   "monzen": {
    "name": "Pueblo del salón Komyo",
    "blurb": "Un pueblo junto a un gran salón antiguo, animado por visitantes y ferias."
   },
   "kuroiwa": {
    "name": "Pueblo minero de Kuroiwa",
    "blurb": "Un pueblo de minas de carbón. El día de paga, todo el pueblo se anima."
   },
   "aoba": {
    "name": "Barrio estudiantil de Aobadai",
    "blurb": "Un barrio universitario en la colina. No hay dinero, pero sobran debates y risas."
   },
   "nagi": {
    "name": "Isla Nagi",
    "blurb": "Una islita a la que se llega en ferry, donde todos se conocen."
   }
  },
  "goods": {
   "candy": {
    "name": "Pastillas de menta arcoíris",
    "blurb": "Ventas de Cuentazo +20%"
   },
   "opener": {
    "name": "El Abretodo",
    "blurb": "Ventas de Ingenio +25%"
   },
   "cat": {
    "name": "Gatito de la suerte",
    "blurb": "Honestidad / Ayudar: Corazón +4"
   },
   "driver": {
    "name": "Destornillador universal",
    "blurb": "Ventas +40% con el artesano o el oficial"
   },
   "fan": {
    "name": "Abanicos de papel washi",
    "blurb": "Ventas +30% en el último acto (tarde)"
   },
   "whistle": {
    "name": "Silbato de juguete",
    "blurb": "Con Kenta o Koharu: Risas +6, Corazón +2"
   }
  },
  "endings": {
   "chaos": {
    "name": "Alboroto en la calle comercial",
    "title": "Leyenda del cuentazo",
    "text": "La labia fue tal éxito que la multitud se desbordó y la asociación de comerciantes lo puso en el orden del día. Makoto empacó antes del amanecer y se escabulló del pueblo sin hacer ruido."
   },
   "humanity": {
    "name": "El trotamundos de buen corazón",
    "title": "Siempre bienvenido",
    "text": "Las ventas fueron modestas, pero al irse, el verdulero le dio verduras y la tienda de dango un dulce envuelto. \"Vuelve cuando quieras\": esas palabras fueron la mejor ganancia de todas."
   },
   "prosperity": {
    "name": "Un puesto en auge",
    "title": "El mejor pregonero de Hiyori",
    "text": "Todo vendido, la cartera a reventar… o eso parecía, hasta que en el camino de vuelta una madre y su hijo en apuros terminaron, quién sabe cómo, con la mitad de lo ganado."
   },
   "laughter": {
    "name": "Maestro de la risa",
    "title": "El alma de la fiesta",
    "text": "Las ventas, más o menos. Pero \"¡quiero oír otra vez la labia de ese tipo!\", y a la mañana siguiente ya lo esperaba una multitud."
   },
   "wander": {
    "name": "Mañana, otro cielo",
    "title": "Vendedor despreocupado",
    "text": "Ni gran ganancia ni gran lío. Bajo el atardecer, Makoto se echa el bulto al hombro y parte hacia el siguiente pueblo. \"A ver, ¿dónde pondré el puesto mañana?\""
   }
  },
  "journeyEndings": {
   "j_grand": {
    "name": "Un gran final",
    "title": "Vendedor de renombre",
    "text": "Diez pueblos de ganancias, risas y nuevos lazos. Mientras Makoto cierra el último puesto en la playa de Nagi, en el ferry lo espera un fajo de cartas de cada pueblo."
   },
   "j_chaos": {
    "name": "Pájaro de mal agüero",
    "title": "Alborotador famoso",
    "text": "Los líos siguieron a Makoto de pueblo en pueblo; algunos días casi lo corrieron a escobazos. Antes de llegar a la última isla ya corría la voz: \"¡Ahí viene ese pregonero!\". Aun así, Makoto sigue su camino con paso ligero."
   },
   "j_kind": {
    "name": "El camino amable",
    "title": "Bienvenido en todas partes",
    "text": "Las ganancias fueron modestas. Pero en los diez pueblos ahora hay alguien que dice: \"Vuelve cuando quieras\". Esa es la mayor fortuna de todas."
   },
   "j_rich": {
    "name": "Vendedor famoso",
    "title": "El viajero que más ganó",
    "text": "Diez pueblos, vender y volver a vender. Abrazando una cartera pesada, Makoto despliega el mapa para el próximo viaje."
   },
   "j_onward": {
    "name": "Rumbo al siguiente viaje",
    "title": "Trotamundos del viento",
    "text": "Diez pueblos sin gran fortuna ni grandes líos, pero cada uno dejó un pequeño recuerdo. Hoy también, Makoto emprende el siguiente viaje."
   }
  },
  "townEndings": {
   "shiomi": {
    "chaos": {
     "name": "Alboroto en el puerto de Shiomi",
     "title": "Cuentista legendario",
     "text": "Encendidos por la labia, los pescadores armaron una fiesta enorme en el muelle y a Makoto lo citó la cooperativa pesquera. Se escabulló detrás del primer barco al amanecer."
    },
    "humanity": {
     "name": "Bondad en la brisa marina",
     "title": "Siempre bienvenido",
     "text": "Las ventas fueron modestas, pero al irse, los pescadores le dieron pescado seco y las buceadoras un collar de conchas. \"¡Vuelve, eh!\": llevado por la brisa del mar, fue la mejor ganancia de todas."
    },
    "prosperity": {
     "name": "Puerto en auge",
     "title": "El mejor pregonero de Shiomi",
     "text": "Todo vendido, la cartera a reventar… o eso parecía, hasta que conoció a un joven pescador que perdió sus redes en el muelle y acabó dándole la mitad de lo ganado."
    },
    "laughter": {
     "name": "El cómico del puerto",
     "title": "Maestro de la risa",
     "text": "Las ventas, más o menos. Pero los pescadores siguieron riéndose de su labia entre tragos… y otra vez en los barcos a la mañana siguiente."
    },
    "wander": {
     "name": "Mañana, olor a mar",
     "title": "Vendedor despreocupado",
     "text": "Ni gran ganancia ni gran lío. Con el bulto al hombro en el puerto al atardecer, Makoto parte empujado por el aire del mar. \"A ver, ¿dónde me pongo mañana?\""
    }
   },
   "yunosawa": {
    "chaos": {
     "name": "Alboroto en las termas de Yunosawa",
     "title": "Cuentista legendario",
     "text": "Los huéspedes, acalorados por su labia, se fueron de fiesta toda la noche y él se volvió el tema de la junta de posaderos. Makoto se escabulló entre el vapor."
    },
    "humanity": {
     "name": "Bondad entre el vapor",
     "title": "Siempre bienvenido",
     "text": "Las ventas fueron modestas, pero al irse, la empleada de la posada le dio bollitos termales y un huésped una toalla. \"Vuelva pronto\": esa fue la mejor ganancia de todas."
    },
    "prosperity": {
     "name": "Termas en auge",
     "title": "El mejor pregonero de Yunosawa",
     "text": "Todo vendido, la cartera a reventar… hasta que conoció a una pareja de ancianos que no podía pagar la posada, y acabó dándoles la mitad de lo ganado."
    },
    "laughter": {
     "name": "El cómico del vapor",
     "title": "Maestro de la risa",
     "text": "Las ventas, más o menos. Pero los huéspedes decían que \"se morían de risa en el baño recordando esa labia\", y al día siguiente volvieron en bata."
    },
    "wander": {
     "name": "Mañana, más allá del vapor",
     "title": "Vendedor despreocupado",
     "text": "Ni gran ganancia ni gran lío. Tras un buen remojón, Makoto se echa el bulto al hombro y se pierde entre el vapor. \"A ver, ¿dónde me pongo mañana?\""
    }
   },
   "touge": {
    "chaos": {
     "name": "Alboroto en el paso",
     "title": "Cuentista legendario",
     "text": "Los viajeros que se tomaron en serio su labia armaron un escándalo en el camino del paso, y lo citaron en la oficina del pueblo. Makoto bajó la montaña a escondidas entre la niebla."
    },
    "humanity": {
     "name": "Bondad en el paso",
     "title": "Siempre bienvenido",
     "text": "Las ventas fueron modestas, pero al irse, la dueña de la casa de té le preparó bolas de arroz y un camionero le guardó un asiento. \"Cruza el paso otra vez algún día\": esa fue la mejor ganancia de todas."
    },
    "prosperity": {
     "name": "Casa de té en auge",
     "title": "El mejor pregonero del paso",
     "text": "Todo vendido, la cartera a reventar… hasta que conoció a una vieja vendedora que se torció el tobillo en el paso, y acabó dándole la mitad de lo ganado."
    },
    "laughter": {
     "name": "El cómico del paso",
     "title": "Maestro de la risa",
     "text": "Las ventas, más o menos. Pero los viajeros decían que \"se rieron todo el camino del paso\", y se llevaron la historia consigo."
    },
    "wander": {
     "name": "Mañana, al otro lado del paso",
     "title": "Vendedor despreocupado",
     "text": "Ni gran ganancia ni gran lío. Tras una taza de té, Makoto se echa el bulto al hombro y baja el paso al atardecer. \"A ver, ¿dónde me pongo mañana?\""
    }
   },
   "joka": {
    "chaos": {
     "name": "Alboroto en la ciudad castillo",
     "title": "Cuentista legendario",
     "text": "Su labia se volvió la comidilla de la ciudad castillo y los funcionarios vinieron a inspeccionar. Makoto empacó antes del amanecer y se fue sin hacer ruido."
    },
    "humanity": {
     "name": "Bondad en la ciudad castillo",
     "title": "Siempre bienvenido",
     "text": "Las ventas fueron modestas, pero al irse, la chica de la dulcería le dio dulces de arroz y el viejo señor un abanico de despedida. \"Vuelva usted pronto\": esa fue la mejor ganancia de todas."
    },
    "prosperity": {
     "name": "Ciudad castillo en auge",
     "title": "El mejor pregonero de Tsurumi",
     "text": "Todo vendido, la cartera a reventar… hasta que conoció a un viejo artesano a punto de cerrar su taller, y acabó dándole la mitad de lo ganado."
    },
    "laughter": {
     "name": "El cómico de la ciudad castillo",
     "title": "Maestro de la risa",
     "text": "Las ventas, más o menos. Pero la gente decía que era \"la primera vez que alguien se reía así en este pueblo tan estirado\", y al día siguiente volvió a juntarse la multitud."
    },
    "wander": {
     "name": "Mañana, el castillo a mis espaldas",
     "title": "Vendedor despreocupado",
     "text": "Ni gran ganancia ni gran lío. Echando un último vistazo al castillo al atardecer, Makoto se echa el bulto al hombro. \"A ver, ¿dónde me pongo mañana?\""
    }
   },
   "yukimi": {
    "chaos": {
     "name": "Alboroto en el mercado matutino",
     "title": "Cuentista legendario",
     "text": "Su labia sumió todo el mercado en el caos y él se volvió el tema del comité de palear nieve. Makoto empacó a la luz de la nieve y se fue sin hacer ruido."
    },
    "humanity": {
     "name": "Bondad en tierra de nieve",
     "title": "Siempre bienvenido",
     "text": "Las ventas fueron modestas, pero al irse, la señora del mercado le dio encurtidos y Fuyukichi un gorro tejido a mano. \"Vuelve cuando nieve\": esa fue la mejor ganancia de todas."
    },
    "prosperity": {
     "name": "Mercado matutino en auge",
     "title": "El mejor pregonero de Yukimi",
     "text": "Todo vendido, la cartera a reventar… hasta que conoció a una familia cuyo techo se hundió bajo la nieve, y acabó dándoles la mitad de lo ganado."
    },
    "laughter": {
     "name": "El cómico del mercado matutino",
     "title": "Maestro de la risa",
     "text": "Las ventas, más o menos. Pero la gente decía que \"con su labia se te olvida el frío\", y a la mañana siguiente volvieron a juntarse antes del amanecer."
    },
    "wander": {
     "name": "Mañana, el camino nevado",
     "title": "Vendedor despreocupado",
     "text": "Ni gran ganancia ni gran lío. Dejando huellas en la nieve fresca, Makoto se echa el bulto al hombro. \"A ver, ¿dónde me pongo mañana?\""
    }
   },
   "monzen": {
    "chaos": {
     "name": "Alboroto en el pueblo del salón",
     "title": "Cuentista legendario",
     "text": "La multitud desbordó la entrada del viejo salón y él se volvió el tema de la junta del salón. Makoto se escabulló antes de que sonara la campana del alba."
    },
    "humanity": {
     "name": "Bondad junto al salón",
     "title": "Siempre bienvenido",
     "text": "Las ventas fueron modestas, pero al irse, el guardián le dio un amuleto de la suerte y el pequeño Chinnen le pasó un bollito a escondidas. \"Ven a visitarnos otra vez\": esa fue la mejor ganancia de todas."
    },
    "prosperity": {
     "name": "Pueblo del salón en auge",
     "title": "El mejor pregonero del salón",
     "text": "Todo vendido, la cartera a reventar… hasta que vio a una madre y su hijo de visita sin nada que llevar, y acabó dándoles la mitad de lo ganado."
    },
    "laughter": {
     "name": "El cómico del pueblo del salón",
     "title": "Maestro de la risa",
     "text": "Las ventas, más o menos. Pero eran tantos los que venían \"más por su labia que por el paseo\" que hasta el guardián sonrió con ironía."
    },
    "wander": {
     "name": "Mañana, con la campana del salón",
     "title": "Vendedor despreocupado",
     "text": "Ni gran ganancia ni gran lío. Al toque de la campana del atardecer, Makoto se echa el bulto al hombro. \"A ver, ¿dónde me pongo mañana?\""
    }
   },
   "kuroiwa": {
    "chaos": {
     "name": "Alboroto en el pueblo minero",
     "title": "Cuentista legendario",
     "text": "Los mineros se emocionaron tanto que agitaban sus sobres de paga en la calle, y él se volvió el tema de la junta del sindicato. Makoto se escabulló entre la gente del turno de noche."
    },
    "humanity": {
     "name": "Bondad en el pueblo minero",
     "title": "Siempre bienvenido",
     "text": "Las ventas fueron modestas, pero al irse, Tome le dio un almuerzo y Iwao un trozo de carbón pulido para la suerte. \"¡Vuelve, eh!\": esa fue la mejor ganancia de todas."
    },
    "prosperity": {
     "name": "Auge del día de paga",
     "title": "El mejor pregonero de Kuroiwa",
     "text": "Todo vendido, la cartera a reventar… hasta que conoció a la familia de un minero herido en el trabajo, y acabó dándoles la mitad de lo ganado."
    },
    "laughter": {
     "name": "El cómico del pueblo minero",
     "title": "Maestro de la risa",
     "text": "Las ventas, más o menos. Pero los mineros decían que \"seguían riéndose hasta en los túneles\", y al día siguiente se juntaron otra vez tras su turno."
    },
    "wander": {
     "name": "Mañana, tras el cerro de escoria",
     "title": "Vendedor despreocupado",
     "text": "Ni gran ganancia ni gran lío. Mirando el cerro de escoria brillar al atardecer, Makoto se echa el bulto al hombro. \"A ver, ¿dónde me pongo mañana?\""
    }
   },
   "aoba": {
    "chaos": {
     "name": "Alboroto en el barrio estudiantil",
     "title": "Cuentista legendario",
     "text": "Los estudiantes debatieron su labia toda la noche y lo citaron en la oficina de asuntos estudiantiles. Makoto empacó antes del amanecer y bajó la colina sin hacer ruido."
    },
    "humanity": {
     "name": "Bondad en el barrio estudiantil",
     "title": "Siempre bienvenido",
     "text": "Las ventas fueron modestas, pero al irse, Manabu le dio un poema de agradecimiento en una hoja de cuaderno y el dueño del café una bolsa de café en grano. \"Vuelve pronto\": esa fue la mejor ganancia de todas."
    },
    "prosperity": {
     "name": "Auge en la colina",
     "title": "El mejor pregonero de Aobadai",
     "text": "Todo vendido, la cartera a reventar… hasta que conoció a un estudiante que se quedó sin mesada y no podía pagar la colegiatura, y acabó dándole la mitad de lo ganado."
    },
    "laughter": {
     "name": "El cómico del barrio estudiantil",
     "title": "Maestro de la risa",
     "text": "Las ventas, más o menos. Pero los estudiantes decían que era \"más divertido que estudiar\", y al día siguiente faltaron a clase para juntarse otra vez."
    },
    "wander": {
     "name": "Mañana, más allá de la colina",
     "title": "Vendedor despreocupado",
     "text": "Ni gran ganancia ni gran lío. Con los cantos de los estudiantes a sus espaldas, Makoto se echa el bulto al hombro y baja la colina. \"A ver, ¿dónde me pongo mañana?\""
    }
   },
   "nagi": {
    "chaos": {
     "name": "Alboroto en la isla Nagi",
     "title": "Cuentista legendario",
     "text": "La fama de su labia recorrió la isla en una sola noche y él se volvió el tema de la junta isleña. Makoto saltó al primer ferry y se fue sin hacer ruido."
    },
    "humanity": {
     "name": "Bondad isleña",
     "title": "Siempre bienvenido",
     "text": "Las ventas fueron modestas, pero al irse, la abuela Kame le dio azúcar morena y el capitán Kaizo le guardó el mejor asiento del ferry. \"Cruza otra vez\": esa fue la mejor ganancia de todas."
    },
    "prosperity": {
     "name": "Isla en auge",
     "title": "El mejor pregonero de Nagi",
     "text": "Todo vendido, la cartera a reventar… hasta que conoció a un pescador de la isla cuyo barco destrozó el tifón, y acabó dándole la mitad de lo ganado."
    },
    "laughter": {
     "name": "El cómico de la isla",
     "title": "Maestro de la risa",
     "text": "Las ventas, más o menos. Pero \"toda la isla anda imitando esa labia\", decían, y al día siguiente se juntaron otra vez en el muelle."
    },
    "wander": {
     "name": "Mañana, el mar en calma",
     "title": "Vendedor despreocupado",
     "text": "Ni gran ganancia ni gran lío. Contemplando el mar en calma del atardecer, Makoto se echa el bulto al hombro y sube al ferry. \"A ver, ¿dónde me pongo mañana?\""
    }
   }
  },
  "events": {
   "E01": {
    "title": "La regateadora",
    "product": {
     "name": "Pastillas de menta arcoíris",
     "blurb": "Cambian de color mientras las chupas: especialidad de Hiyori"
    },
    "dialogue": "Ay, qué caras estas pastillas. Bájale a la mitad y me llevo tres bolsas.",
    "choices": {
     "A": {
      "text": "\"¿A la mitad? ¡Son pastillas arcoíris! ¡Si les parto el precio, solo le tocan tres colores y medio!\"",
      "result": "La gente estalla en carcajadas y la señora abre el monedero muerta de risa: \"¡Tres y medio no me sirven!\""
     },
     "B": {
      "text": "\"A la mitad no puedo. ¡Pero llévese tres bolsas y le regalo la cuarta!\"",
      "result": "\"Ay, qué bueno eres para esto\", dice, y compra las cuatro."
     },
     "C": {
      "text": "\"Con un ojo tan agudo como el suyo, no tengo nada que hacer. Veinte por ciento de descuento, solo para usted.\"",
      "result": "\"¿Ojo agudo, dices? ¡Jo, jo, jo!\" Ahora está de un humor espléndido."
     }
    }
   },
   "E02": {
    "title": "¡A ver, demuéstralo!",
    "product": {
     "name": "El Abretodo",
     "blurb": "Tapas de frascos, latas y más, todo con una sola herramienta"
    },
    "dialogue": "Oye, oye, ¿de verdad eso abre todo? ¡Demuéstramelo ahorita mismo!",
    "choices": {
     "A": {
      "text": "\"¡Facilito! Tapas de frascos, puertas de bodegas y hasta el corazón cerrado de una doncella: ¡pop, todo se abre!\"",
      "result": "\"¡¿Hasta corazones?!\" El grito de Koharu atrae a los mirones de toda la calle."
     },
     "B": {
      "text": "\"Ver para creer. Señorita, présteme esa botella de refresco tan terca.\"",
      "result": "La tapa salta con un fssst y se arma un pequeño aplauso."
     },
     "C": {
      "text": "\"¿La verdad? Solo abre bien frascos y latas…\"",
      "result": "\"Ay, ¿nada más?\", dice… y compra uno de todos modos."
     }
    }
   },
   "E03": {
    "title": "¡Se rompió!",
    "product": {
     "name": "Paraguas de siete pliegues",
     "blurb": "Un invento nuevo que se dobla hasta caber en la palma"
    },
    "dialogue": "A media demostración, un ¡CRAC! horrible. \"¡Oye, se partió! ¿Vendes porquerías así?\"",
    "choices": {
     "A": {
      "text": "\"¡Qué vergüenza! Se rompió la muestra. Si le preocupa, llévese uno gratis.\"",
      "result": "La disculpa es tan limpia que varias personas compran uno de todos modos."
     },
     "B": {
      "text": "\"Contemplen: '¡Doblado, pero nunca quebrado de espíritu!'… Bueno, sí está quebrado. ¡Aquí se ríen!\"",
      "result": "Un segundo de silencio… y luego toda la multitud se echa a reír."
     },
     "C": {
      "text": "\"¡No se rompió, se transformó! Contemplen… ¡su segunda forma!\"",
      "result": "\"¡Segunda forma!\" El rumor corre hasta que la multitud bloquea toda la calle."
     }
    }
   },
   "E04": {
    "title": "El rival",
    "product": {
     "name": "Masajeador Pon-Pon",
     "blurb": "Entre más golpecitos, más ligeros los hombros"
    },
    "dialogue": "Je, je. Lo siento, compadre. Hoy todos los clientes vienen a mi puesto.",
    "choices": {
     "A": {
      "text": "\"¡Pásenle, pásenle! ¡Lo suyo les da golpecitos en los hombros; lo mío toca a la puerta del destino!\"",
      "result": "La gente se regresa a tu lado y Ginji se cruza de brazos con cara agria."
     },
     "B": {
      "text": "\"Ginji, ¿qué dices? Hagamos un número a dúo.\"",
      "result": "La rutina improvisada es un exitazo. Los dos puestos se llenan de gente."
     },
     "C": {
      "text": "\"Basta de pelearnos los clientes. Yo mando a cada quien al puesto que más le convenga.\"",
      "result": "Ginji parpadea y luego sonríe apenado: \"Qué raro eres.\""
     }
    }
   },
   "E05": {
    "title": "La pregunta del niño",
    "product": {
     "name": "Gatito de la suerte",
     "blurb": "Trae buena fortuna… tal vez"
    },
    "dialogue": "Señor, ¿de verdad este gato trae suerte? El que compró uno el año pasado perdió en la rifa.",
    "choices": {
     "A": {
      "text": "\"¡Lo puso al revés! Pata derecha para el dinero, izquierda para los amigos, las dos patas arriba… ¡y te rindes!\"",
      "result": "La gente se parte de risa, pero Kenta hace un puchero: \"Eso es trampa.\""
     },
     "B": {
      "text": "\"La suerte no viene del gato: la traes tú mismo. Este amiguito solo te echa porras.\"",
      "result": "\"Entonces que me eche porras a mí\", dice Kenta, y compra uno con su mesada."
     },
     "C": {
      "text": "\"¡Qué listo! Llévatelo hoy y pruébalo. Si te llega la suerte, me pagas.\"",
      "result": "Kenta está feliz. Esa tarde, su mamá pasa puntualmente a pagar."
     }
    }
   },
   "E06": {
    "title": "El artesano terco",
    "product": {
     "name": "Destornillador a prueba de artesanos",
     "blurb": "Puntas de repuesto para cualquier tornillo, grande o chico"
    },
    "dialogue": "Ahórrate el rollo. Veamos si eso es de verdad… en este viejo reloj de pared.",
    "choices": {
     "A": {
      "text": "\"Mejor júzguelo con sus manos. Adelante, pruébelo todo lo que quiera.\"",
      "result": "Genzo gira los tornillos del reloj en silencio y dice una sola cosa: \"…Nada mal.\""
     },
     "B": {
      "text": "\"¡Con esto en la mano, hasta un aficionado se vuelve maestro de la noche a la mañana!\"",
      "result": "\"¡No te burles de los maestros!\" El trueno de Genzo retumba por toda la calle."
     },
     "C": {
      "text": "\"Con unas manos como las suyas, señor, cualquier herramienta se vuelve una obra maestra.\"",
      "result": "Genzo resopla. \"Ya te dije que los halagos no me sirven de nada.\""
     }
    }
   },
   "E07": {
    "title": "Una regañada",
    "dialogue": "¡Makoto! ¿Qué es todo este escándalo? ¡Esta calle comercial no es tu escenario personal!",
    "choices": {
     "A": {
      "text": "\"Perdón, me emocioné de más. Déjeme ayudar a limpiar.\"",
      "result": "Toki lo fulmina con la mirada un rato y luego señala la esquina: \"…La escoba está allá.\""
     },
     "B": {
      "text": "\"¡Ja! ¡Que usted me regañe es una de las atracciones famosas de esta calle!\"",
      "result": "La gente se ríe, pero el ceño de Toki solo se frunce más."
     },
     "C": {
      "text": "\"Para compensar, por favor destine parte de las ventas de hoy a la fiesta de verano.\"",
      "result": "\"…Eso es lo único tuyo con lo que no puedo seguir enojada.\""
     }
    }
   },
   "E08": {
    "title": "La viajera perdida",
    "product": {
     "name": "Bolsita de buen viaje",
     "blurb": "Una bolsita cosida a mano que te desea un viaje seguro"
    },
    "dialogue": "Disculpe, quiero llegar al viejo salón junto al río, pero estoy completamente perdida…",
    "choices": {
     "A": {
      "text": "\"Cierro un ratito y la acompaño.\"",
      "result": "Sayori hace una profunda reverencia en la entrada del salón, y Makoto regresa tarareando sin saber por qué."
     },
     "B": {
      "text": "\"Para ir al viejo salón, esta bolsita es perfecta. Le anoto el camino atrás.\"",
      "result": "Sayori suelta una risita y compra una de las bolsitas."
     },
     "C": {
      "text": "\"¡Todo derecho por aquí! Y pruebe mis Pastillas de Buen Viaje: ¡llegará justo cuando se acabe una!\"",
      "result": "Sayori compra las pastillas en el acto… pero todo derecho por ahí hay un callejón sin salida."
     }
    }
   },
   "E09": {
    "title": "Chaparrón repentino",
    "echo": "Genzo grita: \"Usa mi alero\", y presta el toldo de su taller. La mercancía y los clientes quedan secos.",
    "product": {
     "name": "Abanicos de papel washi",
     "blurb": "Abanicos impresos a mano, perfectos para las fiestas de verano"
    },
    "dialogue": "Un aguacero repentino empapa tus abanicos de papel. Los mirones gritan: \"¡Uy, está diluviando! ¡Nadie trajo paraguas!\"",
    "choices": {
     "A": {
      "text": "\"¡Olvídense de la mercancía! ¡Todos bajo el toldo de mi puesto!\"",
      "result": "Apretujados para no mojarse, todos empiezan a sentirse como viejos amigos."
     },
     "B": {
      "text": "\"Perdón, si se me moja la mercancía estoy frito. ¡Déjenme guardarla primero!\"",
      "result": "La mercancía se salva y lo demás se vende al escampar, pero ver a la gente irse empapada todavía duele un poco."
     },
     "C": {
      "text": "\"¡Pónganse un abanico en la cabeza y corran a la estación! ¡A cien yenes cada uno!\"",
      "result": "Una fila de gente sale corriendo con abanicos en la cabeza, riéndose bajo la lluvia."
     }
    }
   },
   "E10": {
    "title": "El último cliente del día",
    "echo": "Kenta trae a su mamá: \"¡Este señor es bien buena onda!\" Ella también compra uno, ya que está.",
    "product": {
     "name": "El último gatito de la suerte",
     "blurb": "Solo queda uno hoy"
    },
    "dialogue": "Al atardecer, Kenta y un caballero elegante estiran la mano al mismo tiempo por el último gatito de la suerte. \"Ah…\"",
    "choices": {
     "A": {
      "text": "\"Es tuyo, muchacho. Paga solo lo que te alcance con tu mesada.\"",
      "result": "Kenta sale corriendo abrazando al gato, y el caballero se toca el sombrero: \"Qué elegancia.\""
     },
     "B": {
      "text": "\"¡Entonces hagamos una subasta! ¡El último gatito de la suerte para el mejor postor!\"",
      "result": "El caballero lo gana con un fajo grueso de billetes, y Kenta se va a casa llorando."
     },
     "C": {
      "text": "\"Señor, mañana le entrego uno igualito. ¡Hoy le toca al niño!\"",
      "result": "Los dos clientes se van contentos. Makoto se anota la entrega en la palma de la mano para no olvidarla."
     }
    }
   },
   "E11": {
    "title": "Visitantes agradecidos",
    "product": {
     "name": "Bolsita de buen viaje",
     "blurb": "Una bolsita cosida a mano que te desea un viaje seguro"
    },
    "dialogue": "Gracias por lo de hace rato. Les conté a todos en el viejo salón sobre usted, y todos quisieron pasar…",
    "choices": {
     "A": {
      "text": "\"¡Pero qué cosa! Yo solo indiqué el camino; esto es demasiado.\"",
      "result": "Los visitantes se llevan bolsitas una tras otra, y pronto el puesto queda vacío."
     },
     "B": {
      "text": "\"¡Pasen, pasen todos! ¡Con esta bolsita su buena suerte se multiplica por diez!\"",
      "result": "Se venden bien, pero a Makoto no se le escapa la carita triste de Sayori."
     },
     "C": {
      "text": "\"Ya que vinieron hasta acá, por favor: una para cada quien, cortesía de la casa.\"",
      "result": "\"Hizo tanto por nosotros\", dicen los visitantes, inclinándose una y otra vez al irse."
     }
    }
   },
   "E12": {
    "title": "La queja del callejón",
    "dialogue": "Makoto, ¡esa joven viajera de hace rato quedó atrapada en un callejón sin salida! ¿Qué rayos le dijiste?",
    "choices": {
     "A": {
      "text": "\"¡Ay, no! Ahora mismo la busco y la llevo yo mismo al viejo salón.\"",
      "result": "Sin aliento, Makoto la alcanza, se disculpa una y otra vez y la acompaña. De regreso, el gesto de Toki se suaviza un poco."
     },
     "B": {
      "text": "\"Me da vergüenza. Solo quería vender y dije algo sin pensar.\"",
      "result": "\"Mientras lo sepas. Que no se vuelva a repetir.\""
     },
     "C": {
      "text": "\"Bueno, un callejón sin salida es solo uno de los rodeos de la vida…\"",
      "result": "Los mirones se ríen, pero Toki grita: \"¡Esto no es para reírse!\""
     }
    }
   },
   "E13": {
    "title": "Ginji echa la mano",
    "product": {
     "name": "Masajeador Pon-Pon",
     "blurb": "Entre más golpecitos, más ligeros los hombros"
    },
    "dialogue": "Oye, compadre, ya vendí todo. Te mando a mis clientes… ¿qué tal otra ronda de ese número a dúo?",
    "choices": {
     "A": {
      "text": "\"¡Lo estaba esperando! ¡El famoso dúo de Hiyori, segunda parte!\"",
      "result": "La rutina, con un ritmo perfecto, atrae a la multitud y el negocio vuela hasta la hora de cerrar."
     },
     "B": {
      "text": "\"Te lo agradezco mucho. Les diré a todos que los mandó Ginji.\"",
      "result": "Los clientes van y vienen entre los dos puestos, y Ginji se ríe: \"Hoy por ti, mañana por mí.\""
     },
     "C": {
      "text": "\"¡Todos los clientes que mandes ahora son míos!\"",
      "result": "Las ventas suben, pero Ginji te da la espalda: \"Muerdes la mano que te da de comer, ¿eh?\""
     }
    }
   },
   "E14": {
    "title": "La revancha de Ginji",
    "product": {
     "name": "Pastillas de menta arcoíris",
     "blurb": "Cambian de color mientras las chupas: especialidad de Hiyori"
    },
    "dialogue": "Je, hace rato me la hiciste buena. ¡Ahora vendo las mismas pastillas a mitad de precio!",
    "choices": {
     "A": {
      "text": "\"¡Pastillas a mitad de precio, mitad de colores! ¡El arcoíris de verdad solo está aquí!\"",
      "result": "La guerra de precios se vuelve un relajo de abucheos, y la calle se llena de curiosos."
     },
     "B": {
      "text": "\"Perdón por lo de antes. ¿Qué tal si dejamos de pelearnos los clientes?\"",
      "result": "Ginji se rasca la nariz. \"…Mientras lo entiendas\", dice, y vuelve a poner su precio de antes."
     },
     "C": {
      "text": "\"Te compro tus pastillas a mitad de precio, les pongo mi labia y las vendo al doble. ¿Trato?\"",
      "result": "Ginji suelta una carcajada incrédula, y la revancha, quién sabe cómo, se vuelve una venta en sociedad."
     }
    }
   },
   "E15": {
    "title": "La ronda del policía",
    "product": {
     "name": "Permiso de puesto callejero",
     "blurb": "Debidamente tramitado… supuestamente"
    },
    "dialogue": "Buenas tardes. Solo hago mi ronda. ¿Este puesto está debidamente registrado?",
    "choices": {
     "A": {
      "text": "\"Sí, aquí lo tiene. Si falta algo, lo arreglo de inmediato.\"",
      "result": "El oficial revisa el permiso, asiente —\"Muy bien\"— y compra un paquete de pastillas."
     },
     "B": {
      "text": "\"Todo en regla. Y este artículo también pone en regla sus hombros tensos, oficial.\"",
      "result": "El oficial carraspea, pero se le tuercen las comisuras de la boca."
     },
     "C": {
      "text": "\"¿Registro? ¡Mi labia es el único permiso que necesito!\"",
      "result": "\"¡Muéstreme su permiso!\" Ante el ladrido del oficial, los mirones se dispersan."
     }
    }
   },
   "E16": {
    "title": "Nomás estoy viendo",
    "product": {
     "name": "El Abretodo",
     "blurb": "Tapas de frascos, latas y más, todo con una sola herramienta"
    },
    "dialogue": "Mmm, se ve interesante. Pero nomás estoy viendo.",
    "choices": {
     "A": {
      "text": "\"¡Ver es gratis! ¡Pero en cuanto ve, la mano le abre la cartera solita!\"",
      "result": "\"¡¿Solita?!\" Shinji se ríe… y de verdad abre la cartera."
     },
     "B": {
      "text": "\"Ver es gratis, pero tocando se aprende más. Ándele, agárrelo.\"",
      "result": "En cuanto lo tiene en la mano, Shinji murmura: \"Ah, está bueno esto.\""
     },
     "C": {
      "text": "\"Los mirones son bienvenidos. Si no le gusta, no lo compre.\"",
      "result": "\"Bueno, no lo compro\", dice Shinji, y se va sin comprar nada."
     }
    }
   },
   "E17": {
    "title": "Las historias de la abuela Ume",
    "product": {
     "name": "Abanicos de papel washi",
     "blurb": "Abanicos impresos a mano, perfectos para las fiestas de verano"
    },
    "dialogue": "¿Sabes? Esta calle antes estaba llena de puestos nocturnos. Había muchos pregoneros como tú en aquel entonces…",
    "choices": {
     "A": {
      "text": "\"¿De veras? ¿Y luego? Con calma, la escucho.\"",
      "result": "Tras una larga plática, la abuela Ume compra tres abanicos: \"Eso es por escucharme.\""
     },
     "B": {
      "text": "\"Junto a los pregoneros de su época, abuela, yo apenas soy el telonero.\"",
      "result": "\"Ah, sí, los pregoneros de antes…\" La historia agarra vuelo y se junta gente a escuchar."
     },
     "C": {
      "text": "\"Abuela, seguro usted era la muchacha más bonita del pueblo en aquel entonces.\"",
      "result": "\"Con halagos no vas a conseguir nada\", dice… aunque no parece disgustada."
     }
    }
   },
   "E18": {
    "title": "El boletín del barrio",
    "product": {
     "name": "Gatito de la suerte",
     "blurb": "Trae buena fortuna… tal vez"
    },
    "dialogue": "Oye, ¿quieres que escriba sobre tu puesto en el boletín del barrio? ¿Qué pongo?",
    "choices": {
     "A": {
      "text": "\"Escribe: 'La buena suerte llegó a Hiyori. ¡Este gato garantiza ganar la lotería!'\"",
      "result": "A la mañana siguiente, los lectores rodean el puesto exigiendo: \"¿Y cuándo ganamos?\""
     },
     "B": {
      "text": "\"Qué tal: '¿Necesita una patita? Lo sentimos, nuestros gatitos de la suerte no se rentan.'\"",
      "result": "A los lectores les hace gracia la frase, y bastantes pasan por el puesto."
     },
     "C": {
      "text": "\"Nomás: 'Un puestito callejero. Pase si gusta.' Con eso basta.\"",
      "result": "La frase modesta cae bien, y los vecinos van llegando poco a poco."
     }
    }
   },
   "E19": {
    "title": "Arcoíris a medias",
    "product": {
     "name": "Pastillas de menta arcoíris",
     "blurb": "Cambian de color mientras las chupas: especialidad de Hiyori"
    },
    "dialogue": "¡Oye, tú! ¡Las pastillas que te compré solo cambiaron tres colores!",
    "choices": {
     "A": {
      "text": "\"Perdón por eso; la humedad pudo haberlas opacado. Se las cambio por unas nuevas.\"",
      "result": "\"Bueno, eso fue fácil\", dice Matsuko, más contenta… y compra otra bolsa."
     },
     "B": {
      "text": "\"Su sonrisa pone los otros cuatro colores, señora.\"",
      "result": "\"Qué labia tienes\", se ríe Matsuko, y de paso compra dos bolsas."
     },
     "C": {
      "text": "\"¡Si no ve siete colores, debe tener el corazón nublado!\"",
      "result": "\"¡¿Quién tiene el corazón nublado?!\" La voz de Matsuko resuena por toda la calle."
     }
    }
   },
   "E20": {
    "title": "Una fila de niños",
    "product": {
     "name": "Pastillas de menta arcoíris",
     "blurb": "Cambian de color mientras las chupas: especialidad de Hiyori"
    },
    "dialogue": "¡Señor, traje a mis amigos! ¡Déjenos probar una pastilla a todos!",
    "choices": {
     "A": {
      "text": "\"¡Está bien, una para cada uno, ándenle!\"",
      "result": "Atraídos por los gritos de alegría de los niños, los papás compran pastillas una tras otra."
     },
     "B": {
      "text": "\"¡Las muestras son para quien adivine mi acertijo! ¿Qué dulce cambia de color mientras lo chupas?\"",
      "result": "\"¡Las Pastillas de menta arcoíris!\", corean los niños, y hasta los adultos que pasan se detienen a mirar."
     },
     "C": {
      "text": "\"¡Chupen una de estas y sacan diez en el examen de mañana, garantizado!\"",
      "result": "Los niños compran felices, pero Makoto presiente que los papás vendrán a quejarse después."
     }
    }
   },
   "E21": {
    "title": "El artículo equivocado",
    "product": {
     "name": "Masajeador Pon-Pon",
     "blurb": "Entre más golpecitos, más ligeros los hombros"
    },
    "dialogue": "Un mirón grita: \"¡Oye, compadre, a ese cliente le diste un rascador de espalda, no un masajeador!\"",
    "choices": {
     "A": {
      "text": "\"¡Ay, no! ¡Voy tras él a cambiárselo!\"",
      "result": "Makoto lo alcanza al final de la calle y se lo cambia. \"Perdón por la molestia\", se ríe el cliente."
     },
     "B": {
      "text": "\"Golpéate los hombros con el rascador y es masajeador; ráscate la espalda con el masajeador y es rascador. ¡Las dos son correctas!\"",
      "result": "Los mirones se carcajean ante una lógica que no tiene ni pies ni cabeza."
     },
     "C": {
      "text": "\"Mis disculpas. La próxima vez que venga ese cliente, se lleva los dos.\"",
      "result": "\"¡Eso es un comerciante de verdad!\", grita alguien entre la gente."
     }
    }
   },
   "E22": {
    "title": "El favor de Genzo",
    "product": {
     "name": "Destornillador a prueba de artesanos",
     "blurb": "Puntas de repuesto para cualquier tornillo, grande o chico"
    },
    "dialogue": "…Quiero darle algo a mi nieto por su cumpleaños. ¿Tienes algo digno del nieto de un artesano?",
    "choices": {
     "A": {
      "text": "\"La verdad, no sé si mi mercancía está a su altura. Escojamos juntos.\"",
      "result": "Revisan todo juntos, y Genzo toma un destornillador pequeño: \"Este.\""
     },
     "B": {
      "text": "\"Dígale a su nieto que esta herramienta se llama 'Aprendiz N.º 1 del Abuelo'.\"",
      "result": "Genzo suelta una carcajada —\"Esa está buena\"— y compra dos."
     },
     "C": {
      "text": "\"Su nieto será un maestro sin importar qué herramienta le regale.\"",
      "result": "\"Ahórrate los halagos.\" Genzo frunce el ceño y se va sin comprar."
     }
    }
   },
   "E23": {
    "title": "Preparativos de la fiesta",
    "dialogue": "Makoto, perdona que te pida esto, pero nos falta gente para armar la torre de la fiesta. ¿Y tu puesto?",
    "choices": {
     "A": {
      "text": "\"¡Cierro y les ayudo! Déjenme lo pesado a mí.\"",
      "result": "Tras una tarde de trabajo sudoroso, Toki le pasa un refresco bien frío."
     },
     "B": {
      "text": "\"¡Les ayudo… y de paso suelto mi labia desde lo alto de la torre!\"",
      "result": "La labia desde la torre es un éxito, aunque el trabajo se atrasa un poco."
     },
     "C": {
      "text": "\"¡Con usted al mando, no hacen falta más manos!\"",
      "result": "\"Pura palabrería, como siempre.\" Toki suspira y va a buscar a alguien más."
     }
    }
   },
   "E24": {
    "title": "El pedido grande",
    "product": {
     "name": "Abanicos de papel washi",
     "blurb": "Abanicos impresos a mano, perfectos para las fiestas de verano"
    },
    "dialogue": "La asociación de vecinos quiere cien abanicos para el baile de verano. Nos harás descuento por mayoreo, claro, ¿no?",
    "choices": {
     "A": {
      "text": "\"Por cien, le imprimo el nombre de la asociación en cada abanico.\"",
      "result": "\"¡Qué detallazo!\" Matsuko deja un anticipo, encantada."
     },
     "B": {
      "text": "\"No puedo negarme al ojo más agudo del barrio. ¡Treinta por ciento de descuento!\"",
      "result": "\"Así me gusta\", dice Matsuko, sellando la orden de muy buen humor."
     },
     "C": {
      "text": "\"¿Por qué quedarse en cien? Compre doscientos y ya tiene para el próximo año: ¡eso es estilo!\"",
      "result": "\"No te emociones\", se burla Matsuko, y baja el pedido a ochenta."
     }
    }
   },
   "E25": {
    "title": "La niña perdida",
    "dialogue": "Al atardecer, una niña pequeña llora frente al puesto. Los mirones: \"Parece que está perdida. ¿Alguien la conoce?\"",
    "choices": {
     "A": {
      "text": "\"¡Olvídense del puesto, busquemos a sus papás entre todos! Ya, ya, pequeña, todo está bien.\"",
      "result": "Toda la calle llama a la vez, y su mamá llega corriendo, haciendo reverencias una y otra vez."
     },
     "B": {
      "text": "\"Toma, chupa esta pastilla. Para cuando cambie de color tres veces, tu mamá ya estará aquí.\"",
      "result": "Mientras ella mira entretenida cómo cambian los colores, su mamá de verdad llega."
     },
     "C": {
      "text": "\"¡Se busca a los papás de la niña perdida, pasen, pasen! ¡Y de paso llévense un recuerdito!\"",
      "result": "El pregón encuentra a sus papás, pero alguien abuchea: \"¡No uses a una niña perdida para hacer negocio!\""
     }
    }
   },
   "E26": {
    "title": "El concurso de labia",
    "product": {
     "name": "Pastillas de menta arcoíris",
     "blurb": "Cambian de color mientras las chupas: especialidad de Hiyori"
    },
    "dialogue": "Hoy en la noche es el concurso de labia de la calle comercial. Los viajeros también pueden entrar. ¿Te animas?",
    "choices": {
     "A": {
      "text": "\"¡Me apunto! ¡Contemplen la labia más grande de todo Japón!\"",
      "result": "La labia exagerada pone a la gente de pie. No hay trofeo, pero las pastillas vuelan."
     },
     "B": {
      "text": "\"¡Un vendedor errante, aquí para regalarle a Hiyori una buena labia!\"",
      "result": "Una labia tejida con especialidades locales se gana carcajadas… y un premio especial."
     },
     "C": {
      "text": "\"Esta noche me siento en el público a aprender de la labia de todos.\"",
      "result": "\"Qué modesto\", se ríe Toki, y los concursantes le encargan pastillas al puesto."
     }
    }
   },
   "S01": {
    "title": "Celebrando la gran pesca",
    "product": {
     "name": "Gatito de la suerte",
     "blurb": "Trae buena fortuna… tal vez"
    },
    "dialogue": "¡Pescamos un montón hoy! ¡Ándale, compadre, échanos una labia digna de la celebración!",
    "choices": {
     "A": {
      "text": "\"¡El gatito de la suerte que llama a la pesca! ¡Mañana sus redes van a reventar de peces!\"",
      "result": "Los pescadores se carcajean y compran un gatito de la suerte por cada barco."
     },
     "B": {
      "text": "\"¡Ese es nuestro jefe, el hombre más hombre del mar!\"",
      "result": "\"Ahórratelo. Las palabras son como el pescado: lo que importa es que estén frescas\", se ríe el jefe."
     },
     "C": {
      "text": "\"Déjenme ayudar a remendar las redes. La labia puede esperar.\"",
      "result": "Al terminar el remiendo, los pescadores le dan pescado seco —\"Gracias, compa\"— y también compran algo."
     }
    }
   },
   "S02": {
    "title": "El encargo de la buceadora",
    "product": {
     "name": "Abanicos de papel washi",
     "blurb": "Abanicos impresos a mano, perfectos para las fiestas de verano"
    },
    "dialogue": "¿Tienes algo que sirva de bonito recuerdo de verano para los niños de esta playa?",
    "choices": {
     "A": {
      "text": "\"Nada lujoso, pero estos abanicos son del tamaño justo para manitas.\"",
      "result": "Minami compra un abanico para cada niño, y la playa florece de abanicos."
     },
     "B": {
      "text": "\"Echa este dulce al mar y se convierte en un pez arcoíris… no, no es cierto. Pero a los niños les encanta.\"",
      "result": "\"¿No es cierto?\" Minami suelta una carcajada y compra una bolsa grande."
     },
     "C": {
      "text": "\"¡Toca este silbato y vendrán los delfines!\"",
      "result": "Los niños tocan silbatos todo el día y la playa se vuelve un caos."
     }
    }
   },
   "S03": {
    "title": "Alerta de tormenta",
    "dialogue": "¡Oye, viene una tormenta esta tarde! ¡Hay que asegurar la carga en el muelle!",
    "choices": {
     "A": {
      "text": "\"¡Cierro y les ayudo!\"",
      "result": "Justo cuando mueven la última caja, empieza a llover. Ahora los pescadores ven a Makoto con otros ojos."
     },
     "B": {
      "text": "\"¡Antes de que llegue la tormenta, una oferta con precios nada tormentosos!\"",
      "result": "Los compradores de último minuto se llevan todo, pero Makoto se pierde la faena del muelle."
     },
     "C": {
      "text": "\"Perdón, primero tengo que proteger mi mercancía.\"",
      "result": "La mercancía se salva, pero Makoto nunca termina de entrar en el círculo de los pescadores."
     }
    }
   },
   "S04": {
    "title": "Fuegos artificiales en la playa",
    "product": {
     "name": "Pastillas de menta arcoíris",
     "blurb": "Cambian de color mientras las chupas: especialidad de Hiyori"
    },
    "dialogue": "Esta noche habrá unos fuegos artificiales pequeños en la playa. ¿Pones tu puesto?",
    "choices": {
     "A": {
      "text": "\"¡Entre cada cohete, yo lanzo una labia de las mías!\"",
      "result": "Cohetes y labia se turnan, toda la playa aplaude y se vende hasta el último artículo."
     },
     "B": {
      "text": "\"En vez de vender, repartamos luces de bengala a los niños.\"",
      "result": "Makoto nunca olvidará las caritas de los niños iluminadas por esas chispitas."
     },
     "C": {
      "text": "\"¿El cohete más grande de este puerto? ¡Mi labia!\"",
      "result": "Se pone tan animado que los barcos de curiosos llenan la orilla, y los pescadores les gritan a todos."
     }
    }
   },
   "Y01": {
    "title": "El joven posadero",
    "product": {
     "name": "Pastillas de menta arcoíris",
     "blurb": "Cambian de color mientras las chupas: especialidad de Hiyori"
    },
    "dialogue": "¿Tienes recuerditos divertidos para los huéspedes de mi posada? Si se venden, los pongo en la recepción.",
    "choices": {
     "A": {
      "text": "\"¿Elegido por el joven señor de la mejor posada de Yunosawa? Qué honor.\"",
      "result": "El joven señor se infla de orgullo y acomoda la mercancía en la recepción."
     },
     "B": {
      "text": "\"¿Qué tal unas pastillas arcoíris edición Yunosawa que cambian de color con el vapor?\"",
      "result": "La palabra \"edición\" hace magia, y los huéspedes se las arrebatan."
     },
     "C": {
      "text": "\"La verdad, nada le gana a los bollitos al vapor de aquí.\"",
      "result": "\"Pues eso no me ayuda mucho\", dice el joven señor, desinflado."
     }
    }
   },
   "Y02": {
    "title": "La pregunta del huésped",
    "product": {
     "name": "Masajeador Pon-Pon",
     "blurb": "Entre más golpecitos, más ligeros los hombros"
    },
    "dialogue": "Ando mal de la espalda. ¿Tienes algo que me alivie un poco?",
    "choices": {
     "A": {
      "text": "\"Nada que lo cure. Pero este masajeador podría ayudarle un poco.\"",
      "result": "\"Me gusta tu honestidad\", sonríe Shigezo, y compra dos."
     },
     "B": {
      "text": "\"¡Con este masajeador, su espalda se sentirá de veinte años en un dos por tres!\"",
      "result": "Shigezo frunce el ceño. \"¿Mejor que las aguas termales? Eso es mucho decir\", y niega con la cabeza."
     },
     "C": {
      "text": "\"Déjeme llevarle las maletas a la posada.\"",
      "result": "En la posada, Shigezo compra tres recuerditos: \"Por la molestia.\""
     }
    }
   },
   "Y03": {
    "title": "Labia desde el baño de pies",
    "product": {
     "name": "El Abretodo",
     "blurb": "Tapas de frascos, latas y más, todo con una sola herramienta"
    },
    "dialogue": "Los mirones: \"¡Oye, compadre, échanos una labia mientras remojas los pies!\"",
    "choices": {
     "A": {
      "text": "\"¡El agua está en su punto, y mi labia también!\"",
      "result": "La gente del baño de pies se ríe y compra algo cada vez que sale."
     },
     "B": {
      "text": "\"¡Remójense en este baño de pies y la suerte de mi mercancía se duplica!\"",
      "result": "La gente inunda el baño de pies, y la posada se queja del gentío."
     },
     "C": {
      "text": "\"El baño de pies es para remojarse. El negocio puede esperar: hoy disfruto del agua.\"",
      "result": "Platicando en el agua tibia, los clientes empiezan a acercarse solos."
     }
    }
   },
   "Y04": {
    "title": "El número del banquete",
    "dialogue": "Me gustaría que actuaras en el banquete de esta noche. Una sola labia, y te pago bien.",
    "choices": {
     "A": {
      "text": "\"¡Con la labia más grande del país, voy a poner este salón de cabeza!\"",
      "result": "El salón enloquece. Una charola sale volando, pero a nadie le importa."
     },
     "B": {
      "text": "\"Invitado al banquete de su posada: un vendedor ambulante no podría pedir más.\"",
      "result": "El joven señor, de muy buen humor, deja una propina generosa."
     },
     "C": {
      "text": "\"No hace falta pagarme. Considérelo un agradecimiento a todos en la posada.\"",
      "result": "El personal queda tan conmovido por el show gratis que a la mañana siguiente se forma una fila para despedir a Makoto."
     }
    }
   },
   "S05": {
    "title": "Apartando lugar en el mercado",
    "product": {
     "name": "Pastillas de menta arcoíris",
     "blurb": "Cambian de color mientras las chupas: especialidad de Hiyori"
    },
    "dialogue": "Los mirones: \"¡El mercado matutino ya empezó! ¿Dónde te vas a poner, compadre?\"",
    "choices": {
     "A": {
      "text": "\"¡Junto al pescadero, con precios tan bajos que hasta los pescados se quedan boquiabiertos!\"",
      "result": "Hasta el pescadero se ríe, y los clientes van y vienen entre los dos puestos."
     },
     "B": {
      "text": "\"La orilla está bien. Me pongo donde no estorbe a nadie.\"",
      "result": "La elección modesta causa buena impresión, y la gente del mercado pasa a echar un vistazo."
     },
     "C": {
      "text": "\"¡El mejor lugar, justo en medio del mercado, es mío!\"",
      "result": "Se arma una pelea por el lugar, y el organizador del mercado llama a Makoto."
     }
    }
   },
   "Y05": {
    "title": "Recuerdos después del baño",
    "product": {
     "name": "Abanicos de papel washi",
     "blurb": "Abanicos impresos a mano, perfectos para las fiestas de verano"
    },
    "dialogue": "Los mirones: \"Salimos del baño como nuevos. ¡Enséñanos algo divertido!\"",
    "choices": {
     "A": {
      "text": "\"¿Recién salidos del baño? Prueben este dulce: ¡calienta como otro remojón!\"",
      "result": "Los huéspedes en bata de algodón compran pastillas, riéndose a carcajadas."
     },
     "B": {
      "text": "\"Abaníquense antes de que les dé frío… ¡un momento, así les va a dar más frío!\"",
      "result": "La comedia de un solo hombre hace reír a los huéspedes, y los abanicos se venden."
     },
     "C": {
      "text": "\"Cuidado con el escalón. Les alumbro con un farol hasta la posada.\"",
      "result": "Después de que Makoto les alumbra el camino, a la mañana siguiente todos los huéspedes pasan por el puesto."
     }
    }
   },
   "T01": {
    "title": "Un descanso en el paso",
    "product": {
     "name": "Pastillas de menta de montaña",
     "blurb": "Una pastilla y hasta la subida se siente fresca"
    },
    "dialogue": "Todos los que cruzan el paso llegan rendidos. ¿Tienes algo que los reanime?",
    "choices": {
     "A": {
      "text": "\"Primero déjeme ayudarle a llevar el té, señora. Los dulces pueden esperar.\"",
      "result": "Después de servir el té, los viajeros piden \"los dulces de ese muchacho\"."
     },
     "B": {
      "text": "\"Pastillas de menta. No digo que curen el cansancio, pero refrescan.\"",
      "result": "\"Qué honesto\", se ríe Oshin, y pone las pastillas en el estante de su casa de té."
     },
     "C": {
      "text": "\"¡Chupe una de estas y cruzará el paso volando!\"",
      "result": "Un viajero que no logró volar regresa a quejarse, y la casa de té se alborota."
     }
    }
   },
   "T02": {
    "title": "En la caja del camión",
    "product": {
     "name": "Radio de manivela",
     "blurb": "No necesita pilas: funciona hasta en el paso"
    },
    "dialogue": "Oye, el camino del paso es más aburrido que ver crecer el pasto. ¡Véndeme algo con vida!",
    "choices": {
     "A": {
      "text": "\"¡En la cima del paso, este radio agarra estaciones extranjeras!\"",
      "result": "Genta compra uno feliz y se va con el radio a todo volumen en la caja del camión."
     },
     "B": {
      "text": "\"Con un radio, hasta un camino de montaña aburrido se vuelve un teatro de comedia.\"",
      "result": "\"¿Un teatro de comedia, eh? ¡Me encanta!\" Genta compra también para sus amigos."
     },
     "C": {
      "text": "\"¡El Rey del Paso! ¡Miren nada más cómo maneja!\"",
      "result": "\"Con halagos no te llevo a ningún lado\", dice Genta, encogiéndose de hombros."
     }
    }
   },
   "T03": {
    "title": "Refugio de la lluvia",
    "product": {
     "name": "Paraguas de papel aceitado",
     "blurb": "Confiable en un aguacero repentino"
    },
    "dialogue": "¡Ay, se soltó el aguacero de repente! ¡Los viajeros van a quedar empapados!",
    "choices": {
     "A": {
      "text": "\"Los paraguas me los pagan después. ¡Todos bajo el alero!\"",
      "result": "Cuando escampa, los viajeros le dan las gracias uno tras otro, y Oshin lo invita a un té."
     },
     "B": {
      "text": "\"Un paraguas de papel en un paso lluvioso: eso sí es una postal.\"",
      "result": "Al oír que parecerán una pintura, los viajeros se arrebatan los paraguas uno tras otro."
     },
     "C": {
      "text": "\"¡Este paraguas hasta repele los rayos!\"",
      "result": "Justo entonces cae un trueno de verdad, y los viajeros sueltan los paraguas y salen corriendo."
     }
    }
   },
   "T04": {
    "title": "El camionero del paso",
    "product": {
     "name": "Brújula de bolsillo",
     "blurb": "Encuentra el norte aunque te pierdas en el paso"
    },
    "dialogue": "Compadre, esta noche cruzo el paso con carga. ¿Qué tal un último negociazo?",
    "choices": {
     "A": {
      "text": "\"¡Con esta brújula, manejará de noche por el paso como si fuera mediodía!\"",
      "result": "Genta junta a sus compañeros choferes y compran una caja entera."
     },
     "B": {
      "text": "\"Cuando estés perdido, mira al norte. La vida y los caminos de montaña se parecen.\"",
      "result": "\"¡Bien dicho!\" Genta se da una palmada en la rodilla y corre la voz."
     },
     "C": {
      "text": "\"De noche el paso es peligroso. Mejor espere a la mañana que confiar en una brújula.\"",
      "result": "Genta lo pospone a regañadientes, y a la mañana siguiente compra dos brújulas para agradecer."
     }
    }
   },
   "T05": {
    "title": "Los mirones de la casa de té",
    "product": {
     "name": "Campanita de viento",
     "blurb": "Suena precioso con la brisa de la montaña"
    },
    "dialogue": "Los mirones: \"Aquí arriba el viento está helado. ¡Haznos reír, compadre!\"",
    "choices": {
     "A": {
      "text": "\"Una campanita que suena con el viento del paso: ¡llévensela y pasen fresquitos todo el verano!\"",
      "result": "La gente se echa a reír, y las campanitas se venden como recuerdo."
     },
     "B": {
      "text": "\"¿Todos ustedes cruzaron el paso? ¡Qué piernas tan fuertes!\"",
      "result": "Los viajeros elogiados sonríen apenados y compran una campanita de paso."
     },
     "C": {
      "text": "\"¡Cuando suena esta campanita, aparece un tengu!\"",
      "result": "Los niños se echan a llorar, y la dueña de la casa de té lo regaña."
     }
    }
   },
   "J01": {
    "title": "El paseo del anciano",
    "product": {
     "name": "Pincel fino",
     "blurb": "Un pincel de calidad que escribe con suavidad"
    },
    "dialogue": "Usted. Si va a vender en este pueblo, supongo que tendrá una labia como es debido.",
    "choices": {
     "A": {
      "text": "\"Un pincel que quisiera mostrarle a un conocedor como usted, señor.\"",
      "result": "El anciano asiente satisfecho y compra tres pinceles."
     },
     "B": {
      "text": "\"Es bueno, pero nada especial. Eso sí, respondo por cómo escribe.\"",
      "result": "\"Honesto. Bien\", dice el anciano; lo prueba y compra uno."
     },
     "C": {
      "text": "\"Escriba con esto y su letra mejora sola… bueno, no tanto.\"",
      "result": "\"Qué frívolo\", frunce el ceño el anciano, y solo los mirones se ríen."
     }
    }
   },
   "J02": {
    "title": "La chica de la dulcería",
    "product": {
     "name": "Molde para dango",
     "blurb": "Haz dango de la ciudad castillo en casa"
    },
    "dialogue": "Nuestros dango no se están vendiendo últimamente. ¿Alguna buena idea?",
    "choices": {
     "A": {
      "text": "\"Tres dango por brocheta. ¿Y si vienen en grupo de tres, una brocheta gratis?\"",
      "result": "Chiyo aplaude feliz y pone un letrero nuevo. Compra un molde para agradecer."
     },
     "B": {
      "text": "\"Vendamos también tus dango en mi puesto hoy.\"",
      "result": "Con el puesto y la dulcería uno al lado del otro, los dos venden bien."
     },
     "C": {
      "text": "\"¡Los dango hechos con este molde se los comía el mismísimo señor del castillo!\"",
      "result": "\"Eso es mentira, ¿verdad?\" Chiyo lo descubre al instante, y los rumores corren por el pueblo."
     }
    }
   },
   "J03": {
    "title": "La ceremonia del té en el castillo",
    "product": {
     "name": "Batidor de té",
     "blurb": "Para practicar la ceremonia del té"
    },
    "dialogue": "Esta noche hay ceremonia del té en el castillo. ¿Veamos si su mercancía pasa el ojo de un maestro del té?",
    "choices": {
     "A": {
      "text": "\"No sé si pasarán. Pero cada uno está hecho a mano.\"",
      "result": "El anciano cuenta esa historia en la ceremonia, y los maestros del té vienen a buscar batidores."
     },
     "B": {
      "text": "\"Si pasan su ojo, señor, pasarán el de cualquiera.\"",
      "result": "Complacido, el anciano compra un lote como obsequio para la ceremonia."
     },
     "C": {
      "text": "\"¡Bata bien la espuma y la conversación también florece!\"",
      "result": "\"¡No tome a la ligera la ceremonia del té!\", truena el anciano."
     }
    }
   },
   "J04": {
    "title": "Feria nocturna de la ciudad castillo",
    "product": {
     "name": "Farolitos de papel",
     "blurb": "Farolitos hechos a mano para la feria nocturna"
    },
    "dialogue": "Esta noche es la feria nocturna de la ciudad castillo. ¿Hacemos equipo para un último empujón?",
    "choices": {
     "A": {
      "text": "\"Dango en una mano, farolito en la otra… ¡tendrán que comer con la boca nomás!\"",
      "result": "Chiyo suelta una carcajada, y su dúo atrae a la gente de la feria."
     },
     "B": {
      "text": "\"Luz para los caminos oscuros. Farolitos gratis para los mayores.\"",
      "result": "En el camino iluminado, Chiyo sonríe: \"Eres buena persona.\""
     },
     "C": {
      "text": "\"¡Este farolito colgó una vez en la torre del castillo!\"",
      "result": "Un funcionario del castillo viene a revisar, y la feria se sume en el caos por un rato."
     }
    }
   },
   "J05": {
    "title": "Los mirones de la ciudad castillo",
    "product": {
     "name": "Muñeca kokeshi",
     "blurb": "Sencillas muñecas de madera talladas por artesanos locales"
    },
    "dialogue": "Los mirones: \"La gente de la ciudad castillo tiene buen ojo. A ver, ¿cómo vas a vender?\"",
    "choices": {
     "A": {
      "text": "\"Cada kokeshi está tallada a mano. No hay dos caras iguales.\"",
      "result": "La gente compara las caras, y cada quien compra su favorita."
     },
     "B": {
      "text": "\"¡Estas muñecas se parecen a ustedes: caras de gente con buen ojo!\"",
      "result": "Estallan las risas —\"¡Esa se parece a mi abuela!\"— y se venden rapidito."
     },
     "C": {
      "text": "\"¡Los clientes de la ciudad castillo tienen un gusto tan refinado!\"",
      "result": "\"Así se habla\", dice la gente, complacida, y compra."
     }
    }
   },
   "W01": {
    "title": "Mercado antes del alba",
    "product": {
     "name": "Guantes de lana",
     "blurb": "Quítate de encima el frío del mercado matutino"
    },
    "dialogue": "¿Atender un puesto en una mañana tan helada? Tienes agallas. ¿Qué vendes?",
    "choices": {
     "A": {
      "text": "\"Guantes de lana. El tejido es tosco, pero el calor es de verdad.\"",
      "result": "Fumi se los pone —\"Es cierto\"— y se los recomienda a las demás vendedoras."
     },
     "B": {
      "text": "\"¡Con estos guantes puestos, el frío no le pone un dedo encima!\"",
      "result": "\"¡Buena esa!\" Fumi se ríe y corre la voz por todo el mercado."
     },
     "C": {
      "text": "\"¡Señora, su sonrisa es preciosa hasta con este frío!\"",
      "result": "\"Hace un frío que pela, pero tu boca sí que anda calentita\", resopla Fumi."
     }
    }
   },
   "W02": {
    "title": "Regalos para casa",
    "product": {
     "name": "Bolsitas de regalo",
     "blurb": "Obsequios para la familia que espera en casa"
    },
    "dialogue": "Vuelvo a mi pueblo por primera vez en años. Quiero llevarle regalos a mi familia…",
    "choices": {
     "A": {
      "text": "\"Cuéntame de tu familia. Escogemos algo para cada uno.\"",
      "result": "Fuyukichi elige pensando en cada cara y se va feliz."
     },
     "B": {
      "text": "\"¿Regalos de un hijo que trabajó duro en la ciudad? Les va a encantar cualquier cosa.\"",
      "result": "Sonrojado, Fuyukichi llena las bolsitas de regalo."
     },
     "C": {
      "text": "\"¡Esto es lo último en la ciudad! ¡Vas a presumirlo en tu pueblo!\"",
      "result": "\"En la ciudad me engañaron con palabras así…\", suspira Fuyukichi."
     }
    }
   },
   "W03": {
    "title": "Mañana de ventisca",
    "product": {
     "name": "Bufandas de lana",
     "blurb": "Imprescindibles en una mañana nevada"
    },
    "dialogue": "¡Ay, ay, se viene una ventisca! ¡La mercancía del mercado va a quedar enterrada!",
    "choices": {
     "A": {
      "text": "\"¡Olvídense de las bufandas! ¡Pongamos la mercancía de todos bajo el alero!\"",
      "result": "Cuando pasa la ventisca, todo el mercado viene a agradecerle, y las bufandas también se venden."
     },
     "B": {
      "text": "\"¡Día de ventisca, día de bufanda! ¡Proteja su cuello, proteja su negocio!\"",
      "result": "\"Qué labia\", se ríe Fumi, mientras los clientes congelados piden bufandas."
     },
     "C": {
      "text": "\"Con esta ventisca no hay negocio. Hoy cierro.\"",
      "result": "\"Sabia decisión\", asiente Fumi… pero las ventas son casi nada."
     }
    }
   },
   "W04": {
    "title": "La fiesta para ver la nieve",
    "product": {
     "name": "Velas para ver la nieve",
     "blurb": "Velas gruesas para iluminar las noches nevadas"
    },
    "dialogue": "Hoy en la noche es la fiesta del pueblo para ver la nieve. ¿No vienes a vender algo conmigo?",
    "choices": {
     "A": {
      "text": "\"Esta fiesta es para celebrar tu regreso. Si el invitado de honor lo recomienda, todos compran.\"",
      "result": "Sonrojado, Fuyukichi recomienda las velas, y todas las casas del pueblo brillan."
     },
     "B": {
      "text": "\"Déjame ayudar a preparar la fiesta. Las ventas pueden esperar.\"",
      "result": "Al terminar los preparativos, la gente del pueblo compra todas las velas para agradecer."
     },
     "C": {
      "text": "\"¡Esta vela llama a la primavera en una sola noche!\"",
      "result": "La primavera no llega, solo cera derretida. Fuyukichi se ve desconsolado."
     }
    }
   },
   "W05": {
    "title": "Los mirones del mercado matutino",
    "product": {
     "name": "Envoltorios para camote",
     "blurb": "Más calientitos que el periódico"
    },
    "dialogue": "Los mirones: \"Hace tanto frío que se nos congelaron las carteras. ¡Descongélalas!\"",
    "choices": {
     "A": {
      "text": "\"¿Carteras congeladas? ¡Vamos a calentarlas con camotes asados!\"",
      "result": "El vapor atrae a la gente, y las carteras se aflojan."
     },
     "B": {
      "text": "\"¡Envuelve lo que sea en esto y hasta la nieve se vuelve camote!\"",
      "result": "Los niños que envolvieron nieve se echan a llorar, y el mercado se alborota."
     },
     "C": {
      "text": "\"Es solo papel de envolver, pero es doble para que la comida no se enfríe.\"",
      "result": "Las señoras del mercado dicen \"Qué práctico\" y compran al mayoreo."
     }
    }
   },
   "M01": {
    "title": "El mandado del aprendiz",
    "product": {
     "name": "Muñeco de cuerda",
     "blurb": "Un muñequito que camina con un resorte"
    },
    "dialogue": "Ando en un mandado del guardián, pero… ¿puedo ver ese muñeco tantito?",
    "choices": {
     "A": {
      "text": "\"Este muñeco se detiene cuando repasas tus lecciones. Le falta disciplina, ¿ves?\"",
      "result": "Chinnen se carcajea y se gasta su mesada en muñecos para sus amigos."
     },
     "B": {
      "text": "\"¡De noche, este muñeco camina por todo el salón principal!\"",
      "result": "Chinnen compra uno encantado… y lo regañan por darle cuerda en el salón a medianoche."
     },
     "C": {
      "text": "\"¡Qué aprendiz tan dedicado!\"",
      "result": "\"Los halagos no me van a acortar las tareas\", refunfuña Chinnen."
     }
    }
   },
   "M02": {
    "title": "La petición del guardián",
    "product": {
     "name": "Pulsera de cuentas de madera",
     "blurb": "Cuentas sencillas que se sienten bien en la mano"
    },
    "dialogue": "Si va a comerciar a nuestra puerta, procure no ofender a los visitantes.",
    "choices": {
     "A": {
      "text": "\"Entendido. También pondré los precios bien a la vista.\"",
      "result": "El guardián sonríe y les recomienda el puesto a los visitantes."
     },
     "B": {
      "text": "\"Déjeme ayudar a barrer los patios del salón.\"",
      "result": "Después de barrer, el guardián compra diez pulseras para la tiendita del salón."
     },
     "C": {
      "text": "\"¡Con esta pulsera, todos sus deseos se hacen realidad!\"",
      "result": "\"Una mentirita cómoda, estirada demasiado, ya es una mentira\", lo reprende el guardián con suavidad."
     }
    }
   },
   "M03": {
    "title": "Perdido en la feria",
    "product": {
     "name": "Globos de papel",
     "blurb": "Un juguete de antaño que se infla soplando"
    },
    "dialogue": "¡Ay, no! ¡Un niñito se perdió en la feria! ¡Llora y no se mueve!",
    "choices": {
     "A": {
      "text": "\"Denle un globo para que se calme. Busquemos a sus papás juntos.\"",
      "result": "Cuando aparecen los papás, Chinnen sonríe de oreja a oreja: \"¡Señor, eso estuvo genial!\""
     },
     "B": {
      "text": "\"¡Sigan al globo: los papás están donde flote! …Tal vez.\"",
      "result": "El niño se echa a reír, los papás llegan corriendo al oírlo y los mirones compran globos."
     },
     "C": {
      "text": "\"¡Agarra este globo y nunca te vas a perder!\"",
      "result": "Los niños de la feria se lanzan por los globos, y aparecen nuevos niños perdidos por todos lados."
     }
    }
   },
   "M04": {
    "title": "La noche de la gran feria",
    "product": {
     "name": "Cascabelitos",
     "blurb": "Cascabeles de sonido claro para amuletos de la suerte"
    },
    "dialogue": "Esta noche es la gran feria del salón Komyo. Que su negocio termine como es debido.",
    "choices": {
     "A": {
      "text": "\"Son solo cascabeles. Pero cada vez que suenen, recordarán el día de hoy.\"",
      "result": "\"Bellas palabras\", dice el guardián, y los visitantes hacen fila por cascabeles."
     },
     "B": {
      "text": "\"Donaré parte de las ventas de esta noche para reparar el viejo salón.\"",
      "result": "El guardián hace una profunda reverencia, y la gente del pueblo lo llama un comerciante admirable."
     },
     "C": {
      "text": "\"¡Toca el cascabel y la suerte se da la vuelta hacia ti… o eso dicen, pregúntenle al guardián!\"",
      "result": "Hasta el guardián no puede evitar una sonrisa irónica, y los patios se llenan de risas."
     }
    }
   },
   "M05": {
    "title": "Los visitantes del salón",
    "product": {
     "name": "Galletas de arroz de la suerte",
     "blurb": "Una galleta crujiente para el regreso del viejo salón"
    },
    "dialogue": "Los mirones: \"Acabamos de visitar el salón. ¿Tienes algo que traiga buena suerte?\"",
    "choices": {
     "A": {
      "text": "\"No prometo suerte, pero están recién horneadas y deliciosas.\"",
      "result": "Los visitantes se ríen —\"¡Un hombre honesto!\"— y compran galletas de recuerdo."
     },
     "B": {
      "text": "\"¡Cómase una y la mala suerte no se le acerca en todo el año!\"",
      "result": "Un empleado del salón lo escucha, y se arma una discusión entre los visitantes."
     },
     "C": {
      "text": "\"¡Si se rompe, es prueba de que la mala suerte también se rompió!\"",
      "result": "Los visitantes parten sus galletas a propósito, se ríen y compran otra."
     }
    }
   },
   "K01": {
    "title": "Mineros en día de paga",
    "product": {
     "name": "Botellita de sake",
     "blurb": "Para un trago después del trabajo"
    },
    "dialogue": "¡Es día de paga! ¡Chamaco, saca algo con vida!",
    "choices": {
     "A": {
      "text": "\"¡Tome de esta botellita y el sake sabe el doble de bueno!\"",
      "result": "Iwao se ríe, compra una botellita y regresa con sus compañeros."
     },
     "B": {
      "text": "\"Déjeme llevarle esas bolsas pesadas a su casa.\"",
      "result": "Terminado el trabajo, Iwao dice \"Me caes bien\" y compra tres botellitas."
     },
     "C": {
      "text": "\"La botellita tiene el cuello angosto. Mantenga angosto también su sobre de paga.\"",
      "result": "\"¡Habla claro, no entiendo tus palabras rebuscadas!\", frunce el ceño Iwao."
     }
    }
   },
   "K02": {
    "title": "Junto al pozo de las casas",
    "product": {
     "name": "Canastas de bambú",
     "blurb": "Para la ropa y para las compras"
    },
    "dialogue": "Si vas a vender en las casas de los mineros, cuida a los niños y a los viejitos.",
    "choices": {
     "A": {
      "text": "\"Estas canastas son resistentes. Y para las casas, se las dejo baratas.\"",
      "result": "\"Así me gusta\", asiente Tome, y lo recomienda con las mujeres del pozo."
     },
     "B": {
      "text": "\"Le llevo una a la casa de la viejita.\"",
      "result": "Cuando regresa, Tome le dice \"Eres un buen muchacho\" y compra dos canastas."
     },
     "C": {
      "text": "\"¡Señora, usted es la más bonita de todas las casas!\"",
      "result": "\"Guárdate eso para los hombres el día de paga\", se ríe Tome."
     }
    }
   },
   "K03": {
    "title": "La alarma de la mina",
    "product": {
     "name": "Linternas",
     "blurb": "Tranquilidad en los túneles oscuros"
    },
    "dialogue": "¡Está sonando la campana de la mina! ¡Se fue la luz y los muchachos no pueden salir de los túneles!",
    "choices": {
     "A": {
      "text": "\"¡Llévense todas las linternas! ¡Gratis!\"",
      "result": "Cuando los mineros salen sanos y salvos, Iwao le echa el brazo al hombro: \"Te debo una.\""
     },
     "B": {
      "text": "\"¡Esta linterna alumbra hasta el otro lado de la montaña!\"",
      "result": "Los mineros le gritan por el cuentazo, y la entrada de la mina se vuelve un alboroto."
     },
     "C": {
      "text": "\"Esto es todo lo que tengo. Lo demás lo completamos con velas.\"",
      "result": "\"Eso ayuda\", asiente Iwao, compra las linternas y las reparte."
     }
    }
   },
   "K04": {
    "title": "El baile de verano de la mina",
    "product": {
     "name": "Toallitas de mano",
     "blurb": "Para secarse el sudor en el baile de verano"
    },
    "dialogue": "Esta noche es el baile de verano de la mina. Para cerrar, haz feliz a todo el pueblo.",
    "choices": {
     "A": {
      "text": "\"¡Ayudo a armar la torre del baile!\"",
      "result": "Una vez armada, Tome compra todas las toallitas: \"Ahora te toca bailar a ti.\""
     },
     "B": {
      "text": "\"Traje estas toallitas para el sudor de los mineros trabajadores.\"",
      "result": "Impresionada, Tome corre la voz, y las toallitas se agitan en el círculo del baile."
     },
     "C": {
      "text": "\"¡Agiten esta toallita y bailarán mejor!\"",
      "result": "Alguien la agita con tantas ganas que sale volando del círculo, y el baile se vuelve un caos."
     }
    }
   },
   "K05": {
    "title": "Los mirones del pueblo minero",
    "product": {
     "name": "Kendama",
     "blurb": "Un exitazo entre los hijos de los mineros"
    },
    "dialogue": "Los mirones: \"Salimos molidos del turno. ¿Tienes algo divertido?\"",
    "choices": {
     "A": {
      "text": "\"¡Domine este kendama y partirá la roca de la mina de un solo golpe!\"",
      "result": "Los mineros se toman el reto en serio, y los kendamas vuelan del puesto."
     },
     "B": {
      "text": "\"El kendama une la bola con la copa: ¡si le atina, su matrimonio seguirá feliz!\"",
      "result": "Las esposas sueltan risitas y hacen que sus maridos compren uno."
     },
     "C": {
      "text": "\"Les enseño a los niños a jugar.\"",
      "result": "Los niños quedan enganchados, y sus papás compran kendamas para agradecer."
     }
    }
   },
   "A01": {
    "title": "El estudiante regateador",
    "product": {
     "name": "Paquete de lápices",
     "blurb": "Imprescindibles antes de los exámenes"
    },
    "dialogue": "Hablando con lógica, ¿no cree que ese precio es demasiado alto para unos lápices?",
    "choices": {
     "A": {
      "text": "\"Lógicamente, toda respuesta escrita con estos es correcta… no necesariamente.\"",
      "result": "Manabu se ríe —\"Ya veo\"— y compra para sus amigos antes de los exámenes."
     },
     "B": {
      "text": "\"No son baratos. Pero la punta de verdad no se rompe fácil.\"",
      "result": "Manabu prueba uno —\"Eso es lógico\"— y compra un paquete."
     },
     "C": {
      "text": "\"¡Un universitario! ¡Qué inteligente!\"",
      "result": "\"Los halagos no abren mi cartera. Igual está vacía\", dice Manabu, encogiéndose de hombros."
     }
    }
   },
   "A02": {
    "title": "Café Poem",
    "product": {
     "name": "Tazas de café",
     "blurb": "Tazas gruesas como las de la cafetería"
    },
    "dialogue": "¿Vendiendo justo afuera de mi local? Lo permito… si tu labia tiene estilo.",
    "choices": {
     "A": {
      "text": "\"Tome café negro en esta taza y sabe a la vida misma.\"",
      "result": "\"Muy elegante\", se ríe el dueño, y compra tazas para el local."
     },
     "B": {
      "text": "\"Un honor vender frente al local con más estilo del pueblo.\"",
      "result": "Nada disgustado, el dueño les recomienda las tazas a sus clientes de siempre."
     },
     "C": {
      "text": "\"¡Estas tazas se usan en un famoso café de París!\"",
      "result": "\"Qué corriente\", frunce el ceño el dueño, y los estudiantes empiezan a debatir si es verdad."
     }
    }
   },
   "A03": {
    "title": "La noche antes del examen",
    "product": {
     "name": "Cuadernos universitarios",
     "blurb": "Con renglones para escribir cómodo"
    },
    "dialogue": "El examen es mañana y perdí todos mis apuntes… ¿Qué hago?",
    "choices": {
     "A": {
      "text": "\"Pidámosles los apuntes a tus compañeros. Yo voy a preguntar contigo.\"",
      "result": "Sus compañeros le prestan los apuntes, y Manabu le da las gracias con los ojos llorosos."
     },
     "B": {
      "text": "\"¡Con un cuaderno nuevo, puedes cometer errores nuevecitos!\"",
      "result": "Manabu suelta una carcajada, se recompone y compra un cuaderno."
     },
     "C": {
      "text": "\"Puedo venderte cuadernos, no lo que va adentro. Desvélate estudiando hoy.\"",
      "result": "\"Exactamente\", asiente Manabu, y compra cinco cuadernos."
     }
    }
   },
   "A04": {
    "title": "Noche del festival escolar",
    "product": {
     "name": "Armónicas",
     "blurb": "Para acompañar los cantos de los estudiantes"
    },
    "dialogue": "Esta noche es el festival escolar y organizo un concierto en el local. ¿Qué tal una última labia con estilo?",
    "choices": {
     "A": {
      "text": "\"La armónica suena tanto si soplas como si aspiras. ¡Que así sea la vida!\"",
      "result": "\"Palabras para vivir\", aplaude el dueño, y los asistentes al concierto compran armónicas."
     },
     "B": {
      "text": "\"Con usted de anfitrión, vendrán todos los estudiantes del pueblo.\"",
      "result": "De muy buen humor, el dueño promociona el puesto, y las armónicas se venden bien."
     },
     "C": {
      "text": "\"¡Sople esta armónica y cualquiera se vuelve cantante!\"",
      "result": "Todos los estudiantes se ponen a soplar a la vez, y el festival se ahoga en ruido."
     }
    }
   },
   "A05": {
    "title": "Estudiantes en la colina",
    "product": {
     "name": "Baraja",
     "blurb": "Para las noches en la casa de huéspedes"
    },
    "dialogue": "Los mirones (estudiantes): \"No tenemos dinero, pero sí mucho tiempo. ¡Haznos reír y compramos!\"",
    "choices": {
     "A": {
      "text": "\"¿Sin dinero y con mucho tiempo? ¡La baraja convierte el tiempo en tesoro!\"",
      "result": "Los estudiantes aplauden —\"¡Buena esa!\"— y cada casa de huéspedes compra una baraja."
     },
     "B": {
      "text": "\"Son baratas, pero una baraja entretiene a una casa de huéspedes por años.\"",
      "result": "\"¡Qué suerte!\", dicen los estudiantes, juntando monedas para comprar."
     },
     "C": {
      "text": "\"¡Gane con esta baraja y le irá de maravilla en los exámenes!\"",
      "result": "Los estudiantes que jugaron toda la noche reprueban sus exámenes y vienen a quejarse."
     }
    }
   },
   "N01": {
    "title": "El capitán del ferry",
    "product": {
     "name": "Ancla de latón de la suerte",
     "blurb": "El amuleto de la suerte de los marineros"
    },
    "dialogue": "¿Vendiendo en la isla? Qué raro. La gente de aquí no cae con ofertas dulces.",
    "choices": {
     "A": {
      "text": "\"Nada de ofertas dulces. Pero esta ancla es de latón y no se oxida.\"",
      "result": "\"Uno que habla derecho\", se ríe Kaizo, y compra una para su barco."
     },
     "B": {
      "text": "\"¡Cuelgue esta ancla y ninguna tormenta hundirá jamás su barco!\"",
      "result": "\"¡Qué fanfarrón!\" Kaizo se carcajea y se la recomienda a su tripulación."
     },
     "C": {
      "text": "\"El mejor capitán de la isla: ¡qué porte!\"",
      "result": "\"Que las olas se lleven tus halagos\", dice Kaizo, despidiéndolo con la mano."
     }
    }
   },
   "N02": {
    "title": "La abuela que todo lo sabe",
    "product": {
     "name": "Collares de conchas",
     "blurb": "Hechos con conchas de la playa de la isla"
    },
    "dialogue": "Ay, ¿vienes de tierra firme? ¿Quieres saber de la isla? Pregúntame a mí primero.",
    "choices": {
     "A": {
      "text": "\"Abuela, déjeme llevarle eso a su casa.\"",
      "result": "Ya en casa, la abuela le cuenta a toda la isla que \"llegó una buena persona\"."
     },
     "B": {
      "text": "\"Pregúntele a la sabelotodo de la isla y sabrá de dónde vienen estas conchas.\"",
      "result": "La abuela se ríe —\"Esa concha es de aquella playa de allá\"— y compra un collar."
     },
     "C": {
      "text": "\"¡Este collar lo hizo una sirena!\"",
      "result": "\"Miente en esta isla y mañana lo sabe todo el mundo\", lo fulmina la abuela."
     }
    }
   },
   "N03": {
    "title": "Ferry cancelado",
    "product": {
     "name": "Hilo de pescar",
     "blurb": "Imprescindible para los pescadores de la isla"
    },
    "dialogue": "Malas noticias: viene un tifón y se canceló el ferry de mañana. La gente tenía pendientes en tierra firme…",
    "choices": {
     "A": {
      "text": "\"Anoto los encargos de todos. Cuando salga el ferry, yo me encargo.\"",
      "result": "Los isleños vienen a agradecerle uno tras otro, y Kaizo inclina la cabeza: \"Te debo una.\""
     },
     "B": {
      "text": "\"¿Sin ferry? ¡Clima perfecto para pescar! ¡Con este hilo, la gran pesca está garantizada!\"",
      "result": "\"Qué fanfarrón\", se ríe Kaizo, y los pescadores de la isla se surten de hilo."
     },
     "C": {
      "text": "\"Con tifón no hay negocio. Yo también espero el ferry.\"",
      "result": "\"Sabia decisión\", asiente Kaizo… pero las ventas son casi nada."
     }
    }
   },
   "N04": {
    "title": "La fiesta de verano de la isla",
    "product": {
     "name": "Luces de bengala",
     "blurb": "Florecitas de fuego en una noche isleña"
    },
    "dialogue": "Esta noche es la fiesta de verano de la isla. ¿Uno de tierra firme con puesto? Primera vez en décadas.",
    "choices": {
     "A": {
      "text": "\"Me contaron en esta isla: entre más grande la última chispa, más se cumple tu deseo.\"",
      "result": "\"Eso me lo acabo de inventar yo\", se ríe la abuela, y toda la isla compra luces de bengala."
     },
     "B": {
      "text": "\"Le regalo una luz de bengala a cada niño de la isla.\"",
      "result": "Al ver las sonrisas de los niños, a la abuela se le salen las lágrimas: \"Vuelve, ¿eh?\""
     },
     "C": {
      "text": "\"¡Estas usan la misma pólvora que el gran espectáculo de fuegos artificiales de tierra firme!\"",
      "result": "Para la mañana, toda la isla lo conoce como \"el comerciante mentiroso\"."
     }
    }
   },
   "N05": {
    "title": "Los mirones del muelle",
    "product": {
     "name": "Refresco ramune",
     "blurb": "Una botella burbujeante para el calor de la isla"
    },
    "dialogue": "Los mirones: \"Esperar el ferry es aburridísimo. ¡Haz algo divertido!\"",
    "choices": {
     "A": {
      "text": "\"Saque la canica de la botella de ramune y será maestro de la isla. ¡Se buscan retadores!\"",
      "result": "Los pasajeros que esperan se enganchan, y el ramune se vende botella tras botella."
     },
     "B": {
      "text": "\"Ramune bien frío. En el ferry hace calor, llévese uno.\"",
      "result": "\"Qué atento\", dicen los pasajeros, y compran botellas para el viaje."
     },
     "C": {
      "text": "\"¡Tómese este ramune y no se mareará en el barco!\"",
      "result": "Los pasajeros mareados regresan del ferry, y el muelle se vuelve un alboroto."
     }
    }
   },
   "SR1": {
    "title": "Otra vez ese tipo",
    "product": {
     "name": "Toallas bandera de gran pesca",
     "blurb": "Para el sudor de los hombres del puerto"
    },
    "dialogue": "¡Oye, tú eres el tipo que se asomó el otro día! Esta vez sí te quedas como se debe, ¿no?",
    "choices": {
     "A": {
      "text": "\"¡Esta vez voy a llenar el puerto de punta a punta con mi labia!\"",
      "result": "\"¡Qué fanfarrón!\", ruge Tatsugoro, y regresa con toda su tripulación."
     },
     "B": {
      "text": "\"Para agradecer lo de la otra vez, les ayudo con la pesca de la mañana.\"",
      "result": "Tras la descarga, los pescadores compran toallas: \"Qué tipo tan cumplido.\""
     },
     "C": {
      "text": "\"¡Volví nomás para verlo a usted, jefe!\"",
      "result": "\"Te dije la otra vez: nada de halagos\", sonríe burlón Tatsugoro."
     }
    }
   },
   "SR2": {
    "title": "El encargo de los niños de la playa",
    "product": {
     "name": "Cometas calamar",
     "blurb": "Cometas que vuelan alto con la brisa marina"
    },
    "dialogue": "¡Otra vez tú! Los niños de la playa dijeron que si volvías, querían hacer cometas contigo.",
    "choices": {
     "A": {
      "text": "\"Va, hagamos uno para cada quien, juntos.\"",
      "result": "Las cometas llenan el cielo de la playa, y Minami sonríe: \"Cumpliste tu promesa.\""
     },
     "B": {
      "text": "\"Una cometa con el hilo roto es libre… ¡igualito que yo!\"",
      "result": "Minami suelta una carcajada, y los niños arrastran a sus papás a comprar cometas."
     },
     "C": {
      "text": "\"¡Esta cometa vuela hasta la isla de enfrente!\"",
      "result": "Un niño de verdad corta el hilo y se echa a llorar; la playa se vuelve un alboroto."
     }
    }
   },
   "SR3": {
    "title": "Fiesta de despedida en el puerto",
    "product": {
     "name": "Tazas de sake para celebrar",
     "blurb": "Tazas de madera para brindar por un nuevo comienzo"
    },
    "dialogue": "Viniste dos veces, así que la gente del puerto te hace una fiesta de despedida. Una última labia, ¿eh?",
    "choices": {
     "A": {
      "text": "\"¡Beban de esta taza y la próxima gran pesca está prácticamente asegurada!\"",
      "result": "Los pescadores alzan sus tazas en un coro estruendoso, y el puerto parece una fiesta."
     },
     "B": {
      "text": "\"Vine dos veces porque me cae bien la gente de aquí.\"",
      "result": "Tatsugoro compra una taza en silencio y solo dice: \"Vuelve.\""
     },
     "C": {
      "text": "\"Yo recojo después de la fiesta. Ustedes sigan brindando.\"",
      "result": "Al terminar de recoger, los pescadores compran hasta la última taza."
     }
    }
   },
   "YR1": {
    "title": "Reencuentro con el joven señor",
    "product": {
     "name": "Sales termales",
     "blurb": "La sensación de las termas en casa"
    },
    "dialogue": "¡Vaya, si es el de la labia! Los huéspedes hablaron de ti cuando te fuiste. ¿Esta vez te quedas un rato?",
    "choices": {
     "A": {
      "text": "\"La fama de su posada me dio ganas de volver.\"",
      "result": "Seikichi sonríe radiante y pone las sales como recuerdo de la posada."
     },
     "B": {
      "text": "\"Si me quedo mucho, me voy a remojar antes que las sales.\"",
      "result": "Seikichi aplaude muerto de risa y trae huéspedes al puesto."
     },
     "C": {
      "text": "\"Son solo minerales secos del manantial. Los efectos varían.\"",
      "result": "\"Qué aburrido\", dice Seikichi encogiéndose de hombros… pero los huéspedes quedan impresionados y compran."
     }
    }
   },
   "YR2": {
    "title": "La espalda de Shigezo",
    "product": {
     "name": "Cojines calientaespaldas",
     "blurb": "Un compañero para la estancia en las termas"
    },
    "dialogue": "Ah, eres tú. Mi espalda está mejor desde nuestra plática… o quizás sean las termas.",
    "choices": {
     "A": {
      "text": "\"Son las termas. Pero mantenerse calientito con este cojín también importa.\"",
      "result": "\"Un hombre honesto\", asiente Shigezo, y compra dos."
     },
     "B": {
      "text": "\"Agárrese de mí en las escaleras de la posada. Yo le llevo sus cosas.\"",
      "result": "En la posada, Shigezo se lo presenta a sus amigos de las termas: \"Un buen hombre.\""
     },
     "C": {
      "text": "\"¡Duerma sobre esto y mañana sale corriendo!\"",
      "result": "\"No le tomes el pelo a un viejo\", lo reprende Shigezo."
     }
    }
   },
   "YR3": {
    "title": "Gran final entre el vapor",
    "product": {
     "name": "Fuegos del vapor",
     "blurb": "Para el cielo nocturno del pueblo termal"
    },
    "dialogue": "Los mirones: \"Segunda vez por aquí, ¿eh? Esta noche todo el pueblo termal te despide. ¡Cierra con broche de oro!\"",
    "choices": {
     "A": {
      "text": "\"Fuegos artificiales más allá del vapor: ¡véanlos antes de que les dé el mareo!\"",
      "result": "Los huéspedes en bata compran fuegos uno tras otro, y el cielo nocturno se ilumina."
     },
     "B": {
      "text": "\"Un pueblo tan cálido… y no es por el agua, es por la gente.\"",
      "result": "La gente sonríe apenada y compra fuegos de recuerdo."
     },
     "C": {
      "text": "\"¡Dice la leyenda que con estos fuegos sale el viejo dueño del manantial a verlos!\"",
      "result": "Los huéspedes se desvelan esperando al de la leyenda, y la unión de posaderos se desespera."
     }
    }
   },
   "TR1": {
    "title": "Cliente de la casa de té",
    "product": {
     "name": "Envoltorios de hoja de bambú",
     "blurb": "Para las bolas de arroz del paso"
    },
    "dialogue": "Ah, es el viajero de la otra vez. ¿Cruzar el paso dos veces? Qué raro eres.",
    "choices": {
     "A": {
      "text": "\"No podía olvidar su té, señora.\"",
      "result": "Sonrojada, Oshin sirve té y compra envoltorios para su local."
     },
     "B": {
      "text": "\"Hoy le corto leña.\"",
      "result": "Al ver la pila de leña, Oshin compra todos los envoltorios: \"Ahora sí pasamos el invierno.\""
     },
     "C": {
      "text": "\"¡Cruza el paso dos veces y te haces amigo del tengu!\"",
      "result": "\"El tengu te va a llevar\", lo fulmina Oshin."
     }
    }
   },
   "TR2": {
    "title": "La promesa del camión",
    "product": {
     "name": "Gorras de chofer",
     "blurb": "Con el emblema de la golondrina del paso"
    },
    "dialogue": "¡Oye, nos volvemos a ver! ¿Te subes atrás esta vez? ¡Solo si cuentas historias chistosas!",
    "choices": {
     "A": {
      "text": "\"¡A cambio del aventón, una historia chistosa por cada subida!\"",
      "result": "Genta maneja muerto de risa todo el camino y les recomienda las gorras a sus amigos."
     },
     "B": {
      "text": "\"¡Póngase esta gorra y su camión nunca se le apagará en el paso!\"",
      "result": "\"¡Eso sí sirve!\" Genta compra un lote."
     },
     "C": {
      "text": "\"¡Con usted al volante, me sentiría seguro donde fuera!\"",
      "result": "\"Con halagos no te ganas el aventón gratis\", se ríe Genta."
     }
    }
   },
   "TR3": {
    "title": "Despedida en el paso",
    "product": {
     "name": "Faroles de viaje",
     "blurb": "Para alumbrar el camino del paso de noche"
    },
    "dialogue": "Tu segunda despedida, ¿eh? Toda la casa de té te acompañará hasta la cima del paso.",
    "choices": {
     "A": {
      "text": "\"Volveré a este paso, lo prometo. Estos faroles son mi palabra.\"",
      "result": "A Oshin se le humedecen los ojos, y los viajeros compran faroles."
     },
     "B": {
      "text": "\"Despídanse en la cima y de ahí todo es bajada. ¡Que así sea la vida!\"",
      "result": "Los clientes de la casa de té sueltan la carcajada, y los faroles vuelan del puesto."
     },
     "C": {
      "text": "\"Dejaré faroles en los tramos oscuros de la bajada.\"",
      "result": "\"De veras eres un blandito\", se ríe Oshin."
     }
    }
   },
   "JR1": {
    "title": "El anciano recuerda",
    "product": {
     "name": "Papel de carta en rollo",
     "blurb": "Papel fino para escribir cartas"
    },
    "dialogue": "Usted ya estuvo aquí. Yo nunca olvido una cara.",
    "choices": {
     "A": {
      "text": "\"Es un honor que usted me recuerde, señor.\"",
      "result": "Satisfecho, el anciano compra papel para cartas a sus conocidos."
     },
     "B": {
      "text": "\"La otra vez fue solo un desvío; perdóneme. Hoy vengo como es debido.\"",
      "result": "\"Loable\", dice el anciano, y compra un paquete."
     },
     "C": {
      "text": "\"Su memoria es todavía más larga que este rollo, señor.\"",
      "result": "\"Qué frívolo\", frunce el ceño el anciano."
     }
    }
   },
   "JR2": {
    "title": "Dango nuevos",
    "product": {
     "name": "Brochetas para dango",
     "blurb": "Brochetas largas de bambú pulido"
    },
    "dialogue": "¡Ay, eres tú! Lo de tres por brocheta es un éxito en el pueblo. Se me ocurrió algo nuevo, ¿quieres verlo?",
    "choices": {
     "A": {
      "text": "\"¡Alarga la brocheta y une a todo el pueblo!\"",
      "result": "Chiyo se ríe a carcajadas, y los dango de brocheta larga casi se vuelven especialidad local."
     },
     "B": {
      "text": "\"Yo reparto las muestras gratis.\"",
      "result": "Las muestras desaparecen en un dos por tres, y se forma una fila en el local de Chiyo."
     },
     "C": {
      "text": "\"¡Come de esta brocheta y sabe a banquete del señor del castillo!\"",
      "result": "\"¿Mintiendo otra vez?\", suspira Chiyo."
     }
    }
   },
   "JR3": {
    "title": "Adiós a la ciudad castillo",
    "product": {
     "name": "Abanicos de la ciudad castillo",
     "blurb": "Abanicos pintados con el castillo"
    },
    "dialogue": "Visitar este pueblo dos veces… debe tener un lazo con él. Escuchemos una labia final como es debido.",
    "choices": {
     "A": {
      "text": "\"Llevaré los modales que aprendí aquí a cada pueblo que venga.\"",
      "result": "El anciano abre un abanico —\"Que le vaya bien\"— y la gente del pueblo pide abanicos."
     },
     "B": {
      "text": "\"La dignidad de este pueblo es usted mismo, señor.\"",
      "result": "Encantado, el anciano compra un lote de abanicos para regalar."
     },
     "C": {
      "text": "\"¡Abaníquese y tendrá viento a favor hasta el próximo pueblo!\"",
      "result": "\"Frívolo hasta el final\", suspira el anciano… pero los jóvenes se ríen."
     }
    }
   },
   "MR1": {
    "title": "Otra vez el aprendiz",
    "product": {
     "name": "Helicópteros de bambú",
     "blurb": "Vuelan de maravilla en los patios del salón"
    },
    "dialogue": "¡Oye, eres tú! El guardián encontró el muñeco de cuerda y me lo quitó…",
    "choices": {
     "A": {
      "text": "\"Entonces prueba un helicóptero de bambú. ¡Si vuela al cielo, nadie te lo puede quitar!\"",
      "result": "Chinnen está feliz y hace volar helicópteros con sus amigos del salón."
     },
     "B": {
      "text": "\"Vamos a disculparnos con el guardián juntos. Luego jugamos.\"",
      "result": "El guardián se ríe del asunto, y Chinnen se queda con un helicóptero."
     },
     "C": {
      "text": "\"¡Se nota que has avanzado mucho en tu aprendizaje, Chinnen!\"",
      "result": "\"Los halagos no me van a acortar las tareas\", hace pucheros Chinnen."
     }
    }
   },
   "MR2": {
    "title": "Té con el guardián",
    "product": {
     "name": "Bancha del salón Komyo",
     "blurb": "Fragante té tostado"
    },
    "dialogue": "Ah, volvió usted. Los lazos son cosas curiosas. Quédese a tomar un té.",
    "choices": {
     "A": {
      "text": "\"Antes del té, déjeme limpiar el salón principal.\"",
      "result": "Impresionado, el guardián compra té al mayoreo y se lo sirve a los visitantes."
     },
     "B": {
      "text": "\"La otra vez andaba con prisa. Hoy quisiera escuchar sus historias.\"",
      "result": "El guardián platica largo y tendido, y recomienda el té cuando se va."
     },
     "C": {
      "text": "\"¡Tómese este té y alcanzará la sabiduría suprema!\"",
      "result": "\"La sabiduría no viene del té\", sonríe en silencio el guardián."
     }
    }
   },
   "MR3": {
    "title": "Despedida en la noche de feria",
    "product": {
     "name": "Campanitas de los deseos",
     "blurb": "Escribe un deseo y cuélgala"
    },
    "dialogue": "Señor, ¿ya se va? ¡Entonces haga la labia más grande de toda la feria!",
    "choices": {
     "A": {
      "text": "\"¡Escriban un deseo en esta campanita y vuelvo para la feria del año que viene!\"",
      "result": "Chinnen escribe el primer deseo, y la gente de la feria compra campanitas una tras otra."
     },
     "B": {
      "text": "\"¡Cada vez que suene la campanita, acuérdense de mi labia y ríanse!\"",
      "result": "Chinnen se despide con la mano, riendo entre lágrimas, mientras las campanitas suenan por todo el pueblo."
     },
     "C": {
      "text": "\"Antes de irme, ayudo a recoger la feria.\"",
      "result": "Al terminar, el guardián y Chinnen lo despiden en la entrada del salón."
     }
    }
   },
   "AR1": {
    "title": "Resultados del examen",
    "product": {
     "name": "Escuadras",
     "blurb": "Imprescindibles para la clase de dibujo técnico"
    },
    "dialogue": "¡Ah, eres tú! Al final sí pasé ese examen. ¡Te lo quería contar!",
    "choices": {
     "A": {
      "text": "\"Eso es porque te esforzaste. Felicidades.\"",
      "result": "Sonrojado, Manabu compra una escuadra para su próxima clase."
     },
     "B": {
      "text": "\"Una escuadra para celebrar: ¡que tu vida no tenga esquinas filosas!\"",
      "result": "\"¡Si es puras esquinas!\", se ríe Manabu, y compra para sus amigos."
     },
     "C": {
      "text": "\"¡El estudiante más listo de Aobadai!\"",
      "result": "\"Los halagos no abren mi cartera\", dice Manabu, como siempre."
     }
    }
   },
   "AR2": {
    "title": "Cortesía de la casa",
    "product": {
     "name": "Molinillos de café",
     "blurb": "Molinillos de manivela para granos"
    },
    "dialogue": "Vaya, volviste. Mis clientes de siempre andan imitando tu labia. El café va por mi cuenta.",
    "choices": {
     "A": {
      "text": "\"Volví por su café, maestro.\"",
      "result": "De muy buen humor, el dueño compra un molinillo para el local."
     },
     "B": {
      "text": "\"Si me imitan, cobraré mis regalías en café.\"",
      "result": "\"Muy elegante\", se ríe el dueño, y les recomienda molinillos a sus clientes."
     },
     "C": {
      "text": "\"¡Muela con esto y cualquier grano se vuelve Blue Mountain!\"",
      "result": "\"Qué corriente\", suspira el dueño."
     }
    }
   },
   "AR3": {
    "title": "Despedida en la colina",
    "product": {
     "name": "Cuerdas de guitarra folk",
     "blurb": "Para las canciones de los estudiantes"
    },
    "dialogue": "Los mirones (estudiantes): \"Viniste dos veces, así que te despedimos con una canción. ¿Una última labia?\"",
    "choices": {
     "A": {
      "text": "\"Si me despiden cantando, ¡que mis ventas suban como una canción!\"",
      "result": "Los estudiantes cantan en coro, y las cuerdas se venden una tras otra."
     },
     "B": {
      "text": "\"Ustedes se ríen aunque no tengan dinero: son los que más energía me han dado.\"",
      "result": "Los estudiantes, algo apenados, juntan monedas para comprar cuerdas."
     },
     "C": {
      "text": "\"¡Pónganle estas cuerdas y mañana serán estrellas!\"",
      "result": "Los estudiantes cantan toda la noche, y llueven las quejas de las casas de huéspedes."
     }
    }
   },
   "WR1": {
    "title": "Una cara conocida en el mercado",
    "product": {
     "name": "Palillos laqueados",
     "blurb": "Hechos a mano por artesanos de tierra de nieve"
    },
    "dialogue": "¡Ay, volviste! ¿Con este frío? Qué raro eres. Hoy te guardé un buen lugar.",
    "choices": {
     "A": {
      "text": "\"Gracias por el lugar. Hoy, precios honestos.\"",
      "result": "\"Así se hace\", se ríe Fumi, y les recomienda los palillos a las demás vendedoras."
     },
     "B": {
      "text": "\"Los palillos vienen en pares: ¡usted y yo, hoy un par de vendedores!\"",
      "result": "Fumi suelta una carcajada, y su cotorreo atrae a la gente."
     },
     "C": {
      "text": "\"¡Crucé los caminos nevados nomás para verla, señora!\"",
      "result": "\"Veo que tu boca sigue calentita\", se ríe Fumi."
     }
    }
   },
   "WR2": {
    "title": "Las noticias de Fuyukichi",
    "product": {
     "name": "Conejitos de nieve",
     "blurb": "Conejitos blancos de cerámica"
    },
    "dialogue": "¡Oye! A mi familia le encantaron los regalos de la otra vez. Ahora es el cumpleaños de mi hermanita…",
    "choices": {
     "A": {
      "text": "\"Pensemos juntos en lo que le gusta.\"",
      "result": "Fuyukichi escoge un conejito de nieve y hace una reverencia: \"Gracias a ti.\""
     },
     "B": {
      "text": "\"Con un hermano mayor tan bueno, tu hermana tiene suerte.\"",
      "result": "Fuyukichi se pone rojo como tomate y compra dos conejitos."
     },
     "C": {
      "text": "\"¡Un conejito de nieve que nunca se derrite!\"",
      "result": "\"Bueno, es de cerámica, así que…\" Fuyukichi ladea la cabeza."
     }
    }
   },
   "WR3": {
    "title": "Despedida en una mañana nevada",
    "product": {
     "name": "Bufandas del mercado",
     "blurb": "Tejidas a mano por las señoras del mercado"
    },
    "dialogue": "Viniste dos veces, así que hoy todo el mercado vende contigo. ¡Échanos una labia!",
    "choices": {
     "A": {
      "text": "\"¡Enróllese esta bufanda y la calidez de la tierra de nieve nunca le dejará el cuello!\"",
      "result": "Todo el mercado se llena de risas, y las bufandas se agotan en un dos por tres."
     },
     "B": {
      "text": "\"Estas las tejieron a mano las señoras del mercado. Garantizo el calor.\"",
      "result": "Fumi y las demás se inflan de orgullo, y los clientes acuden a comprar."
     },
     "C": {
      "text": "\"¡Las mujeres de Yukimi son las más trabajadoras de Japón!\"",
      "result": "\"Zalamero hasta el final\", se ríe Fumi; las ventas, más o menos."
     }
    }
   },
   "KR1": {
    "title": "Las vencidas de Iwao",
    "product": {
     "name": "Ejercitadores de mano",
     "blurb": "Para mineros a los que les encanta lucir su fuerza"
    },
    "dialogue": "¡Oye, otra vez tú, muchacho! Esta vez, unas vencidas. ¡Si pierdo, te compro todo!",
    "choices": {
     "A": {
      "text": "\"¡Va! ¡Mi brazo es todavía más fuerte que mi boca!\"",
      "result": "Pierde en un abrir y cerrar de ojos, pero Iwao se ríe y compra todo: \"Eso es por las agallas.\""
     },
     "B": {
      "text": "\"Antes de las vencidas, déjeme ayudar a cargar las herramientas de la mina.\"",
      "result": "Al verlo empapado en sudor, Iwao se ríe: \"Las vencidas pueden esperar.\""
     },
     "C": {
      "text": "\"Las vencidas son solo un apretón de manos… así que ya somos amigos.\"",
      "result": "\"¡Habla claro, no te entiendo!\", frunce el ceño Iwao."
     }
    }
   },
   "KR2": {
    "title": "Los niños de las casas mineras",
    "product": {
     "name": "Crayolas",
     "blurb": "Para los niños de las casas mineras"
    },
    "dialogue": "Volviste, ¿eh? Los niños no dejan de preguntarme: \"¿Ya llegó ese señor?\"",
    "choices": {
     "A": {
      "text": "\"Dibujemos en la pared de las casas junto con los niños.\"",
      "result": "Al ver la pared llena de dibujos, a Tome se le salen las lágrimas: \"Eres un buen muchacho.\""
     },
     "B": {
      "text": "\"Estas crayolas son baratas, pero las dejo a un precio para que cada niño tenga su caja.\"",
      "result": "\"Así me gusta\", dice Tome, y pide suficientes para todas las casas."
     },
     "C": {
      "text": "\"¡Señora, usted es la mejor mamá de Japón!\"",
      "result": "\"Guárdate eso para los hombres el día de paga\", se ríe Tome."
     }
    }
   },
   "KR3": {
    "title": "Despedida desde la mina",
    "product": {
     "name": "Lámparas de seguridad",
     "blurb": "El amuleto de la suerte del minero"
    },
    "dialogue": "Viniste dos veces, muchacho, así que toda la mina te despide. ¡Una gran labia para cerrar!",
    "choices": {
     "A": {
      "text": "\"¡Enciendan esta lámpara y la suerte de la montaña los cuidará a todos!\"",
      "result": "Los mineros rugen de emoción, y se vende hasta la última lámpara."
     },
     "B": {
      "text": "\"Repártanse las lámparas entre ustedes. Paguen lo que les parezca.\"",
      "result": "Iwao le echa el brazo al hombro: \"Ya eres uno de los nuestros.\""
     },
     "C": {
      "text": "\"Aun con lámpara, por favor no se exijan de más.\"",
      "result": "Iwao asiente en silencio y compra lámparas para toda su cuadrilla."
     }
    }
   },
   "NR1": {
    "title": "Rumores de la isla",
    "product": {
     "name": "Artesanías de carey",
     "blurb": "Amuletos de la suerte de los artesanos de la isla"
    },
    "dialogue": "¡Ay, pero si eres tú! Tu historia ya es la comidilla de la isla.",
    "choices": {
     "A": {
      "text": "\"Si soy la comidilla de la isla, hoy vine a vender la segunda parte.\"",
      "result": "La abuela Kame se carcajea y junta a los isleños."
     },
     "B": {
      "text": "\"Abuela, déjeme ayudarle hoy en su parcela.\"",
      "result": "De regreso de la parcela, la abuela les reparte los amuletos a sus amigas de la isla."
     },
     "C": {
      "text": "\"¡Con este amuleto vivirá cien años, como una tortuga!\"",
      "result": "\"Miente en esta isla y mañana lo sabe todo el mundo\", lo fulmina la abuela."
     }
    }
   },
   "NR2": {
    "title": "El favor del capitán",
    "product": {
     "name": "Postales de la isla",
     "blurb": "Para cartas a tierra firme"
    },
    "dialogue": "¿Cruzaste otra vez? Justo a tiempo: muchos viejitos quieren mandar cartas a tierra firme. Échales la mano.",
    "choices": {
     "A": {
      "text": "\"Yo se las escribo. Déjenme escuchar la historia de cada uno.\"",
      "result": "\"Te debo una\", dice Kaizo, y pone las postales en la tiendita del ferry."
     },
     "B": {
      "text": "\"Diez yenes la postal. Las estampillas corren por mi cuenta.\"",
      "result": "Los mayores de la isla hacen fila, y las postales se venden una tras otra."
     },
     "C": {
      "text": "\"¡Con estas, sus cartas llegan mañana a tierra firme!\"",
      "result": "\"Qué fanfarrón, si el ferry sale dos veces por semana\", se ríe Kaizo."
     }
    }
   },
   "NR3": {
    "title": "La canción de despedida de la isla",
    "product": {
     "name": "Caracolas",
     "blurb": "Se soplan en las fiestas de la isla"
    },
    "dialogue": "A quien cruza dos veces lo despedimos con la canción de la isla. Antes de irte, dinos unas palabras tú también.",
    "choices": {
     "A": {
      "text": "\"¡Sopla la caracola y los cuentazos quedan perdonados! …Solo por hoy.\"",
      "result": "La abuela se ríe hasta que le duelen los costados, y toda la isla lo despide soplando caracolas."
     },
     "B": {
      "text": "\"Nunca olvidaré mis días en esta isla.\"",
      "result": "Al son de la canción de despedida de los isleños, Makoto hace una profunda reverencia desde el ferry."
     },
     "C": {
      "text": "\"¡El sonido de esta caracola llega hasta el otro extremo de tierra firme!\"",
      "result": "Toda la isla sopla con todas sus fuerzas, y del ayuntamiento de tierra firme llaman para preguntar qué pasa."
     }
    }
   }
  }
 }
};
})(typeof globalThis !== "undefined" ? globalThis : window);
