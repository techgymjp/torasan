/* 表示言語：Deutsch（de）。画面の文言（ui）と、人物・場面・結末などの訳（data）。日本語の原文は data/*.js */
(function (root) {
  "use strict";
  (root.TankaLangs = root.TankaLangs || {})["de"] = {
 "name": "Deutsch",
 "dir": "ltr",
 "ui": {
  "product.label": "Heute im Angebot",
  "doc.title": "Tankabai! Showa-Einkaufsstraße",
  "doc.desc": "Verkaufen, Lacher ernten, sich blamieren und die Leute mit Herz gewinnen. Eine komische Entscheidungs-Geschichte über einen fahrenden Straßenhändler – direkt im Browser spielbar.",
  "title.kicker": "Eine Komödie aus der Showa-Zeit – {town}",
  "title.main": "Tankabai!",
  "title.sub": "Showa-Einkaufsstraße",
  "title.copy": "Verkaufen, Lacher ernten, sich blamieren – und alle mit Herz gewinnen.",
  "title.shop1": "Bonbons",
  "title.shop2": "Dango",
  "title.shop3": "Werkzeug",
  "title.shop4": "Gemüse",
  "title.menu": "Titelmenü",
  "title.start": "Stand öffnen",
  "title.howto": "Anleitung",
  "title.records": "Chronik",
  "title.note": "* Ein Originalwerk, inspiriert von den Straßenständen der Showa-Zeit und herzlichen Komödien. Alle Figuren und Dialoge sind frei erfunden.",
  "opt.music": "Musik",
  "opt.sfx": "Effekte",
  "opt.motion": "Weniger Effekte",
  "legal.privacy": "Datenschutz",
  "store.playSmall": "Auch als App erhältlich",
  "store.play": "Jetzt bei Google Play",
  "store.howto": "Auf dem Handy kannst du auch die App-Version spielen: ",
  "store.howtoLink": "Android (Google Play)",
  "legal.adSettings": "Werbeeinstellungen",
  "url.privacy": "https://techgym.jp/privacy-policy-en/",
  "act.1": "1. Akt",
  "act.2": "2. Akt",
  "act.3": "3. Akt",
  "act.4": "4. Akt",
  "act.5": "5. Akt",
  "hud.of": " / 5 Akte",
  "hud.params": "Werte",
  "hud.sep": "·",
  "hud.momentum": "Schwung",
  "hud.momentumFull": "Voll! Noch eine Flunkerei, und es gibt Tumult",
  "hud.momentumAria": "Schwung {n} / 3",
  "stat.revenue": "Umsatz",
  "stat.customers": "Kunden",
  "stat.customersLong": "Kundschaft",
  "stat.laughter": "Lacher",
  "stat.humanity": "Herz",
  "stat.trouble": "Ärger",
  "money": "¥{n}",
  "people": "{n}",
  "times": "{n}",
  "mute.off": "Ton aus",
  "mute.on": "Ton an",
  "type.bluff": "Flunkerei",
  "type.wit": "Witz",
  "type.honest": "Ehrlichkeit",
  "type.flatter": "Schmeichelei",
  "type.help": "Anpacken",
  "play.trait": "Notiz: {t}",
  "play.known": "Stammkundenbuch – {list}",
  "play.learned": "Du hast den Geschmack von {name} ins Stammkundenbuch eingetragen.",
  "choice.knownLike": "◎ Mag das",
  "choice.knownDislike": "× Mag das nicht",
  "records.regulars": "Stammkundenbuch",
  "records.regularsEmpty": "Du kennst noch niemandes Vorlieben. Sie werden notiert, sobald etwas richtig gut oder richtig schlecht ankommt.",
  "records.likes": "Mag",
  "stock.heading": "Einkauf vor der Öffnung",
  "stock.headingTown": "Einkauf in {town}",
  "title.journey": "Auf Reisen gehen",
  "journey.stockHeading": "Ort {n}: {town}",
  "journey.hud": "Reise {n}/{total}: {town}",
  "journey.hudDetour": "Abstecher: {town}",
  "journey.stockHeadingDetour": "Abstecher: {town}",
  "journey.logDetour": "Abstecher {town} – Umsatz {revenue} · Herz {humanity} (zählt nicht)",
  "journey.townDone": "Die Geschäfte in {town} sind erledigt",
  "journey.townText": "Mit deinem Ruf (Herz {humanity}) und deinen Verbindungen im Gepäck ziehst du weiter in den nächsten Ort.",
  "journey.townTextBack": "Mit deinem Ruf (Herz {humanity}) und deinen Verbindungen im Gepäck kehrst du nach {town} zurück. Hierher kannst du wiederkommen, wenn der Ort an der Reihe ist.",
  "journey.nextTown": "Nächster Ort ▶",
  "map.heading": "Orte der Reise",
  "map.lead": "Eine Reise führt der Reihe nach durch alle 10 Orte – schaffst du alle, wartet das große Finale. Kehrst du zwischendurch zum Titel zurück, geht es später dort weiter, wo du aufgehört hast.",
  "map.step": "Nächster Ort: {town}",
  "map.progress": "Reisefortschritt {n} / {total}",
  "map.num": "{n}.",
  "map.go": "Hier verkaufen ▶",
  "map.back": "Zurück zu den Orten",
  "map.done": "Erledigt · Umsatz {revenue}",
  "map.locked": "🔒 Öffnet, wenn der Ort an der Reihe ist",
  "map.detourDone": "Abstecher erledigt · Umsatz {revenue} (wenn der Ort an der Reihe ist, erneut spielbar)",
  "map.unlock": "📺 Werbung ansehen und freischalten (1× pro Reise)",
  "map.unlocked": "Freigeschaltet! Du kannst jetzt in diesen Ort reisen.",
  "map.unlockSkipped": "Sieh die Werbung bis zum Ende an, um freizuschalten.",
  "journey.again": "Neue Reise beginnen",
  "journey.logLine": "{n}. {town} – Umsatz {revenue} · Herz {humanity}",
  "journey.total": "Gesamtumsatz der Reise: {revenue}",
  "journey.best": "(Neuer Reiserekord!)",
  "journey.ending": "Ende der Reise: „{name}“",
  "records.journeys": "Reise-Enden",
  "records.journeyBest": "Bester Reiseumsatz: {revenue}",
  "records.towns": "Besuchte Orte",
  "records.townBest": "Bester Umsatz {revenue}",
  "records.townUnseen": "Noch nicht besucht",
  "share.journeyText": "Ich bin in „Tankabai! Showa-Einkaufsstraße“ durch 10 Orte gereist und habe das Ende „{name}“ erreicht – Titel: „{title}“, Reiseumsatz: {revenue}.",
  "howto.journey": "<strong>Auf Reisen gehen</strong>: Besuche alle 10 Orte der Reihe nach – schaffst du alle, wartet das große Finale. In jedem Ort kaufst du neu ein und nimmst die Hälfte deines Herzens (deinen Ruf) und deine Verbindungen mit. Hörst du zwischendurch auf, geht es später dort weiter. In der App kannst du einmal pro Reise per Werbung einen Abstecher über 3 Akte in einen späteren Ort machen (danach geht es dort weiter, wo du warst; kommt der Ort an die Reihe, warten Leute, die sich an dich erinnern, mit neuen Szenen). „Stand öffnen“ startet einen Verkaufstag im aktuellen Ort (auf Reisen: der zuletzt besuchte Ort).",
  "stock.lead": "Wähle bis zu 3 Waren innerhalb deines Budgets. Jede hilft bei anderen Sprüchen oder Kunden.",
  "stock.budget": "Budget {budget} · Rest {left} ({n} / {max} Waren)",
  "stock.open": "Mit diesen Waren öffnen ▶",
  "stock.cost": "Einkaufspreis",
  "play.goods": "Deine Ware hat sich gelohnt: {names}!",
  "records.dislikes": "Mag nicht",
  "play.choices": "Wähle deinen Spruch (auch Tasten 1–3)",
  "play.deltas": "Änderungen in diesem Zug",
  "play.voice": "{name}: {text}",
  "play.like": "Volltreffer – {name} liebt solche Sprüche!",
  "play.dislike": "Daneben – {name} kann solche Sprüche nicht ausstehen …",
  "play.overheat": "Zu viele Flunkereien hintereinander – du hast dich verrannt! Extra-Ärger.",
  "play.echo": "Eine frühere Begegnung zahlt sich aus! {text}",
  "play.tie": "Diese Begegnung könnte in einem späteren Akt zurückkehren …",
  "play.followUpTag": "Band",
  "play.momentumUp": "Du bist in Fahrt! (Schwung {n})",
  "play.momentumBonus": "Schwung steigert den Umsatz +{amount}",
  "play.cashOut": "Schwung zu Geld gemacht! +{amount}",
  "play.momentumLost": "Dein Schwung ist verpufft …",
  "play.bust": "Vom Schwung mitgerissen – Tumult! Der Ärger schießt hoch, der Schwung ist weg.",
  "stamp.bust": "Totaler Tumult!",
  "howto.stock": "<strong>Einkaufen</strong>: Vor der Öffnung wählst du mit ¥3.000 Budget bis zu 3 Waren. Jede hilft bei anderen Sprüchen oder Kunden.",
  "howto.momentum": "<strong>Schwung</strong>: Steigt, wenn du Lacher erntest (max. 3), und steigert den Umsatz von Flunkereien. Flunkerst du bei vollem Schwung, gibt es Tumult. Wechsle zu Ehrlichkeit oder Anpacken, um den Schwung in Umsatz zu verwandeln.",
  "play.customers": "Kunden +{n}",
  "play.next": "Nächster Akt ▶",
  "play.result": "Tagesergebnis ansehen ▶",
  "play.quit": "Stand schließen und zum Titelbildschirm zurück?",
  "stamp.overheat": "Verrannt!",
  "stamp.flop": "Totaler Reinfall!",
  "stamp.hit": "Großer Lacher!",
  "stamp.uproar": "Tumult!",
  "stamp.ninjo": "Herzerwärmend!",
  "stamp.sale": "Danke schön!",
  "result.kicker": "Und so fällt der Vorhang über dem heutigen Handel",
  "result.new": "Neues Ende entdeckt!",
  "result.ending": "„{name}“",
  "result.honor": "Titel: ",
  "result.best": "Neuer Rekord!",
  "result.log": "Die heutigen Sprüche im Rückblick",
  "result.logHead": "{act}: {title}",
  "result.retry": "Noch ein Verkaufstag",
  "result.toTitle": "Zum Titel",
  "redo.button": "📺 Werbung ansehen und neu wählen",
  "redo.done": "Wähle deinen Spruch noch einmal.",
  "redo.loading": "Werbung wird geladen …",
  "redo.unavailable": "Werbung konnte nicht geladen werden. Bitte versuch es gleich noch einmal.",
  "redo.skipped": "Sieh die Werbung bis zum Ende an, um neu zu wählen.",
  "share.heading": "Ergebnis teilen",
  "share.native": "📤 Teilen",
  "share.x": "𝕏 Posten",
  "share.copy": "🔗 URL kopieren",
  "share.copied": "URL kopiert!",
  "share.copyFail": "Kopieren fehlgeschlagen. URL: {url}",
  "share.title": "Tankabai! Showa-Einkaufsstraße",
  "share.text": "Ich habe in „Tankabai! Showa-Einkaufsstraße“ das Ende „{name}“ erreicht – Titel: „{title}“, Umsatz: {revenue}.",
  "share.hashtag": "Tankabai",
  "share.dialog": "Ergebnis teilen",
  "howto.heading": "Anleitung",
  "howto.1": "Du bist <strong>Makoto Kazama</strong>, ein fahrender Händler. Betreibe in <strong>fünf Akten</strong> einen Straßenstand in der Einkaufsstraße Hiyori-cho. (<em>Tankabai</em> ist das flinke Verkaufsgeplapper der alten japanischen Straßenhändler.)",
  "howto.2": "Jeder Akt bringt einen Kunden oder einen Trubel. Wähle einen von <strong>drei Sprüchen</strong><span class=\"kbd-only\"> (oder drücke die Tasten 1–3)</span>.",
  "howto.3": "Jeder Spruch hat einen Typ:",
  "howto.bluff": "Viele Lacher und Umsatz, aber mehr Ärger.",
  "howto.wit": "Gute Mischung aus Umsatz und Lachern.",
  "howto.honest": "Mehr Herz. Bescheidener Umsatz.",
  "howto.flatter": "Gewinnt Leute für dich – außer sie durchschauen es.",
  "howto.help": "Viel mehr Herz, kann aber Umsatz kosten.",
  "howto.4": "Jeder Kunde hat <strong>Sprüche, die er liebt oder hasst</strong>. Anfangs weißt du es nicht, aber Volltreffer und Reinfälle landen in deinem <strong>Stammkundenbuch</strong> und werden beim nächsten Mal markiert.",
  "howto.5": "<strong>Wer mehrmals hintereinander flunkert, verrennt sich</strong> und bekommt Extra-Ärger.",
  "howto.6": "Am Ende entscheidet das Verhältnis von Umsatz, Lachern, Herz und Ärger über das <strong>Ende</strong>. Sammle alle 5 Enden!",
  "howto.ok": "Verstanden!",
  "records.heading": "Kassenbuch (Chronik)",
  "records.plays": "Gespielte Tage",
  "records.best": "Bester Umsatz",
  "records.lastTitle": "Letzter Titel",
  "records.zukan": "Enden",
  "records.count": "({n} / {total})",
  "records.num": "Nr. {n}",
  "records.unknown": "???",
  "records.unseen": "Noch nicht gesehen",
  "records.honor": "Titel: {t}",
  "records.warning": "* In diesem Browser können keine Daten gespeichert werden. Spielen kannst du trotzdem.",
  "records.close": "Schließen",
  "sep.list": ", ",
  "sep.colon": ": ",
  "sep.slash": " / ",
  "sep.space": " "
 },
 "data": {
  "characters": {
   "makoto": {
    "name": "Makoto Kazama",
    "role": "Fahrender Händler (du)",
    "trait": "Ein Schlitzohr mit weichem Herzen, das an niemandem in Not vorbeigehen kann."
   },
   "toki": {
    "name": "Toki Hanamura",
    "role": "Vorsitzende der Einkaufsstraße",
    "hint": "Leitet den Händlerverein. Kann nichts Krummes ausstehen.",
    "trait": "Streng im Geschäft, aber nachsichtig mit allen, die ehrlich spielen.",
    "reactions": {
     "like": "„Hmpf. Ausnahmsweise redest du mal vernünftig.“",
     "dislike": "„Große Klappe, keine Manieren – das bist du!“"
    }
   },
   "genzo": {
    "name": "Genzo Ono",
    "role": "Sturer Uhrmacher",
    "hint": "Ein Handwerker, der von seinem Können lebt. Traut keinen Schönrednern.",
    "trait": "Hasst Flunkereien und Schmeicheleien. Achtet Ehrlichkeit und echtes Können.",
    "reactions": {
     "like": "„Hm. Der Junge hat ja Verstand.“",
     "dislike": "„Mach dich nicht über einen Handwerker lustig!“"
    }
   },
   "koharu": {
    "name": "Koharu",
    "role": "Neugierige Kundin",
    "hint": "Eine Kundin, die alles lustig findet.",
    "trait": "Liebt alles, was Spaß macht – und erzählt es noch lieber weiter.",
    "reactions": {
     "like": "„Ahaha! Das erzähl ich allen!“"
    }
   },
   "matsuko": {
    "name": "Matsuko",
    "role": "Meisterin im Feilschen",
    "hint": "Eine Feilsch-Meisterin. Öffnet ihr Portemonnaie nie umsonst.",
    "trait": "Die beste Feilscherin im Viertel. Schwach bei cleveren Angeboten und Komplimenten.",
    "reactions": {
     "like": "„Oh, jetzt sprichst du meine Sprache!“",
     "dislike": "„Versuch bloß nicht, dich hier rauszuschmeicheln!“"
    }
   },
   "ginji": {
    "name": "Ginji",
    "role": "Rivalisierender Standbesitzer",
    "hint": "Der Konkurrent vom Nachbarstand.",
    "trait": "Ein Rivale, der aber nie Nein zu einem guten, cleveren Wettstreit sagt.",
    "reactions": {
     "like": "„Heh. Nicht übel, Kumpel.“",
     "dislike": "„Ach, so läuft das? Dann schone ich dich auch nicht!“"
    }
   },
   "kenta": {
    "name": "Kenta",
    "role": "Junge aus der Nachbarschaft",
    "hint": "Ein Nachbarsjunge mit feiner Nase für Ausreden von Erwachsenen.",
    "trait": "Durchschaut Tricks mit spitzen Fragen. Mag ehrliche Antworten.",
    "reactions": {
     "like": "„Hehe, Onkel, du bist echt nett!“",
     "dislike": "„Das ist geschummelt!“"
    }
   },
   "sayori": {
    "name": "Sayori",
    "role": "Verirrte Reisende",
    "hint": "Eine stille Reisende, die sich verlaufen hat.",
    "trait": "Still und aufrichtig. Vergisst nie, wer ihr in der Not geholfen hat.",
    "reactions": {
     "like": "„Wie nett von Ihnen … vielen, vielen Dank.“",
     "dislike": "„Ähm … das ist ein bisschen zu viel.“"
    }
   },
   "crowd": {
    "name": "Die Schaulustigen",
    "role": "Leute auf der Einkaufsstraße",
    "hint": "Die Leute, die von der Straße aus zusehen.",
    "trait": "Jubeln bei einem guten Spruch und buhen jeden aus, der zu weit geht.",
    "reactions": {
     "like": "„Guter Spruch!“ „Zeig’s ihnen, Kumpel!“"
    }
   },
   "tamura": {
    "name": "Wachtmeister Tamura",
    "role": "Polizist im Viertel",
    "hint": "Der Streifenpolizist im Viertel. Streng, was Regeln angeht.",
    "trait": "Lässt keine Ausflucht durchgehen, wird aber weich bei ehrlichen Antworten und guten Taten.",
    "reactions": {
     "like": "„Hm. Eine lobenswerte Haltung.“",
     "dislike": "„Wollen Sie einen Beamten zum Narren halten?“"
    }
   },
   "ume": {
    "name": "Oma Ume",
    "role": "Das Gedächtnis der Straße",
    "hint": "Eine gesprächige alte Dame.",
    "trait": "Mag alle, die sich ihre Geschichten anhören, und einen guten Witz. Durchschaut Schmeicheleien sofort.",
    "reactions": {
     "like": "„Hoho, in dir steckt was, Schätzchen.“",
     "dislike": "„Mit Schmeicheleien kriegst du bei einer alten Frau gar nichts.“"
    }
   },
   "shinji": {
    "name": "Shinji",
    "role": "Bummelnder Büroangestellter",
    "hint": "Bei diesem Kunden weiß man nie, ob er wirklich kaufen will.",
    "trait": "Lässt sich auf eine flotte Flunkerei oder Witz ein, aber zu viel Ehrlichkeit langweilt ihn.",
    "reactions": {
     "like": "„Ha, du bist ja lustig. Ich nehm eins.“",
     "dislike": "„Hm. Langweilig.“"
    }
   },
   "tatsu": {
    "name": "Tatsugoro",
    "role": "Fischerboss",
    "hint": "Der Anführer der Fischer vom Hafen Shiomi.",
    "trait": "Liebt große, fröhliche Sprüche und Leute, die anpacken. Hasst Schmeicheleien.",
    "reactions": {
     "like": "„Ha! Du gefällst mir!“",
     "dislike": "„Schönredner werfen wir ins Meer.“"
    }
   },
   "minami": {
    "name": "Minami",
    "role": "Taucherin im Hafen",
    "hint": "Eine Taucherin, die die Strandkinder heiß und innig lieben.",
    "trait": "Sorgt sich um die Kinder. Mag klare Worte und gute Witze, keine Übertreibungen.",
    "reactions": {
     "like": "„Heh. Du bist in Ordnung.“",
     "dislike": "„Kinder glauben so was. Lass das.“"
    }
   },
   "seikichi": {
    "name": "Seikichi",
    "role": "Junger Gasthauswirt",
    "hint": "Der junge Herr eines alten Gasthauses in Yunosawa.",
    "trait": "Schwach bei Schmeicheleien, liebt clevere Verkaufssprüche. Zu viel Ehrlichkeit verdirbt ihm die Laune.",
    "reactions": {
     "like": "„Oh, das gefällt mir.“",
     "dislike": "„Na, das ist ja ein Stimmungskiller.“"
    }
   },
   "shige": {
    "name": "Shigezo",
    "role": "Älterer Kurgast",
    "hint": "Ein älterer Herr, der seinen kranken Rücken kurieren will.",
    "trait": "Weich bei Ehrlichkeit und Freundlichkeit. Hält nichts von Allheilmittel-Versprechen.",
    "reactions": {
     "like": "„Hm. Dir kann man trauen.“",
     "dislike": "„Veräppel keinen alten Mann.“"
    }
   },
   "oshin": {
    "name": "Oshin",
    "role": "Teehaus-Wirtin",
    "hint": "Führt das Bergteehaus ganz allein.",
    "trait": "Schätzt Freundlichkeit zu Reisenden und ehrlichen Handel. Kann Flunkereien nicht ausstehen.",
    "reactions": {
     "like": "„Für einen Reisenden bist du recht aufmerksam.“",
     "dislike": "„Wer auf diesem Pass flunkert, den holt der Tengu.“"
    }
   },
   "genta": {
    "name": "Genta",
    "role": "Lastwagenfahrer",
    "hint": "Ein lauter Fahrer, der jeden Tag die Passstraße fährt.",
    "trait": "Liebt große Sprüche und scharfe Witze. Hasst Schleimerei.",
    "reactions": {
     "like": "„Ha! Du gefällst mir – steig ein!“",
     "dislike": "„Mit Schmeichelei fährst du nicht mit.“"
    }
   },
   "mido": {
    "name": "Der alte Herr Mido",
    "role": "Alter Herr aus Samurai-Haus",
    "hint": "Ein stolzer alter Herr in einem alten Anwesen unterhalb der Burg.",
    "trait": "Schätzt höfliches Lob und Aufrichtigkeit. Findet Witzeleien ordinär.",
    "reactions": {
     "like": "„Hm. Du weißt, was sich gehört.“",
     "dislike": "„Zügle deine lose Zunge.“"
    }
   },
   "chiyo": {
    "name": "Chiyo",
    "role": "Tochter des Süßwarenladens",
    "hint": "Das fröhliche Gesicht eines alten Süßwarenladens in der Burgstadt.",
    "trait": "Mag kluge Sprüche und Hilfsbereitschaft. Durchschaut Flunkereien sofort.",
    "reactions": {
     "like": "„Hehe, du bist ja lustig.“",
     "dislike": "„Das ist gelogen, oder?“"
    }
   },
   "fumi": {
    "name": "Fumi",
    "role": "Marktfrau am Morgenmarkt",
    "hint": "Eine zähe Marktfrau, die schon vor Sonnenaufgang am Markt steht.",
    "trait": "Mag ehrlichen Handel und gute Witze. Traut keinem Schmeichler.",
    "reactions": {
     "like": "„So gefällt mir das!“",
     "dislike": "„Es ist eiskalt, aber dein Mundwerk läuft ganz schön warm.“"
    }
   },
   "fuyukichi": {
    "name": "Fuyukichi",
    "role": "Heimkehrer aus der Großstadt",
    "hint": "Ein gutmütiger junger Mann, gerade zurück von der Arbeit in der Stadt.",
    "trait": "Schmilzt bei Lob dahin und kann Hilfe nicht abschlagen. Hat genug von Flunkereien.",
    "reactions": {
     "like": "„Hehe, jetzt werd ich ja rot.“",
     "dislike": "„Mit solchen Sprüchen hat man mich in der Stadt reingelegt …“"
    }
   },
   "chinnen": {
    "name": "Chinnen",
    "role": "Lehrling des Hallenwarts",
    "hint": "Ein frecher junger Lehrling in der alten Halle.",
    "trait": "Liebt lustige Geschichten und große Flunkereien. Sagt, Schmeichelei stört beim Lernen.",
    "reactions": {
     "like": "„Wow, toll! Sag’s bloß nicht dem Hallenwart.“",
     "dislike": "„Durch Schmeichelei werden meine Aufgaben auch nicht kürzer.“"
    }
   },
   "kakunen": {
    "name": "Hallenwart Kakunen",
    "role": "Hüter der Komyo-Halle",
    "hint": "Ein sanfter alter Mann, der über die Stadt um die alte Halle wacht.",
    "trait": "Freut sich über aufrichtige Worte und helfende Hände. Runzelt still die Stirn bei Flunkereien.",
    "reactions": {
     "like": "„Ein feiner Geist. Das Glück sieht so etwas.“",
     "dislike": "„Eine bequeme Notlüge, zu weit gedehnt, ist eine Lüge.“"
    }
   },
   "iwao": {
    "name": "Iwao",
    "role": "Bergmann",
    "hint": "Ein Bergmann, stolz auf seine Kraft.",
    "trait": "Mag kühne Sprüche und Leute, die schwitzen. Kann schlaue Wortspiele nicht leiden.",
    "reactions": {
     "like": "„Ha! Du gefällst mir, Kleiner!“",
     "dislike": "„Red deutlich – deine feinen Worte versteh ich nicht!“"
    }
   },
   "tome": {
    "name": "Tome",
    "role": "Mutter der Bergarbeitersiedlung",
    "hint": "Die herzliche Mutter, die sich um die Bergarbeitersiedlung kümmert.",
    "trait": "Mag ehrliche Leute, die gut zu Kindern und Alten sind. Hat genug von süßen Worten.",
    "reactions": {
     "like": "„Du bist ein guter Junge.“",
     "dislike": "„Heb dir das für die Männer am Zahltag auf.“"
    }
   },
   "manabu": {
    "name": "Manabu",
    "role": "Abgebrannter Student",
    "hint": "Ein logikverliebter Student mit winzigem Taschengeld.",
    "trait": "Mag schlüssige Argumente und schnellen Witz. Immun gegen Schmeicheleien.",
    "reactions": {
     "like": "„Verstehe – das ist logisch.“",
     "dislike": "„Schmeichelei öffnet mein Portemonnaie nicht. Es ist eh leer.“"
    }
   },
   "poem": {
    "name": "Der Wirt vom Poem",
    "role": "Café-Besitzer",
    "hint": "Besitzer des Café Poem im Studentenviertel.",
    "trait": "Schwach bei stilvollen Formulierungen und Komplimenten. Findet Flunkereien geschmacklos.",
    "reactions": {
     "like": "„Sehr stilvoll. Der Kaffee geht aufs Haus.“",
     "dislike": "„Wie geschmacklos.“"
    }
   },
   "kaizo": {
    "name": "Kaizo",
    "role": "Fährkapitän",
    "hint": "Kapitän der Fähre zwischen Insel und Festland.",
    "trait": "Mag klare Worte und große, fröhliche Sprüche. Wirft Schmeichelei über Bord.",
    "reactions": {
     "like": "„Gut, du gefällst mir. Für die Heimfahrt geb ich dir Rabatt.“",
     "dislike": "„Soll die Brandung deine Schmeicheleien davontragen.“"
    }
   },
   "kame": {
    "name": "Großmama Kame",
    "role": "Inselalleswisserin",
    "hint": "Eine alte Frau, die alles über die Insel weiß.",
    "trait": "Mag nette Leute und gute Witze. Verbreitet jede Flunkerei auf der ganzen Insel.",
    "reactions": {
     "like": "„Ach je, du bist ja ein Spaßvogel.“",
     "dislike": "„Wer auf dieser Insel lügt, von dem weiß es morgen jeder.“"
    }
   }
  },
  "towns": {
   "hiyori": {
    "name": "Einkaufsstraße Hiyori-cho",
    "blurb": "Eine altmodische Einkaufsstraße voller vertrauter Gesichter."
   },
   "shiomi": {
    "name": "Hafen Shiomi",
    "blurb": "Ein Hafenstädtchen voller Fischer und Taucherinnen. Große Sprüche kommen gut an."
   },
   "yunosawa": {
    "name": "Heiße Quellen Yunosawa",
    "blurb": "Ein dampfender Kurort mit heißen Quellen. Gasthausgäste sitzen das Geld locker."
   },
   "touge": {
    "name": "Teehaus-Rast Toge",
    "blurb": "Ein Rastort am Bergpass, wo Reisende auf einen Tee einkehren. Eilige Gäste, gemächliches Teehaus."
   },
   "joka": {
    "name": "Burgstadt Tsurumi",
    "blurb": "Eine Burgstadt, berühmt für Süßigkeiten. Viele Leute legen hier Wert auf Tradition."
   },
   "yukimi": {
    "name": "Morgenmarkt Yukimi",
    "blurb": "Ein verschneites Städtchen im Norden. Der Morgenmarkt öffnet vor Sonnenaufgang."
   },
   "monzen": {
    "name": "Komyo-Hallenstadt",
    "blurb": "Ein Städtchen rund um eine große alte Halle, belebt von Besuchern und Jahrmärkten."
   },
   "kuroiwa": {
    "name": "Bergbaustadt Kuroiwa",
    "blurb": "Eine Kohlebergbaustadt. Am Zahltag erwacht die ganze Stadt zum Leben."
   },
   "aoba": {
    "name": "Studentenviertel Aobadai",
    "blurb": "Ein hügeliges Uni-Viertel. Kein Geld, aber endlose Debatten und Gelächter."
   },
   "nagi": {
    "name": "Insel Nagi",
    "blurb": "Eine kleine Insel, nur per Fähre erreichbar – hier kennt jeder jeden."
   }
  },
  "goods": {
   "candy": {
    "name": "Regenbogen-Minzdrops",
    "blurb": "Flunkerei-Umsatz +20 %"
   },
   "opener": {
    "name": "Der Alles-Öffner",
    "blurb": "Witz-Umsatz +25 %"
   },
   "cat": {
    "name": "Winkekatzen-Anhänger",
    "blurb": "Ehrlichkeit / Anpacken: Herz +4"
   },
   "driver": {
    "name": "Universal-Schraubenzieher",
    "blurb": "Umsatz +40 % beim Handwerker oder beim Polizisten"
   },
   "fan": {
    "name": "Washi-Papierfächer",
    "blurb": "Umsatz +30 % im letzten Akt (abends)"
   },
   "whistle": {
    "name": "Spielzeugpfeife",
    "blurb": "Bei Kenta oder Koharu: Lacher +6, Herz +2"
   }
  },
  "endings": {
   "chaos": {
    "name": "Tumult in der Einkaufsstraße",
    "title": "Legende der Flunkerei",
    "text": "Das Geplapper kam so gut an, dass die Menge überquoll und der Händlerverein es auf die Tagesordnung setzte. Makoto packte vor Sonnenaufgang zusammen und verließ still und heimlich die Stadt."
   },
   "humanity": {
    "name": "Der gutherzige Wanderer",
    "title": "Immer willkommen",
    "text": "Der Umsatz war bescheiden, doch beim Abschied steckte ihm der Gemüsehändler Gemüse zu und der Dango-Laden ein eingepacktes Naschwerk. „Komm jederzeit wieder“ – diese Worte waren der schönste Gewinn."
   },
   "prosperity": {
    "name": "Ein florierender Stand",
    "title": "Bester Marktschreier von Hiyori-cho",
    "text": "Ausverkauft, das Portemonnaie prall gefüllt … bis auf dem Heimweg eine Mutter mit Kind in Not irgendwie die Hälfte der Tageseinnahmen bekam."
   },
   "laughter": {
    "name": "Meister der Lacher",
    "title": "Publikumsliebling",
    "text": "Der Umsatz war mittelprächtig. Aber „Den Kerl will ich nochmal reden hören!“ – und am nächsten Morgen wartete schon eine Menschentraube."
   },
   "wander": {
    "name": "Morgen, ein neuer Horizont",
    "title": "Unbekümmerter Händler",
    "text": "Kein großer Gewinn, kein großer Ärger. Im Abendrot schultert Makoto das Bündel und zieht weiter in den nächsten Ort. „So, wo bau ich morgen meinen Stand auf?“"
   }
  },
  "journeyEndings": {
   "j_grand": {
    "name": "Ein großes Finale",
    "title": "Händler von Rang und Namen",
    "text": "Zehn Orte voller Gewinn, Gelächter und neuer Bande. Als Makoto am Strand von Nagi den letzten Stand schließt, wartet auf der Fähre ein Bündel Briefe aus allen Orten."
   },
   "j_chaos": {
    "name": "Pechvogel",
    "title": "Berüchtigter Unruhestifter",
    "text": "Der Ärger folgte Makoto von Ort zu Ort – manche Tage endeten fast mit einer Vertreibung. Schon vor der letzten Insel ging das Gerücht um: „Der Marktschreier kommt!“ Trotzdem zieht Makoto leichten Schrittes weiter."
   },
   "j_kind": {
    "name": "Der freundliche Weg",
    "title": "Überall willkommen",
    "text": "Die Gewinne waren bescheiden. Doch in allen zehn Orten sagt nun jemand: „Komm jederzeit wieder.“ Das ist das größte Glück von allen."
   },
   "j_rich": {
    "name": "Berühmter Händler",
    "title": "Reisender mit Spitzenumsatz",
    "text": "Zehn Orte, verkauft und wieder verkauft. Das schwere Portemonnaie im Arm, faltet Makoto die Karte für die nächste Reise auf."
   },
   "j_onward": {
    "name": "Weiter zur nächsten Reise",
    "title": "Wanderer der Winde",
    "text": "Zehn Orte ohne großes Glück und ohne großen Ärger – und doch hinterließ jeder eine kleine Erinnerung. Auch heute macht sich Makoto auf zur nächsten Reise."
   }
  },
  "townEndings": {
   "shiomi": {
    "chaos": {
     "name": "Tumult im Hafen Shiomi",
     "title": "Legendärer Flunkerer",
     "text": "Angestachelt von seinen Sprüchen feierten die Fischer ein riesiges Fest am Kai, und Makoto wurde zur Fischereigenossenschaft zitiert. Er verschwand hinter dem ersten Boot, das im Morgengrauen auslief."
    },
    "humanity": {
     "name": "Freundlichkeit in der Meeresbrise",
     "title": "Immer willkommen",
     "text": "Der Umsatz war bescheiden, doch beim Abschied gaben ihm die Fischer getrockneten Fisch und die Taucherinnen eine Muschelkette. „Komm wieder, hörst du?“ – von der Meeresbrise getragen, war das der schönste Gewinn."
    },
    "prosperity": {
     "name": "Blühender Hafen",
     "title": "Bester Marktschreier von Shiomi",
     "text": "Ausverkauft, das Portemonnaie prall gefüllt … bis er am Kai einen jungen Fischer traf, der seine Netze verloren hatte, und ihm plötzlich die Hälfte der Einnahmen in die Hand drückte."
    },
    "laughter": {
     "name": "Hafen-Komiker",
     "title": "Meister der Lacher",
     "text": "Der Umsatz war mittelprächtig. Aber die Fischer lachten beim Trinken noch lange über seine Sprüche – und am nächsten Morgen draußen auf den Booten gleich wieder."
    },
    "wander": {
     "name": "Morgen, der Duft des Meeres",
     "title": "Unbekümmerter Händler",
     "text": "Kein großer Gewinn, kein großer Ärger. Am Hafen im Abendrot schultert Makoto sein Bündel und zieht los, angeschoben von der Seeluft. „So, wo bau ich morgen auf?“"
    }
   },
   "yunosawa": {
    "chaos": {
     "name": "Tumult in Yunosawa",
     "title": "Legendärer Flunkerer",
     "text": "Von seinen Sprüchen erhitzte Kurgäste feierten die ganze Nacht, und er wurde Thema bei der Versammlung der Gasthauswirte. Makoto entwischte im Schutz des Dampfes."
    },
    "humanity": {
     "name": "Freundlichkeit im Dampf",
     "title": "Immer willkommen",
     "text": "Der Umsatz war bescheiden, doch beim Abschied schenkte ihm das Zimmermädchen Thermal-Dampfbrötchen und ein Kurgast ein Handtuch. „Kommen Sie wieder“ – das war der schönste Gewinn."
    },
    "prosperity": {
     "name": "Blühender Kurort",
     "title": "Bester Marktschreier von Yunosawa",
     "text": "Ausverkauft, das Portemonnaie prall gefüllt … bis er ein altes Ehepaar traf, das sein Gasthaus nicht bezahlen konnte, und ihm plötzlich die Hälfte der Einnahmen gab."
    },
    "laughter": {
     "name": "Komiker im Dampf",
     "title": "Meister der Lacher",
     "text": "Der Umsatz war mittelprächtig. Aber die Gäste sagten, sie hätten „im Bad laut losgelacht, als sie an die Sprüche dachten“, und kamen am nächsten Tag im Bademantel wieder."
    },
    "wander": {
     "name": "Morgen, hinter dem Dampf",
     "title": "Unbekümmerter Händler",
     "text": "Kein großer Gewinn, kein großer Ärger. Nach einem Bad schultert Makoto sein Bündel und verschwindet im Dampf. „So, wo bau ich morgen auf?“"
    }
   },
   "touge": {
    "chaos": {
     "name": "Tumult am Pass",
     "title": "Legendärer Flunkerer",
     "text": "Reisende nahmen seine Sprüche für bare Münze und sorgten für Aufruhr auf der Passstraße, und er wurde ins Amt des Rastortes bestellt. Makoto schlich sich im Nebel den Berg hinunter."
    },
    "humanity": {
     "name": "Freundlichkeit am Pass",
     "title": "Immer willkommen",
     "text": "Der Umsatz war bescheiden, doch beim Abschied packte ihm die Teehaus-Wirtin Reisbällchen ein und ein Fahrer hielt ihm einen Platz im Lastwagen frei. „Komm mal wieder über den Pass“ – das war der schönste Gewinn."
    },
    "prosperity": {
     "name": "Blühende Teehaus-Rast",
     "title": "Bester Marktschreier am Pass",
     "text": "Ausverkauft, das Portemonnaie prall gefüllt … bis er eine alte Händlerin traf, die sich am Pass den Knöchel verstaucht hatte, und ihr plötzlich die Hälfte der Einnahmen gab."
    },
    "laughter": {
     "name": "Komiker vom Pass",
     "title": "Meister der Lacher",
     "text": "Der Umsatz war mittelprächtig. Aber die Reisenden sagten, sie hätten „den ganzen Pass hinüber gelacht“, und nahmen die Geschichte mit."
    },
    "wander": {
     "name": "Morgen, über den Pass",
     "title": "Unbekümmerter Händler",
     "text": "Kein großer Gewinn, kein großer Ärger. Nach einer Tasse Tee schultert Makoto sein Bündel und steigt den Pass im Abendrot hinab. „So, wo bau ich morgen auf?“"
    }
   },
   "joka": {
    "chaos": {
     "name": "Tumult in der Burgstadt",
     "title": "Legendärer Flunkerer",
     "text": "Seine Sprüche wurden Stadtgespräch, und Beamte der Burg kamen zur Kontrolle. Makoto packte vor Sonnenaufgang zusammen und verließ leise die Stadt."
    },
    "humanity": {
     "name": "Freundlichkeit in der Burgstadt",
     "title": "Immer willkommen",
     "text": "Der Umsatz war bescheiden, doch beim Abschied schenkte ihm die Tochter des Süßwarenladens Klößchen und der alte Herr einen Abschiedsfächer. „Beehren Sie uns bald wieder“ – das war der schönste Gewinn."
    },
    "prosperity": {
     "name": "Blühende Burgstadt",
     "title": "Bester Marktschreier von Tsurumi",
     "text": "Ausverkauft, das Portemonnaie prall gefüllt … bis er einen alten Handwerker traf, der kurz davor war, seinen Laden zu schließen, und ihm plötzlich die Hälfte der Einnahmen gab."
    },
    "laughter": {
     "name": "Komiker der Burgstadt",
     "title": "Meister der Lacher",
     "text": "Der Umsatz war mittelprächtig. Aber die Leute meinten, „so hat in dieser steifen Stadt noch nie jemand gelacht“, und am nächsten Tag kam wieder eine Menge zusammen."
    },
    "wander": {
     "name": "Morgen, die Burg im Rücken",
     "title": "Unbekümmerter Händler",
     "text": "Kein großer Gewinn, kein großer Ärger. Mit einem Blick zurück auf die Burg im Abendrot schultert Makoto sein Bündel. „So, wo bau ich morgen auf?“"
    }
   },
   "yukimi": {
    "chaos": {
     "name": "Tumult am Morgenmarkt",
     "title": "Legendärer Flunkerer",
     "text": "Seine Sprüche stürzten den ganzen Markt ins Chaos, und er wurde Thema beim Schneeräum-Komitee. Makoto packte im Schein des Schnees zusammen und verschwand leise."
    },
    "humanity": {
     "name": "Freundlichkeit im Schneeland",
     "title": "Immer willkommen",
     "text": "Der Umsatz war bescheiden, doch beim Abschied gab ihm die Marktfrau eingelegtes Gemüse und Fuyukichi eine handgestrickte Mütze. „Komm wieder, wenn es schneit“ – das war der schönste Gewinn."
    },
    "prosperity": {
     "name": "Blühender Morgenmarkt",
     "title": "Bester Marktschreier von Yukimi",
     "text": "Ausverkauft, das Portemonnaie prall gefüllt … bis er eine Familie traf, deren Dach unter dem Schnee eingebrochen war, und ihr plötzlich die Hälfte der Einnahmen gab."
    },
    "laughter": {
     "name": "Komiker vom Morgenmarkt",
     "title": "Meister der Lacher",
     "text": "Der Umsatz war mittelprächtig. Aber die Leute sagten: „Bei seinen Sprüchen vergisst man die Kälte“, und kamen am nächsten Morgen vor Sonnenaufgang wieder."
    },
    "wander": {
     "name": "Morgen, der verschneite Weg",
     "title": "Unbekümmerter Händler",
     "text": "Kein großer Gewinn, kein großer Ärger. Spuren im frischen Schnee hinterlassend, schultert Makoto sein Bündel. „So, wo bau ich morgen auf?“"
    }
   },
   "monzen": {
    "chaos": {
     "name": "Tumult in der Hallenstadt",
     "title": "Legendärer Flunkerer",
     "text": "Die Menge quoll über den Platz vor der alten Halle, und er wurde Thema bei der Sitzung des Hallenrats. Makoto entwischte, bevor die Morgenglocke schlug."
    },
    "humanity": {
     "name": "Freundlichkeit vor der Halle",
     "title": "Immer willkommen",
     "text": "Der Umsatz war bescheiden, doch beim Abschied schenkte ihm der Hallenwart einen Glücksbringer, und der kleine Chinnen steckte ihm heimlich ein Brötchen zu. „Besuch uns wieder“ – das war der schönste Gewinn."
    },
    "prosperity": {
     "name": "Blühende Hallenstadt",
     "title": "Bester Marktschreier vor der Halle",
     "text": "Ausverkauft, das Portemonnaie prall gefüllt … bis er eine Mutter mit Kind sah, die mit leeren Händen vor der Halle stand, und ihr plötzlich die Hälfte der Einnahmen gab."
    },
    "laughter": {
     "name": "Komiker der Hallenstadt",
     "title": "Meister der Lacher",
     "text": "Der Umsatz war mittelprächtig. Aber so viele kamen „eher wegen seiner Sprüche als wegen der Halle“, dass sogar der Hallenwart schief lächelte."
    },
    "wander": {
     "name": "Morgen, mit dem Glockenschlag",
     "title": "Unbekümmerter Händler",
     "text": "Kein großer Gewinn, kein großer Ärger. Zum Klang der Abendglocke schultert Makoto sein Bündel. „So, wo bau ich morgen auf?“"
    }
   },
   "kuroiwa": {
    "chaos": {
     "name": "Tumult in der Bergbaustadt",
     "title": "Legendärer Flunkerer",
     "text": "Die Bergleute gerieten so in Fahrt, dass sie mit ihren Lohntüten durch die Straßen zogen, und er wurde Thema bei der Gewerkschaftssitzung. Makoto verschwand in der Menge der Nachtschicht."
    },
    "humanity": {
     "name": "Freundlichkeit in der Bergbaustadt",
     "title": "Immer willkommen",
     "text": "Der Umsatz war bescheiden, doch beim Abschied gab ihm Tome eine Brotdose und Iwao ein poliertes Stück Kohle als Glücksbringer. „Komm wieder, hörst du?“ – das war der schönste Gewinn."
    },
    "prosperity": {
     "name": "Zahltags-Boom",
     "title": "Bester Marktschreier von Kuroiwa",
     "text": "Ausverkauft, das Portemonnaie prall gefüllt … bis er die Familie eines verunglückten Bergmanns traf und ihr plötzlich die Hälfte der Einnahmen gab."
    },
    "laughter": {
     "name": "Komiker der Bergbaustadt",
     "title": "Meister der Lacher",
     "text": "Der Umsatz war mittelprächtig. Aber die Bergleute sagten, sie hätten „sogar unten im Stollen noch gelacht“, und kamen am nächsten Tag nach der Schicht wieder."
    },
    "wander": {
     "name": "Morgen, vorbei an der Halde",
     "title": "Unbekümmerter Händler",
     "text": "Kein großer Gewinn, kein großer Ärger. Mit Blick auf die im Abendrot glühende Abraumhalde schultert Makoto sein Bündel. „So, wo bau ich morgen auf?“"
    }
   },
   "aoba": {
    "chaos": {
     "name": "Tumult im Studentenviertel",
     "title": "Legendärer Flunkerer",
     "text": "Die Studenten debattierten die ganze Nacht über seine Sprüche, und er wurde ins Studierendenbüro der Uni bestellt. Makoto packte vor Sonnenaufgang zusammen und ging leise den Hügel hinab."
    },
    "humanity": {
     "name": "Freundlichkeit im Studentenviertel",
     "title": "Immer willkommen",
     "text": "Der Umsatz war bescheiden, doch beim Abschied gab ihm Manabu ein Dankesgedicht auf einem Heftzettel und der Wirt eine Tüte Kaffeebohnen. „Komm wieder“ – das war der schönste Gewinn."
    },
    "prosperity": {
     "name": "Boom auf dem Hügel",
     "title": "Bester Marktschreier von Aobadai",
     "text": "Ausverkauft, das Portemonnaie prall gefüllt … bis er einen Studenten traf, dessen Unterhalt ausgeblieben war und der die Studiengebühren nicht zahlen konnte, und ihm plötzlich die Hälfte der Einnahmen gab."
    },
    "laughter": {
     "name": "Komiker des Studentenviertels",
     "title": "Meister der Lacher",
     "text": "Der Umsatz war mittelprächtig. Aber die Studenten nannten es „lustiger als Lernen“, schwänzten die Vorlesung und kamen am nächsten Tag wieder."
    },
    "wander": {
     "name": "Morgen, hinter dem Hügel",
     "title": "Unbekümmerter Händler",
     "text": "Kein großer Gewinn, kein großer Ärger. Mit dem Gesang der Studenten im Rücken schultert Makoto sein Bündel und geht den Hügel hinab. „So, wo bau ich morgen auf?“"
    }
   },
   "nagi": {
    "chaos": {
     "name": "Tumult auf Nagi",
     "title": "Legendärer Flunkerer",
     "text": "Über Nacht sprachen sich seine Sprüche auf der ganzen Insel herum, und er wurde Thema bei der Inselversammlung. Makoto sprang auf die erste Fähre und verschwand leise."
    },
    "humanity": {
     "name": "Freundlichkeit auf der Insel",
     "title": "Immer willkommen",
     "text": "Der Umsatz war bescheiden, doch beim Abschied gab ihm Großmama Kame braunen Zucker, und Kapitän Kaizo hielt ihm den besten Platz auf der Fähre frei. „Komm mal wieder rüber“ – das war der schönste Gewinn."
    },
    "prosperity": {
     "name": "Blühende Insel",
     "title": "Bester Marktschreier von Nagi",
     "text": "Ausverkauft, das Portemonnaie prall gefüllt … bis er einen Inselfischer traf, dessen Boot der Taifun zerstört hatte, und ihm plötzlich die Hälfte der Einnahmen gab."
    },
    "laughter": {
     "name": "Insel-Komiker",
     "title": "Meister der Lacher",
     "text": "Der Umsatz war mittelprächtig. Aber „die ganze Insel macht seine Sprüche nach“, hieß es, und am nächsten Tag versammelten sich alle wieder am Anleger."
    },
    "wander": {
     "name": "Morgen, das ruhige Meer",
     "title": "Unbekümmerter Händler",
     "text": "Kein großer Gewinn, kein großer Ärger. Mit Blick auf das stille Abendmeer schultert Makoto sein Bündel und geht an Bord der Fähre. „So, wo bau ich morgen auf?“"
    }
   }
  },
  "events": {
   "E01": {
    "title": "Die Feilscherin",
    "product": {
     "name": "Regenbogen-Minzdrops",
     "blurb": "Wechselt beim Lutschen die Farbe – eine Spezialität aus Hiyori-cho"
    },
    "dialogue": "Na, die Drops sind aber teuer. Mach die Hälfte runter, dann nehm ich drei Tüten.",
    "choices": {
     "A": {
      "text": "„Die Hälfte? Das sind Regenbogendrops! Halber Preis, dann kriegen Sie nur dreieinhalb Farben!“",
      "result": "Die Menge johlt, und die Dame öffnet lachend ihr Portemonnaie: „Dreieinhalb geht gar nicht!“"
     },
     "B": {
      "text": "„Die Hälfte geht nicht. Aber bei drei Tüten gibt’s eine vierte gratis!“",
      "result": "„Oh, du verstehst dein Handwerk“, sagt sie und kauft alle vier."
     },
     "C": {
      "text": "„Gegen so ein scharfes Auge wie Ihres hab ich keine Chance. Zwanzig Prozent Rabatt, nur für Sie.“",
      "result": "„Ein scharfes Auge, sagst du? Hohoho!“ Jetzt hat sie prächtige Laune."
     }
    }
   },
   "E02": {
    "title": "Zeig mal!",
    "product": {
     "name": "Der Alles-Öffner",
     "blurb": "Glasdeckel, Dosen und mehr – alles mit einem Werkzeug"
    },
    "dialogue": "Hey, hey, macht das Ding wirklich alles auf? Zeig’s mir, sofort!",
    "choices": {
     "A": {
      "text": "„Klar! Glasdeckel, Lagertüren, sogar ein verschlossenes Mädchenherz – plopp, alles geht auf!“",
      "result": "„Sogar Herzen?!“ Koharus Ruf lockt Schaulustige aus der ganzen Straße an."
     },
     "B": {
      "text": "„Probieren geht über Studieren. Fräulein, leihen Sie mir mal die störrische Limoflasche.“",
      "result": "Der Kronkorken springt zischend ab, und es gibt kleinen Applaus."
     },
     "C": {
      "text": "„Ehrlich gesagt? Richtig gut macht er nur Gläser und Dosen auf …“",
      "result": "„Ooch, das ist alles?“, sagt sie – und kauft trotzdem einen."
     }
    }
   },
   "E03": {
    "title": "Kaputt!",
    "product": {
     "name": "Siebenfach-Faltschirm",
     "blurb": "Eine neue Erfindung, die sich auf Handgröße falten lässt"
    },
    "dialogue": "Mitten in der Vorführung ein fieses KRACK. „He, der ist abgebrochen! So einen Schrott verkaufst du?“",
    "choices": {
     "A": {
      "text": "„Wie peinlich! Das Vorführstück ist kaputt. Wer sich Sorgen macht, kriegt einen umsonst.“",
      "result": "Die Entschuldigung ist so ehrlich, dass trotzdem mehrere Leute einen kaufen."
     },
     "B": {
      "text": "„Seht her: ‚Geknickt, aber nie gebrochen!‘ … Okay, er ist gebrochen. Hier dürft ihr lachen!“",
      "result": "Einen Moment Stille – dann bricht die ganze Menge in Gelächter aus."
     },
     "C": {
      "text": "„Der ist nicht kaputt, der hat sich verwandelt! Seht her – seine zweite Form!“",
      "result": "„Zweite Form!“ Das Getuschel wächst, bis die Menge die ganze Straße blockiert."
     }
    }
   },
   "E04": {
    "title": "Der Rivale",
    "product": {
     "name": "Pon-Pon-Schulterklopfer",
     "blurb": "Je mehr du klopfst, desto leichter die Schultern"
    },
    "dialogue": "Hehe. Tut mir leid, Kumpel. Heute kommt jeder Kunde an meinen Stand.",
    "choices": {
     "A": {
      "text": "„Hereinspaziert! Seine Ware klopft auf Schultern – meine klopft ans Tor des Schicksals!“",
      "result": "Die Menge schwenkt zu dir zurück, und Ginji verschränkt mit saurer Miene die Arme."
     },
     "B": {
      "text": "„Ginji, wie wär’s? Lass uns eine Doppelnummer machen.“",
      "result": "Die improvisierte Nummer schlägt ein. Beide Stände ziehen eine Menge an."
     },
     "C": {
      "text": "„Schluss mit dem Kundenklau. Ich schick die Leute zu dem Stand, der zu ihnen passt.“",
      "result": "Ginji blinzelt, dann grinst er verlegen: „Du bist ein komischer Kauz.“"
     }
    }
   },
   "E05": {
    "title": "Die Frage des Jungen",
    "product": {
     "name": "Winkekatzen-Anhänger",
     "blurb": "Bringt Glück … vielleicht"
    },
    "dialogue": "Onkel, bringt die Katze wirklich Glück? Der Mann, der letztes Jahr eine gekauft hat, hat bei der Tombola verloren.",
    "choices": {
     "A": {
      "text": "„Der hat sie falsch rum gehalten! Rechte Pfote fürs Geld, linke für Freunde, beide Pfoten hoch … und man gibt auf!“",
      "result": "Die Menge prustet los, aber Kenta schmollt: „Das ist geschummelt.“"
     },
     "B": {
      "text": "„Das Glück kommt nicht von der Katze – das bringst du selbst mit. Der Kleine hier feuert dich nur an.“",
      "result": "„Dann soll er mich anfeuern“, sagt Kenta und kauft eine von seinem Taschengeld."
     },
     "C": {
      "text": "„Schlaues Kerlchen! Nimm sie heute mit und teste sie. Wenn das Glück kommt, bezahlst du.“",
      "result": "Kenta ist begeistert. Am Abend kommt seine Mutter pflichtbewusst zum Bezahlen vorbei."
     }
    }
   },
   "E06": {
    "title": "Der sture Handwerker",
    "product": {
     "name": "Profi-Schraubenzieher",
     "blurb": "Ersatz-Bits für jede Schraube, ob groß oder klein"
    },
    "dialogue": "Spar dir das Gerede. Mal sehen, ob das was taugt – an dieser alten Wanduhr.",
    "choices": {
     "A": {
      "text": "„Am besten urteilen Sie mit den Händen. Bitte, testen Sie, so viel Sie wollen.“",
      "result": "Genzo dreht schweigend an den Schrauben der Uhr, dann sagt er nur: „… Nicht übel.“"
     },
     "B": {
      "text": "„Damit wird selbst ein Laie über Nacht zum Meister!“",
      "result": "„Mach dich nicht über Meister lustig!“ Genzos Donnerstimme hallt durch die ganze Straße."
     },
     "C": {
      "text": "„In Händen wie Ihren wird jedes Werkzeug zum Meisterstück.“",
      "result": "Genzo schnaubt. „Ich sagte doch, ich hab nichts für Schmeicheleien übrig.“"
     }
    }
   },
   "E07": {
    "title": "Eine Standpauke",
    "dialogue": "Makoto! Was ist das für ein Krach? Die Einkaufsstraße ist nicht deine private Bühne!",
    "choices": {
     "A": {
      "text": "„Entschuldigung, ich hab’s übertrieben. Ich helf beim Aufräumen.“",
      "result": "Toki funkelt eine Weile, dann nickt sie zur Ecke: „… Der Besen steht da drüben.“"
     },
     "B": {
      "text": "„Ha! Von Ihnen ausgeschimpft zu werden, ist eine Sehenswürdigkeit dieser Straße!“",
      "result": "Die Menge lacht, aber die Falte auf Tokis Stirn wird nur noch tiefer."
     },
     "C": {
      "text": "„Zur Wiedergutmachung geht ein Teil der heutigen Einnahmen an das Sommerfest.“",
      "result": "„… Das ist das Einzige an dir, worüber ich nicht lange böse sein kann.“"
     }
    }
   },
   "E08": {
    "title": "Die verirrte Reisende",
    "product": {
     "name": "Reiseglück-Beutelchen",
     "blurb": "Ein handgenähtes Beutelchen, das gute Reise wünscht"
    },
    "dialogue": "Entschuldigung, ich will zur alten Halle am Fluss, aber ich hab mich völlig verlaufen …",
    "choices": {
     "A": {
      "text": "„Ich mach kurz zu und bring Sie hin.“",
      "result": "Sayori verbeugt sich tief am Tor der alten Halle, und Makoto kommt irgendwie summend zurück."
     },
     "B": {
      "text": "„Für einen Ausflug zur Halle ist dieses Glücksbeutelchen genau richtig. Ich schreib Ihnen den Weg auf die Rückseite.“",
      "result": "Sayori kichert und kauft eins der Beutelchen."
     },
     "C": {
      "text": "„Immer geradeaus! Und probieren Sie meine Gute-Reise-Drops – wenn einer aufgelutscht ist, sind Sie da!“",
      "result": "Sayori kauft die Drops sofort … aber geradeaus geht es in eine Sackgasse."
     }
    }
   },
   "E09": {
    "title": "Plötzlicher Regen",
    "echo": "Genzo ruft: „Stell dich unter mein Vordach!“, und leiht dir die Markise seiner Werkstatt. Ware und Kundschaft bleiben trocken.",
    "product": {
     "name": "Washi-Papierfächer",
     "blurb": "Handbedruckte Fächer, ideal für Sommerfeste"
    },
    "dialogue": "Ein Platzregen durchnässt deine Papierfächer. Die Schaulustigen rufen: „Wahnsinn, es schüttet! Keiner hat einen Schirm dabei!“",
    "choices": {
     "A": {
      "text": "„Vergesst die Ware! Alle unter das Vordach meines Standes!“",
      "result": "Eng zusammengedrängt im Trockenen fühlen sich plötzlich alle wie alte Freunde."
     },
     "B": {
      "text": "„Tut mir leid, wenn meine Ware nass wird, bin ich erledigt. Ich pack erst ein!“",
      "result": "Die Ware ist gerettet, und der Rest verkauft sich nach dem Regen – aber der Anblick der klatschnass davonrennenden Leute piekst noch ein bisschen."
     },
     "C": {
      "text": "„Fächer über den Kopf und ab zum Bahnhof! Hundert Yen das Stück!“",
      "result": "Eine ganze Reihe Leute rennt mit Fächern über dem Kopf los, lachend durch den Regen."
     }
    }
   },
   "E10": {
    "title": "Der letzte Kunde des Tages",
    "echo": "Kenta bringt seine Mutter mit: „Der Mann ist echt nett!“ Sie kauft bei der Gelegenheit auch eine.",
    "product": {
     "name": "Die letzte Winkekatze",
     "blurb": "Heute nur noch eine übrig"
    },
    "dialogue": "In der Dämmerung greifen Kenta und ein feiner Herr gleichzeitig nach der letzten Winkekatze. „Oh …“",
    "choices": {
     "A": {
      "text": "„Sie gehört dir, Kleiner. Zahl einfach, was dein Taschengeld hergibt.“",
      "result": "Kenta rennt mit der Katze im Arm davon, und der Herr lüftet den Hut: „Stilvoll.“"
     },
     "B": {
      "text": "„Dann machen wir eine Versteigerung! Die letzte Winkekatze geht an den Meistbietenden!“",
      "result": "Der Herr gewinnt mit einem dicken Bündel Scheine, und Kenta geht weinend nach Hause."
     },
     "C": {
      "text": "„Mein Herr, ich liefere Ihnen morgen genau so eine. Heute ist der Junge dran!“",
      "result": "Beide gehen zufrieden. Makoto schreibt sich die Lieferung auf die Handfläche, damit er sie nicht vergisst."
     }
    }
   },
   "E11": {
    "title": "Dankbare Besucher",
    "product": {
     "name": "Reiseglück-Beutelchen",
     "blurb": "Ein handgenähtes Beutelchen, das gute Reise wünscht"
    },
    "dialogue": "Danke für vorhin. Ich hab allen in der alten Halle von Ihnen erzählt, und alle wollten vorbeischauen …",
    "choices": {
     "A": {
      "text": "„Na so was. Ich hab doch nur den Weg gezeigt – das ist zu viel der Ehre.“",
      "result": "Die Besucher kaufen ein Glücksbeutelchen nach dem anderen, und bald ist der Stand leer."
     },
     "B": {
      "text": "„Hereinspaziert, Leute! Mit diesem Beutelchen verzehnfacht sich euer Glück!“",
      "result": "Es verkauft sich gut, aber Makoto entgeht Sayoris kleiner, trauriger Blick nicht."
     },
     "C": {
      "text": "„Wo Sie schon so weit gekommen sind – bitte, für jeden eins, aufs Haus.“",
      "result": "„Sie haben so viel für uns getan“, sagen die Besucher und verbeugen sich beim Gehen immer wieder."
     }
    }
   },
   "E12": {
    "title": "Beschwerde wegen Sackgasse",
    "dialogue": "Makoto, die junge Reisende von vorhin ist in einer Sackgasse gestrandet! Was um alles in der Welt hast du ihr erzählt?",
    "choices": {
     "A": {
      "text": "„Oh nein! Ich such sie sofort und bring sie selbst zur Halle.“",
      "result": "Außer Atem holt Makoto sie ein, entschuldigt sich wieder und wieder und begleitet sie hin. Auf dem Rückweg wird Tokis Miene etwas weicher."
     },
     "B": {
      "text": "„Ich schäme mich. Ich wollte nur verkaufen und hab was Unbedachtes gesagt.“",
      "result": "„Gut, dass du’s einsiehst. Mach das ja nie wieder.“"
     },
     "C": {
      "text": "„Na ja, eine Sackgasse ist eben einer der kleinen Umwege des Lebens …“",
      "result": "Die Schaulustigen lachen, aber Toki schreit: „Das ist nicht zum Lachen!“"
     }
    }
   },
   "E13": {
    "title": "Ginji hilft aus",
    "product": {
     "name": "Pon-Pon-Schulterklopfer",
     "blurb": "Je mehr du klopfst, desto leichter die Schultern"
    },
    "dialogue": "He Kumpel, ich bin ausverkauft. Ich schick dir meine Kunden rüber – wie wär’s mit noch einer Runde Doppelnummer?",
    "choices": {
     "A": {
      "text": "„Darauf hab ich gewartet! Die berühmte Doppelnummer von Hiyori-cho, zweiter Teil!“",
      "result": "Die perfekt getimte Nummer zieht eine Menge an, und das Geschäft brummt bis Ladenschluss."
     },
     "B": {
      "text": "„Vielen Dank. Ich sag allen, dass Ginji sie geschickt hat.“",
      "result": "Die Kunden pendeln zwischen beiden Ständen, und Ginji lacht: „Wir halten zusammen.“"
     },
     "C": {
      "text": "„Jeder Kunde, den du schickst, gehört jetzt mir!“",
      "result": "Der Umsatz steigt, aber Ginji kehrt dir den Rücken: „Beißt die Hand, die dich füttert, was?“"
     }
    }
   },
   "E14": {
    "title": "Ginjis Rache",
    "product": {
     "name": "Regenbogen-Minzdrops",
     "blurb": "Wechselt beim Lutschen die Farbe – eine Spezialität aus Hiyori-cho"
    },
    "dialogue": "Heh, vorhin hast du mich ganz schön drangekriegt. Jetzt verkauf ich dieselben Drops zum halben Preis!",
    "choices": {
     "A": {
      "text": "„Halber Preis, halbe Farben! Den echten Regenbogen gibt’s nur hier!“",
      "result": "Der Preiskampf wird zur wilden Zwischenruf-Schlacht, und die Straße füllt sich mit Gaffern."
     },
     "B": {
      "text": "„Tut mir leid wegen vorhin. Wollen wir aufhören, uns die Kunden abzujagen?“",
      "result": "Ginji reibt sich die Nase. „… Solange du’s kapierst“, sagt er und hängt sein altes Preisschild wieder auf."
     },
     "C": {
      "text": "„Ich kauf deine Drops zum halben Preis, leg meine Sprüche drauf und verkauf sie zum doppelten. Abgemacht?“",
      "result": "Ginji lacht ungläubig los, und aus der Rache wird irgendwie ein gemeinsamer Verkauf."
     }
    }
   },
   "E15": {
    "title": "Die Streife",
    "product": {
     "name": "Standgenehmigung",
     "blurb": "Ordnungsgemäß beantragt … angeblich"
    },
    "dialogue": "’n Abend. Nur meine Runde. Ist dieser Stand ordnungsgemäß angemeldet?",
    "choices": {
     "A": {
      "text": "„Ja, hier bitte. Falls etwas fehlt, kümmere ich mich sofort darum.“",
      "result": "Der Wachtmeister prüft die Genehmigung, nickt – „Sehr gut“ – und kauft eine Packung Drops."
     },
     "B": {
      "text": "„Alles in Ordnung. Und dieser Artikel bringt auch Ihre verspannten Schultern in Ordnung, Herr Wachtmeister.“",
      "result": "Der Wachtmeister räuspert sich, aber seine Mundwinkel zucken."
     },
     "C": {
      "text": "„Anmeldung? Mein Mundwerk ist die einzige Genehmigung, die ich brauche!“",
      "result": "„Zeigen Sie mir Ihre Genehmigung!“ Bei seinem Bellen stieben die Schaulustigen auseinander."
     }
    }
   },
   "E16": {
    "title": "Nur mal gucken",
    "product": {
     "name": "Der Alles-Öffner",
     "blurb": "Glasdeckel, Dosen und mehr – alles mit einem Werkzeug"
    },
    "dialogue": "Hm, sieht interessant aus. Ich guck aber nur.",
    "choices": {
     "A": {
      "text": "„Gucken kostet nichts! Aber wer guckt, dessen Hand öffnet ganz von allein das Portemonnaie!“",
      "result": "„Ganz von allein!“ Shinji lacht – und öffnet tatsächlich sein Portemonnaie."
     },
     "B": {
      "text": "„Gucken kostet nichts, aber anfassen verrät mehr. Na los, nehmen Sie ihn in die Hand.“",
      "result": "Kaum hält er ihn, murmelt Shinji: „Oh, der ist ja gut.“"
     },
     "C": {
      "text": "„Gucker willkommen. Wenn’s Ihnen nicht gefällt, kaufen Sie’s nicht.“",
      "result": "„Okay, mach ich nicht“, sagt Shinji und geht, ohne etwas zu kaufen."
     }
    }
   },
   "E17": {
    "title": "Oma Umes alte Geschichten",
    "product": {
     "name": "Washi-Papierfächer",
     "blurb": "Handbedruckte Fächer, ideal für Sommerfeste"
    },
    "dialogue": "Weißt du, früher war diese Straße voller Nachtstände. Damals gab’s jede Menge Marktschreier wie dich …",
    "choices": {
     "A": {
      "text": "„Wirklich? Und dann? Lassen Sie sich Zeit, ich hör zu.“",
      "result": "Nach einem langen Plausch kauft Oma Ume drei Fächer: „Fürs Zuhören.“"
     },
     "B": {
      "text": "„Neben den Marktschreiern Ihrer Zeit, Oma, bin ich doch nur das Vorprogramm.“",
      "result": "„Oh ja, die Marktschreier damals …“ Die Geschichte nimmt Fahrt auf, und eine Menge versammelt sich zum Zuhören."
     },
     "C": {
      "text": "„Oma, ich wette, Sie waren damals das hübscheste Mädchen der Stadt.“",
      "result": "„Mit Schmeichelei kriegst du gar nichts“, sagt sie – sieht aber nicht unzufrieden aus."
     }
    }
   },
   "E18": {
    "title": "Das Nachbarschaftsblatt",
    "product": {
     "name": "Winkekatzen-Anhänger",
     "blurb": "Bringt Glück … vielleicht"
    },
    "dialogue": "Hey, soll ich im Nachbarschaftsblatt über deinen Stand schreiben? Was soll ich schreiben?",
    "choices": {
     "A": {
      "text": "„Schreib: ‚Das Glück persönlich ist in Hiyori-cho eingetroffen. Diese Katze garantiert einen Lottogewinn!‘“",
      "result": "Am nächsten Morgen belagern Leser den Stand: „Und wann gewinnen wir jetzt?“"
     },
     "B": {
      "text": "„Wie wär’s mit: ‚Brauchen Sie eine helfende Pfote? Leider sind unsere Winkekatzen nicht zu vermieten.‘“",
      "result": "Die Leser schmunzeln über den Spruch, und einige schauen vorbei."
     },
     "C": {
      "text": "„Einfach: ‚Ein kleiner Straßenstand. Schauen Sie vorbei, wenn Sie Lust haben.‘ Das reicht völlig.“",
      "result": "Die bescheidene Zeile kommt gut an, und nach und nach tröpfeln Nachbarn herein."
     }
    }
   },
   "E19": {
    "title": "Nicht ganz Regenbogen",
    "product": {
     "name": "Regenbogen-Minzdrops",
     "blurb": "Wechselt beim Lutschen die Farbe – eine Spezialität aus Hiyori-cho"
    },
    "dialogue": "He, du da! Die Drops, die ich gekauft hab, hatten nur drei Farben!",
    "choices": {
     "A": {
      "text": "„Das tut mir leid – vielleicht hat die Feuchtigkeit sie stumpf gemacht. Ich tausch sie gegen frische.“",
      "result": "„Na, das ging ja einfach“, sagt Matsuko gut gelaunt – und kauft noch eine Tüte."
     },
     "B": {
      "text": "„Ihr Lächeln ergänzt die anderen vier Farben, gnädige Frau.“",
      "result": "„Schmeichler“, lacht Matsuko und kauft bei der Gelegenheit gleich zwei Tüten."
     },
     "C": {
      "text": "„Wer keine sieben Farben sieht, hat wohl ein getrübtes Herz!“",
      "result": "„Wessen Herz ist hier getrübt?!“ Matsukos Stimme schallt durch die ganze Straße."
     }
    }
   },
   "E20": {
    "title": "Eine Schlange Kinder",
    "product": {
     "name": "Regenbogen-Minzdrops",
     "blurb": "Wechselt beim Lutschen die Farbe – eine Spezialität aus Hiyori-cho"
    },
    "dialogue": "Onkel, ich hab meine Freunde mitgebracht! Lass uns alle einen Drops probieren!",
    "choices": {
     "A": {
      "text": "„Na gut, jeder einen Drops – nur zu!“",
      "result": "Angelockt vom Jubel der Kinder kaufen die Eltern einer nach dem anderen Drops."
     },
     "B": {
      "text": "„Kostproben gibt’s für alle, die mein Rätsel lösen! Welches Bonbon wechselt beim Lutschen die Farbe?“",
      "result": "„Regenbogen-Minzdrops!“, rufen die Kinder im Chor, und sogar vorbeigehende Erwachsene bleiben stehen."
     },
     "C": {
      "text": "„Lutscht einen davon, und ihr schreibt morgen garantiert eine Eins!“",
      "result": "Die Kinder kaufen fröhlich, aber Makoto ahnt, dass sich die Eltern später beschweren werden."
     }
    }
   },
   "E21": {
    "title": "Der falsche Artikel",
    "product": {
     "name": "Pon-Pon-Schulterklopfer",
     "blurb": "Je mehr du klopfst, desto leichter die Schultern"
    },
    "dialogue": "Ein Schaulustiger ruft: „He Kumpel, du hast dem Kunden einen Rückenkratzer gegeben, keinen Schulterklopfer!“",
    "choices": {
     "A": {
      "text": "„Oh nein! Ich lauf hinterher und tausch ihn um!“",
      "result": "Makoto holt den Kunden am Ende der Straße ein und tauscht. „Danke für die Mühe“, lacht der Kunde."
     },
     "B": {
      "text": "„Klopft man mit dem Kratzer die Schultern, ist er ein Klopfer; kratzt man mit dem Klopfer den Rücken, ist er ein Kratzer. Beides richtig!“",
      "result": "Die Schaulustigen brüllen vor Lachen über diese völlig sinnlose Logik."
     },
     "C": {
      "text": "„Entschuldigung. Wenn der Kunde das nächste Mal kommt, kriegt er beides.“",
      "result": "„Das ist ein echter Kaufmann!“, ruft jemand aus der Menge."
     }
    }
   },
   "E22": {
    "title": "Genzos Bitte",
    "product": {
     "name": "Profi-Schraubenzieher",
     "blurb": "Ersatz-Bits für jede Schraube, ob groß oder klein"
    },
    "dialogue": "… Ich will meinem Enkelkind was zum Geburtstag schenken. Hast du was, das zum Enkel eines Handwerkers passt?",
    "choices": {
     "A": {
      "text": "„Ehrlich gesagt weiß ich nicht, ob meine Ware Ihren Ansprüchen genügt. Suchen wir gemeinsam aus.“",
      "result": "Gemeinsam sehen sie alles durch, und Genzo nimmt einen kleinen Schraubenzieher: „Den hier.“"
     },
     "B": {
      "text": "„Sagen Sie Ihrem Enkel, das Werkzeug heißt ‚Opas Lehrling Nr. 1‘.“",
      "result": "Genzo bricht in Lachen aus – „Der ist gut“ – und kauft zwei."
     },
     "C": {
      "text": "„Ihr Enkel wird ein Meister, egal welches Werkzeug Sie ihm schenken.“",
      "result": "„Spar dir die Schmeichelei.“ Genzo zieht ein finsteres Gesicht und geht, ohne zu kaufen."
     }
    }
   },
   "E23": {
    "title": "Festvorbereitungen",
    "dialogue": "Makoto, tut mir leid, aber uns fehlen Leute beim Aufbau des Festturms. Wie sieht’s mit deinem Stand aus?",
    "choices": {
     "A": {
      "text": "„Ich mach zu und helfe! Das schwere Heben übernehme ich.“",
      "result": "Nach einem schweißtreibenden Nachmittag reicht Toki eine eiskalte Limo herüber."
     },
     "B": {
      "text": "„Ich helfe – und halte nebenbei eine Verkaufsrede von der Turmspitze!“",
      "result": "Die Rede vom Turm kommt super an, aber die Arbeit hinkt ein wenig hinterher."
     },
     "C": {
      "text": "„Wenn Sie die Leitung haben, brauchen Sie doch keine zusätzlichen Hände!“",
      "result": "„Nur Gerede, wie immer.“ Toki seufzt und sucht sich jemand anderen."
     }
    }
   },
   "E24": {
    "title": "Die Großbestellung",
    "product": {
     "name": "Washi-Papierfächer",
     "blurb": "Handbedruckte Fächer, ideal für Sommerfeste"
    },
    "dialogue": "Der Nachbarschaftsverein will hundert Fächer für den Sommertanz. Du gibst uns doch sicher Mengenrabatt?",
    "choices": {
     "A": {
      "text": "„Bei hundert Stück drucke ich den Vereinsnamen auf jeden Fächer.“",
      "result": "„Wie aufmerksam!“ Matsuko leistet begeistert eine Anzahlung."
     },
     "B": {
      "text": "„Dem schärfsten Auge im Viertel kann ich nichts abschlagen. Dreißig Prozent Rabatt!“",
      "result": "„Du hast’s verstanden“, sagt Matsuko und stempelt bestens gelaunt den Auftrag ab."
     },
     "C": {
      "text": "„Warum nur hundert? Nehmt zweihundert, dann seid ihr fürs nächste Jahr gerüstet – das hat Stil!“",
      "result": "„Werd nicht übermütig“, spottet Matsuko und kürzt die Bestellung auf achtzig."
     }
    }
   },
   "E25": {
    "title": "Das verlorene Kind",
    "dialogue": "In der Dämmerung weint ein kleines Mädchen vor dem Stand. Die Schaulustigen: „Sie hat sich wohl verlaufen. Kennt sie jemand?“",
    "choices": {
     "A": {
      "text": "„Vergesst den Stand – suchen wir alle ihre Eltern! Alles gut, Kleine.“",
      "result": "Die ganze Straße ruft gemeinsam, und ihre Mutter eilt herbei und verbeugt sich immer wieder."
     },
     "B": {
      "text": "„Hier, lutsch den Drops. Bis er dreimal die Farbe gewechselt hat, ist deine Mama da.“",
      "result": "Während sie gebannt den Farbwechsel beobachtet, kommt ihre Mutter tatsächlich."
     },
     "C": {
      "text": "„Die Eltern des verirrten Mädchens, bitte hereinspaziert! Und nehmen Sie gleich ein Souvenir mit!“",
      "result": "Der Spruch findet die Eltern, aber jemand ruft dazwischen: „Mach doch kein Geschäft mit einem verlorenen Kind!“"
     }
    }
   },
   "E26": {
    "title": "Der Marktschreier-Wettbewerb",
    "product": {
     "name": "Regenbogen-Minzdrops",
     "blurb": "Wechselt beim Lutschen die Farbe – eine Spezialität aus Hiyori-cho"
    },
    "dialogue": "Heute Abend ist der Marktschreier-Wettbewerb der Einkaufsstraße. Auch Reisende dürfen mitmachen. Bist du dabei?",
    "choices": {
     "A": {
      "text": "„Ich bin dabei! Seht her, die größte Verkaufsrede in ganz Japan!“",
      "result": "Die maßlos übertriebene Rede reißt die Menge von den Sitzen. Kein Pokal, aber die Drops gehen weg wie warme Semmeln."
     },
     "B": {
      "text": "„Ein fahrender Händler, hier mit einer Rede für Hiyori-cho!“",
      "result": "Eine Rede voller lokaler Spezialitäten erntet große Lacher – und einen Sonderpreis."
     },
     "C": {
      "text": "„Heute setze ich mich ins Publikum und lerne von euren Reden.“",
      "result": "„Wie bescheiden“, lacht Toki, und die Teilnehmer bestellen Drops beim Stand."
     }
    }
   },
   "S01": {
    "title": "Fest zum großen Fang",
    "product": {
     "name": "Winkekatzen-Anhänger",
     "blurb": "Bringt Glück … vielleicht"
    },
    "dialogue": "Riesenfang heute! Los, Kumpel, gib uns einen Spruch, der zur Feier passt!",
    "choices": {
     "A": {
      "text": "„Die Winkekatze, die den Fang herbeiwinkt! Morgen platzen eure Netze vor Fisch!“",
      "result": "Die Fischer brüllen vor Lachen und kaufen für jedes Boot eine Winkekatze."
     },
     "B": {
      "text": "„Das ist unser Boss – der männlichste Mann der Meere!“",
      "result": "„Lass gut sein. Sprüche sind wie Fisch – auf die Frische kommt’s an“, lacht der Boss es weg."
     },
     "C": {
      "text": "„Ich helf beim Netzeflicken. Der Spruch kann warten.“",
      "result": "Nach dem Flicken geben die Fischer getrockneten Fisch – „Unser Dank“ – und kaufen auch ein paar Waren."
     }
    }
   },
   "S02": {
    "title": "Die Bitte der Taucherin",
    "product": {
     "name": "Washi-Papierfächer",
     "blurb": "Handbedruckte Fächer, ideal für Sommerfeste"
    },
    "dialogue": "Hast du was, das für die Kinder hier am Strand eine schöne Sommererinnerung wäre?",
    "choices": {
     "A": {
      "text": "„Nichts Besonderes, aber diese Fächer haben genau die richtige Größe für kleine Hände.“",
      "result": "Minami kauft für jedes Kind einen Fächer, und am Strand blühen die Fächer auf."
     },
     "B": {
      "text": "„Werft das Bonbon ins Meer, und es wird zum Regenbogenfisch … nein, wird es nicht. Aber Kinder lieben es.“",
      "result": "„Wird es nicht?“ Minami prustet los und kauft eine große Tüte."
     },
     "C": {
      "text": "„Blas in diese Pfeife, und die Delfine kommen!“",
      "result": "Die Kinder pfeifen den ganzen Tag, und am Strand bricht das Chaos aus."
     }
    }
   },
   "S03": {
    "title": "Sturmwarnung",
    "dialogue": "He, heute Nachmittag kommt ein Sturm! Wir müssen die Ladung am Kai sichern!",
    "choices": {
     "A": {
      "text": "„Ich mach zu und helfe!“",
      "result": "Gerade als die letzte Kiste verstaut ist, setzt der Regen ein. Die Fischer sehen Makoto jetzt mit anderen Augen."
     },
     "B": {
      "text": "„Bevor der Sturm kommt – ein Ausverkauf ohne stürmische Preise!“",
      "result": "Kurzentschlossene räumen den Stand leer, aber Makoto verpasst das Sichern."
     },
     "C": {
      "text": "„Tut mir leid, ich muss zuerst meine eigene Ware schützen.“",
      "result": "Die Ware ist sicher, aber in den Kreis der Fischer findet Makoto nie so recht hinein."
     }
    }
   },
   "S04": {
    "title": "Feuerwerk am Strand",
    "product": {
     "name": "Regenbogen-Minzdrops",
     "blurb": "Wechselt beim Lutschen die Farbe – eine Spezialität aus Hiyori-cho"
    },
    "dialogue": "Heute Abend gibt’s ein kleines Feuerwerk am Strand. Baust du deinen Stand auf?",
    "choices": {
     "A": {
      "text": "„Zwischen jeder Rakete zünde ich einen eigenen Spruch!“",
      "result": "Feuerwerk und Sprüche wechseln sich ab, der ganze Strand jubelt, und alles wird verkauft."
     },
     "B": {
      "text": "„Statt zu verkaufen, verteilen wir Wunderkerzen an die Kinder.“",
      "result": "Makoto wird die Gesichter der Kinder im Schein der kleinen Funken nie vergessen."
     },
     "C": {
      "text": "„Das größte Feuerwerk in diesem Hafen? Mein Spruch!“",
      "result": "Es wird so lebhaft, dass sich Zuschauerboote am Ufer drängen und die Fischer alle anbrüllen."
     }
    }
   },
   "Y01": {
    "title": "Der junge Wirt",
    "product": {
     "name": "Regenbogen-Minzdrops",
     "blurb": "Wechselt beim Lutschen die Farbe – eine Spezialität aus Hiyori-cho"
    },
    "dialogue": "Hast du lustige Souvenirs für die Gäste meines Gasthauses? Wenn sie sich verkaufen, stell ich sie an die Rezeption.",
    "choices": {
     "A": {
      "text": "„Ausgewählt vom jungen Herrn des besten Gasthauses in Yunosawa? Welche Ehre.“",
      "result": "Der junge Herr schwillt vor Stolz und reiht die Waren an der Rezeption auf."
     },
     "B": {
      "text": "„Wie wär’s mit Regenbogendrops, exklusiv aus Yunosawa, die im Dampf die Farbe wechseln?“",
      "result": "Das Wort „exklusiv“ wirkt, und die Gäste reißen sie ihm aus den Händen."
     },
     "C": {
      "text": "„Ehrlich gesagt geht nichts über die hiesigen Dampfbrötchen.“",
      "result": "„Na, das hilft mir nicht viel“, sagt der junge Herr geknickt."
     }
    }
   },
   "Y02": {
    "title": "Die Frage des Kurgasts",
    "product": {
     "name": "Pon-Pon-Schulterklopfer",
     "blurb": "Je mehr du klopfst, desto leichter die Schultern"
    },
    "dialogue": "Mein Rücken macht mir zu schaffen. Hast du etwas, das es lindern könnte?",
    "choices": {
     "A": {
      "text": "„Heilen kann ich nichts. Aber dieser Schulterklopfer hilft vielleicht ein bisschen.“",
      "result": "„Deine Ehrlichkeit gefällt mir“, lächelt Shigezo und kauft zwei."
     },
     "B": {
      "text": "„Mit diesem Klopfer fühlt sich Ihr Rücken im Nu wie mit zwanzig an!“",
      "result": "Shigezo runzelt die Stirn. „Besser als die heißen Quellen? Große Worte“, sagt er kopfschüttelnd."
     },
     "C": {
      "text": "„Ich trag Ihnen das Gepäck zum Gasthaus.“",
      "result": "Im Gasthaus kauft Shigezo drei Souvenirs: „Für deine Mühe.“"
     }
    }
   },
   "Y03": {
    "title": "Verkaufsrede aus dem Fußbad",
    "product": {
     "name": "Der Alles-Öffner",
     "blurb": "Glasdeckel, Dosen und mehr – alles mit einem Werkzeug"
    },
    "dialogue": "Die Schaulustigen: „He Kumpel, gib uns einen Spruch, während du die Füße badest!“",
    "choices": {
     "A": {
      "text": "„Das Wasser hat genau die richtige Temperatur – und mein Spruch auch!“",
      "result": "Die Fußbad-Runde lacht und kauft jedes Mal etwas, wenn sie aus dem Wasser steigt."
     },
     "B": {
      "text": "„Wer in diesem Fußbad badet, dem bringen meine Waren doppeltes Glück!“",
      "result": "Die Leute stürmen das Fußbad, und das Gasthaus beschwert sich über das Gedränge."
     },
     "C": {
      "text": "„Ein Fußbad ist zum Baden da. Das Geschäft kann warten – heute genieße ich das Wasser.“",
      "result": "Beim Plaudern im warmen Wasser kommen die Kunden ganz von selbst herüber."
     }
    }
   },
   "Y04": {
    "title": "Auftritt beim Bankett",
    "dialogue": "Ich hätte gern, dass du heute Abend beim Bankett auftrittst. Eine Verkaufsrede – ich zahle gut.",
    "choices": {
     "A": {
      "text": "„Mit der größten Rede im ganzen Land stelle ich diesen Festsaal auf den Kopf!“",
      "result": "Der Saal tobt. Ein Tablett fliegt um, aber das stört keinen."
     },
     "B": {
      "text": "„Zum Bankett Ihres Gasthauses eingeladen – mehr kann sich ein fahrender Händler nicht wünschen.“",
      "result": "Der junge Herr gibt bester Laune ein großzügiges Trinkgeld."
     },
     "C": {
      "text": "„Bezahlung nicht nötig. Betrachten Sie es als Dank an alle im Gasthaus.“",
      "result": "Das Personal ist von der Gratis-Vorstellung so gerührt, dass am nächsten Morgen eine ganze Reihe Makoto verabschiedet."
     }
    }
   },
   "S05": {
    "title": "Ein Platz am Morgenmarkt",
    "product": {
     "name": "Regenbogen-Minzdrops",
     "blurb": "Wechselt beim Lutschen die Farbe – eine Spezialität aus Hiyori-cho"
    },
    "dialogue": "Die Schaulustigen: „Der Morgenmarkt hat schon angefangen! Wo baust du auf, Kumpel?“",
    "choices": {
     "A": {
      "text": "„Direkt neben dem Fischhändler – mit Preisen so niedrig, dass sogar die Fische staunen!“",
      "result": "Sogar der Fischhändler lacht, und die Kunden pendeln zwischen beiden Ständen."
     },
     "B": {
      "text": "„Das hinterste Ende reicht. Ich bau da auf, wo ich niemandem im Weg bin.“",
      "result": "Die bescheidene Wahl macht Eindruck, und Marktleute kommen zum Stöbern vorbei."
     },
     "C": {
      "text": "„Der beste Platz, mitten auf dem Markt, gehört mir!“",
      "result": "Ein Streit um den Platz bricht aus, und der Marktleiter zitiert Makoto zu sich."
     }
    }
   },
   "Y05": {
    "title": "Souvenirs nach dem Bad",
    "product": {
     "name": "Washi-Papierfächer",
     "blurb": "Handbedruckte Fächer, ideal für Sommerfeste"
    },
    "dialogue": "Die Schaulustigen: „Nach dem Bad fühlen wir uns prächtig. Zeig uns was Lustiges!“",
    "choices": {
     "A": {
      "text": "„Frisch aus dem Bad? Probiert dieses Bonbon – das wärmt wie ein zweites Bad!“",
      "result": "Gäste in Baumwoll-Yukatas kaufen laut lachend Drops."
     },
     "B": {
      "text": "„Fächelt euch Luft zu, bevor ihr euch erkältet … Moment, davon erkältet ihr euch ja!“",
      "result": "Die Ein-Mann-Komödie bringt die Kurgäste zum Lachen, und die Fächer verkaufen sich."
     },
     "C": {
      "text": "„Vorsicht, Stufe. Ich leuchte Ihnen mit der Laterne den Weg zum Gasthaus.“",
      "result": "Nachdem Makoto ihnen heimgeleuchtet hat, kommen die Gäste am nächsten Morgen alle zum Stand."
     }
    }
   },
   "T01": {
    "title": "Pause am Pass",
    "product": {
     "name": "Bergminz-Drops",
     "blurb": "Ein Drops, und selbst der Anstieg fühlt sich frisch an"
    },
    "dialogue": "Alle, die über den Pass kommen, sind erschöpft. Hast du was, das ihnen guttut?",
    "choices": {
     "A": {
      "text": "„Ich helf Ihnen erst beim Teeservieren. Die Bonbons können warten.“",
      "result": "Nachdem der Tee serviert ist, fragen die Reisenden nach „den Bonbons von dem jungen Mann“."
     },
     "B": {
      "text": "„Minzdrops. Ich sag nicht, dass sie gegen Müdigkeit helfen, aber sie erfrischen.“",
      "result": "„Wie ehrlich“, lacht Oshin und stellt die Drops ins Regal ihres Teehauses."
     },
     "C": {
      "text": "„Lutscht einen davon, und ihr fliegt über den Pass!“",
      "result": "Ein Reisender, der nicht geflogen ist, kommt zurück und beschwert sich – im Teehaus bricht Tumult aus."
     }
    }
   },
   "T02": {
    "title": "Auf der Ladefläche",
    "product": {
     "name": "Kurbelradio",
     "blurb": "Keine Batterien nötig – funktioniert sogar am Pass"
    },
    "dialogue": "He, die Passstraße ist sterbenslangweilig. Verkauf mir was Lebhaftes!",
    "choices": {
     "A": {
      "text": "„Oben auf dem Pass empfängt dieses Radio ausländische Sender!“",
      "result": "Genta kauft begeistert eins und fährt los, das Radio auf voller Lautstärke auf der Ladefläche."
     },
     "B": {
      "text": "„Mit einem Radio wird selbst eine öde Bergstraße zur Kleinkunstbühne.“",
      "result": "„Kleinkunstbühne, was? Super!“ Genta kauft auch welche für seine Kumpels."
     },
     "C": {
      "text": "„Der König des Passes! Was für ein Lenkrad-Künstler!“",
      "result": "„Mit Schmeichelei fährst du nicht mit“, zuckt Genta mit den Schultern."
     }
    }
   },
   "T03": {
    "title": "Schutz vor dem Regen",
    "product": {
     "name": "Ölpapierschirm",
     "blurb": "Zuverlässig bei plötzlichem Platzregen"
    },
    "dialogue": "Ach du liebe Zeit, auf einmal schüttet es! Die Reisenden werden klatschnass!",
    "choices": {
     "A": {
      "text": "„Die Schirme zahlt ihr später. Alle unters Vordach!“",
      "result": "Als der Regen aufhört, bedanken sich die Reisenden einer nach dem anderen, und Oshin lädt ihn auf einen Tee ein."
     },
     "B": {
      "text": "„Ein Papierschirm auf einem regnerischen Pass – das ist ein Bild!“",
      "result": "Als man ihnen sagt, sie sähen aus wie auf einem Gemälde, reißen die Reisenden einen Schirm nach dem anderen an sich."
     },
     "C": {
      "text": "„Dieser Schirm hält sogar Blitze ab!“",
      "result": "Genau in dem Moment kracht echter Donner, und die Reisenden lassen die Schirme fallen und rennen davon."
     }
    }
   },
   "T04": {
    "title": "Der Passfahrer",
    "product": {
     "name": "Taschenkompass",
     "blurb": "Zeigt Norden, auch wenn man sich am Pass verirrt"
    },
    "dialogue": "Kumpel, ich fahre heute Nacht über den Pass. Wie wär’s mit einem letzten großen Geschäft?",
    "choices": {
     "A": {
      "text": "„Mit diesem Kompass fahren Sie nachts über den Pass, als wär’s Mittag!“",
      "result": "Genta trommelt seine Fahrerkumpels zusammen, und sie kaufen eine ganze Kiste."
     },
     "B": {
      "text": "„Wer sich verirrt, schaut nach Norden. Leben und Bergstraßen sind sich ähnlich.“",
      "result": "„Schön gesagt!“ Genta schlägt sich aufs Knie und erzählt es überall herum."
     },
     "C": {
      "text": "„Der Pass ist nachts gefährlich. Lieber bis morgen warten, als sich auf einen Kompass zu verlassen.“",
      "result": "Genta verschiebt die Fahrt widerwillig und kauft am nächsten Morgen aus Dank zwei Kompasse."
     }
    }
   },
   "T05": {
    "title": "Schaulustige am Teehaus",
    "product": {
     "name": "Windspiel",
     "blurb": "Klingt wunderschön in der Bergbrise"
    },
    "dialogue": "Die Schaulustigen: „Der Wind hier oben ist kalt. Bring uns zum Lachen, Kumpel!“",
    "choices": {
     "A": {
      "text": "„Ein Windspiel, das im Passwind klingt – nehmt es mit, und ihr bleibt den ganzen Sommer kühl!“",
      "result": "Die Menge prustet los, und die Windspiele gehen als Souvenir weg."
     },
     "B": {
      "text": "„Ihr seid alle über den Pass gekommen? Was für kräftige Beine!“",
      "result": "Die gelobten Reisenden grinsen verlegen und kaufen im Vorbeigehen ein Windspiel."
     },
     "C": {
      "text": "„Wenn dieses Windspiel klingt, erscheint ein Tengu!“",
      "result": "Die Kinder brechen in Tränen aus, und die Teehaus-Wirtin schimpft ihn aus."
     }
    }
   },
   "J01": {
    "title": "Der Spaziergang des alten Herrn",
    "product": {
     "name": "Feiner Pinsel",
     "blurb": "Ein hochwertiger Pinsel, der geschmeidig schreibt"
    },
    "dialogue": "Ihr da. Wer in dieser Stadt verkauft, hat hoffentlich eine anständige Rede parat?",
    "choices": {
     "A": {
      "text": "„Einen Pinsel, den ich gern einem Kenner wie Ihnen zeigen möchte, mein Herr.“",
      "result": "Der alte Herr nickt zufrieden und kauft drei Pinsel."
     },
     "B": {
      "text": "„Er ist gut, aber nichts Besonderes. Für seine Schreibqualität verbürge ich mich allerdings.“",
      "result": "„Ehrlich. Gut“, sagt der alte Herr, probiert ihn aus und kauft einen."
     },
     "C": {
      "text": "„Wer damit schreibt, dessen Handschrift wird ganz von allein schöner … na ja, nicht wirklich.“",
      "result": "„Leichtfertig“, runzelt der alte Herr die Stirn, und nur die Schaulustigen kichern."
     }
    }
   },
   "J02": {
    "title": "Das Mädchen vom Süßwarenladen",
    "product": {
     "name": "Klößchen-Form",
     "blurb": "Burgstadt-Klößchen für zu Hause"
    },
    "dialogue": "Unsere Klößchen verkaufen sich in letzter Zeit schlecht. Hast du eine gute Idee?",
    "choices": {
     "A": {
      "text": "„Drei Klößchen pro Spieß. Wer zu dritt kommt, kriegt einen Spieß gratis?“",
      "result": "Chiyo klatscht vor Freude und hängt ein neues Schild auf. Aus Dank kauft sie eine Form."
     },
     "B": {
      "text": "„Lass uns deine Klößchen heute auch an meinem Stand verkaufen.“",
      "result": "Mit Stand und Süßwarenladen Seite an Seite verkaufen beide gut."
     },
     "C": {
      "text": "„Mit dieser Form gemachte Klößchen hat schon der Fürst höchstpersönlich gegessen!“",
      "result": "„Das ist gelogen, oder?“ Chiyo durchschaut es sofort, und Gerüchte machen in der Stadt die Runde."
     }
    }
   },
   "J03": {
    "title": "Teezeremonie auf der Burg",
    "product": {
     "name": "Teebesen",
     "blurb": "Zum Üben der Teezeremonie"
    },
    "dialogue": "Heute Abend gibt es eine Teezeremonie auf der Burg. Wollen wir sehen, ob deine Ware vor den Augen eines Teemeisters besteht?",
    "choices": {
     "A": {
      "text": "„Ob sie besteht, kann ich nicht sagen. Aber jeder ist handgemacht.“",
      "result": "Der alte Herr erzählt das bei der Zeremonie, und Teemeister kommen auf der Suche nach Besen vorbei."
     },
     "B": {
      "text": "„Wenn sie vor Ihren Augen besteht, mein Herr, besteht sie vor jedem.“",
      "result": "Erfreut kauft der alte Herr eine ganze Partie als Geschenke für die Zeremonie."
     },
     "C": {
      "text": "„Schlagt ordentlich Schaum, dann schäumt auch das Gespräch über!“",
      "result": "„Mach dich nicht über die Teezeremonie lustig!“, donnert der alte Herr."
     }
    }
   },
   "J04": {
    "title": "Nachtfest in der Burgstadt",
    "product": {
     "name": "Papierlaternen",
     "blurb": "Handgemachte Laternen für das Nachtfest"
    },
    "dialogue": "Heute Abend ist das Nachtfest der Burgstadt. Wollen wir uns für einen letzten Endspurt zusammentun?",
    "choices": {
     "A": {
      "text": "„Klößchen in der einen Hand, Laterne in der anderen … dann müsst ihr eben mit dem Mund essen!“",
      "result": "Chiyo prustet los, und ihre Doppelnummer lockt die Festbesucher an."
     },
     "B": {
      "text": "„Licht für dunkle Wege. Für ältere Leute sind die Laternen gratis.“",
      "result": "Auf dem beleuchteten Weg lächelt Chiyo: „Du bist ein guter Mensch.“"
     },
     "C": {
      "text": "„Diese Laterne hing einst im Hauptturm der Burg!“",
      "result": "Ein Beamter der Burg kommt zur Kontrolle, und das Fest versinkt kurz im Chaos."
     }
    }
   },
   "J05": {
    "title": "Schaulustige in der Burgstadt",
    "product": {
     "name": "Kokeshi-Puppe",
     "blurb": "Schlichte Holzpuppen, geschnitzt von hiesigen Handwerkern"
    },
    "dialogue": "Die Schaulustigen: „Die Leute in der Burgstadt haben ein kritisches Auge. Na, wie willst du verkaufen?“",
    "choices": {
     "A": {
      "text": "„Jede Kokeshi ist handgeschnitzt. Kein Gesicht gleicht dem anderen.“",
      "result": "Die Menge vergleicht die Gesichter, und jeder kauft seinen Liebling."
     },
     "B": {
      "text": "„Diese Puppen sehen genau aus wie ihr – kritische Gesichter!“",
      "result": "Gelächter bricht aus – „Die sieht aus wie meine Oma!“ – und sie gehen schnell weg."
     },
     "C": {
      "text": "„Die Kundschaft der Burgstadt hat so einen feinen Geschmack!“",
      "result": "„Du hast’s erkannt“, sagt die Menge geschmeichelt und kauft."
     }
    }
   },
   "W01": {
    "title": "Markt vor Sonnenaufgang",
    "product": {
     "name": "Wollhandschuhe",
     "blurb": "Gegen die Kälte am Morgenmarkt"
    },
    "dialogue": "Bei so einem eisigen Morgen einen Stand betreiben? Du hast Mumm. Was verkaufst du?",
    "choices": {
     "A": {
      "text": "„Wollhandschuhe. Das Strickmuster ist grob, aber die Wärme ist echt.“",
      "result": "Fumi zieht sie an – „Stimmt tatsächlich“ – und empfiehlt sie den anderen Händlern."
     },
     "B": {
      "text": "„Mit denen kann euch die Kälte keinen Finger krümmen!“",
      "result": "„Der war gut!“ Fumi lacht und erzählt es auf dem ganzen Markt herum."
     },
     "C": {
      "text": "„Gnädige Frau, Ihr Lächeln ist selbst bei dieser Kälte bezaubernd!“",
      "result": "„Es ist eiskalt, aber dein Mundwerk läuft ganz schön warm“, schnaubt Fumi."
     }
    }
   },
   "W02": {
    "title": "Mitbringsel für daheim",
    "product": {
     "name": "Kleine Geschenktüten",
     "blurb": "Geschenke für die Familie, die zu Hause wartet"
    },
    "dialogue": "Ich fahre zum ersten Mal seit Ewigkeiten in mein Dorf zurück. Ich will Geschenke für meine Familie …",
    "choices": {
     "A": {
      "text": "„Erzähl mir von deiner Familie. Wir suchen für jeden etwas aus.“",
      "result": "Fuyukichi wählt mit jedem Gesicht vor Augen aus und geht glücklich davon."
     },
     "B": {
      "text": "„Geschenke von einem Sohn, der in der Stadt hart gearbeitet hat? Die freuen sich über alles.“",
      "result": "Errötend füllt Fuyukichi die Geschenktüten."
     },
     "C": {
      "text": "„Das ist in der Stadt der letzte Schrei! Damit kannst du zu Hause angeben!“",
      "result": "„Mit solchen Sprüchen hat man mich in der Stadt reingelegt …“, seufzt Fuyukichi."
     }
    }
   },
   "W03": {
    "title": "Schneesturm am Morgen",
    "product": {
     "name": "Wollschals",
     "blurb": "Ein Muss an verschneiten Morgen"
    },
    "dialogue": "Oje, ein Schneesturm zieht auf! Die Waren auf dem Markt werden zugeschneit!",
    "choices": {
     "A": {
      "text": "„Vergesst die Schals! Bringen wir alle Waren unters Vordach!“",
      "result": "Als der Schneesturm vorbei ist, bedankt sich der ganze Markt bei ihm, und die Schals verkaufen sich auch."
     },
     "B": {
      "text": "„Schneesturmtage sind Schaltage! Schützt euren Hals, schützt euer Geschäft!“",
      "result": "„Schönredner“, lacht Fumi, während durchgefrorene Kunden nach Schals fragen."
     },
     "C": {
      "text": "„Bei dem Schneesturm läuft kein Geschäft. Ich mach heute zu.“",
      "result": "„Vernünftig“, nickt Fumi – aber der Umsatz ist fast null."
     }
    }
   },
   "W04": {
    "title": "Schneeschau-Fest",
    "product": {
     "name": "Schneeschau-Kerzen",
     "blurb": "Dicke Kerzen für verschneite Nächte"
    },
    "dialogue": "Heute Abend ist das Schneeschau-Fest im Dorf. Willst du nicht mitkommen und mit mir verkaufen?",
    "choices": {
     "A": {
      "text": "„Das Fest feiert deine Heimkehr. Wenn der Ehrengast etwas empfiehlt, kaufen alle.“",
      "result": "Errötend empfiehlt Fuyukichi die Kerzen, und jedes Haus im Dorf leuchtet."
     },
     "B": {
      "text": "„Ich helf beim Aufbau des Festes. Verkaufen kann warten.“",
      "result": "Nach dem Aufbau kaufen die Dorfleute aus Dank alle Kerzen."
     },
     "C": {
      "text": "„Diese Kerze ruft in einer einzigen Nacht den Frühling herbei!“",
      "result": "Der Frühling kommt nicht – nur geschmolzenes Wachs. Fuyukichi sieht todtraurig aus."
     }
    }
   },
   "W05": {
    "title": "Schaulustige am Morgenmarkt",
    "product": {
     "name": "Süßkartoffel-Tüten",
     "blurb": "Wärmer als Zeitungspapier"
    },
    "dialogue": "Die Schaulustigen: „Es ist so kalt, dass unsere Portemonnaies zugefroren sind. Taut sie auf!“",
    "choices": {
     "A": {
      "text": "„Zugefrorene Portemonnaies? Wärmen wir sie mit gerösteten Süßkartoffeln auf!“",
      "result": "Der Dampf lockt eine Menge an, und die Portemonnaies tauen auf."
     },
     "B": {
      "text": "„Wickelt was hier rein, und sogar Schnee wird zur Süßkartoffel!“",
      "result": "Kinder, die Schnee eingewickelt haben, brechen in Tränen aus, und auf dem Markt gibt es Tumult."
     },
     "C": {
      "text": "„Ist nur Einwickelpapier, aber doppelt gelegt, damit das Essen warm bleibt.“",
      "result": "Die Marktfrauen sagen „Wie praktisch“ und kaufen gleich im Dutzend."
     }
    }
   },
   "M01": {
    "title": "Der Botengang des Lehrlings",
    "product": {
     "name": "Aufziehpuppe",
     "blurb": "Ein kleines Püppchen, das per Feder läuft"
    },
    "dialogue": "Ich bin im Auftrag des Hallenwarts unterwegs, aber … darf ich mir die Puppe kurz ansehen?",
    "choices": {
     "A": {
      "text": "„Diese Puppe bleibt stehen, sobald du deine Lektionen aufsagst. Zu wenig Übung, verstehst du.“",
      "result": "Chinnen brüllt vor Lachen und gibt sein Taschengeld für Puppen für seine Freunde aus."
     },
     "B": {
      "text": "„Nachts spaziert diese Puppe durch die ganze große Halle!“",
      "result": "Chinnen kauft begeistert eine – und wird ausgeschimpft, weil er sie um Mitternacht in der Halle aufzieht."
     },
     "C": {
      "text": "„So ein fleißiger junger Lehrling!“",
      "result": "„Durch Schmeichelei werden meine Aufgaben auch nicht kürzer“, schnaubt Chinnen."
     }
    }
   },
   "M02": {
    "title": "Die Bitte des Hallenwarts",
    "product": {
     "name": "Holzperlen-Armband",
     "blurb": "Schlichte Perlen, die sich gut in der Hand anfühlen"
    },
    "dialogue": "Wenn du vor unserem Tor handelst, achte darauf, die Besucher nicht zu verärgern.",
    "choices": {
     "A": {
      "text": "„Verstanden. Ich schreibe auch klare Preise dran.“",
      "result": "Der Hallenwart lächelt und empfiehlt den Stand den Besuchern."
     },
     "B": {
      "text": "„Ich helfe beim Fegen des Hallengeländes.“",
      "result": "Nach dem Fegen kauft der Hallenwart zehn Armbänder für den Laden der Halle."
     },
     "C": {
      "text": "„Wer diese Perlen trägt, dem geht jeder Wunsch in Erfüllung!“",
      "result": "„Eine bequeme Notlüge, zu weit gedehnt, ist eine Lüge“, mahnt der Hallenwart sanft."
     }
    }
   },
   "M03": {
    "title": "Verloren auf dem Jahrmarkt",
    "product": {
     "name": "Papierballons",
     "blurb": "Ein altmodisches Spielzeug zum Aufpusten"
    },
    "dialogue": "Oh nein! Ein kleines Kind hat sich auf dem Jahrmarkt verlaufen! Es weint und rührt sich nicht vom Fleck!",
    "choices": {
     "A": {
      "text": "„Gebt ihm einen Ballon zur Beruhigung. Suchen wir zusammen die Eltern.“",
      "result": "Als die Eltern auftauchen, strahlt Chinnen: „Onkel, das war cool!“"
     },
     "B": {
      "text": "„Folgt dem Ballon – wo er hinschwebt, sind die Eltern! … Vielleicht.“",
      "result": "Das Kind fängt an zu lachen, die Eltern eilen beim Klang herbei, und Schaulustige kaufen Ballons."
     },
     "C": {
      "text": "„Wer diesen Ballon hält, verläuft sich nie!“",
      "result": "Die Kinder auf dem Jahrmarkt stürmen die Ballons, und überall tauchen neue verlorene Kinder auf."
     }
    }
   },
   "M04": {
    "title": "Die Nacht des großen Festes",
    "product": {
     "name": "Glöckchen",
     "blurb": "Hell klingende Glöckchen für Glücksbringer"
    },
    "dialogue": "Heute Abend ist das große Fest der Komyo-Halle. Lass deinen Handel würdig ausklingen.",
    "choices": {
     "A": {
      "text": "„Das sind nur Glöckchen. Aber jedes Mal, wenn sie klingen, denkt ihr an heute.“",
      "result": "„Schöne Worte“, sagt der Hallenwart, und die Besucher stehen für Glöckchen Schlange."
     },
     "B": {
      "text": "„Einen Teil der heutigen Einnahmen spende ich für die Reparatur der alten Halle.“",
      "result": "Der Hallenwart verbeugt sich tief, und die Leute nennen ihn einen bewundernswerten Kaufmann."
     },
     "C": {
      "text": "„Läutet das Glöckchen, und das Glück dreht sich zu euch um … sagt man – fragt den Hallenwart!“",
      "result": "Selbst der Hallenwart muss schief lächeln, und der Platz füllt sich mit Gelächter."
     }
    }
   },
   "M05": {
    "title": "Besucher vor der Halle",
    "product": {
     "name": "Glücks-Reiscracker",
     "blurb": "Ein knuspriger Cracker für den Heimweg von der Halle"
    },
    "dialogue": "Die Schaulustigen: „Wir waren gerade in der alten Halle. Hast du was, das Glück bringt?“",
    "choices": {
     "A": {
      "text": "„Glück kann ich nicht versprechen, aber sie sind frisch gebacken und lecker.“",
      "result": "Die Besucher lachen – „Ein ehrlicher Mann!“ – und kaufen Cracker als Mitbringsel."
     },
     "B": {
      "text": "„Esst einen, und das Pech bleibt das ganze Jahr fern!“",
      "result": "Ein Helfer der Halle hört mit, und unter den Besuchern bricht ein Streit aus."
     },
     "C": {
      "text": "„Wenn er zerbricht, ist das der Beweis, dass auch das Pech zerbrochen ist!“",
      "result": "Die Besucher brechen ihre Cracker absichtlich, lachen und kaufen noch einen."
     }
    }
   },
   "K01": {
    "title": "Bergleute am Zahltag",
    "product": {
     "name": "Kleiner Sake-Flachmann",
     "blurb": "Für einen Schluck nach Feierabend"
    },
    "dialogue": "Zahltag! Junge, hol was Lebhaftes raus!",
    "choices": {
     "A": {
      "text": "„Aus diesem Flachmann schmeckt Sake doppelt so gut!“",
      "result": "Iwao lacht, kauft einen Flachmann und kommt mit seinen Kumpels wieder."
     },
     "B": {
      "text": "„Ich trag euch die schweren Taschen nach Hause.“",
      "result": "Nach der Arbeit sagt Iwao „Du gefällst mir“ und kauft drei Flachmänner."
     },
     "C": {
      "text": "„Ein Flachmann hat einen schmalen Hals. Haltet auch eure Lohntüte schmal.“",
      "result": "„Red deutlich – deine feinen Worte versteh ich nicht!“, runzelt Iwao die Stirn."
     }
    }
   },
   "K02": {
    "title": "Am Brunnen der Siedlung",
    "product": {
     "name": "Bambuskörbe",
     "blurb": "Für Wäsche und Einkauf gleichermaßen"
    },
    "dialogue": "Wenn du in der Bergarbeitersiedlung verkaufst, kümmer dich um die Kinder und die Alten.",
    "choices": {
     "A": {
      "text": "„Diese Körbe sind robust. Für die Siedlung mache ich sie auch billiger.“",
      "result": "„Du hast’s verstanden“, nickt Tome und empfiehlt ihn den Frauen am Brunnen."
     },
     "B": {
      "text": "„Ich bring der alten Dame einen nach Hause.“",
      "result": "Als er zurück ist, sagt Tome „Du bist ein guter Junge“ und kauft zwei Körbe."
     },
     "C": {
      "text": "„Gnädige Frau, Sie sind die Hübscheste in der ganzen Siedlung!“",
      "result": "„Heb dir das für die Männer am Zahltag auf“, lacht Tome es weg."
     }
    }
   },
   "K03": {
    "title": "Alarm in der Zeche",
    "product": {
     "name": "Taschenlampen",
     "blurb": "Sicherheit in dunklen Stollen"
    },
    "dialogue": "Die Zechenglocke läutet! Der Strom ist weg – die Männer in den Stollen kommen nicht raus!",
    "choices": {
     "A": {
      "text": "„Nehmt alle Taschenlampen! Kostenlos!“",
      "result": "Als die Bergleute heil herauskommen, legt Iwao ihm den Arm um die Schulter: „Ich steh in deiner Schuld.“"
     },
     "B": {
      "text": "„Diese Taschenlampe leuchtet bis auf die andere Seite des Berges!“",
      "result": "Die Bergleute brüllen ihn wegen der Flunkerei an, und am Zecheneingang herrscht Tumult."
     },
     "C": {
      "text": "„Mehr hab ich nicht. Den Rest machen wir mit Kerzen.“",
      "result": "„Das hilft“, nickt Iwao, kauft die Lampen und verteilt sie."
     }
    }
   },
   "K04": {
    "title": "Sommertanz an der Zeche",
    "product": {
     "name": "Handtücher",
     "blurb": "Zum Schweißabwischen beim Sommertanz"
    },
    "dialogue": "Heute Abend ist der Sommertanz der Zeche. Mach zum Abschluss die ganze Stadt glücklich.",
    "choices": {
     "A": {
      "text": "„Ich helfe beim Aufbau des Tanzturms!“",
      "result": "Als er steht, kauft Tome alle Handtücher: „Jetzt tanzt du auch.“"
     },
     "B": {
      "text": "„Ich hab diese Handtücher für den Schweiß der fleißigen Bergleute mitgebracht.“",
      "result": "Beeindruckt erzählt Tome es herum, und im Tanzkreis wehen die Handtücher."
     },
     "C": {
      "text": "„Schwenkt dieses Handtuch, und ihr tanzt besser!“",
      "result": "Jemand schwenkt zu heftig, fliegt aus dem Kreis, und der Tanz versinkt im Chaos."
     }
    }
   },
   "K05": {
    "title": "Schaulustige in der Bergbaustadt",
    "product": {
     "name": "Kendama",
     "blurb": "Der Renner bei den Bergarbeiterkindern"
    },
    "dialogue": "Die Schaulustigen: „Wir sind nach der Schicht fix und fertig. Hast du was Lustiges?“",
    "choices": {
     "A": {
      "text": "„Wer dieses Kendama beherrscht, spaltet Grubengestein mit einem Schlag!“",
      "result": "Die Bergleute nehmen die Herausforderung ernst, und die Kendamas gehen weg wie nichts."
     },
     "B": {
      "text": "„Beim Kendama finden Kugel und Becher zusammen – wer’s hinkriegt, bleibt glücklich verheiratet!“",
      "result": "Die Ehefrauen kichern und lassen ihre Männer eins kaufen."
     },
     "C": {
      "text": "„Ich bring den Kindern bei, wie man spielt.“",
      "result": "Die Kinder sind Feuer und Flamme, und die Eltern kaufen aus Dank Kendamas."
     }
    }
   },
   "A01": {
    "title": "Der feilschende Student",
    "product": {
     "name": "Bleistiftbündel",
     "blurb": "Unverzichtbar vor Prüfungen"
    },
    "dialogue": "Logisch betrachtet: Ist der Preis für diese Bleistifte nicht zu hoch?",
    "choices": {
     "A": {
      "text": "„Logisch betrachtet ist jede Antwort, die man damit schreibt, richtig … nicht unbedingt.“",
      "result": "Manabu lacht – „Verstehe“ – und kauft vor den Prüfungen welche für seine Freunde."
     },
     "B": {
      "text": "„Billig sind sie nicht. Aber die Mine bricht wirklich nicht so leicht ab.“",
      "result": "Manabu testet einen – „Das ist logisch“ – und kauft ein Bündel."
     },
     "C": {
      "text": "„Ein Student! So klug!“",
      "result": "„Schmeichelei öffnet mein Portemonnaie nicht. Es ist eh leer“, zuckt Manabu mit den Schultern."
     }
    }
   },
   "A02": {
    "title": "Café Poem",
    "product": {
     "name": "Kaffeetassen",
     "blurb": "Dicke Tassen wie im Café"
    },
    "dialogue": "Du verkaufst direkt vor meinem Laden? Ich erlaube es – wenn deine Rede Stil hat.",
    "choices": {
     "A": {
      "text": "„Trinkt man schwarzen Kaffee aus dieser Tasse, schmeckt er wie das Leben selbst.“",
      "result": "„Sehr stilvoll“, lacht der Wirt und kauft Tassen für den Laden."
     },
     "B": {
      "text": "„Eine Ehre, vor dem stilvollsten Laden der Stadt verkaufen zu dürfen.“",
      "result": "Nicht unzufrieden empfiehlt der Wirt die Tassen seinen Stammgästen."
     },
     "C": {
      "text": "„Diese Tassen werden in einem berühmten Café in Paris benutzt!“",
      "result": "„Wie geschmacklos“, runzelt der Wirt die Stirn, und die Studenten debattieren, ob es stimmt."
     }
    }
   },
   "A03": {
    "title": "Die Nacht vor der Prüfung",
    "product": {
     "name": "Collegeblöcke",
     "blurb": "Liniert für leichtes Schreiben"
    },
    "dialogue": "Morgen ist die Prüfung, und ich hab alle meine Notizen verloren … Was mach ich bloß?",
    "choices": {
     "A": {
      "text": "„Leihen wir uns die Notizen deiner Kommilitonen. Ich komm mit und frag.“",
      "result": "Seine Kommilitonen leihen ihm ihre Notizen, und Manabu bedankt sich mit Tränen in den Augen."
     },
     "B": {
      "text": "„Mit einem neuen Block kannst du brandneue Fehler machen!“",
      "result": "Manabu prustet los, reißt sich zusammen und kauft einen Block."
     },
     "C": {
      "text": "„Ich kann dir Blöcke verkaufen, nicht ihren Inhalt. Bleib heute Nacht auf und lern.“",
      "result": "„Völlig richtig“, nickt Manabu und kauft fünf Blöcke."
     }
    }
   },
   "A04": {
    "title": "Nacht des Unifests",
    "product": {
     "name": "Mundharmonikas",
     "blurb": "Als Begleitung zum Gesang der Studenten"
    },
    "dialogue": "Heute ist Unifest, und ich veranstalte ein Konzert im Laden. Wie wär’s mit einer letzten stilvollen Rede?",
    "choices": {
     "A": {
      "text": "„Eine Mundharmonika klingt, ob man bläst oder zieht. Möge das Leben genauso sein!“",
      "result": "„Worte zum Leben“, applaudiert der Wirt, und die Konzertgäste kaufen Mundharmonikas."
     },
     "B": {
      "text": "„Wenn Sie der Gastgeber sind, kommt jeder Student der Stadt.“",
      "result": "Bester Laune macht der Wirt Werbung für den Stand, und die Mundharmonikas verkaufen sich gut."
     },
     "C": {
      "text": "„Spielt diese Mundharmonika, und jeder wird zum Sänger!“",
      "result": "Alle Studenten blasen gleichzeitig los, und das Fest versinkt im Lärm."
     }
    }
   },
   "A05": {
    "title": "Studenten auf dem Hügel",
    "product": {
     "name": "Spielkarten",
     "blurb": "Für Abende im Wohnheim"
    },
    "dialogue": "Die Schaulustigen (Studenten): „Wir haben kein Geld, aber jede Menge Zeit. Bring uns zum Lachen, dann kaufen wir!“",
    "choices": {
     "A": {
      "text": "„Kein Geld, viel Zeit – Karten machen aus Zeit einen Schatz!“",
      "result": "Die Studenten klatschen – „Der war gut!“ – und jedes Wohnheim kauft ein Spiel."
     },
     "B": {
      "text": "„Sie sind billig, aber ein Spiel beschäftigt ein Wohnheim jahrelang.“",
      "result": "„Ein echter Glücksfall“, sagen die Studenten und legen ihre Münzen zusammen."
     },
     "C": {
      "text": "„Wer mit diesen Karten gewinnt, besteht seine Prüfungen mit Bravour!“",
      "result": "Studenten, die die ganze Nacht Karten gespielt haben, fallen durch die Prüfung und beschweren sich."
     }
    }
   },
   "N01": {
    "title": "Der Fährkapitän",
    "product": {
     "name": "Messing-Anker-Anhänger",
     "blurb": "Ein Glücksbringer für Seeleute"
    },
    "dialogue": "Du verkaufst auf der Insel? Selten. Die Leute hier fallen nicht auf Lockangebote rein.",
    "choices": {
     "A": {
      "text": "„Keine Lockangebote. Aber dieser Anker ist aus Messing und rostet nicht.“",
      "result": "„Einer, der geradeaus redet“, lacht Kaizo und kauft einen für sein Boot."
     },
     "B": {
      "text": "„Häng diesen Anker auf, und kein Sturm wird je dein Schiff versenken!“",
      "result": "„Große Worte!“ Kaizo brüllt vor Lachen und empfiehlt ihn seiner Mannschaft."
     },
     "C": {
      "text": "„Der beste Kapitän der Insel – welche Ausstrahlung!“",
      "result": "„Soll die Brandung deine Schmeicheleien davontragen“, winkt Kaizo ab."
     }
    }
   },
   "N02": {
    "title": "Die Oma, die alles weiß",
    "product": {
     "name": "Muschelketten",
     "blurb": "Aus Muscheln vom Inselstrand"
    },
    "dialogue": "Oh, vom Festland? Willst du was über die Insel wissen? Frag zuerst mich.",
    "choices": {
     "A": {
      "text": "„Großmama, ich trag Ihnen das nach Hause.“",
      "result": "Daheim erzählt Großmama der ganzen Insel, „ein guter Mensch ist gekommen“."
     },
     "B": {
      "text": "„Fragt man die Inselalleswisserin, weiß man, woher diese Muscheln stammen.“",
      "result": "Großmama lacht – „Die Muschel ist vom Strand da drüben“ – und kauft eine Kette."
     },
     "C": {
      "text": "„Diese Kette hat eine Meerjungfrau gemacht!“",
      "result": "„Wer auf dieser Insel lügt, von dem weiß es morgen jeder“, funkelt Großmama."
     }
    }
   },
   "N03": {
    "title": "Fähre fällt aus",
    "product": {
     "name": "Angelschnur",
     "blurb": "Ein Muss für Inselangler"
    },
    "dialogue": "Schlechte Nachrichten – ein Taifun kommt, die Fähre morgen fällt aus. Dabei hatten Leute auf dem Festland zu tun …",
    "choices": {
     "A": {
      "text": "„Ich schreib mir alle Besorgungen auf. Sobald die Fähre fährt, kümmere ich mich darum.“",
      "result": "Die Inselleute bedanken sich einer nach dem anderen, und Kaizo verbeugt sich: „Ich steh in deiner Schuld.“"
     },
     "B": {
      "text": "„Keine Fähre? Perfektes Angelwetter! Mit dieser Schnur ist ein großer Fang garantiert!“",
      "result": "„Große Worte“, lacht Kaizo, und die Inselangler decken sich mit Schnur ein."
     },
     "C": {
      "text": "„Bei Taifun läuft kein Geschäft. Ich warte auch auf die Fähre.“",
      "result": "„Vernünftig“, nickt Kaizo – aber der Umsatz ist fast null."
     }
    }
   },
   "N04": {
    "title": "Sommerfest auf der Insel",
    "product": {
     "name": "Wunderkerzen",
     "blurb": "Kleine Feuerblumen für die Inselnacht"
    },
    "dialogue": "Heute Abend ist das Sommerfest der Insel. Einer vom Festland mit eigenem Stand? Das erste Mal seit Jahrzehnten.",
    "choices": {
     "A": {
      "text": "„Ich hab gehört, auf dieser Insel heißt es: Je größer der letzte Funke, desto eher geht dein Wunsch in Erfüllung.“",
      "result": "„Das hab ich mir gerade selbst ausgedacht“, lacht Großmama, und die ganze Insel kauft Wunderkerzen."
     },
     "B": {
      "text": "„Ich schenke jedem Kind auf der Insel eine Wunderkerze.“",
      "result": "Beim Anblick der lächelnden Kinder kommen Großmama die Tränen: „Komm wieder, hörst du?“"
     },
     "C": {
      "text": "„Da ist dasselbe Pulver drin wie im großen Feuerwerk auf dem Festland!“",
      "result": "Am Morgen kennt ihn die ganze Insel als „den Lügenhändler“."
     }
    }
   },
   "N05": {
    "title": "Schaulustige am Fähranleger",
    "product": {
     "name": "Ramune-Limo",
     "blurb": "Eine sprudelnde Flasche gegen die Inselhitze"
    },
    "dialogue": "Die Schaulustigen: „Auf die Fähre warten ist öde. Mach was Lustiges!“",
    "choices": {
     "A": {
      "text": "„Wer die Murmel aus der Ramune-Flasche kriegt, ist Inselmeister. Herausforderer gesucht!“",
      "result": "Die wartenden Fahrgäste sind gepackt, und die Ramune geht Flasche um Flasche weg."
     },
     "B": {
      "text": "„Kalte Ramune. Auf der Fähre ist es heiß, nehmt euch eine mit.“",
      "result": "„Aufmerksam“, sagen die Fahrgäste und kaufen Flaschen für an Bord."
     },
     "C": {
      "text": "„Trinkt diese Ramune, und ihr werdet nicht seekrank!“",
      "result": "Seekranke Fahrgäste kommen von der Fähre zurück, und am Anleger herrscht Tumult."
     }
    }
   },
   "SR1": {
    "title": "Schon wieder der Kerl",
    "product": {
     "name": "Fangflaggen-Handtücher",
     "blurb": "Für den Schweiß der Hafenmänner"
    },
    "dialogue": "He, du bist doch der Kerl, der neulich reingeschneit ist! Diesmal bleibst du aber richtig, oder?",
    "choices": {
     "A": {
      "text": "„Diesmal fülle ich den ganzen Hafen von einem Ende zum anderen mit meinen Sprüchen!“",
      "result": "„Große Worte!“, dröhnt Tatsugoro und kommt mit seiner ganzen Mannschaft wieder."
     },
     "B": {
      "text": "„Als Dank fürs letzte Mal helfe ich beim Morgenfang.“",
      "result": "Nach dem Entladen kaufen die Fischer Handtücher: „Was für ein anständiger Kerl.“"
     },
     "C": {
      "text": "„Ich bin nur zurückgekommen, um Sie zu sehen, Boss!“",
      "result": "„Hab ich dir doch letztes Mal gesagt – keine Schmeicheleien“, grinst Tatsugoro."
     }
    }
   },
   "SR2": {
    "title": "Die Bitte der Strandkinder",
    "product": {
     "name": "Tintenfisch-Drachen",
     "blurb": "Drachen, die in der Meeresbrise hoch fliegen"
    },
    "dialogue": "Du schon wieder! Die Strandkinder haben gesagt, wenn du zurückkommst, sollst du mit ihnen Drachen basteln.",
    "choices": {
     "A": {
      "text": "„Na gut, basteln wir zusammen für jeden einen.“",
      "result": "Drachen füllen die Luft über dem Strand, und Minami lächelt: „Du hast dein Versprechen gehalten.“"
     },
     "B": {
      "text": "„Ein Drachen mit gerissener Schnur ist frei – genau wie ich!“",
      "result": "Minami prustet los, und die Kinder schleppen ihre Eltern zum Drachenkauf an."
     },
     "C": {
      "text": "„Dieser Drachen fliegt bis zur nächsten Insel!“",
      "result": "Ein Kind schneidet tatsächlich die Schnur durch und bricht in Tränen aus; am Strand herrscht Tumult."
     }
    }
   },
   "SR3": {
    "title": "Abschiedsfest im Hafen",
    "product": {
     "name": "Fest-Sakeschalen",
     "blurb": "Holzschalen, um auf einen Neuanfang anzustoßen"
    },
    "dialogue": "Du bist zweimal gekommen, also schmeißt die Hafenmannschaft dir ein Abschiedsfest. Ein letzter Spruch, was?",
    "choices": {
     "A": {
      "text": "„Trinkt aus dieser Schale, und der nächste große Fang ist so gut wie versprochen!“",
      "result": "Die Fischer heben ihre Schalen im dröhnenden Chor, und der Hafen fühlt sich an wie ein Volksfest."
     },
     "B": {
      "text": "„Ich bin zweimal gekommen, weil ich die Leute hier mag.“",
      "result": "Tatsugoro kauft schweigend eine Schale und sagt nur: „Komm wieder.“"
     },
     "C": {
      "text": "„Ich räum nach dem Fest auf. Trinkt ihr nur weiter.“",
      "result": "Nach dem Aufräumen kaufen die Fischer jede einzelne Schale."
     }
    }
   },
   "YR1": {
    "title": "Wiedersehen mit dem jungen Herrn",
    "product": {
     "name": "Thermalbadesalz",
     "blurb": "Heiße-Quellen-Gefühl für zu Hause"
    },
    "dialogue": "Na, wenn das nicht der Marktschreier ist! Die Gäste haben nach deiner Abreise von dir geredet. Bleibst du diesmal länger?",
    "choices": {
     "A": {
      "text": "„Der gute Ruf Ihres Gasthauses hat mich zurückgelockt.“",
      "result": "Seikichi strahlt und nimmt das Salz als Gasthaus-Souvenir ins Sortiment."
     },
     "B": {
      "text": "„Bleib ich zu lange, weiche ich noch vor dem Salz auf.“",
      "result": "Seikichi klatscht vor Lachen und bringt Gäste zum Stand."
     },
     "C": {
      "text": "„Das sind nur getrocknete Quellmineralien. Wirkung kann variieren.“",
      "result": "„Wie öde“, zuckt Seikichi mit den Schultern – aber die Kurgäste sind beeindruckt und kaufen."
     }
    }
   },
   "YR2": {
    "title": "Shigezos Rücken",
    "product": {
     "name": "Wärmekissen für den Rücken",
     "blurb": "Ein Begleiter für den Kuraufenthalt"
    },
    "dialogue": "Oh, du bist’s. Meinem Rücken geht’s seit unserem Gespräch besser … oder es liegt an den Quellen.",
    "choices": {
     "A": {
      "text": "„Es liegt an den Quellen. Aber mit diesem Kissen warm zu bleiben, hilft auch.“",
      "result": "„Ein ehrlicher Mann“, nickt Shigezo und kauft zwei."
     },
     "B": {
      "text": "„Halten Sie sich auf der Gasthaustreppe an mir fest. Ich trage Ihre Sachen.“",
      "result": "Im Gasthaus stellt Shigezo ihn seinen Kurfreunden vor: „Ein guter Mann.“"
     },
     "C": {
      "text": "„Schlafen Sie darauf, und morgen rennen Sie!“",
      "result": "„Veräppel keinen alten Mann“, mahnt Shigezo."
     }
    }
   },
   "YR3": {
    "title": "Großes Finale im Dampf",
    "product": {
     "name": "Dampf-Feuerwerk",
     "blurb": "Für die Nacht über dem Kurort"
    },
    "dialogue": "Die Schaulustigen: „Zum zweiten Mal hier, was? Heute Abend verabschiedet dich der ganze Kurort. Lass es krachen!“",
    "choices": {
     "A": {
      "text": "„Feuerwerk hinter dem Dampf – schaut es euch an, bevor euch schwindlig wird!“",
      "result": "Gäste im Bademantel kaufen ein Feuerwerk nach dem anderen, und die Nacht erstrahlt in bunten Farben."
     },
     "B": {
      "text": "„Eine so warme Stadt – das liegt an den Leuten, nicht am Wasser.“",
      "result": "Die Menge grinst verlegen und kauft Feuerwerk als Souvenir."
     },
     "C": {
      "text": "„Sogar die Quellnixe aus der alten Sage kommt, um sich das anzusehen!“",
      "result": "Die Gäste warten die ganze Nacht auf die Nixe, und der Wirteverband verzweifelt."
     }
    }
   },
   "TR1": {
    "title": "Stammgast im Teehaus",
    "product": {
     "name": "Bambusblatt-Proviantwickel",
     "blurb": "Für Reisbällchen am Pass"
    },
    "dialogue": "Oh, der Reisende von neulich. Zweimal über den Pass? Du bist ein komischer Kauz.",
    "choices": {
     "A": {
      "text": "„Ich konnte Ihren Tee nicht vergessen.“",
      "result": "Errötend serviert Oshin Tee und kauft Wickel für ihren Laden."
     },
     "B": {
      "text": "„Heute hacke ich Ihnen Brennholz.“",
      "result": "Beim Anblick des Holzstapels kauft Oshin alle Wickel: „Jetzt kommen wir durch den Winter.“"
     },
     "C": {
      "text": "„Wer zweimal über den Pass geht, wird Freund des Tengu!“",
      "result": "„Der Tengu holt dich gleich“, funkelt Oshin."
     }
    }
   },
   "TR2": {
    "title": "Das Ladeflächen-Versprechen",
    "product": {
     "name": "Fahrermützen",
     "blurb": "Mit dem Pass-Schwalben-Emblem"
    },
    "dialogue": "He, wir sehen uns wieder! Willst du diesmal hinten mitfahren? Aber nur, wenn du lustige Geschichten erzählst!",
    "choices": {
     "A": {
      "text": "„Für die Mitfahrt gibt’s an jeder Steigung eine lustige Geschichte!“",
      "result": "Genta lacht die ganze Fahrt über und empfiehlt die Mützen seinen Kumpels."
     },
     "B": {
      "text": "„Mit dieser Mütze würgt dein Laster am Pass nie wieder ab!“",
      "result": "„Das ist mal nützlich!“ Genta kauft gleich einen ganzen Schwung."
     },
     "C": {
      "text": "„Wenn du fährst, fühl ich mich überall sicher!“",
      "result": "„Mit Schmeichelei fährst du nicht umsonst mit“, lacht Genta."
     }
    }
   },
   "TR3": {
    "title": "Abschied am Pass",
    "product": {
     "name": "Reiselaternen",
     "blurb": "Für die nächtliche Passstraße"
    },
    "dialogue": "Dein zweiter Abschied, was? Das ganze Teehaus begleitet dich bis zur Passhöhe.",
    "choices": {
     "A": {
      "text": "„Ich komme zurück auf diesen Pass, versprochen. Diese Laternen sind mein Pfand.“",
      "result": "Oshin kommen die Tränen, und die Reisenden kaufen Laternen."
     },
     "B": {
      "text": "„Wer sich oben trennt, für den geht’s danach nur noch bergab. Möge das Leben genauso … oh.“",
      "result": "Die Teehausgäste prusten los, und die Laternen gehen weg wie nichts."
     },
     "C": {
      "text": "„Ich stelle Laternen an die dunklen Stellen des Abstiegs.“",
      "result": "„Du bist wirklich ein weicher Kerl“, lacht Oshin."
     }
    }
   },
   "JR1": {
    "title": "Der alte Herr erinnert sich",
    "product": {
     "name": "Briefpapierrolle",
     "blurb": "Feines Papier zum Briefeschreiben"
    },
    "dialogue": "Du warst schon einmal hier. Ich vergesse kein Gesicht.",
    "choices": {
     "A": {
      "text": "„Es ist mir eine Ehre, dass Sie sich an mich erinnern, mein Herr.“",
      "result": "Zufrieden kauft der alte Herr Papier für Briefe an seine Bekannten."
     },
     "B": {
      "text": "„Letztes Mal war es nur ein Abstecher – verzeihen Sie. Heute bin ich richtig da.“",
      "result": "„Lobenswert“, sagt der alte Herr und kauft ein Bündel."
     },
     "C": {
      "text": "„Ihr Gedächtnis ist ja noch länger als diese Rolle, mein Herr.“",
      "result": "„Leichtfertig“, runzelt der alte Herr die Stirn."
     }
    }
   },
   "JR2": {
    "title": "Neue Klößchen",
    "product": {
     "name": "Klößchen-Spieße",
     "blurb": "Lange Spieße aus geschnitztem Bambus"
    },
    "dialogue": "Oh, du bist’s! Die Drei-pro-Spieß-Aktion ist der Renner in der Stadt. Ich hab mir was Neues ausgedacht – willst du’s sehen?",
    "choices": {
     "A": {
      "text": "„Mach den Spieß länger und verbinde die ganze Stadt!“",
      "result": "Chiyo lacht laut auf, und Langspieß-Klößchen werden beinahe zur lokalen Spezialität."
     },
     "B": {
      "text": "„Ich verteile die Gratisproben.“",
      "result": "Die Proben sind im Nu weg, und vor Chiyos Laden bildet sich eine Schlange."
     },
     "C": {
      "text": "„Von diesem Spieß gegessen, schmeckt es wie das Mahl des Fürsten!“",
      "result": "„Schon wieder gelogen?“, seufzt Chiyo."
     }
    }
   },
   "JR3": {
    "title": "Abschied von der Burgstadt",
    "product": {
     "name": "Burgstadt-Fächer",
     "blurb": "Fächer mit Burgmotiv"
    },
    "dialogue": "Diese Stadt zweimal zu besuchen – da muss ein Band bestehen. Lass uns eine würdige letzte Rede hören.",
    "choices": {
     "A": {
      "text": "„Die Manieren, die ich hier gelernt habe, nehme ich in jeden Ort mit.“",
      "result": "Der alte Herr öffnet einen Fächer – „Gehab dich wohl“ – und die Leute fragen nach Fächern."
     },
     "B": {
      "text": "„Die Würde dieser Stadt, mein Herr, sind Sie selbst.“",
      "result": "Hocherfreut kauft der alte Herr eine ganze Partie Fächer als Geschenke."
     },
     "C": {
      "text": "„Fächelt euch Luft zu, dann habt ihr Rückenwind bis zum nächsten Ort!“",
      "result": "„Leichtfertig bis zum Schluss“, seufzt der alte Herr – aber die jungen Leute lachen."
     }
    }
   },
   "MR1": {
    "title": "Wieder der Lehrling",
    "product": {
     "name": "Bambus-Propeller",
     "blurb": "Fliegen prima auf dem Hallengelände"
    },
    "dialogue": "He, du bist’s! Der Hallenwart hat die Aufziehpuppe gefunden und mir weggenommen …",
    "choices": {
     "A": {
      "text": "„Dann probier einen Bambus-Propeller. Wenn er in die Luft fliegt, kann ihn keiner wegnehmen!“",
      "result": "Chinnen ist begeistert und lässt mit seinen Freunden aus der Halle Propeller fliegen."
     },
     "B": {
      "text": "„Gehen wir zusammen zum Hallenwart und entschuldigen uns. Dann spielen wir.“",
      "result": "Der Hallenwart lacht darüber, und Chinnen bekommt einen Propeller."
     },
     "C": {
      "text": "„Du siehst aus, als hättest du beim Lernen große Fortschritte gemacht, Chinnen!“",
      "result": "„Durch Schmeichelei werden meine Aufgaben nicht kürzer“, schmollt Chinnen."
     }
    }
   },
   "MR2": {
    "title": "Tee mit dem Hallenwart",
    "product": {
     "name": "Hallen-Bancha",
     "blurb": "Duftender gerösteter Tee"
    },
    "dialogue": "Ah, du bist wiedergekommen. Seltsame Dinge, solche Bande. Bleib doch auf einen Tee.",
    "choices": {
     "A": {
      "text": "„Vor dem Tee wische ich Ihnen die große Halle.“",
      "result": "Beeindruckt kauft der Hallenwart Tee in großen Mengen und schenkt ihn den Besuchern aus."
     },
     "B": {
      "text": "„Letztes Mal war ich in Eile. Heute würde ich gern Ihre Geschichten hören.“",
      "result": "Der Hallenwart erzählt ausführlich und empfiehlt den Tee, als er geht."
     },
     "C": {
      "text": "„Trinkt diesen Tee, und ihr erlangt die große Weisheit!“",
      "result": "„Weisheit kommt nicht aus dem Tee“, lächelt der Hallenwart still."
     }
    }
   },
   "MR3": {
    "title": "Abschied in der Jahrmarktsnacht",
    "product": {
     "name": "Wunschzettel-Windspiele",
     "blurb": "Wunsch draufschreiben und aufhängen"
    },
    "dialogue": "Onkel, du gehst schon? Dann halt die größte Rede des ganzen Jahrmarkts!",
    "choices": {
     "A": {
      "text": "„Schreibt einen Wunsch auf dieses Windspiel, und ich komme zum Jahrmarkt nächstes Jahr wieder!“",
      "result": "Chinnen schreibt den ersten Wunsch, und die Jahrmarktsbesucher kaufen ein Windspiel nach dem anderen."
     },
     "B": {
      "text": "„Jedes Mal, wenn das Windspiel klingt, denkt an meine Sprüche und lacht!“",
      "result": "Chinnen winkt, lachend unter Tränen, während überall in der Stadt Windspiele klingen."
     },
     "C": {
      "text": "„Bevor ich gehe, helfe ich beim Aufräumen des Jahrmarkts.“",
      "result": "Als alles erledigt ist, verabschieden ihn der Hallenwart und Chinnen am Tor der Halle."
     }
    }
   },
   "AR1": {
    "title": "Prüfungsergebnisse",
    "product": {
     "name": "Geodreiecke",
     "blurb": "Unverzichtbar im Zeichenunterricht"
    },
    "dialogue": "Oh, du bist’s! Ich hab die Prüfung doch bestanden. Das wollte ich dir sagen!",
    "choices": {
     "A": {
      "text": "„Weil du hart gearbeitet hast. Herzlichen Glückwunsch.“",
      "result": "Errötend kauft Manabu ein Geodreieck für den nächsten Kurs."
     },
     "B": {
      "text": "„Ein Geodreieck zur Feier – möge dein Leben keine Ecken und Kanten haben!“",
      "result": "„Das besteht doch nur aus Ecken!“ Manabu lacht und kauft welche für Freunde."
     },
     "C": {
      "text": "„Der klügste Student von Aobadai!“",
      "result": "„Schmeichelei öffnet mein Portemonnaie nicht“, sagt Manabu wie immer."
     }
    }
   },
   "AR2": {
    "title": "Aufs Haus",
    "product": {
     "name": "Kaffeemühlen",
     "blurb": "Handkurbel-Mühlen für Bohnen"
    },
    "dialogue": "Sieh an, du bist zurück. Meine Stammgäste machen deine Sprüche nach. Der Kaffee geht auf mich.",
    "choices": {
     "A": {
      "text": "„Ich bin wegen Ihres Kaffees zurückgekommen, Chef.“",
      "result": "Bester Laune kauft der Wirt eine Mühle für den Laden."
     },
     "B": {
      "text": "„Wenn sie mich nachmachen, nehme ich meine Tantiemen in Kaffee.“",
      "result": "„Sehr stilvoll“, lacht der Wirt und empfiehlt die Mühlen seinen Stammgästen."
     },
     "C": {
      "text": "„Mahlt man damit, wird jede Bohne zu Blue Mountain!“",
      "result": "„Wie geschmacklos“, seufzt der Wirt."
     }
    }
   },
   "AR3": {
    "title": "Abschiedsfest auf dem Hügel",
    "product": {
     "name": "Westerngitarren-Saiten",
     "blurb": "Für die Lieder der Studenten"
    },
    "dialogue": "Die Schaulustigen (Studenten): „Du bist zweimal gekommen, also verabschieden wir dich mit einem Lied. Ein letzter Spruch?“",
    "choices": {
     "A": {
      "text": "„Wenn ihr mich mit einem Lied verabschiedet, soll mein Umsatz steigen wie eine Melodie!“",
      "result": "Die Studenten singen im Chor, und die Saiten verkaufen sich eine nach der anderen."
     },
     "B": {
      "text": "„Ihr lacht sogar ohne Geld – ihr habt mir die meiste Energie gegeben.“",
      "result": "Etwas verlegen legen die Studenten ihre Münzen zusammen und kaufen Saiten."
     },
     "C": {
      "text": "„Zieht diese Saiten auf, und morgen seid ihr Stars!“",
      "result": "Die Studenten singen die ganze Nacht, und aus den Wohnheimen hagelt es Beschwerden."
     }
    }
   },
   "WR1": {
    "title": "Ein bekanntes Gesicht am Markt",
    "product": {
     "name": "Lackierte Essstäbchen",
     "blurb": "Handgemacht von Handwerkern aus dem Schneeland"
    },
    "dialogue": "Oh, du bist zurück! Bei der Kälte? Du bist ein komischer Kauz. Ich hab dir heute einen guten Platz freigehalten.",
    "choices": {
     "A": {
      "text": "„Danke für den Platz. Heute gibt’s ehrliche Preise.“",
      "result": "„So gefällt mir das“, lacht Fumi und empfiehlt die Stäbchen den anderen Händlern."
     },
     "B": {
      "text": "„Stäbchen gibt’s nur im Paar – heute sind Sie und ich ein Verkäuferpaar!“",
      "result": "Fumi prustet los, und ihr Geplänkel lockt eine Menge an."
     },
     "C": {
      "text": "„Ich bin nur über die verschneiten Straßen gekommen, um Sie zu sehen!“",
      "result": "„Dein Mundwerk läuft immer noch warm, wie ich sehe“, lacht Fumi."
     }
    }
   },
   "WR2": {
    "title": "Fuyukichis Neuigkeiten",
    "product": {
     "name": "Schneehasen-Figürchen",
     "blurb": "Kleine weiße Keramikhasen"
    },
    "dialogue": "He! Meine Familie hat sich über die Geschenke letztes Mal riesig gefreut. Jetzt hat meine kleine Schwester Geburtstag …",
    "choices": {
     "A": {
      "text": "„Überlegen wir zusammen, was sie mag.“",
      "result": "Fuyukichi wählt einen Schneehasen und verbeugt sich: „Dank dir.“"
     },
     "B": {
      "text": "„Mit so einem lieben großen Bruder hat deine Schwester Glück.“",
      "result": "Fuyukichi wird knallrot und kauft zwei Hasen."
     },
     "C": {
      "text": "„Ein Schneehase, der niemals schmilzt!“",
      "result": "„Na ja, er ist ja aus Keramik …“ Fuyukichi legt den Kopf schief."
     }
    }
   },
   "WR3": {
    "title": "Abschied an einem Schneemorgen",
    "product": {
     "name": "Markt-Schals",
     "blurb": "Handgestrickt von den Marktfrauen"
    },
    "dialogue": "Du bist zweimal gekommen, also verkauft heute der ganze Markt mit dir. Gib uns einen Spruch!",
    "choices": {
     "A": {
      "text": "„Legt diesen Schal um, und die Herzlichkeit des Schneelands weicht nie wieder von eurem Hals!“",
      "result": "Der ganze Markt lacht, und die Schals sind im Nu ausverkauft."
     },
     "B": {
      "text": "„Die sind von den Marktfrauen handgestrickt. Für die Wärme garantiere ich.“",
      "result": "Fumi und die anderen schwellen vor Stolz, und die Kunden strömen herbei."
     },
     "C": {
      "text": "„Die Frauen von Yukimi sind die fleißigsten in ganz Japan!“",
      "result": "„Süßholzraspler bis zum Schluss“, lacht Fumi – der Umsatz ist nur mittelprächtig."
     }
    }
   },
   "KR1": {
    "title": "Iwaos Armdrücken",
    "product": {
     "name": "Handtrainer",
     "blurb": "Für Bergleute, die gern ihre Kraft zeigen"
    },
    "dialogue": "He, du schon wieder, Kleiner! Diesmal Armdrücken. Wenn ich verliere, kaufe ich alles!",
    "choices": {
     "A": {
      "text": "„Abgemacht! Mein Arm ist noch stärker als mein Mundwerk!“",
      "result": "Er verliert im Nu, aber Iwao lacht und kauft alles: „Für den Mumm zahl ich.“"
     },
     "B": {
      "text": "„Bevor wir drücken, helfe ich beim Schleppen der Grubenwerkzeuge.“",
      "result": "Als er ihn schweißgebadet sieht, lacht Iwao: „Das Duell kann warten.“"
     },
     "C": {
      "text": "„Armdrücken ist ja nur ein Händedruck – also sind wir schon Freunde.“",
      "result": "„Red deutlich – das versteh ich nicht!“, runzelt Iwao die Stirn."
     }
    }
   },
   "KR2": {
    "title": "Die Kinder der Siedlung",
    "product": {
     "name": "Wachsmalstifte",
     "blurb": "Für die Kinder der Bergarbeitersiedlung"
    },
    "dialogue": "Du bist zurück, was? Die Kinder löchern mich ständig: „Ist der Mann schon da?“",
    "choices": {
     "A": {
      "text": "„Lasst uns mit den Kindern zusammen die Siedlungsmauer bemalen.“",
      "result": "Beim Anblick der bunt bemalten Mauer kommen Tome die Tränen: „Du bist ein guter Junge.“"
     },
     "B": {
      "text": "„Die Stifte sind billig, aber ich mach den Preis so, dass jedes Kind eine Schachtel bekommt.“",
      "result": "„Du hast’s verstanden“, sagt Tome und bestellt genug für die ganze Siedlung."
     },
     "C": {
      "text": "„Gnädige Frau, Sie sind die beste Mutter in ganz Japan!“",
      "result": "„Heb dir das für die Männer am Zahltag auf“, lacht Tome es weg."
     }
    }
   },
   "KR3": {
    "title": "Abschied von der Zeche",
    "product": {
     "name": "Grubenlampen",
     "blurb": "Ein Glücksbringer für Bergleute"
    },
    "dialogue": "Du bist zweimal gekommen, Kleiner, also verabschiedet dich die ganze Zeche. Ein großer Spruch zum Schluss!",
    "choices": {
     "A": {
      "text": "„Zündet diese Lampe an, und das Bergmannsglück hält über jeden von euch die Hand!“",
      "result": "Die Bergleute johlen, und jede einzelne Lampe wird verkauft."
     },
     "B": {
      "text": "„Teilt die Lampen unter euch auf. Zahlt, was ihr wollt.“",
      "result": "Iwao legt ihm den Arm um die Schulter: „Jetzt bist du einer von uns.“"
     },
     "C": {
      "text": "„Auch mit Lampe – bitte übernehmt euch nicht.“",
      "result": "Iwao nickt schweigend und kauft Lampen für seine ganze Schicht."
     }
    }
   },
   "NR1": {
    "title": "Inselgerüchte",
    "product": {
     "name": "Schildpatt-Handwerk",
     "blurb": "Glücksbringer von Inselhandwerkern"
    },
    "dialogue": "Na so was, du bist’s! Deine Geschichte ist schon Inselgespräch.",
    "choices": {
     "A": {
      "text": "„Wenn ich Inselgespräch bin, verkaufe ich heute die Fortsetzung.“",
      "result": "Großmama Kame brüllt vor Lachen und trommelt die Inselleute zusammen."
     },
     "B": {
      "text": "„Großmama, heute helfe ich Ihnen auf dem Feld.“",
      "result": "Zurück vom Feld verteilt Großmama die Glücksbringer an ihre Inselfreunde."
     },
     "C": {
      "text": "„Mit diesem Glücksbringer werden Sie hundert Jahre alt, wie eine Schildkröte!“",
      "result": "„Wer auf dieser Insel lügt, von dem weiß es morgen jeder“, funkelt Großmama."
     }
    }
   },
   "NR2": {
    "title": "Der Gefallen des Kapitäns",
    "product": {
     "name": "Insel-Postkarten",
     "blurb": "Für Briefe aufs Festland"
    },
    "dialogue": "Schon wieder rübergekommen? Gutes Timing – viele Alte wollen Briefe aufs Festland schicken. Pack mit an.",
    "choices": {
     "A": {
      "text": "„Ich schreibe für sie. Ich höre mir die Geschichte von jedem an.“",
      "result": "„Ich steh in deiner Schuld“, sagt Kaizo und nimmt die Postkarten in den Fährladen auf."
     },
     "B": {
      "text": "„Zehn Yen pro Karte. Die Briefmarken gehen auf mich.“",
      "result": "Die Inselalten stehen Schlange, und die Postkarten verkaufen sich eine nach der anderen."
     },
     "C": {
      "text": "„Damit sind eure Briefe morgen schon auf dem Festland!“",
      "result": "„Große Worte – die Fähre fährt zweimal die Woche“, lacht Kaizo."
     }
    }
   },
   "NR3": {
    "title": "Das Abschiedslied der Insel",
    "product": {
     "name": "Muschelhörner",
     "blurb": "Werden auf Inselfesten geblasen"
    },
    "dialogue": "Wer zweimal herüberkommt, wird mit dem Abschiedslied der Insel verabschiedet. Sag du auch noch ein Wort, bevor du gehst.",
    "choices": {
     "A": {
      "text": "„Blast das Muschelhorn, und Flunkereien sind verziehen! … Nur für heute.“",
      "result": "Großmama lacht, bis ihr die Seiten wehtun, und die ganze Insel verabschiedet ihn mit Muschelhörnern."
     },
     "B": {
      "text": "„Meine Tage auf dieser Insel werde ich nie vergessen.“",
      "result": "Zum Abschiedslied der Inselleute verbeugt sich Makoto tief von der Fähre aus."
     },
     "C": {
      "text": "„Der Klang dieses Muschelhorns reicht bis ans andere Ende des Festlands!“",
      "result": "Die ganze Insel bläst aus Leibeskräften, und das Rathaus auf dem Festland ruft an und fragt, was los ist."
     }
    }
   }
  }
 }
};
})(typeof globalThis !== "undefined" ? globalThis : window);
