/* 表示言語：Italiano（it）。画面の文言（ui）と、人物・場面・結末などの訳（data）。日本語の原文は data/*.js */
(function (root) {
  "use strict";
  (root.TankaLangs = root.TankaLangs || {})["it"] = {
 "name": "Italiano",
 "dir": "ltr",
 "ui": {
  "product.label": "Articolo del giorno",
  "doc.title": "Tankabai! La via dei negozi Showa",
  "doc.desc": "Vendi, fai ridere, combina guai e conquista tutti col cuore. Un gioco comico a scelte su un venditore ambulante, giocabile nel browser.",
  "title.kicker": "Una commedia dell'era Showa — {town}",
  "title.main": "Tankabai!",
  "title.sub": "La via dei negozi Showa",
  "title.copy": "Vendi, fai ridere, combina guai — e conquista tutti col cuore.",
  "title.shop1": "Dolci",
  "title.shop2": "Dango",
  "title.shop3": "Attrezzi",
  "title.shop4": "Verdura",
  "title.menu": "Menu principale",
  "title.start": "Apri bottega",
  "title.howto": "Come si gioca",
  "title.records": "Registro",
  "title.note": "* Opera originale ispirata alle bancarelle di strada dell'era Showa e alle commedie di buoni sentimenti. Tutti i personaggi e i dialoghi sono di fantasia.",
  "opt.music": "Musica",
  "opt.sfx": "Effetti sonori",
  "opt.motion": "Riduci effetti",
  "legal.privacy": "Informativa sulla privacy",
  "store.playSmall": "Disponibile anche come app",
  "store.play": "Disponibile su Google Play",
  "store.howto": "Sul telefono puoi giocare anche alla versione app: ",
  "store.howtoLink": "Android (Google Play)",
  "legal.adSettings": "Impostazioni annunci",
  "url.privacy": "https://techgym.jp/privacy-policy-en/",
  "act.1": "Atto I",
  "act.2": "Atto II",
  "act.3": "Atto III",
  "act.4": "Atto IV",
  "act.5": "Atto V",
  "hud.of": " / 5 atti",
  "hud.params": "Statistiche",
  "hud.sep": "·",
  "hud.momentum": "Slancio",
  "hud.momentumFull": "Al massimo! Un'altra frottola e scoppia il putiferio",
  "hud.momentumAria": "Slancio {n} / 3",
  "stat.revenue": "Vendite",
  "stat.customers": "Clienti",
  "stat.customersLong": "Clienti",
  "stat.laughter": "Risate",
  "stat.humanity": "Cuore",
  "stat.trouble": "Guai",
  "money": "¥{n}",
  "people": "{n}",
  "times": "{n}",
  "mute.off": "Silenzia",
  "mute.on": "Audio sì",
  "type.bluff": "Frottola",
  "type.wit": "Battuta",
  "type.honest": "Sincerità",
  "type.flatter": "Lusinga",
  "type.help": "Aiuto",
  "play.trait": "Appunti: {t}",
  "play.known": "Quaderno dei clienti — {list}",
  "play.learned": "Hai annotato i gusti di {name} nel quaderno dei clienti.",
  "choice.knownLike": "◎ Gli piace",
  "choice.knownDislike": "× Non gli piace",
  "records.regulars": "Quaderno dei clienti",
  "records.regularsEmpty": "Non conosci ancora i gusti di nessuno. Li annoti quando un approccio va benissimo o malissimo.",
  "records.likes": "Gli piace",
  "stock.heading": "Rifornimento prima di aprire",
  "stock.headingTown": "Rifornimento a {town}",
  "title.journey": "Parti in viaggio",
  "journey.stockHeading": "Tappa {n}: {town}",
  "journey.hud": "Viaggio {n}/{total}: {town}",
  "journey.hudDetour": "Deviazione: {town}",
  "journey.stockHeadingDetour": "Deviazione: {town}",
  "journey.logDetour": "Deviazione {town} — Vendite {revenue} · Cuore {humanity} (non conta)",
  "journey.townDone": "Affari conclusi a {town}",
  "journey.townText": "Con la tua reputazione (Cuore {humanity}) e i tuoi legami, ti dirigi verso la prossima città.",
  "journey.townTextBack": "Con la tua reputazione (Cuore {humanity}) e i tuoi legami, torni a {town}. Potrai tornare qui quando sarà il suo turno.",
  "journey.nextTown": "Prossima città ▶",
  "map.heading": "Le città del viaggio",
  "map.lead": "Il viaggio tocca tutte e 10 le città in ordine: completale tutte per il gran finale. Se torni al titolo a metà strada, riprenderai da dove eri rimasto.",
  "map.step": "Prossima città: {town}",
  "map.progress": "Avanzamento del viaggio {n} / {total}",
  "map.num": "{n}.",
  "map.go": "Fai affari qui ▶",
  "map.back": "Torna alle città",
  "map.done": "Fatto · Vendite {revenue}",
  "map.locked": "🔒 Si apre quando sarà il suo turno",
  "map.detourDone": "Deviazione fatta · Vendite {revenue} (rigiocala quando sarà il suo turno)",
  "map.unlock": "📺 Guarda un annuncio per sbloccarla (una volta per viaggio)",
  "map.unlocked": "Sbloccata! Ora puoi andare in quella città.",
  "map.unlockSkipped": "Guarda l'annuncio fino alla fine per sbloccarla.",
  "journey.again": "Parti per un altro viaggio",
  "journey.logLine": "{n}. {town} — Vendite {revenue} · Cuore {humanity}",
  "journey.total": "Vendite totali del viaggio: {revenue}",
  "journey.best": "(Nuovo record di viaggio!)",
  "journey.ending": "Fine del viaggio: “{name}”",
  "records.journeys": "Finali di viaggio",
  "records.journeyBest": "Miglior viaggio: {revenue}",
  "records.towns": "Città visitate",
  "records.townBest": "Record vendite {revenue}",
  "records.townUnseen": "Non ancora visitata",
  "share.journeyText": "Ho attraversato 10 città in Tankabai! La via dei negozi Showa e ho raggiunto il finale “{name}” — titolo: “{title}”, vendite del viaggio: {revenue}.",
  "howto.journey": "<strong>Parti in viaggio</strong>: visita tutte e 10 le città in ordine e completale tutte per il gran finale. In ogni città ti rifornisci e porti con te metà del tuo Cuore (la reputazione) e i tuoi legami. Se ti fermi a metà, riprendi da dove eri rimasto. Nell'app, guardando un annuncio puoi fare una deviazione di 3 atti in una città prima del suo turno, una volta per viaggio (poi torni dov'eri; quando arriverà il turno di quella città, chi si ricorda di te ti aspetterà con scene nuove). \"Apri bottega\" apre una bancarella di un giorno nella città in cui ti trovi (l'ultima in cui hai fatto affari durante il viaggio).",
  "stock.lead": "Scegli fino a 3 merci entro il budget. Ognuna aiuta con approcci o clienti diversi.",
  "stock.budget": "Budget {budget} · Restano {left} ({n} / {max} merci)",
  "stock.open": "Apri con queste merci ▶",
  "stock.cost": "Costo merce",
  "play.goods": "{names}: un vero affare!",
  "records.dislikes": "Non gli piace",
  "play.choices": "Scegli il tuo approccio (puoi usare anche i tasti 1–3)",
  "play.deltas": "Variazioni di questo turno",
  "play.voice": "{name}: {text}",
  "play.like": "Colpo centrato — a {name} piace un sacco questo approccio!",
  "play.dislike": "Pessima scelta — {name} non sopporta questo approccio...",
  "play.overheat": "Troppe frottole di fila — ti sei lasciato prendere la mano! Guai extra.",
  "play.echo": "Un incontro passato dà i suoi frutti! {text}",
  "play.tie": "Questo incontro potrebbe tornare in un atto successivo...",
  "play.followUpTag": "Legame",
  "play.momentumUp": "Sei in vena! (Slancio {n})",
  "play.momentumBonus": "Lo slancio aumenta le vendite +{amount}",
  "play.cashOut": "Hai incassato il tuo slancio! +{amount}",
  "play.momentumLost": "Lo slancio si è spento...",
  "play.bust": "Travolto dallo slancio — putiferio! I guai schizzano alle stelle e lo slancio è perso.",
  "stamp.bust": "Putiferio totale!",
  "howto.stock": "<strong>Rifornimento</strong>: prima di aprire, scegli fino a 3 merci con un budget di ¥3.000. Ognuna aiuta con approcci o clienti diversi.",
  "howto.momentum": "<strong>Slancio</strong>: cresce quando strappi risate (massimo 3) e aumenta le vendite delle frottole. Una frottola a slancio pieno scatena il putiferio. Passa a Sincerità o Aiuto per incassare lo slancio in vendite.",
  "play.customers": "Clienti +{n}",
  "play.next": "Atto successivo ▶",
  "play.result": "Risultati di oggi ▶",
  "play.quit": "Chiudere bottega e tornare alla schermata del titolo?",
  "stamp.overheat": "Esagerato!",
  "stamp.flop": "Fiasco totale!",
  "stamp.hit": "Che risate!",
  "stamp.uproar": "Putiferio!",
  "stamp.ninjo": "Che cuore!",
  "stamp.sale": "Grazie!",
  "result.kicker": "E così cala il sipario sugli affari di oggi",
  "result.new": "Nuovo finale scoperto!",
  "result.ending": "“{name}”",
  "result.honor": "Titolo: ",
  "result.best": "Nuovo record!",
  "result.log": "Ripercorri gli approcci di oggi",
  "result.logHead": "{act}: {title}",
  "result.retry": "Torna a vendere",
  "result.toTitle": "Torna al titolo",
  "redo.button": "📺 Guarda un annuncio per rifare la scelta",
  "redo.done": "Scegli di nuovo il tuo approccio.",
  "redo.loading": "Caricamento annuncio…",
  "redo.unavailable": "Impossibile caricare l'annuncio. Riprova tra poco.",
  "redo.skipped": "Guarda l'annuncio fino alla fine per rifare la scelta.",
  "share.heading": "Condividi il risultato",
  "share.native": "📤 Condividi",
  "share.x": "𝕏 Pubblica",
  "share.copy": "🔗 Copia URL",
  "share.copied": "URL copiato!",
  "share.copyFail": "Copia non riuscita. URL: {url}",
  "share.title": "Tankabai! La via dei negozi Showa",
  "share.text": "Ho raggiunto il finale “{name}” in Tankabai! La via dei negozi Showa — titolo: “{title}”, vendite: {revenue}.",
  "share.hashtag": "Tankabai",
  "share.dialog": "Condividi il risultato",
  "howto.heading": "Come si gioca",
  "howto.1": "Sei <strong>Makoto Kazama</strong>, venditore ambulante. Gestisci una bancarella nella Via dei negozi di Hiyori-cho per <strong>cinque atti</strong>. (Il <em>tankabai</em> è la parlantina svelta con cui i vecchi venditori di strada giapponesi piazzavano la merce.)",
  "howto.2": "Ogni atto porta un cliente o un trambusto. Scegli uno dei <strong>tre approcci</strong><span class=\"kbd-only\"> (o premi i tasti 1–3)</span>.",
  "howto.3": "Ogni approccio ha un tipo:",
  "howto.bluff": "Tante risate e vendite, ma più guai.",
  "howto.wit": "Un buon equilibrio tra vendite e risate.",
  "howto.honest": "Aumenta il cuore. Vendite modeste.",
  "howto.flatter": "Conquista la gente — a meno che non ti scopra.",
  "howto.help": "Aumenta molto il cuore, ma può costarti vendite.",
  "howto.4": "Ogni cliente ha <strong>approcci che adora e che detesta</strong>. All'inizio non lo sai, ma i colpi centrati e quelli sbagliati finiscono nel tuo <strong>quaderno dei clienti</strong>, e la volta dopo le scelte saranno segnate.",
  "howto.5": "<strong>Raccontare frottole una dopo l'altra ti fa “prendere la mano”</strong> e aggiunge guai extra.",
  "howto.6": "Alla fine, l'equilibrio tra vendite, risate, cuore e guai decide il <strong>finale</strong>. Collezionali tutti e 5!",
  "howto.ok": "Capito!",
  "records.heading": "Libro mastro (Registro)",
  "records.plays": "Partite giocate",
  "records.best": "Record vendite",
  "records.lastTitle": "Ultimo titolo",
  "records.zukan": "Finali",
  "records.count": "({n} / {total})",
  "records.num": "N. {n}",
  "records.unknown": "???",
  "records.unseen": "Non ancora visto",
  "records.honor": "Titolo: {t}",
  "records.warning": "* Questo browser non può salvare il registro. Puoi comunque giocare.",
  "records.close": "Chiudi",
  "sep.list": ", ",
  "sep.colon": ": ",
  "sep.slash": " / ",
  "sep.space": " "
 },
 "data": {
  "characters": {
   "makoto": {
    "name": "Makoto Kazama",
    "role": "Venditore ambulante (tu)",
    "trait": "Un chiacchierone dal cuore tenero che non riesce a ignorare chi è nei guai."
   },
   "toki": {
    "name": "Toki Hanamura",
    "role": "Presidente della via dei negozi",
    "hint": "Guida l'associazione dei commercianti. Non sopporta niente di storto.",
    "trait": "Dura negli affari, ma tenera con chi gioca pulito.",
    "reactions": {
     "like": "\"Hmpf. Per una volta dici qualcosa di sensato.\"",
     "dislike": "\"Tutto chiacchiere e niente educazione, ecco cosa sei!\""
    }
   },
   "genzo": {
    "name": "Genzo Ono",
    "role": "Orologiaio testardo",
    "hint": "Un artigiano che è sempre vissuto del suo mestiere. Non si fida dei chiacchieroni.",
    "trait": "Odia frottole e lusinghe. Rispetta la sincerità e la vera abilità.",
    "reactions": {
     "like": "\"Uhm. Questo ragazzo ha del sale in zucca.\"",
     "dislike": "\"Non prenderti gioco di un artigiano!\""
    }
   },
   "koharu": {
    "name": "Koharu",
    "role": "Cliente curiosa",
    "hint": "Una cliente che trova divertente qualsiasi cosa.",
    "trait": "Adora tutto ciò che è divertente — e ancora di più spargere la voce.",
    "reactions": {
     "like": "\"Ahah! Questa la racconto a tutti!\""
    }
   },
   "matsuko": {
    "name": "Matsuko",
    "role": "Campionessa di trattative",
    "hint": "Una maestra del mercanteggiare. Non apre mai il borsellino per niente.",
    "trait": "La più brava a tirare sul prezzo del quartiere. Debole con gli affari furbi e i complimenti.",
    "reactions": {
     "like": "\"Oh, ora sì che parliamo la stessa lingua!\"",
     "dislike": "\"Non provare a cavartela con le moine!\""
    }
   },
   "ginji": {
    "name": "Ginji",
    "role": "Bancarellaro rivale",
    "hint": "Il rivale con la bancarella accanto.",
    "trait": "Un rivale, ma non dice mai di no a una bella sfida d'astuzia.",
    "reactions": {
     "like": "\"Heh. Niente male, amico.\"",
     "dislike": "\"Ah, è così? Allora neanch'io mi trattengo!\""
    }
   },
   "kenta": {
    "name": "Kenta",
    "role": "Bambino del quartiere",
    "hint": "Un ragazzino del quartiere che fiuta le scuse dei grandi.",
    "trait": "Smaschera i trucchi con domande pungenti. Gli piacciono le risposte schiette.",
    "reactions": {
     "like": "\"Ehehe, signore, sei proprio forte!\"",
     "dislike": "\"Questo è barare!\""
    }
   },
   "sayori": {
    "name": "Sayori",
    "role": "Viaggiatrice smarrita",
    "hint": "Una viaggiatrice silenziosa che ha perso la strada.",
    "trait": "Tranquilla e sincera. Non dimentica mai chi l'ha aiutata nel bisogno.",
    "reactions": {
     "like": "\"Che gentile... grazie, davvero.\"",
     "dislike": "\"Ehm... mi sembra un po' troppo.\""
    }
   },
   "crowd": {
    "name": "I curiosi",
    "role": "La folla della via",
    "hint": "La gente che guarda dalla strada.",
    "trait": "Applaudono una battuta furba e fischiano chi esagera.",
    "reactions": {
     "like": "\"Bella questa!\" \"Forza, amico!\""
    }
   },
   "tamura": {
    "name": "Agente Tamura",
    "role": "Poliziotto di quartiere",
    "hint": "Il poliziotto di quartiere. Inflessibile sulle regole.",
    "trait": "Non lascia passare un sotterfugio, ma si addolcisce con una risposta onesta o una buona azione.",
    "reactions": {
     "like": "\"Mm. Un atteggiamento lodevole.\"",
     "dislike": "\"Stai cercando di prendere in giro un pubblico ufficiale?\""
    }
   },
   "ume": {
    "name": "Nonna Ume",
    "role": "La memoria vivente della via",
    "hint": "Una vecchietta chiacchierona.",
    "trait": "Adora chi ascolta le sue storie fino in fondo, e le belle battute. Smaschera subito le lusinghe.",
    "reactions": {
     "like": "\"Oh oh, tu sì che vali qualcosa, caro.\"",
     "dislike": "\"Adulare una vecchia non ti porterà da nessuna parte.\""
    }
   },
   "shinji": {
    "name": "Shinji",
    "role": "Impiegato che guarda le vetrine",
    "hint": "Con questo cliente non si capisce mai se vuole davvero comprare.",
    "trait": "Sta al gioco di una frottola vivace o di una battuta pronta, ma troppa sincerità lo annoia.",
    "reactions": {
     "like": "\"Ah, sei uno spasso. Ne prendo uno.\"",
     "dislike": "\"Mah. Che noia.\""
    }
   },
   "tatsu": {
    "name": "Tatsugoro",
    "role": "Capo dei pescatori",
    "hint": "Il capo dei pescatori del Porto di Shiomi.",
    "trait": "Ama i discorsi grandi e allegri e chi suda lavorando. Odia le lusinghe.",
    "reactions": {
     "like": "\"Ah! Mi piaci!\"",
     "dislike": "\"I lecchini li butto a mare.\""
    }
   },
   "minami": {
    "name": "Minami",
    "role": "Pescatrice in apnea del porto",
    "hint": "Una pescatrice in apnea adorata dai bambini della spiaggia.",
    "trait": "Ci tiene ai bambini. Le piacciono i discorsi schietti e le belle battute, non le esagerazioni.",
    "reactions": {
     "like": "\"Heh. Sei in gamba.\"",
     "dislike": "\"I bambini ci credono, a queste cose. Piantala.\""
    }
   },
   "seikichi": {
    "name": "Seikichi",
    "role": "Giovane locandiere",
    "hint": "Il giovane padrone di una vecchia locanda di Yunosawa.",
    "trait": "Debole con le lusinghe e amante delle frasi a effetto. Troppa sincerità gli smonta l'umore.",
    "reactions": {
     "like": "\"Oh, questa mi piace.\"",
     "dislike": "\"Be', che mortorio.\""
    }
   },
   "shige": {
    "name": "Shigezo",
    "role": "Anziano ospite delle terme",
    "hint": "Un signore anziano venuto a curarsi il mal di schiena alle terme.",
    "trait": "Tenero con la sincerità e la gentilezza. Non crede ai miracoli da imbonitore.",
    "reactions": {
     "like": "\"Mm. Di te mi posso fidare.\"",
     "dislike": "\"Non prendere in giro un vecchio.\""
    }
   },
   "oshin": {
    "name": "Oshin",
    "role": "Padrona della casa da tè",
    "hint": "Manda avanti da sola la casa da tè di montagna.",
    "trait": "Apprezza la gentilezza verso i viaggiatori e il commercio onesto. Non sopporta le frottole.",
    "reactions": {
     "like": "\"Per essere un viaggiatore, sei premuroso.\"",
     "dislike": "\"Racconta frottole su questo passo e il tengu ti porterà via.\""
    }
   },
   "genta": {
    "name": "Genta",
    "role": "Camionista",
    "hint": "Un camionista rumoroso che fa la strada del passo ogni giorno.",
    "trait": "Ama le sparate e le battute taglienti. Odia i leccapiedi.",
    "reactions": {
     "like": "\"Ah! Mi piaci — salta su!\"",
     "dislike": "\"Con le lusinghe non ti do un passaggio.\""
    }
   },
   "mido": {
    "name": "Il vecchio signor Mido",
    "role": "Anziano di una casata samurai",
    "hint": "Un anziano orgoglioso che vive in una vecchia dimora ai piedi del castello.",
    "trait": "Apprezza le lodi cortesi e la sincerità. Trova volgari le battute spiritose.",
    "reactions": {
     "like": "\"Mm. Conosci le buone maniere.\"",
     "dislike": "\"Bada a quella lingua sfrontata.\""
    }
   },
   "chiyo": {
    "name": "Chiyo",
    "role": "Figlia della pasticceria",
    "hint": "Il volto allegro di una vecchia pasticceria del borgo del castello.",
    "trait": "Le piacciono le chiacchiere argute e dare una mano. Scopre le frottole all'istante.",
    "reactions": {
     "like": "\"Eheh, sei uno spasso.\"",
     "dislike": "\"È una bugia, vero?\""
    }
   },
   "fumi": {
    "name": "Fumi",
    "role": "Venditrice del mercato mattutino",
    "hint": "Una venditrice tosta che è al mercato prima dell'alba.",
    "trait": "Le piacciono il commercio onesto e le belle battute. Non si fida mai degli adulatori.",
    "reactions": {
     "like": "\"Così si parla!\"",
     "dislike": "\"Si gela, ma la tua lingua è bella calda.\""
    }
   },
   "fuyukichi": {
    "name": "Fuyukichi",
    "role": "Giovane tornato dalla città",
    "hint": "Un ragazzo di buon cuore appena tornato dal lavoro in città.",
    "trait": "Si scioglie con i complimenti e non sa dire di no a chi chiede aiuto. Ne ha abbastanza di frottole.",
    "reactions": {
     "like": "\"Eh eh, mi fai arrossire.\"",
     "dislike": "\"In città mi hanno fregato con discorsi così...\""
    }
   },
   "chinnen": {
    "name": "Chinnen",
    "role": "Apprendista del Custode della Sala",
    "hint": "Un giovane apprendista birichino della vecchia sala sulla collina.",
    "trait": "Adora le storie buffe e le grandi frottole. Dice che le lusinghe distraggono dallo studio.",
    "reactions": {
     "like": "\"Wow, fantastico! Non ditelo al Custode.\"",
     "dislike": "\"Con le lusinghe le faccende non diventano più corte.\""
    }
   },
   "kakunen": {
    "name": "Custode Kakunen",
    "role": "Custode della Sala di Komyo",
    "hint": "Un uomo mite che veglia sul borgo della vecchia sala.",
    "trait": "Lo rallegrano le parole sincere e le mani tese. Davanti alle frottole aggrotta la fronte in silenzio.",
    "reactions": {
     "like": "\"Un animo nobile. Chi semina bene raccoglie bene.\"",
     "dislike": "\"Una bugia di comodo, tirata troppo, resta una bugia.\""
    }
   },
   "iwao": {
    "name": "Iwao",
    "role": "Minatore",
    "hint": "Un minatore fiero della sua forza.",
    "trait": "Ama i discorsi audaci e chi suda. Non sopporta i giochi di parole.",
    "reactions": {
     "like": "\"Ah! Mi piaci, ragazzo!\"",
     "dislike": "\"Parla chiaro — non capisco le tue paroline!\""
    }
   },
   "tome": {
    "name": "Tome",
    "role": "Matriarca delle case dei minatori",
    "hint": "La mamma dal cuore grande che si occupa delle case dei minatori.",
    "trait": "Le piace la gente onesta e gentile con bambini e anziani. Stufa delle parole dolci.",
    "reactions": {
     "like": "\"Sei un bravo ragazzo.\"",
     "dislike": "\"Tienile per gli uomini il giorno di paga.\""
    }
   },
   "manabu": {
    "name": "Manabu",
    "role": "Studente squattrinato",
    "hint": "Uno studente amante della logica che vive con una paghetta minuscola.",
    "trait": "Gli piacciono i ragionamenti solidi e le battute pronte. Immune alle lusinghe.",
    "reactions": {
     "like": "\"Capisco — è logico.\"",
     "dislike": "\"Le lusinghe non aprono il mio portafoglio. Tanto è vuoto.\""
    }
   },
   "poem": {
    "name": "Il gestore del Poem",
    "role": "Proprietario del caffè",
    "hint": "Il proprietario del Caffè Poem nel quartiere studentesco.",
    "trait": "Va matto per le frasi eleganti e i complimenti. Trova le frottole pacchiane.",
    "reactions": {
     "like": "\"Molto elegante. Il caffè lo offro io.\"",
     "dislike": "\"Che pacchianata.\""
    }
   },
   "kaizo": {
    "name": "Kaizo",
    "role": "Capitano del traghetto",
    "hint": "Il capitano del traghetto che collega l'isola alla terraferma.",
    "trait": "Ama i discorsi schietti e le sparate allegre. Le lusinghe le butta fuori bordo.",
    "reactions": {
     "like": "\"Bene, mi piaci. Ti faccio uno sconto sul biglietto di ritorno.\"",
     "dislike": "\"Che le onde si portino via le tue lusinghe.\""
    }
   },
   "kame": {
    "name": "Nonna Kame",
    "role": "La saputella dell'isola",
    "hint": "Un'anziana che sa tutto dell'isola.",
    "trait": "Le piacciono le persone gentili e le belle battute. Sparge ogni frottola per tutta l'isola.",
    "reactions": {
     "like": "\"Oh, ma che spasso sei.\"",
     "dislike": "\"Racconta una bugia su quest'isola e domani lo sanno tutti.\""
    }
   }
  },
  "towns": {
   "hiyori": {
    "name": "Via dei negozi di Hiyori-cho",
    "blurb": "Una via dei negozi d'altri tempi piena di volti familiari."
   },
   "shiomi": {
    "name": "Porto di Shiomi",
    "blurb": "Un paese di porto, di pescatori e pescatrici in apnea. Le sparate fanno colpo."
   },
   "yunosawa": {
    "name": "Terme di Yunosawa",
    "blurb": "Un paese termale avvolto nel vapore. Gli ospiti delle locande allargano i cordoni della borsa."
   },
   "touge": {
    "name": "Locanda del Passo di Toge",
    "blurb": "Una stazione di posta sul passo di montagna dove i viaggiatori si fermano per un tè. Ospiti di fretta, casa da tè senza fretta."
   },
   "joka": {
    "name": "Borgo del Castello di Tsurumi",
    "blurb": "Un borgo ai piedi del castello, famoso per i dolci. Pieno di gente pignola sulle tradizioni."
   },
   "yukimi": {
    "name": "Mercato mattutino di Yukimi",
    "blurb": "Un paese innevato del nord. Il mercato mattutino apre prima dell'alba."
   },
   "monzen": {
    "name": "Borgo della Sala di Komyo",
    "blurb": "Un borgo attorno a una grande sala antica, animato da visitatori e fiere."
   },
   "kuroiwa": {
    "name": "Città mineraria di Kuroiwa",
    "blurb": "Un paese di miniere di carbone. Il giorno di paga, tutta la città si anima."
   },
   "aoba": {
    "name": "Quartiere studentesco di Aobadai",
    "blurb": "Un quartiere universitario in collina. Niente soldi, ma dibattiti e risate senza fine."
   },
   "nagi": {
    "name": "Isola di Nagi",
    "blurb": "Una piccola isola raggiungibile in traghetto, dove tutti conoscono tutti."
   }
  },
  "goods": {
   "candy": {
    "name": "Caramelle Arcobaleno alla Menta",
    "blurb": "Vendite Frottola +20%"
   },
   "opener": {
    "name": "L'Apritutto",
    "blurb": "Vendite Battuta +25%"
   },
   "cat": {
    "name": "Gattino portafortuna",
    "blurb": "Sincerità / Aiuto: Cuore +4"
   },
   "driver": {
    "name": "Cacciavite universale",
    "blurb": "Vendite +40% con l'artigiano o l'agente"
   },
   "fan": {
    "name": "Ventagli di carta washi",
    "blurb": "Vendite +30% nell'ultimo atto (sera)"
   },
   "whistle": {
    "name": "Fischietto giocattolo",
    "blurb": "Con Kenta o Koharu: Risate +6, Cuore +2"
   }
  },
  "endings": {
   "chaos": {
    "name": "Putiferio nella via dei negozi",
    "title": "Leggenda della frottola",
    "text": "La parlantina ebbe così tanto successo che la folla traboccò e l'associazione dei commercianti ne fece un punto all'ordine del giorno. Makoto fece fagotto prima dell'alba e sgattaiolò via in silenzio."
   },
   "humanity": {
    "name": "Il vagabondo dal cuore buono",
    "title": "Sempre il benvenuto",
    "text": "Le vendite furono modeste, ma all'uscita il fruttivendolo gli regalò della verdura e il negozio di dango un pacchettino di dolci. \"Torna quando vuoi\": quelle parole furono il guadagno più bello."
   },
   "prosperity": {
    "name": "Una bancarella d'oro",
    "title": "Il miglior imbonitore di Hiyori-cho",
    "text": "Tutto esaurito, portafoglio gonfio... o almeno così fu, finché sulla via del ritorno un genitore e un bambino in difficoltà non si ritrovarono, chissà come, con metà dell'incasso."
   },
   "laughter": {
    "name": "Maestro delle risate",
    "title": "Beniamino della folla",
    "text": "Le vendite furono così così. Ma \"voglio sentire di nuovo la parlantina di quel tipo!\" — e la mattina dopo c'era già una folla ad aspettare."
   },
   "wander": {
    "name": "Domani, un altro cielo",
    "title": "Ambulante spensierato",
    "text": "Niente grandi guadagni, niente grandi guai. Sotto il tramonto, Makoto si carica in spalla la merce e si avvia verso la prossima città. \"Allora, dove mi piazzo domani?\""
   }
  },
  "journeyEndings": {
   "j_grand": {
    "name": "Un gran finale",
    "title": "Ambulante di fama",
    "text": "Dieci città di guadagni, risate e nuovi legami. Mentre Makoto chiude l'ultima bancarella sulla spiaggia di Nagi, sul traghetto lo aspetta un fascio di lettere da ogni città."
   },
   "j_chaos": {
    "name": "Uccello del malaugurio",
    "title": "Combinaguai famigerato",
    "text": "I guai hanno seguito Makoto di città in città — certi giorni è quasi stato cacciato via. Prima ancora di arrivare all'ultima isola, la voce correva già: \"Sta arrivando quell'imbonitore!\" Eppure Makoto prosegue a passo leggero."
   },
   "j_kind": {
    "name": "La strada gentile",
    "title": "Benvenuto ovunque",
    "text": "I guadagni sono stati modesti. Ma in tutte e dieci le città ora c'è qualcuno che dice: \"Torna quando vuoi.\" È questa la ricchezza più grande."
   },
   "j_rich": {
    "name": "Ambulante famoso",
    "title": "Il viaggiatore dei grandi incassi",
    "text": "Dieci città, vendite su vendite. Stringendo un portafoglio pesante, Makoto apre la mappa per il prossimo viaggio."
   },
   "j_onward": {
    "name": "Verso il prossimo viaggio",
    "title": "Vagabondo dei venti",
    "text": "Dieci città senza grandi fortune né grandi guai — eppure ognuna ha lasciato un piccolo ricordo. Anche oggi Makoto parte per il prossimo viaggio."
   }
  },
  "townEndings": {
   "shiomi": {
    "chaos": {
     "name": "Putiferio al Porto di Shiomi",
     "title": "Leggendario sparaballe",
     "text": "Infiammati dalla parlantina, i pescatori diedero una festa enorme sulle banchine, e Makoto fu convocato dalla cooperativa di pesca. Sgattaiolò via dietro la prima barca in uscita all'alba."
    },
    "humanity": {
     "name": "Gentilezza nella brezza marina",
     "title": "Sempre il benvenuto",
     "text": "Le vendite furono modeste, ma all'uscita i pescatori gli regalarono pesce essiccato e le pescatrici una collana di conchiglie. \"Torna a trovarci, eh?\" — portate dalla brezza marina, furono il guadagno più bello."
    },
    "prosperity": {
     "name": "Porto d'oro",
     "title": "Il miglior imbonitore di Shiomi",
     "text": "Tutto esaurito, portafoglio gonfio... o così sembrava, finché incontrò sul molo un giovane pescatore che aveva perso le reti e si ritrovò a dargli metà dell'incasso."
    },
    "laughter": {
     "name": "Il comico del porto",
     "title": "Maestro delle risate",
     "text": "Le vendite furono così così. Ma i pescatori continuarono a ridere della sua parlantina davanti a un bicchiere — e ancora in barca la mattina dopo."
    },
    "wander": {
     "name": "Domani, profumo di mare",
     "title": "Ambulante spensierato",
     "text": "Niente grandi guadagni, niente grandi guai. Con la merce in spalla nel porto al tramonto, Makoto riparte, sospinto dall'aria di mare. \"Allora, dove mi piazzo domani?\""
    }
   },
   "yunosawa": {
    "chaos": {
     "name": "Putiferio alle Terme di Yunosawa",
     "title": "Leggendario sparaballe",
     "text": "Gli ospiti delle terme, surriscaldati dalla sua parlantina, fecero festa tutta la notte, e lui diventò l'argomento della riunione dei locandieri. Makoto sgattaiolò via protetto dal vapore."
    },
    "humanity": {
     "name": "Gentilezza nel vapore",
     "title": "Sempre il benvenuto",
     "text": "Le vendite furono modeste, ma all'uscita la cameriera della locanda gli regalò dei panini al vapore delle terme e un ospite un asciugamano. \"Torna presto\": fu il guadagno più bello."
    },
    "prosperity": {
     "name": "Terme d'oro",
     "title": "Il miglior imbonitore di Yunosawa",
     "text": "Tutto esaurito, portafoglio gonfio... finché incontrò una coppia di anziani che non riusciva a pagare la locanda e si ritrovò a dar loro metà dell'incasso."
    },
    "laughter": {
     "name": "Il comico del vapore",
     "title": "Maestro delle risate",
     "text": "Le vendite furono così così. Ma gli ospiti dicevano di essere \"scoppiati a ridere nella vasca ripensando a quella parlantina\", e il giorno dopo tornarono in yukata."
    },
    "wander": {
     "name": "Domani, oltre il vapore",
     "title": "Ambulante spensierato",
     "text": "Niente grandi guadagni, niente grandi guai. Dopo un bagno caldo, Makoto si carica la merce in spalla e sparisce nel vapore. \"Allora, dove mi piazzo domani?\""
    }
   },
   "touge": {
    "chaos": {
     "name": "Putiferio sul passo",
     "title": "Leggendario sparaballe",
     "text": "I viaggiatori presero sul serio la sua parlantina e fecero un gran baccano sulla strada del passo, e lui fu convocato all'ufficio della stazione di posta. Makoto scese dalla montagna di nascosto nella nebbia."
    },
    "humanity": {
     "name": "Gentilezza sul passo",
     "title": "Sempre il benvenuto",
     "text": "Le vendite furono modeste, ma all'uscita la padrona della casa da tè gli preparò delle polpette di riso e un camionista gli tenne un posto sul camion. \"Ripassa il passo, qualche volta\": fu il guadagno più bello."
    },
    "prosperity": {
     "name": "Locanda d'oro",
     "title": "Il miglior imbonitore del passo",
     "text": "Tutto esaurito, portafoglio gonfio... finché incontrò una vecchia venditrice ambulante che si era slogata la caviglia sul passo e si ritrovò a darle metà dell'incasso."
    },
    "laughter": {
     "name": "Il comico del passo",
     "title": "Maestro delle risate",
     "text": "Le vendite furono così così. Ma i viaggiatori dicevano di aver \"riso per tutto il passo\", e portarono la storia con sé."
    },
    "wander": {
     "name": "Domani, oltre il passo",
     "title": "Ambulante spensierato",
     "text": "Niente grandi guadagni, niente grandi guai. Dopo una tazza di tè, Makoto si carica la merce in spalla e scende dal passo al tramonto. \"Allora, dove mi piazzo domani?\""
    }
   },
   "joka": {
    "chaos": {
     "name": "Putiferio nel borgo del castello",
     "title": "Leggendario sparaballe",
     "text": "La sua parlantina diventò la chiacchiera del borgo, e i funzionari del castello vennero a ispezionare. Makoto fece fagotto prima dell'alba e lasciò il borgo in silenzio."
    },
    "humanity": {
     "name": "Gentilezza nel borgo del castello",
     "title": "Sempre il benvenuto",
     "text": "Le vendite furono modeste, ma all'uscita la ragazza della pasticceria gli regalò dei dango e il vecchio signore un ventaglio d'addio. \"Torni a trovarci\": fu il guadagno più bello."
    },
    "prosperity": {
     "name": "Borgo d'oro",
     "title": "Il miglior imbonitore di Tsurumi",
     "text": "Tutto esaurito, portafoglio gonfio... finché incontrò un vecchio artigiano sul punto di chiudere bottega e si ritrovò a dargli metà dell'incasso."
    },
    "laughter": {
     "name": "Il comico del borgo",
     "title": "Maestro delle risate",
     "text": "Le vendite furono così così. Ma la gente diceva che era \"la prima volta che qualcuno rideva così in questo borgo ingessato\", e il giorno dopo la folla tornò."
    },
    "wander": {
     "name": "Domani, il castello alle spalle",
     "title": "Ambulante spensierato",
     "text": "Niente grandi guadagni, niente grandi guai. Con un'occhiata al castello nel tramonto, Makoto si carica la merce in spalla. \"Allora, dove mi piazzo domani?\""
    }
   },
   "yukimi": {
    "chaos": {
     "name": "Putiferio al mercato mattutino",
     "title": "Leggendario sparaballe",
     "text": "La sua parlantina mandò in tilt tutto il mercato, e lui diventò l'argomento del comitato spalaneve. Makoto fece fagotto alla luce della neve e se ne andò in silenzio."
    },
    "humanity": {
     "name": "Gentilezza della terra delle nevi",
     "title": "Sempre il benvenuto",
     "text": "Le vendite furono modeste, ma all'uscita la donna del mercato gli regalò dei sottaceti e Fuyukichi un berretto fatto a mano. \"Torna quando nevica\": fu il guadagno più bello."
    },
    "prosperity": {
     "name": "Mercato d'oro",
     "title": "Il miglior imbonitore di Yukimi",
     "text": "Tutto esaurito, portafoglio gonfio... finché incontrò una famiglia il cui tetto era crollato sotto la neve e si ritrovò a darle metà dell'incasso."
    },
    "laughter": {
     "name": "Il comico del mercato",
     "title": "Maestro delle risate",
     "text": "Le vendite furono così così. Ma la gente diceva che \"la sua parlantina fa dimenticare il freddo\", e la mattina dopo si radunò di nuovo prima dell'alba."
    },
    "wander": {
     "name": "Domani, la strada innevata",
     "title": "Ambulante spensierato",
     "text": "Niente grandi guadagni, niente grandi guai. Lasciando impronte nella neve fresca, Makoto si carica la merce in spalla. \"Allora, dove mi piazzo domani?\""
    }
   },
   "monzen": {
    "chaos": {
     "name": "Putiferio nel borgo della Sala",
     "title": "Leggendario sparaballe",
     "text": "La folla traboccò davanti al portone della vecchia sala, e lui diventò l'argomento della riunione del consiglio della Sala. Makoto sgattaiolò via prima che suonasse la campana dell'alba."
    },
    "humanity": {
     "name": "Gentilezza al portone della Sala",
     "title": "Sempre il benvenuto",
     "text": "Le vendite furono modeste, ma all'uscita il Custode gli regalò un portafortuna e il piccolo Chinnen gli passò di nascosto un panino dolce. \"Torna a trovarci\": fu il guadagno più bello."
    },
    "prosperity": {
     "name": "Borgo della Sala d'oro",
     "title": "Il miglior imbonitore del portone",
     "text": "Tutto esaurito, portafoglio gonfio... finché vide una madre e un bambino in visita alla Sala senza nemmeno una moneta, e si ritrovò a dar loro metà dell'incasso."
    },
    "laughter": {
     "name": "Il comico del borgo della Sala",
     "title": "Maestro delle risate",
     "text": "Le vendite furono così così. Ma venne così tanta gente \"più per la sua parlantina che per la Sala\" che perfino il Custode sorrise di sbieco."
    },
    "wander": {
     "name": "Domani, al suono della campana",
     "title": "Ambulante spensierato",
     "text": "Niente grandi guadagni, niente grandi guai. Al rintocco della campana della sera, Makoto si carica la merce in spalla. \"Allora, dove mi piazzo domani?\""
    }
   },
   "kuroiwa": {
    "chaos": {
     "name": "Putiferio nella città mineraria",
     "title": "Leggendario sparaballe",
     "text": "I minatori si scaldarono così tanto da sventolare le buste paga per strada, e lui diventò l'argomento della riunione del sindacato. Makoto sgattaiolò via tra la folla del turno di notte."
    },
    "humanity": {
     "name": "Gentilezza in miniera",
     "title": "Sempre il benvenuto",
     "text": "Le vendite furono modeste, ma all'uscita Tome gli regalò un pranzo al sacco e Iwao un pezzo di carbone lucidato come portafortuna. \"Torna a trovarci, eh?\": fu il guadagno più bello."
    },
    "prosperity": {
     "name": "Boom del giorno di paga",
     "title": "Il miglior imbonitore di Kuroiwa",
     "text": "Tutto esaurito, portafoglio gonfio... finché incontrò la famiglia di un minatore ferito sul lavoro e si ritrovò a darle metà dell'incasso."
    },
    "laughter": {
     "name": "Il comico della miniera",
     "title": "Maestro delle risate",
     "text": "Le vendite furono così così. Ma i minatori dicevano di \"aver riso persino giù nelle gallerie\", e il giorno dopo si radunarono di nuovo a fine turno."
    },
    "wander": {
     "name": "Domani, oltre la collina di scorie",
     "title": "Ambulante spensierato",
     "text": "Niente grandi guadagni, niente grandi guai. Guardando la collina di scorie che brilla al tramonto, Makoto si carica la merce in spalla. \"Allora, dove mi piazzo domani?\""
    }
   },
   "aoba": {
    "chaos": {
     "name": "Putiferio nel quartiere studentesco",
     "title": "Leggendario sparaballe",
     "text": "Gli studenti discussero della sua parlantina tutta la notte, e lui fu convocato dalla segreteria studenti dell'università. Makoto fece fagotto prima dell'alba e scese la collina in silenzio."
    },
    "humanity": {
     "name": "Gentilezza nel quartiere studentesco",
     "title": "Sempre il benvenuto",
     "text": "Le vendite furono modeste, ma all'uscita Manabu gli regalò una poesia di ringraziamento su un foglietto di quaderno e il gestore un sacchetto di caffè in grani. \"Torna presto\": fu il guadagno più bello."
    },
    "prosperity": {
     "name": "Boom sulla collina",
     "title": "Il miglior imbonitore di Aobadai",
     "text": "Tutto esaurito, portafoglio gonfio... finché incontrò uno studente rimasto senza paghetta che non poteva pagare le tasse universitarie e si ritrovò a dargli metà dell'incasso."
    },
    "laughter": {
     "name": "Il comico del quartiere studentesco",
     "title": "Maestro delle risate",
     "text": "Le vendite furono così così. Ma gli studenti dicevano che era \"più divertente che studiare\", e il giorno dopo saltarono le lezioni per tornare."
    },
    "wander": {
     "name": "Domani, oltre la collina",
     "title": "Ambulante spensierato",
     "text": "Niente grandi guadagni, niente grandi guai. Con i canti degli studenti alle spalle, Makoto si carica la merce in spalla e scende la collina. \"Allora, dove mi piazzo domani?\""
    }
   },
   "nagi": {
    "chaos": {
     "name": "Putiferio sull'Isola di Nagi",
     "title": "Leggendario sparaballe",
     "text": "In una notte la voce della sua parlantina fece il giro dell'isola, e lui diventò l'argomento dell'assemblea isolana. Makoto saltò sul primo traghetto e se ne andò in silenzio."
    },
    "humanity": {
     "name": "Gentilezza isolana",
     "title": "Sempre il benvenuto",
     "text": "Le vendite furono modeste, ma all'uscita Nonna Kame gli regalò zucchero di canna e il capitano Kaizo gli tenne il posto migliore sul traghetto. \"Riattraversa il mare, un giorno\": fu il guadagno più bello."
    },
    "prosperity": {
     "name": "Isola d'oro",
     "title": "Il miglior imbonitore di Nagi",
     "text": "Tutto esaurito, portafoglio gonfio... finché incontrò un pescatore dell'isola con la barca distrutta dal tifone e si ritrovò a dargli metà dell'incasso."
    },
    "laughter": {
     "name": "Il comico dell'isola",
     "title": "Maestro delle risate",
     "text": "Le vendite furono così così. Ma \"tutta l'isola imita quella parlantina\", si diceva, e il giorno dopo si radunarono di nuovo al molo."
    },
    "wander": {
     "name": "Domani, il mare calmo",
     "title": "Ambulante spensierato",
     "text": "Niente grandi guadagni, niente grandi guai. Guardando il mare calmo della sera, Makoto si carica la merce in spalla e sale sul traghetto. \"Allora, dove mi piazzo domani?\""
    }
   }
  },
  "events": {
   "E01": {
    "title": "La contrattatrice",
    "product": {
     "name": "Caramelle Arcobaleno alla Menta",
     "blurb": "Cambiano colore mentre le succhi — specialità di Hiyori-cho"
    },
    "dialogue": "Caspita, che care queste caramelle. Fammi metà prezzo e ne prendo tre sacchetti.",
    "choices": {
     "A": {
      "text": "\"Metà prezzo? Sono caramelle arcobaleno! A metà prezzo ti tocca un arcobaleno con tre colori e mezzo!\"",
      "result": "La folla scoppia a ridere, e la signora apre il borsellino tra le risate: \"Tre e mezzo non mi bastano!\""
     },
     "B": {
      "text": "\"Metà no. Ma se ne prendi tre sacchetti, il quarto te lo regalo!\"",
      "result": "\"Oh, ci sai fare,\" dice, e se li prende tutti e quattro."
     },
     "C": {
      "text": "\"Con un occhio fino come il suo, non ho speranze. Venti per cento di sconto, solo per lei.\"",
      "result": "\"Un occhio fino, dice? Ohoho!\" Ora è di ottimo umore."
     }
    }
   },
   "E02": {
    "title": "Fammi vedere!",
    "product": {
     "name": "L'Apritutto",
     "blurb": "Barattoli, scatolette e altro — tutto con un solo attrezzo"
    },
    "dialogue": "Ehi, ehi, ma apre davvero tutto? Fammi vedere subito!",
    "choices": {
     "A": {
      "text": "\"Facile! Barattoli, porte del magazzino, perfino il cuore chiuso a chiave di una fanciulla — pop, si apre tutto!\"",
      "result": "\"Perfino i cuori?!\" L'urlo di Koharu richiama curiosi da tutta la via."
     },
     "B": {
      "text": "\"Vedere per credere. Signorina, mi presti quella bottiglia di gazzosa che non si apre?\"",
      "result": "Il tappo salta con uno sfrigolio e parte un piccolo applauso."
     },
     "C": {
      "text": "\"Sinceramente? Apre bene solo barattoli e scatolette...\"",
      "result": "\"Uffa, tutto qui?\" dice — e ne compra uno lo stesso."
     }
    }
   },
   "E03": {
    "title": "Si è rotto!",
    "product": {
     "name": "Ombrello sette pieghe",
     "blurb": "Nuova invenzione che si piega fino a stare in una mano"
    },
    "dialogue": "Nel bel mezzo della dimostrazione, un brutto CRAC. \"Ehi, si è spezzato! E vendi robaccia così?\"",
    "choices": {
     "A": {
      "text": "\"Che figuraccia! Si è rotto il campione. Se siete preoccupati, prendetene uno gratis.\"",
      "result": "Scuse così pulite che diverse persone ne comprano uno comunque."
     },
     "B": {
      "text": "\"Ecco a voi: 'Piegato, ma mai spezzato nello spirito!' ...Va bene, è spezzato. Qui si ride!\"",
      "result": "Un attimo di silenzio — poi tutta la folla scoppia a ridere."
     },
     "C": {
      "text": "\"Non è rotto, si è trasformato! Ammirate — la sua seconda forma!\"",
      "result": "\"La seconda forma!\" La voce corre finché la folla blocca tutta la via."
     }
    }
   },
   "E04": {
    "title": "Il rivale",
    "product": {
     "name": "Batti-spalle Pon-Pon",
     "blurb": "Più batti, più le spalle si alleggeriscono"
    },
    "dialogue": "Eh eh. Spiacente, amico. Oggi tutti i clienti vengono alla mia bancarella.",
    "choices": {
     "A": {
      "text": "\"Avvicinatevi! La sua merce vi batte sulle spalle — la mia bussa alla porta del destino!\"",
      "result": "La folla torna dalla tua parte, e Ginji incrocia le braccia con la faccia scura."
     },
     "B": {
      "text": "\"Ginji, che ne dici? Facciamo un numero in coppia.\"",
      "result": "Lo sketch improvvisato è un trionfo. Entrambe le bancarelle si riempiono."
     },
     "C": {
      "text": "\"Basta litigare per i clienti. Manderò ognuno alla bancarella che fa per lui.\"",
      "result": "Ginji sbatte le palpebre, poi sorride imbarazzato: \"Sei un tipo strano.\""
     }
    }
   },
   "E05": {
    "title": "La domanda del bambino",
    "product": {
     "name": "Gattino portafortuna",
     "blurb": "Porta fortuna... forse"
    },
    "dialogue": "Signore, questo gatto porta davvero fortuna? Quello che l'ha comprato l'anno scorso non ha vinto alla lotteria.",
    "choices": {
     "A": {
      "text": "\"L'aveva messo al contrario! Zampa destra per i soldi, sinistra per gli amici, tutte e due alzate... e ti arrendi!\"",
      "result": "La folla si sbellica, ma Kenta mette il broncio: \"Questo è barare.\""
     },
     "B": {
      "text": "\"La fortuna non la porta il gatto — te la porti tu. Questo micio fa solo il tifo per te.\"",
      "result": "\"Allora che faccia il tifo per me,\" dice Kenta, e ne compra uno con la paghetta."
     },
     "C": {
      "text": "\"Bambino sveglio! Tienilo oggi e mettilo alla prova. Se arriva la fortuna, mi paghi.\"",
      "result": "Kenta è felicissimo. La sera passa sua madre, puntuale, a pagare."
     }
    }
   },
   "E06": {
    "title": "L'artigiano testardo",
    "product": {
     "name": "Il Cacciavite a prova di artigiano",
     "blurb": "Punte di ricambio per ogni vite, grande o piccola"
    },
    "dialogue": "Risparmiami le chiacchiere. Vediamo se è roba vera — su questo vecchio orologio a muro.",
    "choices": {
     "A": {
      "text": "\"Meglio giudicarlo con le mani. Prego, lo provi quanto vuole.\"",
      "result": "Genzo gira in silenzio le viti dell'orologio, poi dice solo: \"...Niente male.\""
     },
     "B": {
      "text": "\"Con questo in mano, anche un dilettante diventa un maestro in una notte!\"",
      "result": "\"Non prendere in giro i maestri!\" Il tuono di Genzo rimbomba per tutta la via."
     },
     "C": {
      "text": "\"Con mani come le sue, signore, qualsiasi attrezzo diventa un capolavoro.\"",
      "result": "Genzo sbuffa. \"Te l'ho detto, le lusinghe non mi servono.\""
     }
    }
   },
   "E07": {
    "title": "Una ramanzina",
    "dialogue": "Makoto! Cos'è tutto questo baccano? Questa via non è il tuo palcoscenico personale!",
    "choices": {
     "A": {
      "text": "\"Scusi, mi sono lasciato prendere la mano. Lasci che l'aiuti a pulire.\"",
      "result": "Toki lo fulmina con lo sguardo per un po', poi indica l'angolo: \"...La scopa è là.\""
     },
     "B": {
      "text": "\"Ah! Farsi sgridare da lei è una delle attrazioni famose di questa via!\"",
      "result": "La folla ride, ma la ruga sulla fronte di Toki si fa solo più profonda."
     },
     "C": {
      "text": "\"Per farmi perdonare, destini una parte degli incassi di oggi alla festa d'estate.\"",
      "result": "\"...È l'unica cosa di te per cui non riesco a restare arrabbiata.\""
     }
    }
   },
   "E08": {
    "title": "La viaggiatrice smarrita",
    "product": {
     "name": "Sacchetto portafortuna del buon viaggio",
     "blurb": "Un sacchetto cucito a mano che augura buon viaggio"
    },
    "dialogue": "Mi scusi, sto cercando la vecchia sala vicino al fiume, ma mi sono persa del tutto...",
    "choices": {
     "A": {
      "text": "\"Chiudo un attimo e l'accompagno io.\"",
      "result": "Sayori fa un profondo inchino davanti al portone della sala, e Makoto, chissà perché, torna canticchiando."
     },
     "B": {
      "text": "\"Per una gita alla vecchia sala, questo sacchetto portafortuna è perfetto. Le scrivo la strada sul retro.\"",
      "result": "Sayori ridacchia e compra uno dei sacchetti."
     },
     "C": {
      "text": "\"Sempre dritto di qua! E provi le mie Caramelle del Buon Viaggio — arriverà giusto quando ne avrà finita una!\"",
      "result": "Sayori compra subito le caramelle... ma sempre dritto di là c'è un vicolo cieco."
     }
    }
   },
   "E09": {
    "title": "Acquazzone improvviso",
    "echo": "Genzo grida: \"Venite sotto la mia tettoia,\" e offre il riparo della sua bottega. Merce e clienti restano all'asciutto.",
    "product": {
     "name": "Ventagli di carta washi",
     "blurb": "Ventagli stampati a mano, perfetti per le feste d'estate"
    },
    "dialogue": "Un acquazzone improvviso inzuppa i tuoi ventagli di carta. I curiosi gridano: \"Accidenti, diluvia! Nessuno ha l'ombrello!\"",
    "choices": {
     "A": {
      "text": "\"Lasciate perdere la merce! Tutti sotto la tenda della mia bancarella!\"",
      "result": "Stretti insieme al riparo dalla pioggia, tutti cominciano a sentirsi vecchi amici."
     },
     "B": {
      "text": "\"Scusate, se la merce si bagna sono rovinato. Fatemi mettere via la roba prima!\"",
      "result": "La merce è salva e il resto si vende quando smette di piovere — ma vedere la gente scappare fradicia brucia ancora un po'."
     },
     "C": {
      "text": "\"Un ventaglio sopra la testa e via di corsa in stazione! Cento yen l'uno!\"",
      "result": "Una fila di gente corre via con i ventagli sulla testa, ridendo sotto la pioggia."
     }
    }
   },
   "E10": {
    "title": "L'ultimo cliente della giornata",
    "echo": "Kenta arriva con sua madre: \"Questo signore è proprio buono!\" Già che c'è, ne compra uno anche lei.",
    "product": {
     "name": "L'ultimo gattino portafortuna",
     "blurb": "Ne è rimasto solo uno oggi"
    },
    "dialogue": "Al tramonto, Kenta e un signore elegante allungano la mano verso l'ultimo gattino portafortuna nello stesso momento. \"Oh...\"",
    "choices": {
     "A": {
      "text": "\"È tuo, ragazzo. Paga solo quello che ti permette la paghetta.\"",
      "result": "Kenta corre via stringendo il gatto, e il signore si tocca il cappello: \"Che classe.\""
     },
     "B": {
      "text": "\"Allora facciamo un'asta! L'ultimo gattino portafortuna va al miglior offerente!\"",
      "result": "Il signore se lo aggiudica con una bella mazzetta di banconote, e Kenta torna a casa in lacrime."
     },
     "C": {
      "text": "\"Signore, gliene porto uno uguale domani. Oggi tocca al ragazzo!\"",
      "result": "Tutti e due se ne vanno contenti. Makoto si scrive la consegna sul palmo della mano per non dimenticarla."
     }
    }
   },
   "E11": {
    "title": "Visitatori riconoscenti",
    "product": {
     "name": "Sacchetto portafortuna del buon viaggio",
     "blurb": "Un sacchetto cucito a mano che augura buon viaggio"
    },
    "dialogue": "Grazie per prima. Ho parlato di lei a tutti alla vecchia sala, e volevano tutti passare a trovarla...",
    "choices": {
     "A": {
      "text": "\"Ma guarda un po'. Ho solo indicato la strada — siete troppo gentili.\"",
      "result": "I visitatori prendono un sacchetto dopo l'altro, e in poco tempo la bancarella è vuota."
     },
     "B": {
      "text": "\"Avvicinatevi, gente! Portate con voi questo sacchetto e la vostra fortuna si moltiplica per dieci!\"",
      "result": "Si vendono bene, ma a Makoto non sfugge l'espressione triste di Sayori."
     },
     "C": {
      "text": "\"Visto che siete venuti fin qui, prego — uno a testa, offre la casa.\"",
      "result": "\"Ha fatto così tanto per noi,\" dicono i visitatori, inchinandosi più e più volte mentre se ne vanno."
     }
    }
   },
   "E12": {
    "title": "Il reclamo del vicolo cieco",
    "dialogue": "Makoto, quella giovane viaggiatrice di prima è rimasta bloccata in un vicolo cieco! Ma che diavolo le hai detto?",
    "choices": {
     "A": {
      "text": "\"Oh no! La trovo subito e l'accompagno io alla vecchia sala.\"",
      "result": "Senza fiato, Makoto la raggiunge, si scusa mille volte e l'accompagna. Al ritorno, il viso di Toki si addolcisce un po'."
     },
     "B": {
      "text": "\"Mi vergogno. Volevo solo vendere e ho parlato a vanvera.\"",
      "result": "\"Basta che tu lo sappia. Non farlo mai più.\""
     },
     "C": {
      "text": "\"Be', un vicolo cieco è solo una delle piccole deviazioni della vita...\"",
      "result": "I curiosi ridono, ma Toki grida: \"Non c'è niente da ridere!\""
     }
    }
   },
   "E13": {
    "title": "Ginji dà una mano",
    "product": {
     "name": "Batti-spalle Pon-Pon",
     "blurb": "Più batti, più le spalle si alleggeriscono"
    },
    "dialogue": "Ehi amico, ho finito la merce. Ti mando i miei clienti — che ne dici di un altro giro del nostro numero in coppia?",
    "choices": {
     "A": {
      "text": "\"Non aspettavo altro! Il famoso duo di Hiyori-cho, seconda puntata!\"",
      "result": "Lo sketch dai tempi perfetti attira la folla, e gli affari vanno a gonfie vele fino alla chiusura."
     },
     "B": {
      "text": "\"Ti sono debitore. Dirò a tutti che li manda Ginji.\"",
      "result": "I clienti fanno avanti e indietro tra le due bancarelle, e Ginji ride: \"Ci diamo una mano a vicenda.\""
     },
     "C": {
      "text": "\"Ogni cliente che mi mandi adesso è mio!\"",
      "result": "Le vendite salgono, ma Ginji ti volta le spalle: \"Mordi la mano che ti nutre, eh.\""
     }
    }
   },
   "E14": {
    "title": "La vendetta di Ginji",
    "product": {
     "name": "Caramelle Arcobaleno alla Menta",
     "blurb": "Cambiano colore mentre le succhi — specialità di Hiyori-cho"
    },
    "dialogue": "Eh, prima me l'hai fatta proprio bene. Adesso vendo le stesse caramelle a metà prezzo!",
    "choices": {
     "A": {
      "text": "\"Caramelle a metà prezzo, metà dei colori! Il vero arcobaleno ce l'ho solo io!\"",
      "result": "La guerra dei prezzi diventa una gara di sfottò, e la via si riempie di curiosi."
     },
     "B": {
      "text": "\"Scusa per prima. Che ne dici se la smettiamo di litigare per i clienti?\"",
      "result": "Ginji si strofina il naso. \"...Basta che tu l'abbia capito,\" dice, e rimette il vecchio cartellino del prezzo."
     },
     "C": {
      "text": "\"Prendo le tue caramelle a metà prezzo, ci aggiungo la mia parlantina e le vendo al doppio. Affare fatto?\"",
      "result": "Ginji scoppia a ridere incredulo, e la vendetta, chissà come, diventa una vendita in società."
     }
    }
   },
   "E15": {
    "title": "La ronda dell'agente",
    "product": {
     "name": "Licenza di venditore ambulante",
     "blurb": "Regolarmente registrata... in teoria"
    },
    "dialogue": "Buonasera. Faccio solo il mio giro. Questa bancarella è regolarmente registrata?",
    "choices": {
     "A": {
      "text": "\"Sì, eccola qui. Se manca qualcosa, sistemo subito.\"",
      "result": "L'agente controlla la licenza, annuisce — \"Molto bene\" — e compra un pacchetto di caramelle."
     },
     "B": {
      "text": "\"Tutto in regola. E questo articolo è in regola anche per le sue spalle rigide, agente.\"",
      "result": "L'agente si schiarisce la voce, ma gli angoli della bocca gli tremano."
     },
     "C": {
      "text": "\"Registrata? La mia parlantina è l'unica licenza che mi serve!\"",
      "result": "\"Mostrami la licenza!\" Al latrato dell'agente, i curiosi si dileguano."
     }
    }
   },
   "E16": {
    "title": "Do solo un'occhiata",
    "product": {
     "name": "L'Apritutto",
     "blurb": "Barattoli, scatolette e altro — tutto con un solo attrezzo"
    },
    "dialogue": "Mah, sembra interessante. Però do solo un'occhiata.",
    "choices": {
     "A": {
      "text": "\"Guardare è gratis! Ma una volta che guardi, la mano apre il portafoglio da sola!\"",
      "result": "\"Da sola!\" Shinji ride — e apre davvero il portafoglio."
     },
     "B": {
      "text": "\"Guardare è gratis, ma toccando si capisce di più. Su, lo prenda in mano.\"",
      "result": "Appena ce l'ha in mano, Shinji mormora: \"Oh, però è bello.\""
     },
     "C": {
      "text": "\"Curiosi benvenuti. Se non le piace, non lo compri.\"",
      "result": "\"Va bene, non lo compro,\" dice Shinji, e se ne va senza comprare niente."
     }
    }
   },
   "E17": {
    "title": "Le storie di Nonna Ume",
    "product": {
     "name": "Ventagli di carta washi",
     "blurb": "Ventagli stampati a mano, perfetti per le feste d'estate"
    },
    "dialogue": "Sai, un tempo questa via era piena di bancarelle notturne. C'erano un sacco di imbonitori come te...",
    "choices": {
     "A": {
      "text": "\"Davvero? E poi? Con calma, la ascolto.\"",
      "result": "Dopo una lunga chiacchierata, Nonna Ume compra tre ventagli: \"Questo è per avermi ascoltata.\""
     },
     "B": {
      "text": "\"In confronto agli imbonitori dei suoi tempi, nonna, io sono solo l'antipasto.\"",
      "result": "\"Eh sì, gli imbonitori di allora...\" Il racconto prende quota, e si raduna una folla ad ascoltare."
     },
     "C": {
      "text": "\"Nonna, scommetto che all'epoca era la ragazza più bella del paese.\"",
      "result": "\"Con le lusinghe non ottieni niente,\" dice — anche se non sembra affatto dispiaciuta."
     }
    }
   },
   "E18": {
    "title": "Il bollettino di quartiere",
    "product": {
     "name": "Gattino portafortuna",
     "blurb": "Porta fortuna... forse"
    },
    "dialogue": "Ehi, vuoi che scriva della tua bancarella sul bollettino di quartiere? Cosa ci metto?",
    "choices": {
     "A": {
      "text": "\"Scrivi: 'La fortuna in persona è arrivata a Hiyori-cho. Questo gatto garantisce la vincita alla lotteria!'\"",
      "result": "La mattina dopo, i lettori assaltano la bancarella: \"Allora, quando vinciamo?\""
     },
     "B": {
      "text": "\"Che ne dici di: 'Ti serve una zampa? Spiacenti, i nostri gatti portafortuna non si affittano.'\"",
      "result": "I lettori ridacchiano alla battuta, e parecchi passano a trovarti."
     },
     "C": {
      "text": "\"Solo: 'Una piccola bancarella. Passate se vi va.' Basta e avanza.\"",
      "result": "La frase modesta piace, e i vicini arrivano alla spicciolata."
     }
    }
   },
   "E19": {
    "title": "Arcobaleno a metà",
    "product": {
     "name": "Caramelle Arcobaleno alla Menta",
     "blurb": "Cambiano colore mentre le succhi — specialità di Hiyori-cho"
    },
    "dialogue": "Ehi, tu! Le caramelle che ho comprato hanno cambiato solo tre colori!",
    "choices": {
     "A": {
      "text": "\"Mi scusi — forse l'umidità le ha sbiadite. Gliele cambio con delle nuove.\"",
      "result": "\"Be', è stato facile,\" dice Matsuko, rasserenata — e compra un altro sacchetto."
     },
     "B": {
      "text": "\"Gli altri quattro colori li mette il suo sorriso, signora.\"",
      "result": "\"Che lingua lunga,\" ride Matsuko, e già che c'è compra due sacchetti."
     },
     "C": {
      "text": "\"Se non vede sette colori, avrà il cuore annuvolato!\"",
      "result": "\"A chi hai detto cuore annuvolato?!\" La voce di Matsuko rimbomba per tutta la via."
     }
    }
   },
   "E20": {
    "title": "Una fila di bambini",
    "product": {
     "name": "Caramelle Arcobaleno alla Menta",
     "blurb": "Cambiano colore mentre le succhi — specialità di Hiyori-cho"
    },
    "dialogue": "Signore, ho portato i miei amici! Facci assaggiare una caramella!",
    "choices": {
     "A": {
      "text": "\"E va bene, una caramella a testa — forza!\"",
      "result": "Attirati dalle grida dei bambini, i genitori comprano caramelle una dopo l'altra."
     },
     "B": {
      "text": "\"L'assaggio a chi risolve il mio indovinello! Quale caramella cambia colore mentre la succhi?\"",
      "result": "\"Le Caramelle Arcobaleno alla Menta!\" rispondono in coro i bambini, e perfino gli adulti si fermano a guardare."
     },
     "C": {
      "text": "\"Succhiane una e domani prendi il massimo nel compito in classe, garantito!\"",
      "result": "I bambini comprano felici, ma Makoto ha la sensazione che più tardi i genitori verranno a lamentarsi."
     }
    }
   },
   "E21": {
    "title": "L'articolo sbagliato",
    "product": {
     "name": "Batti-spalle Pon-Pon",
     "blurb": "Più batti, più le spalle si alleggeriscono"
    },
    "dialogue": "Un curioso grida: \"Ehi amico, a quel cliente hai dato un grattaschiena, non un batti-spalle!\"",
    "choices": {
     "A": {
      "text": "\"Oh no! Gli corro dietro e glielo cambio!\"",
      "result": "Makoto lo raggiunge in fondo alla via e fa il cambio. \"Scusi il disturbo,\" ride il cliente."
     },
     "B": {
      "text": "\"Batti le spalle col grattaschiena ed è un batti-spalle; gratti la schiena col batti-spalle ed è un grattaschiena. Giusti tutti e due!\"",
      "result": "I curiosi si sbellicano per una logica che non ha alcun senso."
     },
     "C": {
      "text": "\"Chiedo scusa. La prossima volta che quel cliente passa, gli do tutti e due.\"",
      "result": "\"Questo sì che è un vero commerciante!\" grida qualcuno tra la folla."
     }
    }
   },
   "E22": {
    "title": "Il favore di Genzo",
    "product": {
     "name": "Il Cacciavite a prova di artigiano",
     "blurb": "Punte di ricambio per ogni vite, grande o piccola"
    },
    "dialogue": "...Vorrei fare un regalo di compleanno a mio nipote. Hai qualcosa degno del nipote di un artigiano?",
    "choices": {
     "A": {
      "text": "\"Sinceramente, non so se la mia merce è all'altezza. Scegliamo insieme.\"",
      "result": "Guardano tutto insieme, e Genzo prende un piccolo cacciavite: \"Questo.\""
     },
     "B": {
      "text": "\"Dica a suo nipote che questo attrezzo si chiama 'Apprendista del Nonno N. 1'.\"",
      "result": "Genzo scoppia a ridere — \"Questa è buona\" — e ne compra due."
     },
     "C": {
      "text": "\"Suo nipote diventerà un maestro qualunque attrezzo gli regali.\"",
      "result": "\"Risparmiami le lusinghe.\" Genzo si acciglia e se ne va senza comprare."
     }
    }
   },
   "E23": {
    "title": "Preparativi per la festa",
    "dialogue": "Makoto, scusa se te lo chiedo, ma ci mancano braccia per montare la torre della festa. E la tua bancarella?",
    "choices": {
     "A": {
      "text": "\"Chiudo e vengo ad aiutare! Lasciate a me i pesi.\"",
      "result": "Dopo un pomeriggio di lavoro e sudore, Toki ti porge una gazzosa ghiacciata."
     },
     "B": {
      "text": "\"Vi aiuto — e già che ci sono faccio un'imbonitura dalla cima della torre!\"",
      "result": "L'imbonitura dalla torre è un successo, anche se il lavoro resta un po' indietro."
     },
     "C": {
      "text": "\"Con lei al comando, non serviranno altre braccia!\"",
      "result": "\"Tutto chiacchiere, come al solito.\" Toki sospira e va a cercare qualcun altro."
     }
    }
   },
   "E24": {
    "title": "Il grande ordine",
    "product": {
     "name": "Ventagli di carta washi",
     "blurb": "Ventagli stampati a mano, perfetti per le feste d'estate"
    },
    "dialogue": "L'associazione di quartiere vuole cento ventagli per la danza d'estate. Ci farai uno sconto per quantità, naturalmente?",
    "choices": {
     "A": {
      "text": "\"Per cento ventagli, stampo il nome dell'associazione su ognuno.\"",
      "result": "\"Che pensiero gentile!\" Matsuko lascia un acconto, felicissima."
     },
     "B": {
      "text": "\"Non posso dire di no all'occhio più fino del quartiere. Trenta per cento di sconto!\"",
      "result": "\"Tu sì che capisci,\" dice Matsuko, timbrando l'ordine di ottimo umore."
     },
     "C": {
      "text": "\"Perché fermarsi a cento? Prendetene duecento e siete a posto anche per l'anno prossimo — questo sì che è stile!\"",
      "result": "\"Non montarti la testa,\" sbuffa Matsuko, e riduce l'ordine a ottanta."
     }
    }
   },
   "E25": {
    "title": "La bambina smarrita",
    "dialogue": "Al tramonto, una bambina piange davanti alla bancarella. I curiosi: \"Sembra che si sia persa. Qualcuno la conosce?\"",
    "choices": {
     "A": {
      "text": "\"Lasciamo stare la bancarella — cerchiamo tutti i suoi genitori! Ora va tutto bene, piccola.\"",
      "result": "Tutta la via chiama a gran voce, e sua madre accorre, inchinandosi più e più volte."
     },
     "B": {
      "text": "\"Tieni, succhia questa caramella. Quando avrà cambiato colore tre volte, la tua mamma sarà qui.\"",
      "result": "Mentre è tutta presa a guardare i colori cambiare, sua madre arriva davvero."
     },
     "C": {
      "text": "\"Si cercano i genitori della bambina smarrita — avvicinatevi! E già che ci siete, prendete un ricordino!\"",
      "result": "L'annuncio trova i genitori, ma qualcuno fischia: \"Non usare una bambina persa per fare affari!\""
     }
    }
   },
   "E26": {
    "title": "La gara di imbonitori",
    "product": {
     "name": "Caramelle Arcobaleno alla Menta",
     "blurb": "Cambiano colore mentre le succhi — specialità di Hiyori-cho"
    },
    "dialogue": "Stasera c'è la gara di imbonitori della via. Possono partecipare anche i forestieri. Ti iscrivi?",
    "choices": {
     "A": {
      "text": "\"Ci sto! Ammirate la più grande imbonitura di tutto il Giappone!\"",
      "result": "L'imbonitura esagerata fa alzare in piedi il pubblico. Niente trofeo, ma le caramelle vanno a ruba."
     },
     "B": {
      "text": "\"Un ambulante di passaggio, qui per regalare a Hiyori-cho un'imbonitura!\"",
      "result": "Un'imbonitura intessuta di specialità locali strappa grandi risate — e un premio speciale."
     },
     "C": {
      "text": "\"Stasera mi siedo tra il pubblico e imparo dalle imboniture di tutti.\"",
      "result": "\"Che modestia,\" ride Toki, e i concorrenti ordinano caramelle alla bancarella."
     }
    }
   },
   "S01": {
    "title": "Si festeggia la grande pesca",
    "product": {
     "name": "Gattino portafortuna",
     "blurb": "Porta fortuna... forse"
    },
    "dialogue": "Pesca enorme oggi! Forza, amico, facci un'imbonitura degna della festa!",
    "choices": {
     "A": {
      "text": "\"Il gattino portafortuna che chiama la pesca! Domani le vostre reti scoppieranno di pesci!\"",
      "result": "I pescatori ridono a crepapelle e comprano un gattino portafortuna per ogni barca."
     },
     "B": {
      "text": "\"Ecco il nostro capo — l'uomo più uomo del mare!\"",
      "result": "\"Risparmiamelo. Le parole sono come il pesce — conta la freschezza,\" ride il capo."
     },
     "C": {
      "text": "\"Lasciate che vi aiuti a rammendare le reti. L'imbonitura può aspettare.\"",
      "result": "Finito il rammendo, i pescatori ti danno pesce essiccato — \"Grazie\" — e comprano anche un po' di merce."
     }
    }
   },
   "S02": {
    "title": "La richiesta della pescatrice",
    "product": {
     "name": "Ventagli di carta washi",
     "blurb": "Ventagli stampati a mano, perfetti per le feste d'estate"
    },
    "dialogue": "Hai qualcosa che possa diventare un bel ricordo d'estate per i bambini di questa spiaggia?",
    "choices": {
     "A": {
      "text": "\"Niente di speciale, ma questi ventagli sono proprio della misura giusta per le manine.\"",
      "result": "Minami compra un ventaglio per ogni bambino, e la spiaggia fiorisce di ventagli."
     },
     "B": {
      "text": "\"Butta questa caramella in mare e diventa un pesce arcobaleno... no, non è vero. Ma ai bambini piace.\"",
      "result": "\"Non è vero?\" Minami scoppia a ridere e ne compra un sacchetto grande."
     },
     "C": {
      "text": "\"Soffia in questo fischietto e arriveranno i delfini!\"",
      "result": "I bambini fischiano tutto il giorno, e la spiaggia diventa un manicomio."
     }
    }
   },
   "S03": {
    "title": "Allerta tempesta",
    "dialogue": "Ehi, oggi pomeriggio arriva una tempesta! Dobbiamo mettere al sicuro il carico sulle banchine!",
    "choices": {
     "A": {
      "text": "\"Chiudo e vengo ad aiutare!\"",
      "result": "Proprio mentre viene spostata l'ultima cassa, inizia a piovere. Ora i pescatori guardano Makoto con altri occhi."
     },
     "B": {
      "text": "\"Prima che arrivi la tempesta — svendita a prezzi tutt'altro che burrascosi!\"",
      "result": "I clienti dell'ultimo minuto svuotano la bancarella, ma Makoto non partecipa ai lavori."
     },
     "C": {
      "text": "\"Scusate, prima devo proteggere la mia merce.\"",
      "result": "La merce è salva, ma Makoto non riesce mai a entrare davvero nel giro dei pescatori."
     }
    }
   },
   "S04": {
    "title": "Fuochi d'artificio in spiaggia",
    "product": {
     "name": "Caramelle Arcobaleno alla Menta",
     "blurb": "Cambiano colore mentre le succhi — specialità di Hiyori-cho"
    },
    "dialogue": "Stasera facciamo dei piccoli fuochi d'artificio in spiaggia. Monti la tua bancarella?",
    "choices": {
     "A": {
      "text": "\"Tra un fuoco e l'altro, lancio un'imbonitura tutta mia!\"",
      "result": "Fuochi e parlantina si alternano, tutta la spiaggia applaude, e si vende fino all'ultimo articolo."
     },
     "B": {
      "text": "\"Invece di vendere, distribuiamo stelline scintillanti ai bambini.\"",
      "result": "Makoto non dimenticherà mai i visi dei bambini illuminati da quelle piccole scintille."
     },
     "C": {
      "text": "\"Il fuoco d'artificio più grande di questo porto? La mia imbonitura!\"",
      "result": "C'è così tanta animazione che le barche di curiosi affollano la riva, e i pescatori sgridano tutti."
     }
    }
   },
   "Y01": {
    "title": "Il giovane locandiere",
    "product": {
     "name": "Caramelle Arcobaleno alla Menta",
     "blurb": "Cambiano colore mentre le succhi — specialità di Hiyori-cho"
    },
    "dialogue": "Hai dei souvenir divertenti per gli ospiti della mia locanda? Se vendono, li metto alla reception.",
    "choices": {
     "A": {
      "text": "\"Scelto dal giovane padrone della migliore locanda di Yunosawa? Che onore.\"",
      "result": "Il giovane padrone si gonfia d'orgoglio e allinea la merce alla reception."
     },
     "B": {
      "text": "\"Che ne dice di caramelle arcobaleno in edizione limitata Yunosawa, che cambiano colore nel vapore?\"",
      "result": "La parola \"limitata\" fa centro, e gli ospiti della locanda le fanno sparire."
     },
     "C": {
      "text": "\"Sinceramente, niente batte i panini al vapore di qui.\"",
      "result": "\"Be', così non mi aiuti granché,\" dice il giovane padrone, sgonfiato."
     }
    }
   },
   "Y02": {
    "title": "La domanda dell'ospite delle terme",
    "product": {
     "name": "Batti-spalle Pon-Pon",
     "blurb": "Più batti, più le spalle si alleggeriscono"
    },
    "dialogue": "Ho la schiena a pezzi. Hai qualcosa che possa darmi un po' di sollievo?",
    "choices": {
     "A": {
      "text": "\"Niente che la guarisca. Ma questo batti-spalle potrebbe aiutare un pochino.\"",
      "result": "\"Mi piace la tua sincerità,\" sorride Shigezo, e ne compra due."
     },
     "B": {
      "text": "\"Con questo batti-spalle, la sua schiena tornerà a vent'anni in un attimo!\"",
      "result": "Shigezo si acciglia. \"Meglio delle terme? È una bella pretesa,\" dice, scuotendo la testa."
     },
     "C": {
      "text": "\"Mi lasci portare i suoi bagagli fino alla locanda.\"",
      "result": "Alla locanda, Shigezo compra tre souvenir: \"Per il disturbo.\""
     }
    }
   },
   "Y03": {
    "title": "Imbonitura dal pediluvio",
    "product": {
     "name": "L'Apritutto",
     "blurb": "Barattoli, scatolette e altro — tutto con un solo attrezzo"
    },
    "dialogue": "I curiosi: \"Ehi amico, facci un'imbonitura mentre tieni i piedi a mollo!\"",
    "choices": {
     "A": {
      "text": "\"L'acqua è alla temperatura giusta, e anche la mia parlantina!\"",
      "result": "La gente del pediluvio ride e compra qualcosa ogni volta che esce dall'acqua."
     },
     "B": {
      "text": "\"Mettete i piedi in questo pediluvio e la fortuna della mia merce raddoppia!\"",
      "result": "La gente si riversa nel pediluvio, e la locanda si lamenta della ressa."
     },
     "C": {
      "text": "\"Il pediluvio è fatto per rilassarsi. Gli affari possono aspettare — oggi mi godo l'acqua.\"",
      "result": "Chiacchierando nell'acqua calda, i clienti cominciano ad avvicinarsi da soli."
     }
    }
   },
   "Y04": {
    "title": "Lo spettacolo al banchetto",
    "dialogue": "Vorrei che ti esibissi al banchetto di stasera. Un'imbonitura — ti pago bene.",
    "choices": {
     "A": {
      "text": "\"Con l'imbonitura più grande del paese, metterò sottosopra questa sala dei banchetti!\"",
      "result": "La sala va in delirio. Un vassoio si rovescia, ma a nessuno importa."
     },
     "B": {
      "text": "\"Invitato al banchetto della sua locanda — un ambulante non potrebbe chiedere di più.\"",
      "result": "Il giovane padrone, di ottimo umore, lascia una mancia generosa."
     },
     "C": {
      "text": "\"Non serve pagarmi. Consideratelo un grazie a tutti quelli della locanda.\"",
      "result": "Il personale è così commosso dallo spettacolo gratuito che la mattina dopo una piccola folla si mette in fila per salutare Makoto."
     }
    }
   },
   "S05": {
    "title": "Un posto al mercato mattutino",
    "product": {
     "name": "Caramelle Arcobaleno alla Menta",
     "blurb": "Cambiano colore mentre le succhi — specialità di Hiyori-cho"
    },
    "dialogue": "I curiosi: \"Il mercato mattutino è già cominciato! Dove ti piazzi, amico?\"",
    "choices": {
     "A": {
      "text": "\"Proprio accanto al pescivendolo — con prezzi così bassi che restano a bocca aperta perfino i pesci!\"",
      "result": "Ride perfino il pescivendolo, e i clienti fanno avanti e indietro tra le due bancarelle."
     },
     "B": {
      "text": "\"In fondo va benissimo. Mi metto dove non do fastidio a nessuno.\"",
      "result": "La scelta modesta fa una buona impressione, e la gente del mercato passa a curiosare."
     },
     "C": {
      "text": "\"Il posto migliore, proprio in mezzo al mercato, è mio!\"",
      "result": "Scoppia una lite per il posto, e l'organizzatore del mercato convoca Makoto."
     }
    }
   },
   "Y05": {
    "title": "Souvenir dopo il bagno",
    "product": {
     "name": "Ventagli di carta washi",
     "blurb": "Ventagli stampati a mano, perfetti per le feste d'estate"
    },
    "dialogue": "I curiosi: \"Dopo il bagno ci sentiamo benissimo. Facci vedere qualcosa di divertente!\"",
    "choices": {
     "A": {
      "text": "\"Appena usciti dal bagno? Provate questa caramella — vi scalda come un altro bagno caldo!\"",
      "result": "Gli ospiti in yukata comprano caramelle ridendo a crepapelle."
     },
     "B": {
      "text": "\"Fatevi aria prima di prendere freddo... aspetta, così prendete freddo!\"",
      "result": "Il numero comico in solitaria fa sbellicare gli ospiti delle terme, e i ventagli si vendono."
     },
     "C": {
      "text": "\"Attenti a dove mettete i piedi. Vi faccio luce con una lanterna fino alla locanda.\"",
      "result": "Dopo che Makoto li ha accompagnati con la lanterna, la mattina dopo tutti gli ospiti passano alla bancarella."
     }
    }
   },
   "T01": {
    "title": "Una pausa sul passo",
    "product": {
     "name": "Caramelle di menta di montagna",
     "blurb": "Una caramella e anche la salita sembra fresca"
    },
    "dialogue": "Chi attraversa il passo arriva sfinito. Hai qualcosa per tirarli su?",
    "choices": {
     "A": {
      "text": "\"Prima la aiuto a portare il tè, signora. Le caramelle possono aspettare.\"",
      "result": "Servito il tè, i viaggiatori chiedono \"le caramelle di quel giovanotto\"."
     },
     "B": {
      "text": "\"Caramelle alla menta. Non dico che curino la stanchezza, ma rinfrescano.\"",
      "result": "\"Che onestà,\" ride Oshin, e mette le caramelle sullo scaffale della casa da tè."
     },
     "C": {
      "text": "\"Succhiatene una e volerete oltre il passo!\"",
      "result": "Un viaggiatore che non è riuscito a volare torna a lamentarsi, e la casa da tè va in subbuglio."
     }
    }
   },
   "T02": {
    "title": "Sul cassone del camion",
    "product": {
     "name": "Radio a manovella",
     "blurb": "Niente pile — funziona anche sul passo"
    },
    "dialogue": "Ehi, la strada del passo è una noia mortale. Vendimi qualcosa di vivace!",
    "choices": {
     "A": {
      "text": "\"In cima al passo, questa radio prende le stazioni straniere!\"",
      "result": "Genta ne compra una tutto contento e riparte sparandola a tutto volume dal cassone."
     },
     "B": {
      "text": "\"Con una radio, anche una noiosa strada di montagna diventa un teatro comico.\"",
      "result": "\"Un teatro comico, eh? Mi piace!\" Genta ne compra anche per i suoi amici."
     },
     "C": {
      "text": "\"Il Re del Passo! Guardate che guida!\"",
      "result": "\"Con le lusinghe non ti do un passaggio,\" alza le spalle Genta."
     }
    }
   },
   "T03": {
    "title": "Al riparo dalla pioggia",
    "product": {
     "name": "Ombrello di carta oleata",
     "blurb": "Affidabile negli acquazzoni improvvisi"
    },
    "dialogue": "Oh mamma, all'improvviso diluvia! I viaggiatori si inzupperanno!",
    "choices": {
     "A": {
      "text": "\"Gli ombrelli li pagate dopo. Tutti sotto la tettoia!\"",
      "result": "Quando smette di piovere, i viaggiatori lo ringraziano uno dopo l'altro, e Oshin gli offre il tè."
     },
     "B": {
      "text": "\"Un ombrello di carta su un passo sotto la pioggia — sembra un quadro.\"",
      "result": "Sentendosi dire che sembrano in un dipinto, i viaggiatori comprano ombrelli uno dopo l'altro."
     },
     "C": {
      "text": "\"Questo ombrello tiene lontani perfino i fulmini!\"",
      "result": "Proprio in quel momento scoppia un tuono vero, e i viaggiatori mollano gli ombrelli e scappano."
     }
    }
   },
   "T04": {
    "title": "Il trasportatore del passo",
    "product": {
     "name": "Bussola tascabile",
     "blurb": "Trova il nord anche se ti perdi sul passo"
    },
    "dialogue": "Amico, stanotte devo passare il passo con il carico. Che ne dici di un ultimo grande affare?",
    "choices": {
     "A": {
      "text": "\"Con questa bussola, guiderai sul passo di notte come fosse mezzogiorno!\"",
      "result": "Genta raduna i suoi amici camionisti, e comprano una scatola intera."
     },
     "B": {
      "text": "\"Quando ti perdi, guarda a nord. La vita e le strade di montagna si somigliano.\"",
      "result": "\"Ben detto!\" Genta si dà una pacca sul ginocchio e sparge la voce."
     },
     "C": {
      "text": "\"Di notte il passo è pericoloso. Meglio aspettare il mattino che fidarsi di una bussola.\"",
      "result": "Genta rimanda controvoglia, e la mattina dopo compra due bussole per ringraziare."
     }
    }
   },
   "T05": {
    "title": "I curiosi della casa da tè",
    "product": {
     "name": "Campanella a vento",
     "blurb": "Tintinna splendidamente nella brezza di montagna"
    },
    "dialogue": "I curiosi: \"Quassù il vento è freddo. Facci ridere, amico!\"",
    "choices": {
     "A": {
      "text": "\"Una campanella che suona col vento del passo — portatevela a casa e starete freschi tutta l'estate!\"",
      "result": "La folla scoppia a ridere, e le campanelle si vendono come souvenir."
     },
     "B": {
      "text": "\"Avete attraversato tutti il passo? Che gambe forti avete!\"",
      "result": "I viaggiatori lodati sorridono timidi e comprano una campanella per strada."
     },
     "C": {
      "text": "\"Quando questa campanella suona, appare un tengu!\"",
      "result": "I bambini scoppiano in lacrime, e la padrona della casa da tè lo sgrida."
     }
    }
   },
   "J01": {
    "title": "La passeggiata dell'anziano",
    "product": {
     "name": "Pennello raffinato",
     "blurb": "Un pennello di qualità che scrive con scorrevolezza"
    },
    "dialogue": "Tu. Se vendi in questo borgo, confido che tu abbia un'imbonitura come si deve?",
    "choices": {
     "A": {
      "text": "\"Un pennello che vorrei mostrare a un intenditore come lei, signore.\"",
      "result": "L'anziano annuisce soddisfatto e compra tre pennelli."
     },
     "B": {
      "text": "\"È buono, ma niente di speciale. Però garantisco per come scrive.\"",
      "result": "\"Onesto. Bene,\" dice l'anziano, lo prova e ne compra uno."
     },
     "C": {
      "text": "\"Scrivete con questo e la calligrafia migliora da sola... be', non proprio.\"",
      "result": "\"Che leggerezza,\" si acciglia l'anziano, e ridacchiano solo i curiosi."
     }
    }
   },
   "J02": {
    "title": "La ragazza della pasticceria",
    "product": {
     "name": "Stampo per dango",
     "blurb": "Fai i dango del borgo del castello a casa"
    },
    "dialogue": "I nostri dango ultimamente non si vendono. Hai qualche buona idea?",
    "choices": {
     "A": {
      "text": "\"Tre dango per spiedino. Chi viene in tre, uno spiedino gratis?\"",
      "result": "Chiyo batte le mani dalla gioia e appende un cartello nuovo. Per ringraziare compra uno stampo."
     },
     "B": {
      "text": "\"Oggi vendiamo i tuoi dango anche alla mia bancarella.\"",
      "result": "Con la bancarella e la pasticceria fianco a fianco, vendono bene tutte e due."
     },
     "C": {
      "text": "\"I dango fatti con questo stampo li ha mangiati il signore del castello in persona!\"",
      "result": "\"È una bugia, vero?\" Chiyo la smaschera subito, e le voci si spargono per il borgo."
     }
    }
   },
   "J03": {
    "title": "La cerimonia del tè al castello",
    "product": {
     "name": "Frustino da tè",
     "blurb": "Per esercitarsi nella cerimonia del tè"
    },
    "dialogue": "Stasera al castello c'è una cerimonia del tè. Vediamo se la tua merce supera l'occhio di un maestro del tè?",
    "choices": {
     "A": {
      "text": "\"Non so dire se lo supererà. Ma ognuno è fatto a mano.\"",
      "result": "L'anziano racconta la storia alla cerimonia, e i maestri del tè vengono a cercare frustini."
     },
     "B": {
      "text": "\"Se superano il suo occhio, signore, supereranno quello di chiunque.\"",
      "result": "Compiaciuto, l'anziano ne compra una partita da regalare alla cerimonia."
     },
     "C": {
      "text": "\"Montate un po' di schiuma e anche la conversazione monta!\"",
      "result": "\"Non prendere alla leggera la cerimonia del tè!\" tuona l'anziano."
     }
    }
   },
   "J04": {
    "title": "La festa notturna del borgo",
    "product": {
     "name": "Lanterne di carta",
     "blurb": "Lanterne fatte a mano per la festa notturna"
    },
    "dialogue": "Stasera c'è la festa notturna del borgo del castello. Facciamo squadra per un ultimo sforzo?",
    "choices": {
     "A": {
      "text": "\"Dango in una mano, lanterna nell'altra... dovrete mangiare con la bocca e basta!\"",
      "result": "Chiyo scoppia a ridere, e il loro numero in coppia attira la folla della festa."
     },
     "B": {
      "text": "\"Luce per le strade buie. Lanterne gratis per gli anziani.\"",
      "result": "Sulla strada illuminata, Chiyo sorride: \"Sei una brava persona.\""
     },
     "C": {
      "text": "\"Questa lanterna era appesa nel mastio del castello!\"",
      "result": "Un funzionario del castello viene a controllare, e la festa piomba per un po' nel caos."
     }
    }
   },
   "J05": {
    "title": "I curiosi del borgo del castello",
    "product": {
     "name": "Bambola kokeshi",
     "blurb": "Semplici bambole di legno intagliate da artigiani locali"
    },
    "dialogue": "I curiosi: \"La gente del borgo ha l'occhio esigente. Allora, come pensi di vendere?\"",
    "choices": {
     "A": {
      "text": "\"Ogni kokeshi è intagliata a mano. Non ci sono due visi uguali.\"",
      "result": "La folla confronta i visi, e ognuno compra la sua preferita."
     },
     "B": {
      "text": "\"Queste bambole sono identiche a voi — facce da intenditori!\"",
      "result": "Scoppiano le risate — \"Questa è uguale a mia nonna!\" — e vanno a ruba."
     },
     "C": {
      "text": "\"I clienti del borgo del castello hanno un gusto così raffinato!\"",
      "result": "\"Tu sì che capisci,\" dice la folla, compiaciuta, e compra."
     }
    }
   },
   "W01": {
    "title": "Mercato prima dell'alba",
    "product": {
     "name": "Guanti di lana",
     "blurb": "Per scrollarsi di dosso il freddo del mercato"
    },
    "dialogue": "Una bancarella in una mattina gelida come questa? Hai fegato. Cosa vendi?",
    "choices": {
     "A": {
      "text": "\"Guanti di lana. Il lavoro a maglia è grezzo, ma il calore è vero.\"",
      "result": "Fumi li indossa — \"È vero\" — e li consiglia agli altri venditori."
     },
     "B": {
      "text": "\"Mettete questi e il freddo non vi torcerà un dito!\"",
      "result": "\"Bella questa!\" ride Fumi, e sparge la voce per tutto il mercato."
     },
     "C": {
      "text": "\"Signora, il suo sorriso è splendido anche con questo freddo!\"",
      "result": "\"Si gela, ma la tua lingua è bella calda,\" sbuffa Fumi."
     }
    }
   },
   "W02": {
    "title": "Regali per casa",
    "product": {
     "name": "Sacchettini regalo",
     "blurb": "Doni per la famiglia che ti aspetta a casa"
    },
    "dialogue": "Torno al mio paese dopo tanto tempo. Vorrei dei regali per la mia famiglia...",
    "choices": {
     "A": {
      "text": "\"Raccontami della tua famiglia. Scegliamo qualcosa per ognuno.\"",
      "result": "Fuyukichi sceglie pensando a ogni viso e se ne va felice."
     },
     "B": {
      "text": "\"Regali da un figlio che ha lavorato sodo in città? Gli piacerà qualunque cosa.\"",
      "result": "Arrossendo, Fuyukichi riempie i sacchettini regalo."
     },
     "C": {
      "text": "\"In città va di moda questo! Al paese potrai fare bella figura!\"",
      "result": "\"In città mi hanno fregato con discorsi così...\" sospira Fuyukichi."
     }
    }
   },
   "W03": {
    "title": "Mattina di bufera",
    "product": {
     "name": "Sciarpe di lana",
     "blurb": "Indispensabili in una mattina di neve"
    },
    "dialogue": "Oh no, arriva una bufera di neve! La merce del mercato finirà sepolta!",
    "choices": {
     "A": {
      "text": "\"Lasciamo stare le sciarpe! Mettiamo la merce di tutti sotto la tettoia!\"",
      "result": "Quando la bufera finisce, tutto il mercato viene a ringraziarlo, e si vendono anche le sciarpe."
     },
     "B": {
      "text": "\"Giorno di bufera, giorno di sciarpa! Proteggi il collo, proteggi gli affari!\"",
      "result": "\"Che parlantina,\" ride Fumi, mentre i clienti congelati chiedono sciarpe."
     },
     "C": {
      "text": "\"Con questa bufera niente affari. Oggi chiudo.\"",
      "result": "\"Saggio,\" annuisce Fumi — ma le vendite sono quasi zero."
     }
    }
   },
   "W04": {
    "title": "Festa per ammirare la neve",
    "product": {
     "name": "Candele per la neve",
     "blurb": "Candele spesse per illuminare le notti di neve"
    },
    "dialogue": "Stasera c'è la festa del villaggio per ammirare la neve. Vieni a vendere qualcosa con me?",
    "choices": {
     "A": {
      "text": "\"La festa è per il tuo ritorno a casa. Se lo consiglia l'ospite d'onore, comprano tutti.\"",
      "result": "Arrossendo, Fuyukichi consiglia le candele, e ogni casa del villaggio si illumina."
     },
     "B": {
      "text": "\"Ti aiuto a preparare la festa. Le vendite possono aspettare.\"",
      "result": "Finiti i preparativi, gli abitanti comprano tutte le candele per ringraziare."
     },
     "C": {
      "text": "\"Questa candela fa arrivare la primavera in una sola notte!\"",
      "result": "La primavera non arriva — solo cera sciolta. Fuyukichi ha il cuore spezzato."
     }
    }
   },
   "W05": {
    "title": "I curiosi del mercato mattutino",
    "product": {
     "name": "Incarti per patate dolci",
     "blurb": "Più caldi della carta di giornale"
    },
    "dialogue": "I curiosi: \"Fa così freddo che i portafogli si sono congelati. Scongelali!\"",
    "choices": {
     "A": {
      "text": "\"Portafogli congelati? Scaldiamoli con le patate dolci arrosto!\"",
      "result": "Il vapore richiama la folla, e i portafogli si sciolgono."
     },
     "B": {
      "text": "\"Incartateci dentro qualsiasi cosa e perfino la neve diventa una patata dolce!\"",
      "result": "I bambini che hanno incartato la neve scoppiano a piangere, e il mercato va in subbuglio."
     },
     "C": {
      "text": "\"È solo carta da incarto, ma è doppia e tiene il cibo caldo.\"",
      "result": "Le donne del mercato dicono \"Che comodo\" e ne comprano a pacchi."
     }
    }
   },
   "M01": {
    "title": "La commissione dell'apprendista",
    "product": {
     "name": "Bambola a carica",
     "blurb": "Una bambolina che cammina grazie a una molla"
    },
    "dialogue": "Sto facendo una commissione per il Custode, ma... posso dare un'occhiatina a quella bambola?",
    "choices": {
     "A": {
      "text": "\"Questa bambola si ferma quando ripeti le lezioni ad alta voce. Non è abbastanza allenata, capisci.\"",
      "result": "Chinnen ride a crepapelle e spende la paghetta in bambole per i suoi amici."
     },
     "B": {
      "text": "\"Di notte, questa bambola gira per tutta la sala grande!\"",
      "result": "Chinnen ne compra una tutto contento — e viene sgridato per averla caricata nella sala a mezzanotte."
     },
     "C": {
      "text": "\"Che giovane apprendista volenteroso!\"",
      "result": "\"Con le lusinghe le faccende non diventano più corte,\" sbuffa Chinnen."
     }
    }
   },
   "M02": {
    "title": "La richiesta del Custode",
    "product": {
     "name": "Braccialetto di perline di legno",
     "blurb": "Perline semplici, piacevoli da tenere in mano"
    },
    "dialogue": "Se commerci davanti al nostro portone, bada a non offendere i visitatori.",
    "choices": {
     "A": {
      "text": "\"Capito. Esporrò anche prezzi chiari.\"",
      "result": "Il Custode sorride e consiglia la bancarella ai visitatori."
     },
     "B": {
      "text": "\"Lasci che l'aiuti a spazzare il cortile della sala.\"",
      "result": "Dopo aver spazzato, il Custode compra dieci braccialetti per la bottega della sala."
     },
     "C": {
      "text": "\"Tenete in mano questo braccialetto e ogni desiderio si avvera!\"",
      "result": "\"Una bugia di comodo, tirata troppo, resta una bugia,\" lo riprende gentilmente il Custode."
     }
    }
   },
   "M03": {
    "title": "Smarrito alla fiera",
    "product": {
     "name": "Palloncini di carta",
     "blurb": "Un giocattolo d'altri tempi da gonfiare"
    },
    "dialogue": "Oh no! Un bambino si è perso alla fiera! Piange e non si muove!",
    "choices": {
     "A": {
      "text": "\"Dategli un palloncino per calmarlo. Cerchiamo insieme i genitori.\"",
      "result": "Quando spuntano i genitori, Chinnen è raggiante: \"Signore, sei stato grande!\""
     },
     "B": {
      "text": "\"Segui il palloncino — i genitori sono dove vola! ...Forse.\"",
      "result": "Il bambino si mette a ridere, i genitori accorrono sentendolo, e i curiosi comprano palloncini."
     },
     "C": {
      "text": "\"Con questo palloncino in mano non ti perderai mai!\"",
      "result": "I bambini della fiera prendono d'assalto i palloncini, e nuovi bambini smarriti spuntano ovunque."
     }
    }
   },
   "M04": {
    "title": "La notte della grande fiera",
    "product": {
     "name": "Campanellini",
     "blurb": "Campanellini dal suono limpido per portafortuna"
    },
    "dialogue": "Stasera c'è la grande fiera della Sala di Komyo. Fa' che i tuoi affari finiscano in modo degno.",
    "choices": {
     "A": {
      "text": "\"Sono solo campanellini. Ma ogni volta che suonano, vi ricorderete di oggi.\"",
      "result": "\"Belle parole,\" dice il Custode, e i visitatori si mettono in fila per i campanellini."
     },
     "B": {
      "text": "\"Donerò parte degli incassi di stasera per i restauri della vecchia sala.\"",
      "result": "Il Custode si inchina profondamente, e la gente del borgo lo definisce un commerciante da ammirare."
     },
     "C": {
      "text": "\"Suonate il campanellino e la fortuna si volta a guardarvi... o almeno così dicono — chiedete al Custode!\"",
      "result": "Perfino il Custode non trattiene un sorriso sbieco, e il cortile si riempie di risate."
     }
    }
   },
   "M05": {
    "title": "I visitatori del portone",
    "product": {
     "name": "Cracker di riso scacciaguai",
     "blurb": "Un cracker croccante per la strada del ritorno"
    },
    "dialogue": "I curiosi: \"Abbiamo appena finito la visita alla Sala. Hai qualcosa che porti fortuna?\"",
    "choices": {
     "A": {
      "text": "\"Non posso promettere fortuna, ma sono appena sfornati e buonissimi.\"",
      "result": "I visitatori ridono — \"Un uomo onesto!\" — e comprano cracker come souvenir."
     },
     "B": {
      "text": "\"Mangiatene uno e la sfortuna vi starà lontana tutto l'anno!\"",
      "result": "Un inserviente della Sala sente tutto, e tra i visitatori scoppia una discussione."
     },
     "C": {
      "text": "\"Se si spezza, è la prova che si è spezzata anche la sfortuna!\"",
      "result": "I visitatori spezzano i cracker apposta, ridono e ne comprano un altro."
     }
    }
   },
   "K01": {
    "title": "Minatori nel giorno di paga",
    "product": {
     "name": "Fiaschetta da sake",
     "blurb": "Per un bicchierino dopo il lavoro"
    },
    "dialogue": "È giorno di paga! Ragazzo, tira fuori qualcosa di allegro!",
    "choices": {
     "A": {
      "text": "\"Bevete da questa fiaschetta e il sake sarà buono il doppio!\"",
      "result": "Iwao ride, compra una fiaschetta e torna con i suoi compagni."
     },
     "B": {
      "text": "\"Lasci che le porti a casa quei sacchi pesanti.\"",
      "result": "Finito il lavoro, Iwao dice \"Mi piaci\" e compra tre fiaschette."
     },
     "C": {
      "text": "\"La fiaschetta ha il collo stretto. Tenete stretti anche i cordoni della busta paga.\"",
      "result": "\"Parla chiaro — non capisco le tue paroline!\" si acciglia Iwao."
     }
    }
   },
   "K02": {
    "title": "Al pozzo delle case dei minatori",
    "product": {
     "name": "Cesti di bambù",
     "blurb": "Per il bucato e per la spesa"
    },
    "dialogue": "Se vendi nelle case dei minatori, abbi riguardo per i bambini e gli anziani.",
    "choices": {
     "A": {
      "text": "\"Questi cesti sono robusti. E per le case dei minatori faccio un prezzo basso.\"",
      "result": "\"Tu sì che capisci,\" annuisce Tome, e lo consiglia alle donne al pozzo."
     },
     "B": {
      "text": "\"Ne porto uno a casa della vecchietta.\"",
      "result": "Quando torna, Tome dice \"Sei un bravo ragazzo\" e compra due cesti."
     },
     "C": {
      "text": "\"Signora, lei è la più bella di tutte le case dei minatori!\"",
      "result": "\"Tienile per gli uomini il giorno di paga,\" ride Tome."
     }
    }
   },
   "K03": {
    "title": "L'allarme in miniera",
    "product": {
     "name": "Torce elettriche",
     "blurb": "Tranquillità nelle gallerie buie"
    },
    "dialogue": "Suona la campana della miniera! È saltata la corrente — gli uomini nelle gallerie non riescono a uscire!",
    "choices": {
     "A": {
      "text": "\"Prendete tutte le torce! Gratis!\"",
      "result": "Quando i minatori escono sani e salvi, Iwao gli getta un braccio sulle spalle: \"Ti devo un favore.\""
     },
     "B": {
      "text": "\"Questa torcia illumina fino all'altro lato della montagna!\"",
      "result": "I minatori urlano per la sparata, e l'ingresso della miniera va in subbuglio."
     },
     "C": {
      "text": "\"Ho solo queste. Al resto suppliremo con le candele.\"",
      "result": "\"Ci aiuta,\" annuisce Iwao, compra le torce e le distribuisce."
     }
    }
   },
   "K04": {
    "title": "La danza d'estate della miniera",
    "product": {
     "name": "Asciugamani",
     "blurb": "Per asciugarsi il sudore durante la danza"
    },
    "dialogue": "Stasera c'è la danza d'estate della miniera. Per finire, rendi felice tutto il paese.",
    "choices": {
     "A": {
      "text": "\"Vi aiuto a montare la torre della danza!\"",
      "result": "Una volta montata, Tome compra tutti gli asciugamani: \"Adesso balli anche tu.\""
     },
     "B": {
      "text": "\"Ho portato questi asciugamani per il sudore dei minatori che lavorano sodo.\"",
      "result": "Colpita, Tome sparge la voce, e gli asciugamani sventolano nel cerchio della danza."
     },
     "C": {
      "text": "\"Sventolate questo asciugamano e ballerete meglio!\"",
      "result": "Qualcuno lo sventola troppo forte, vola fuori dal cerchio, e la danza diventa un caos."
     }
    }
   },
   "K05": {
    "title": "I curiosi della città mineraria",
    "product": {
     "name": "Kendama",
     "blurb": "Un successo tra i figli dei minatori"
    },
    "dialogue": "I curiosi: \"Siamo distrutti dopo il turno. Hai qualcosa di divertente?\"",
    "choices": {
     "A": {
      "text": "\"Padroneggiate questo kendama e spaccherete la roccia della miniera in un colpo solo!\"",
      "result": "I minatori prendono la sfida sul serio, e i kendama spariscono dal banco."
     },
     "B": {
      "text": "\"Il kendama unisce pallina e coppetta — se fate centro, il matrimonio resta felice!\"",
      "result": "Le mogli ridacchiano e costringono i mariti a comprarne uno."
     },
     "C": {
      "text": "\"Insegno ai bambini come si gioca.\"",
      "result": "I bambini ci prendono gusto, e i genitori comprano kendama per ringraziare."
     }
    }
   },
   "A01": {
    "title": "Lo studente che contratta",
    "product": {
     "name": "Mazzo di matite",
     "blurb": "Indispensabili prima degli esami"
    },
    "dialogue": "A rigor di logica, non pensi che questo prezzo sia troppo alto per delle matite?",
    "choices": {
     "A": {
      "text": "\"A rigor di logica, ogni risposta scritta con queste è giusta... non necessariamente.\"",
      "result": "Manabu ride — \"Capisco\" — e prima degli esami ne compra anche per i suoi amici."
     },
     "B": {
      "text": "\"Non sono economiche. Ma la mina davvero non si spezza facilmente.\"",
      "result": "Manabu ne prova una — \"È logico\" — e compra un mazzo."
     },
     "C": {
      "text": "\"Uno studente universitario! Che cervellone!\"",
      "result": "\"Le lusinghe non aprono il mio portafoglio. Tanto è vuoto,\" alza le spalle Manabu."
     }
    }
   },
   "A02": {
    "title": "Caffè Poem",
    "product": {
     "name": "Tazze da caffè",
     "blurb": "Tazze spesse come quelle del caffè"
    },
    "dialogue": "Vendi proprio davanti al mio locale? Te lo concedo — se la tua imbonitura ha stile.",
    "choices": {
     "A": {
      "text": "\"Bevete un caffè nero da questa tazza e saprà di vita vissuta.\"",
      "result": "\"Molto elegante,\" ride il gestore, e compra tazze per il locale."
     },
     "B": {
      "text": "\"È un onore vendere davanti al locale più elegante della città.\"",
      "result": "Per nulla dispiaciuto, il gestore consiglia le tazze ai suoi clienti abituali."
     },
     "C": {
      "text": "\"Queste tazze le usano in un famoso caffè di Parigi!\"",
      "result": "\"Che pacchianata,\" si acciglia il gestore, e gli studenti iniziano a discutere se sia vero."
     }
    }
   },
   "A03": {
    "title": "La notte prima dell'esame",
    "product": {
     "name": "Quaderni universitari",
     "blurb": "A righe, per scrivere comodi"
    },
    "dialogue": "Domani ho l'esame e ho perso tutti gli appunti... Cosa faccio?",
    "choices": {
     "A": {
      "text": "\"Facciamoci prestare gli appunti dai tuoi compagni. Vengo a chiederli con te.\"",
      "result": "I compagni gli prestano gli appunti, e Manabu lo ringrazia con gli occhi lucidi."
     },
     "B": {
      "text": "\"Con un quaderno nuovo potrai fare errori nuovi di zecca!\"",
      "result": "Manabu scoppia a ridere, si rimette in sesto e compra un quaderno."
     },
     "C": {
      "text": "\"Io vendo quaderni, non quello che ci va scritto dentro. Stanotte resta sveglio a studiare.\"",
      "result": "\"Giustissimo,\" annuisce Manabu, e compra cinque quaderni."
     }
    }
   },
   "A04": {
    "title": "La notte della festa universitaria",
    "product": {
     "name": "Armoniche",
     "blurb": "Per accompagnare i canti degli studenti"
    },
    "dialogue": "Stasera c'è la festa universitaria, e organizzo un concerto nel locale. Che ne dici di un'ultima imbonitura con stile?",
    "choices": {
     "A": {
      "text": "\"L'armonica suona sia quando soffi sia quando aspiri. Che la vita sia lo stesso!\"",
      "result": "\"Parole da ricordare,\" applaude il gestore, e il pubblico del concerto compra armoniche."
     },
     "B": {
      "text": "\"Se organizza lei, verranno tutti gli studenti della città.\"",
      "result": "Di ottimo umore, il gestore fa pubblicità alla bancarella, e le armoniche si vendono bene."
     },
     "C": {
      "text": "\"Soffiate in questa armonica e chiunque diventa un cantante!\"",
      "result": "Gli studenti iniziano a soffiare tutti insieme, e la festa annega nel frastuono."
     }
    }
   },
   "A05": {
    "title": "Gli studenti della collina",
    "product": {
     "name": "Carte da gioco",
     "blurb": "Per le serate nella pensione"
    },
    "dialogue": "I curiosi (studenti): \"Soldi zero, ma tempo a volontà. Facci ridere e compriamo!\"",
    "choices": {
     "A": {
      "text": "\"Niente soldi, tanto tempo — le carte trasformano il tempo in un tesoro!\"",
      "result": "Gli studenti applaudono — \"Bella questa!\" — e ogni pensione compra un mazzo."
     },
     "B": {
      "text": "\"Costano poco, ma un mazzo tiene impegnata una pensione per anni.\"",
      "result": "\"Che fortuna,\" dicono gli studenti, facendo una colletta per comprarlo."
     },
     "C": {
      "text": "\"Vincete con queste carte e passerete gli esami a pieni voti!\"",
      "result": "Gli studenti che hanno giocato a carte tutta la notte vengono bocciati e tornano a lamentarsi."
     }
    }
   },
   "N01": {
    "title": "Il capitano del traghetto",
    "product": {
     "name": "Ancora portafortuna d'ottone",
     "blurb": "Il portafortuna dei marinai"
    },
    "dialogue": "Vendi sull'isola? Che rarità. Qui la gente non abbocca agli affari troppo dolci.",
    "choices": {
     "A": {
      "text": "\"Niente affari dolci. Ma quest'ancora è d'ottone e non arrugginisce.\"",
      "result": "\"Uno che parla chiaro,\" ride Kaizo, e ne compra una per la sua barca."
     },
     "B": {
      "text": "\"Appendete quest'ancora e nessuna tempesta affonderà mai la vostra nave!\"",
      "result": "\"Che sparata!\" Kaizo ride fragorosamente e la consiglia al suo equipaggio."
     },
     "C": {
      "text": "\"Il miglior capitano dell'isola — che presenza!\"",
      "result": "\"Che le onde si portino via le tue lusinghe,\" lo liquida Kaizo con un gesto."
     }
    }
   },
   "N02": {
    "title": "La nonna che sa tutto",
    "product": {
     "name": "Collane di conchiglie",
     "blurb": "Fatte con le conchiglie della spiaggia dell'isola"
    },
    "dialogue": "Oh, vieni dalla terraferma? Vuoi sapere qualcosa dell'isola? Chiedi prima a me.",
    "choices": {
     "A": {
      "text": "\"Nonna, lasci che le porti questo a casa.\"",
      "result": "Arrivata a casa, la nonna racconta a tutta l'isola che \"è arrivata una brava persona\"."
     },
     "B": {
      "text": "\"Chiedete alla saputella dell'isola e saprete da dove vengono queste conchiglie.\"",
      "result": "La nonna ride — \"Questa conchiglia viene da quella spiaggia laggiù\" — e compra una collana."
     },
     "C": {
      "text": "\"Questa collana l'ha fatta una sirena!\"",
      "result": "\"Racconta una bugia su quest'isola e domani lo sanno tutti,\" lo fulmina la nonna."
     }
    }
   },
   "N03": {
    "title": "Traghetto cancellato",
    "product": {
     "name": "Lenza da pesca",
     "blurb": "Indispensabile per i pescatori dell'isola"
    },
    "dialogue": "Brutte notizie — arriva un tifone, il traghetto di domani è cancellato. La gente aveva faccende da sbrigare sulla terraferma...",
    "choices": {
     "A": {
      "text": "\"Mi segno le commissioni di tutti. Quando ripartirà il traghetto, me ne occupo io.\"",
      "result": "Gli isolani vengono a ringraziarlo uno dopo l'altro, e Kaizo si inchina: \"Ti devo un favore.\""
     },
     "B": {
      "text": "\"Niente traghetto? Tempo perfetto per pescare! Con questa lenza, la grande pesca è garantita!\"",
      "result": "\"Che sparata,\" ride Kaizo, e i pescatori dell'isola fanno scorta di lenza."
     },
     "C": {
      "text": "\"Niente affari col tifone. Aspetterò anch'io il traghetto.\"",
      "result": "\"Saggio,\" annuisce Kaizo — ma le vendite sono quasi zero."
     }
    }
   },
   "N04": {
    "title": "La festa d'estate dell'isola",
    "product": {
     "name": "Stelline scintillanti",
     "blurb": "Piccoli fiori di fuoco in una notte sull'isola"
    },
    "dialogue": "Stasera c'è la festa d'estate dell'isola. Uno della terraferma con una bancarella? Prima volta da decenni.",
    "choices": {
     "A": {
      "text": "\"Ho sentito dire su quest'isola: più è grande l'ultima scintilla, più il desiderio si avvera.\"",
      "result": "\"Me la sono appena inventata io,\" ride la nonna, e tutta l'isola compra stelline."
     },
     "B": {
      "text": "\"Regalo una stellina a ogni bambino dell'isola.\"",
      "result": "Vedendo i sorrisi dei bambini, la nonna si commuove: \"Torna a trovarci, eh?\""
     },
     "C": {
      "text": "\"Usano la stessa polvere del grande spettacolo pirotecnico della terraferma!\"",
      "result": "Al mattino, tutta l'isola lo conosce come \"il mercante bugiardo\"."
     }
    }
   },
   "N05": {
    "title": "I curiosi del molo",
    "product": {
     "name": "Ramune",
     "blurb": "Una bottiglia frizzante contro il caldo dell'isola"
    },
    "dialogue": "I curiosi: \"Aspettare il traghetto è una noia. Fai qualcosa di divertente!\"",
    "choices": {
     "A": {
      "text": "\"Chi tira fuori la biglia dalla bottiglia di ramune è un maestro dell'isola. Cercansi sfidanti!\"",
      "result": "I passeggeri in attesa ci prendono gusto, e le ramune si vendono una bottiglia dopo l'altra."
     },
     "B": {
      "text": "\"Ramune fresca. Sul traghetto fa caldo, prendetene una.\"",
      "result": "\"Premuroso,\" dicono i passeggeri, comprando bottiglie da portare a bordo."
     },
     "C": {
      "text": "\"Bevete questa ramune e non soffrirete il mal di mare!\"",
      "result": "I passeggeri col mal di mare tornano dal traghetto, e il molo va in subbuglio."
     }
    }
   },
   "SR1": {
    "title": "Di nuovo quel tipo",
    "product": {
     "name": "Asciugamani con la bandiera della grande pesca",
     "blurb": "Per il sudore della gente di porto"
    },
    "dialogue": "Ehi, sei quel tipo che è passato l'altro giorno! Stavolta ti fermi come si deve, vero?",
    "choices": {
     "A": {
      "text": "\"Stavolta riempirò il porto da un capo all'altro con la mia parlantina!\"",
      "result": "\"Che sparata!\" ruggisce Tatsugoro, e torna con tutto l'equipaggio."
     },
     "B": {
      "text": "\"Per ringraziarvi dell'altra volta, vi aiuto con la pesca del mattino.\"",
      "result": "Finito lo scarico, i pescatori comprano asciugamani: \"Che ragazzo di parola.\""
     },
     "C": {
      "text": "\"Sono tornato solo per vedere lei, capo!\"",
      "result": "\"Te l'ho detto l'altra volta — niente lusinghe,\" sogghigna Tatsugoro."
     }
    }
   },
   "SR2": {
    "title": "La richiesta dei bambini della spiaggia",
    "product": {
     "name": "Aquiloni a calamaro",
     "blurb": "Aquiloni che volano alti nella brezza marina"
    },
    "dialogue": "Sei di nuovo tu! I bambini della spiaggia hanno detto che se tornavi volevano costruire aquiloni con te.",
    "choices": {
     "A": {
      "text": "\"D'accordo, facciamone uno a testa, insieme.\"",
      "result": "Gli aquiloni riempiono il cielo sopra la spiaggia, e Minami sorride: \"Hai mantenuto la promessa.\""
     },
     "B": {
      "text": "\"Un aquilone col filo spezzato è libero — proprio come me!\"",
      "result": "Minami scoppia a ridere, e i bambini trascinano i genitori a comprare aquiloni."
     },
     "C": {
      "text": "\"Questo aquilone volerà fino all'isola vicina!\"",
      "result": "Un bambino taglia davvero il filo e scoppia in lacrime; la spiaggia va in subbuglio."
     }
    }
   },
   "SR3": {
    "title": "Festa d'addio al porto",
    "product": {
     "name": "Coppette da sake per brindare",
     "blurb": "Coppette di legno per brindare a un nuovo inizio"
    },
    "dialogue": "Sei venuto due volte, quindi la gente del porto ti fa una festa d'addio. Un'ultima imbonitura, eh?",
    "choices": {
     "A": {
      "text": "\"Bevete da questa coppetta e la prossima grande pesca è praticamente promessa!\"",
      "result": "I pescatori alzano le coppette in un coro fragoroso, e il porto sembra in festa."
     },
     "B": {
      "text": "\"Sono tornato perché mi piace la gente di qui.\"",
      "result": "Tatsugoro compra una coppetta in silenzio e dice solo: \"Torna.\""
     },
     "C": {
      "text": "\"Dopo la festa pulisco io. Voi continuate a bere.\"",
      "result": "Finite le pulizie, i pescatori comprano fino all'ultima coppetta."
     }
    }
   },
   "YR1": {
    "title": "Di nuovo dal giovane padrone",
    "product": {
     "name": "Sali termali",
     "blurb": "L'atmosfera delle terme a casa tua"
    },
    "dialogue": "Ma guarda, l'imbonitore! Gli ospiti hanno parlato di te dopo che te ne sei andato. Stavolta ti fermi un po'?",
    "choices": {
     "A": {
      "text": "\"La fama della sua locanda mi ha fatto venire voglia di tornare.\"",
      "result": "Seikichi è raggiante e mette i sali tra i souvenir della locanda."
     },
     "B": {
      "text": "\"Se resto troppo, mi ammollo prima io dei sali.\"",
      "result": "Seikichi batte le mani ridendo e porta gli ospiti alla bancarella."
     },
     "C": {
      "text": "\"Sono solo minerali termali essiccati. Gli effetti variano.\"",
      "result": "\"Che noia,\" alza le spalle Seikichi — ma gli ospiti delle terme sono colpiti e comprano."
     }
    }
   },
   "YR2": {
    "title": "La schiena di Shigezo",
    "product": {
     "name": "Cuscini scaldaschiena",
     "blurb": "Un compagno per i soggiorni alle terme"
    },
    "dialogue": "Oh, sei tu. La schiena va meglio da quando abbiamo parlato... o forse sono le terme.",
    "choices": {
     "A": {
      "text": "\"Sono le terme. Ma anche tenersi al caldo con questo cuscino conta.\"",
      "result": "\"Un uomo onesto,\" annuisce Shigezo, e ne compra due."
     },
     "B": {
      "text": "\"Si appoggi a me sulle scale della locanda. Le porto io le sue cose.\"",
      "result": "Alla locanda, Shigezo lo presenta ai suoi amici delle terme: \"Un brav'uomo.\""
     },
     "C": {
      "text": "\"Dorma su questo e domani correrà!\"",
      "result": "\"Non prendere in giro un vecchio,\" lo rimprovera Shigezo."
     }
    }
   },
   "YR3": {
    "title": "Gran finale nel vapore",
    "product": {
     "name": "Fuochi d'artificio del vapore",
     "blurb": "Per il cielo notturno del paese termale"
    },
    "dialogue": "I curiosi: \"Seconda volta qui, eh? Stasera tutto il paese termale ti saluta. Chiudi col botto!\"",
    "choices": {
     "A": {
      "text": "\"Fuochi d'artificio oltre il vapore — guardateli prima che vi giri la testa!\"",
      "result": "Gli ospiti in yukata comprano fuochi uno dopo l'altro, e il cielo notturno si illumina."
     },
     "B": {
      "text": "\"Un paese così caldo — merito della gente, non dell'acqua.\"",
      "result": "La folla sorride imbarazzata e compra fuochi come souvenir."
     },
     "C": {
      "text": "\"Questi fuochi sono così belli che verrà a vederli perfino la leggenda delle terme in persona!\"",
      "result": "Gli ospiti restano svegli tutta la notte ad aspettare la leggenda, e il sindacato dei locandieri si dispera."
     }
    }
   },
   "TR1": {
    "title": "Un habitué della casa da tè",
    "product": {
     "name": "Involucri di guaina di bambù",
     "blurb": "Per le polpette di riso sul passo"
    },
    "dialogue": "Oh, è il viaggiatore dell'altra volta. Attraversare il passo due volte? Sei un tipo strano.",
    "choices": {
     "A": {
      "text": "\"Non riuscivo a dimenticare il suo tè, signora.\"",
      "result": "Arrossendo, Oshin serve il tè e compra involucri per la sua bottega."
     },
     "B": {
      "text": "\"Oggi le spacco la legna.\"",
      "result": "Vedendo la catasta di legna, Oshin compra tutti gli involucri: \"Ora arriviamo alla fine dell'inverno.\""
     },
     "C": {
      "text": "\"Chi attraversa il passo due volte diventa amico del tengu!\"",
      "result": "\"Il tengu ti porterà via,\" lo fulmina Oshin."
     }
    }
   },
   "TR2": {
    "title": "La promessa del cassone",
    "product": {
     "name": "Berretti da camionista",
     "blurb": "Con lo stemma della rondine del passo"
    },
    "dialogue": "Ehi, ci rivediamo! Stavolta vuoi salire dietro? Solo se racconti storie divertenti!",
    "choices": {
     "A": {
      "text": "\"In cambio del passaggio, una storia divertente per ogni salita!\"",
      "result": "Genta guida ridendo per tutto il tragitto e consiglia i berretti ai suoi amici."
     },
     "B": {
      "text": "\"Con questo berretto in testa, il tuo camion non si pianterà mai sul passo!\"",
      "result": "\"Questo sì che è utile!\" Genta ne compra una partita."
     },
     "C": {
      "text": "\"Con te al volante, mi sentirei al sicuro ovunque!\"",
      "result": "\"Con le lusinghe non ti scrocchi un passaggio,\" ride Genta."
     }
    }
   },
   "TR3": {
    "title": "Saluti sul passo",
    "product": {
     "name": "Lanterne da viaggio",
     "blurb": "Per illuminare la strada del passo di notte"
    },
    "dialogue": "Il tuo secondo addio, eh? Tutta la casa da tè ti accompagnerà fino in cima al passo.",
    "choices": {
     "A": {
      "text": "\"Tornerò su questo passo, lo prometto. Queste lanterne sono il mio pegno.\"",
      "result": "Gli occhi di Oshin si riempiono di lacrime, e i viaggiatori comprano lanterne."
     },
     "B": {
      "text": "\"Ci si separa in cima e poi è tutta discesa. Che la vita sia lo stesso!\"",
      "result": "Gli ospiti della casa da tè scoppiano a ridere, e le lanterne vanno a ruba."
     },
     "C": {
      "text": "\"Lascerò delle lanterne nei tratti bui della discesa.\"",
      "result": "\"Sei proprio un tenerone,\" ride Oshin."
     }
    }
   },
   "JR1": {
    "title": "L'anziano si ricorda",
    "product": {
     "name": "Carta da lettere in rotolo",
     "blurb": "Carta pregiata per scrivere lettere"
    },
    "dialogue": "Tu sei già stato qui. Io non dimentico mai una faccia.",
    "choices": {
     "A": {
      "text": "\"È un onore essere ricordato da lei, signore.\"",
      "result": "Soddisfatto, l'anziano compra carta per scrivere ai suoi conoscenti."
     },
     "B": {
      "text": "\"L'altra volta era solo una deviazione — mi perdoni. Oggi sono qui come si deve.\"",
      "result": "\"Lodevole,\" dice l'anziano, e ne compra un fascio."
     },
     "C": {
      "text": "\"La sua memoria è ancora più lunga di questo rotolo, signore.\"",
      "result": "\"Che leggerezza,\" si acciglia l'anziano."
     }
    }
   },
   "JR2": {
    "title": "Dango nuovi",
    "product": {
     "name": "Spiedini per dango",
     "blurb": "Spiedini lunghi di bambù levigato"
    },
    "dialogue": "Oh, sei tu! L'offerta dei tre per spiedino è un successo in città. Ho pensato a una cosa nuova — vuoi vederla?",
    "choices": {
     "A": {
      "text": "\"Allunghiamo lo spiedino e infilziamoci tutto il borgo!\"",
      "result": "Chiyo ride di gusto, e i dango sullo spiedino lungo per poco non diventano una specialità locale."
     },
     "B": {
      "text": "\"Gli assaggi gratis li distribuisco io.\"",
      "result": "Gli assaggi spariscono in un attimo, e si forma una fila davanti alla bottega di Chiyo."
     },
     "C": {
      "text": "\"Mangiate da questo spiedino e saprà del pranzo del signore del castello!\"",
      "result": "\"Di nuovo bugie?\" sospira Chiyo."
     }
    }
   },
   "JR3": {
    "title": "Addio al borgo del castello",
    "product": {
     "name": "Ventagli del borgo",
     "blurb": "Ventagli dipinti con il castello"
    },
    "dialogue": "Visitare questo borgo due volte — devi esserci legato. Sentiamo un'ultima imbonitura degna.",
    "choices": {
     "A": {
      "text": "\"Le buone maniere imparate qui le porterò in ogni città che verrà.\"",
      "result": "L'anziano apre un ventaglio — \"Che il viaggio ti sia propizio\" — e la gente del borgo chiede ventagli."
     },
     "B": {
      "text": "\"La dignità di questo borgo è lei in persona, signore.\"",
      "result": "Felicissimo, l'anziano compra una partita di ventagli da regalare."
     },
     "C": {
      "text": "\"Fatevi aria e avrete il vento in poppa fino alla prossima città!\"",
      "result": "\"Leggero fino alla fine,\" sospira l'anziano — ma i giovani ridono."
     }
    }
   },
   "MR1": {
    "title": "Di nuovo l'apprendista",
    "product": {
     "name": "Elicotterini di bambù",
     "blurb": "Volano benissimo nel cortile della vecchia sala"
    },
    "dialogue": "Ehi, sei tu! Il Custode ha trovato la bambola a carica e me l'ha sequestrata...",
    "choices": {
     "A": {
      "text": "\"Allora prova un elicotterino di bambù. Se vola in cielo, nessuno te lo può prendere!\"",
      "result": "Chinnen è entusiasta e fa volare elicotterini con gli altri ragazzi della sala."
     },
     "B": {
      "text": "\"Andiamo a chiedere scusa al Custode insieme. Poi giochiamo.\"",
      "result": "Il Custode ci ride sopra, e Chinnen riceve un elicotterino."
     },
     "C": {
      "text": "\"Ti vedo migliorato con lo studio, Chinnen!\"",
      "result": "\"Con le lusinghe le faccende non diventano più corte,\" mette il broncio Chinnen."
     }
    }
   },
   "MR2": {
    "title": "Un tè con il Custode",
    "product": {
     "name": "Bancha del portone",
     "blurb": "Tè tostato e profumato"
    },
    "dialogue": "Ah, sei tornato. I legami sono cose curiose. Fermati a prendere un tè.",
    "choices": {
     "A": {
      "text": "\"Prima del tè, lasci che pulisca la sala grande.\"",
      "result": "Colpito, il Custode compra il tè in grande quantità e lo offre ai visitatori."
     },
     "B": {
      "text": "\"L'altra volta avevo fretta. Oggi vorrei ascoltare le sue storie.\"",
      "result": "Il Custode parla a lungo e, mentre te ne vai, consiglia il tè a tutti."
     },
     "C": {
      "text": "\"Bevete questo tè e raggiungerete la saggezza!\"",
      "result": "\"La saggezza non viene dal tè,\" sorride piano il Custode."
     }
    }
   },
   "MR3": {
    "title": "Addio nella notte della fiera",
    "product": {
     "name": "Campanelle dei desideri",
     "blurb": "Scrivi un desiderio e appendila"
    },
    "dialogue": "Signore, te ne vai già? Allora fai l'imbonitura più grande di tutta la fiera!",
    "choices": {
     "A": {
      "text": "\"Scrivete un desiderio su questa campanella e tornerò per la fiera dell'anno prossimo!\"",
      "result": "Chinnen scrive il primo desiderio, e i visitatori della fiera comprano campanelle una dopo l'altra."
     },
     "B": {
      "text": "\"Ogni volta che la campanella suona, ricordatevi la mia parlantina e ridete!\"",
      "result": "Chinnen saluta con la mano, ridendo tra le lacrime, mentre le campanelle suonano per tutto il borgo."
     },
     "C": {
      "text": "\"Prima di partire vi aiuto a sistemare dopo la fiera.\"",
      "result": "Finito il lavoro, il Custode e Chinnen lo accompagnano fino al portone della sala."
     }
    }
   },
   "AR1": {
    "title": "I risultati dell'esame",
    "product": {
     "name": "Squadrette",
     "blurb": "Indispensabili per il corso di disegno tecnico"
    },
    "dialogue": "Oh, sei tu! Alla fine l'esame l'ho passato. Volevo dirtelo!",
    "choices": {
     "A": {
      "text": "\"È perché hai studiato sodo. Congratulazioni.\"",
      "result": "Arrossendo, Manabu compra una squadretta per la prossima lezione."
     },
     "B": {
      "text": "\"Una squadretta per festeggiare — che la tua vita non abbia spigoli!\"",
      "result": "\"Ma è tutta spigoli!\" ride Manabu, e ne compra anche per gli amici."
     },
     "C": {
      "text": "\"Lo studente più brillante di Aobadai!\"",
      "result": "\"Le lusinghe non aprono il mio portafoglio,\" dice Manabu, come al solito."
     }
    }
   },
   "AR2": {
    "title": "Offre la casa",
    "product": {
     "name": "Macinacaffè",
     "blurb": "Macinini a manovella per chicchi"
    },
    "dialogue": "Ma guarda, sei tornato. I miei clienti abituali imitano la tua parlantina. Il caffè lo offro io.",
    "choices": {
     "A": {
      "text": "\"Sono tornato per il suo caffè, capo.\"",
      "result": "Di ottimo umore, il gestore compra un macinino per il locale."
     },
     "B": {
      "text": "\"Se mi imitano, i diritti d'autore li prendo in caffè.\"",
      "result": "\"Molto elegante,\" ride il gestore, consigliando i macinini ai clienti abituali."
     },
     "C": {
      "text": "\"Macinate con questo e qualsiasi chicco diventa Blue Mountain!\"",
      "result": "\"Che pacchianata,\" sospira il gestore."
     }
    }
   },
   "AR3": {
    "title": "Festa d'addio sulla collina",
    "product": {
     "name": "Corde per chitarra folk",
     "blurb": "Per le canzoni degli studenti"
    },
    "dialogue": "I curiosi (studenti): \"Sei venuto due volte, quindi ti salutiamo con una canzone. Un'ultima imbonitura?\"",
    "choices": {
     "A": {
      "text": "\"Se mi salutate cantando, che le mie vendite volino come una canzone!\"",
      "result": "Gli studenti cantano in coro, e le corde si vendono una dopo l'altra."
     },
     "B": {
      "text": "\"Voi ridete anche senza un soldo — siete voi che mi avete dato più energia.\"",
      "result": "Gli studenti, un po' imbarazzati, fanno una colletta per comprare le corde."
     },
     "C": {
      "text": "\"Montate queste corde e domani sarete delle star!\"",
      "result": "Gli studenti cantano tutta la notte, e dalle pensioni piovono lamentele."
     }
    }
   },
   "WR1": {
    "title": "Una faccia nota al mercato",
    "product": {
     "name": "Bacchette laccate",
     "blurb": "Fatte a mano dagli artigiani della terra delle nevi"
    },
    "dialogue": "Oh, sei tornato! Con questo freddo? Sei un tipo strano. Oggi ti ho tenuto un bel posto.",
    "choices": {
     "A": {
      "text": "\"Grazie del posto. Oggi prezzi onesti.\"",
      "result": "\"Così mi piaci,\" ride Fumi, consigliando le bacchette agli altri venditori."
     },
     "B": {
      "text": "\"Le bacchette vanno in coppia — oggi io e lei, una coppia di venditori!\"",
      "result": "Fumi scoppia a ridere, e i loro battibecchi attirano la folla."
     },
     "C": {
      "text": "\"Ho attraversato le strade innevate solo per vedere lei, signora!\"",
      "result": "\"La tua lingua è sempre bella calda, vedo,\" ride Fumi."
     }
    }
   },
   "WR2": {
    "title": "Le novità di Fuyukichi",
    "product": {
     "name": "Coniglietti di neve in ceramica",
     "blurb": "Piccoli conigli bianchi di ceramica"
    },
    "dialogue": "Ehi! La mia famiglia ha adorato i regali dell'altra volta. Ora è il compleanno della mia sorellina...",
    "choices": {
     "A": {
      "text": "\"Pensiamo insieme a cosa le piace.\"",
      "result": "Fuyukichi sceglie un coniglietto di neve e si inchina: \"Grazie a te.\""
     },
     "B": {
      "text": "\"Con un fratello maggiore così gentile, tua sorella è fortunata.\"",
      "result": "Fuyukichi diventa rosso come un peperone e compra due coniglietti."
     },
     "C": {
      "text": "\"Un coniglietto di neve che non si scioglie mai!\"",
      "result": "\"Be', è di ceramica, quindi...\" Fuyukichi inclina la testa."
     }
    }
   },
   "WR3": {
    "title": "Addio in una mattina di neve",
    "product": {
     "name": "Sciarpe del mercato",
     "blurb": "Fatte a mano dalle donne del mercato"
    },
    "dialogue": "Sei venuto due volte, quindi oggi tutto il mercato vende insieme a te. Facci un'imbonitura!",
    "choices": {
     "A": {
      "text": "\"Avvolgetevi questa sciarpa e la gentilezza della terra delle nevi non lascerà mai il vostro collo!\"",
      "result": "Tutto il mercato si riempie di risate, e le sciarpe vanno esaurite in un attimo."
     },
     "B": {
      "text": "\"Le hanno fatte a mano le donne del mercato. Il calore lo garantisco io.\"",
      "result": "Fumi e le altre si gonfiano d'orgoglio, e i clienti accorrono a comprare."
     },
     "C": {
      "text": "\"Le donne di Yukimi sono le più grandi lavoratrici del Giappone!\"",
      "result": "\"Lingua dolce fino alla fine,\" ride Fumi — le vendite sono solo così così."
     }
    }
   },
   "KR1": {
    "title": "Il braccio di ferro di Iwao",
    "product": {
     "name": "Pinze per la presa",
     "blurb": "Per i minatori che amano mostrare la loro forza"
    },
    "dialogue": "Ehi, sei di nuovo tu, ragazzo! Stavolta braccio di ferro. Se perdo, compro tutto!",
    "choices": {
     "A": {
      "text": "\"Ci sto! Il mio braccio è ancora più forte della mia lingua!\"",
      "result": "Perde in un lampo, ma Iwao ride e compra tutto: \"Questo fegato lo pago.\""
     },
     "B": {
      "text": "\"Prima della sfida, ti aiuto a trasportare gli attrezzi della miniera.\"",
      "result": "Vedendolo fradicio di sudore, Iwao ride: \"La sfida può aspettare.\""
     },
     "C": {
      "text": "\"Il braccio di ferro è solo una stretta di mano — quindi siamo già amici.\"",
      "result": "\"Parla chiaro — non ci capisco niente!\" si acciglia Iwao."
     }
    }
   },
   "KR2": {
    "title": "I bambini delle case dei minatori",
    "product": {
     "name": "Pastelli a cera",
     "blurb": "Per i bambini delle case dei minatori"
    },
    "dialogue": "Sei tornato, eh? I bambini non fanno che chiedermi: \"È arrivato quel signore?\"",
    "choices": {
     "A": {
      "text": "\"Disegniamo sul muro delle case insieme ai bambini.\"",
      "result": "Vedendo il muro coperto di disegni, Tome si commuove: \"Sei un bravo ragazzo.\""
     },
     "B": {
      "text": "\"Questi pastelli costano poco, ma faccio un prezzo perché ogni bambino abbia la sua scatola.\"",
      "result": "\"Tu sì che capisci,\" dice Tome, ordinandone abbastanza per tutte le case."
     },
     "C": {
      "text": "\"Signora, lei è la mamma migliore del Giappone!\"",
      "result": "\"Tienile per gli uomini il giorno di paga,\" ride Tome."
     }
    }
   },
   "KR3": {
    "title": "Saluti dalla miniera",
    "product": {
     "name": "Lampade di sicurezza",
     "blurb": "Il portafortuna del minatore"
    },
    "dialogue": "Sei venuto due volte, ragazzo, quindi tutta la miniera ti saluta. Un'ultima grande imbonitura per finire!",
    "choices": {
     "A": {
      "text": "\"Accendete questa lampada e la fortuna della montagna vi proteggerà tutti, uno per uno!\"",
      "result": "I minatori esultano, e si vende fino all'ultima lampada."
     },
     "B": {
      "text": "\"Dividetevi le lampade. Pagate quello che vi sentite.\"",
      "result": "Iwao gli getta un braccio sulle spalle: \"Ormai sei uno di noi.\""
     },
     "C": {
      "text": "\"Anche con una lampada, vi prego, non strafate.\"",
      "result": "Iwao annuisce in silenzio e compra lampade per tutta la sua squadra."
     }
    }
   },
   "NR1": {
    "title": "Voci dall'isola",
    "product": {
     "name": "Oggetti in tartaruga",
     "blurb": "Portafortuna degli artigiani dell'isola"
    },
    "dialogue": "Oh, ma sei tu! La tua storia è già sulla bocca di tutta l'isola.",
    "choices": {
     "A": {
      "text": "\"Se sono sulla bocca di tutti, oggi sono venuto a vendere il seguito.\"",
      "result": "Nonna Kame ride a crepapelle e raduna gli isolani."
     },
     "B": {
      "text": "\"Nonna, oggi le do una mano nei campi.\"",
      "result": "Tornata dai campi, la nonna distribuisce i portafortuna alle sue amiche dell'isola."
     },
     "C": {
      "text": "\"Tenete questo portafortuna e vivrete cent'anni, come una tartaruga!\"",
      "result": "\"Racconta una bugia su quest'isola e domani lo sanno tutti,\" lo fulmina la nonna."
     }
    }
   },
   "NR2": {
    "title": "Il favore del capitano",
    "product": {
     "name": "Cartoline dell'isola",
     "blurb": "Per scrivere alla terraferma"
    },
    "dialogue": "Hai di nuovo attraversato il mare? Giusto in tempo — tanti anziani vogliono spedire lettere alla terraferma. Dacci una mano.",
    "choices": {
     "A": {
      "text": "\"Scriverò io per loro. Fatemi ascoltare la storia di ognuno.\"",
      "result": "\"Ti devo un favore,\" dice Kaizo, mettendo le cartoline nel negozio del traghetto."
     },
     "B": {
      "text": "\"Dieci yen a cartolina. I francobolli li offro io.\"",
      "result": "Gli anziani dell'isola si mettono in fila, e le cartoline si vendono una dopo l'altra."
     },
     "C": {
      "text": "\"Con queste, le vostre lettere arrivano sulla terraferma domani!\"",
      "result": "\"Che sparata — il traghetto passa due volte a settimana,\" ride Kaizo."
     }
    }
   },
   "NR3": {
    "title": "Il canto d'addio dell'isola",
    "product": {
     "name": "Conchiglie a tromba",
     "blurb": "Si suonano alle feste dell'isola"
    },
    "dialogue": "Chi attraversa due volte viene salutato con il canto d'addio dell'isola. Prima di partire, dicci anche tu qualcosa.",
    "choices": {
     "A": {
      "text": "\"Suonate la conchiglia e le frottole sono perdonate! ...Solo per oggi.\"",
      "result": "La nonna ride fino alle lacrime, e tutta l'isola lo saluta suonando le conchiglie."
     },
     "B": {
      "text": "\"Non dimenticherò mai i miei giorni su quest'isola.\"",
      "result": "Sulle note del canto d'addio degli isolani, Makoto si inchina profondamente dal traghetto."
     },
     "C": {
      "text": "\"Il suono di questa conchiglia arriva fino all'altro capo della terraferma!\"",
      "result": "Tutta l'isola soffia con tutte le sue forze, e il municipio della terraferma telefona per chiedere cosa succede."
     }
    }
   }
  }
 }
};
})(typeof globalThis !== "undefined" ? globalThis : window);
