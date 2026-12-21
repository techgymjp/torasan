/* 表示言語：Français（fr）。画面の文言（ui）と、人物・場面・結末などの訳（data）。日本語の原文は data/*.js */
(function (root) {
  "use strict";
  (root.TankaLangs = root.TankaLangs || {})["fr"] = {
 "name": "Français",
 "dir": "ltr",
 "ui": {
  "product.label": "Article du jour",
  "doc.title": "Tankabai ! La rue commerçante Shōwa",
  "doc.desc": "Vendez, faites rire, ratez tout et gagnez les cœurs. Un jeu à choix comique sur un camelot ambulant, jouable dans votre navigateur.",
  "title.kicker": "Une comédie de l'ère Shōwa — {town}",
  "title.main": "Tankabai !",
  "title.sub": "La rue commerçante Shōwa",
  "title.copy": "Vendre, faire rire, rater… et gagner les cœurs.",
  "title.shop1": "Bonbons",
  "title.shop2": "Dango",
  "title.shop3": "Outils",
  "title.shop4": "Légumes",
  "title.menu": "Menu principal",
  "title.start": "Ouvrir boutique",
  "title.howto": "Règles du jeu",
  "title.records": "Registre",
  "title.note": "* Œuvre originale inspirée des étals de rue et des comédies touchantes de l'ère Shōwa. Tous les personnages et répliques sont fictifs.",
  "opt.music": "Musique",
  "opt.sfx": "Effets sonores",
  "opt.motion": "Réduire les effets",
  "legal.privacy": "Confidentialité",
  "store.playSmall": "Aussi disponible en appli",
  "store.play": "Disponible sur Google Play",
  "store.howto": "Sur votre téléphone, vous pouvez aussi jouer à la version appli : ",
  "store.howtoLink": "Android (Google Play)",
  "legal.adSettings": "Paramètres pub",
  "url.privacy": "https://techgym.jp/privacy-policy-en/",
  "act.1": "Acte I",
  "act.2": "Acte II",
  "act.3": "Acte III",
  "act.4": "Acte IV",
  "act.5": "Acte V",
  "hud.of": " / 5 actes",
  "hud.params": "Stats",
  "hud.sep": "·",
  "hud.momentum": "Élan",
  "hud.momentumFull": "Au max ! Encore un bobard et c'est l'émeute",
  "hud.momentumAria": "Élan {n} / 3",
  "stat.revenue": "Ventes",
  "stat.customers": "Clients",
  "stat.customersLong": "Clients",
  "stat.laughter": "Rires",
  "stat.humanity": "Cœur",
  "stat.trouble": "Ennuis",
  "money": "¥{n}",
  "people": "{n}",
  "times": "{n}",
  "mute.off": "Muet",
  "mute.on": "Son",
  "type.bluff": "Bobard",
  "type.wit": "Repartie",
  "type.honest": "Franchise",
  "type.flatter": "Flatterie",
  "type.help": "Coup de main",
  "play.trait": "Notes : {t}",
  "play.known": "Carnet des habitués — {list}",
  "play.learned": "Vous avez noté les goûts de {name} dans votre carnet des habitués.",
  "choice.knownLike": "◎ Aime",
  "choice.knownDislike": "× N'aime pas",
  "records.regulars": "Carnet des habitués",
  "records.regularsEmpty": "Vous ne connaissez encore les goûts de personne. Ils sont notés quand vous tombez très juste… ou très à côté.",
  "records.likes": "Aime",
  "stock.heading": "Le stock avant l'ouverture",
  "stock.headingTown": "Le stock à {town}",
  "title.journey": "Partir en voyage",
  "journey.stockHeading": "Ville {n} : {town}",
  "journey.hud": "Voyage {n}/{total} : {town}",
  "journey.hudDetour": "Détour : {town}",
  "journey.stockHeadingDetour": "Détour : {town}",
  "journey.logDetour": "Détour {town} — Ventes {revenue} · Cœur {humanity} (non compté)",
  "journey.townDone": "Fin des affaires à {town}",
  "journey.townText": "Fort de votre réputation (Cœur {humanity}) et de vos liens, vous partez pour la ville suivante.",
  "journey.townTextBack": "Fort de votre réputation (Cœur {humanity}) et de vos liens, vous retournez à {town}. Vous reviendrez ici quand ce sera son tour.",
  "journey.nextTown": "Ville suivante ▶",
  "map.heading": "Les villes du voyage",
  "map.lead": "Un voyage passe par les 10 villes dans l'ordre — terminez-les toutes pour le grand final. Si vous revenez au titre en cours de route, vous reprendrez là où vous en étiez.",
  "map.step": "Prochaine ville : {town}",
  "map.progress": "Progression du voyage {n} / {total}",
  "map.num": "{n}.",
  "map.go": "Vendre ici ▶",
  "map.back": "Retour aux villes",
  "map.done": "Terminé · Ventes {revenue}",
  "map.locked": "🔒 S'ouvre à son tour",
  "map.detourDone": "Détour terminé · Ventes {revenue} (rejouable à son tour)",
  "map.unlock": "📺 Voir une pub pour débloquer (1 fois par voyage)",
  "map.unlocked": "Débloqué ! Vous pouvez maintenant aller dans cette ville.",
  "map.unlockSkipped": "Regardez la pub jusqu'au bout pour débloquer.",
  "journey.again": "Repartir en voyage",
  "journey.logLine": "{n}. {town} — Ventes {revenue} · Cœur {humanity}",
  "journey.total": "Ventes totales du voyage : {revenue}",
  "journey.best": "(Nouveau record de voyage !)",
  "journey.ending": "Fin du voyage : « {name} »",
  "records.journeys": "Fins de voyage",
  "records.journeyBest": "Record de ventes en voyage : {revenue}",
  "records.towns": "Villes visitées",
  "records.townBest": "Record {revenue}",
  "records.townUnseen": "Pas encore visitée",
  "share.journeyText": "J'ai traversé 10 villes dans Tankabai ! La rue commerçante Shōwa et atteint la fin « {name} » — titre : « {title} », ventes du voyage : {revenue}.",
  "howto.journey": "<strong>Partir en voyage</strong> : visitez les 10 villes dans l'ordre — terminez-les toutes pour le grand final. Refaites votre stock dans chaque ville et emportez la moitié de votre Cœur (réputation) et vos liens à la suivante. Si vous vous arrêtez en route, vous reprendrez là où vous en étiez. Dans l'appli, regardez une pub pour faire une fois par voyage un détour de 3 actes vers une ville avant son tour (ensuite, vous revenez où vous étiez ; quand le tour de cette ville arrive, des gens qui se souviennent de vous vous attendent avec de nouvelles scènes). « Ouvrir boutique » lance une journée d'étal dans la ville où vous êtes (la dernière ville où vous avez vendu en voyage).",
  "stock.lead": "Choisissez jusqu'à 3 articles dans votre budget. Chacun aide avec certains arguments ou certains clients.",
  "stock.budget": "Budget {budget} · Reste {left} ({n} / {max} articles)",
  "stock.open": "Ouvrir avec ce stock ▶",
  "stock.cost": "Coût du stock",
  "play.goods": "Vos {names} ont payé !",
  "records.dislikes": "N'aime pas",
  "play.choices": "Choisissez votre boniment (touches 1–3 possibles)",
  "play.deltas": "Effets de ce tour",
  "play.voice": "{name} : {text}",
  "play.like": "Dans le mille — {name} adore ce genre de boniment !",
  "play.dislike": "À côté de la plaque — {name} déteste ce genre de boniment…",
  "play.overheat": "Trop de bobards d'affilée — vous vous êtes emballé ! Ennuis en plus.",
  "play.echo": "Une rencontre passée porte ses fruits ! {text}",
  "play.tie": "Cette rencontre pourrait revenir dans un prochain acte…",
  "play.followUpTag": "Lien",
  "play.momentumUp": "Vous êtes lancé ! (Élan {n})",
  "play.momentumBonus": "L'élan booste les ventes +{amount}",
  "play.cashOut": "Vous avez encaissé votre élan ! +{amount}",
  "play.momentumLost": "Votre élan est retombé…",
  "play.bust": "Emporté par l'élan — c'est l'émeute ! Les ennuis grimpent et votre élan s'envole.",
  "stamp.bust": "Quelle émeute !",
  "howto.stock": "<strong>Le stock</strong> : avant l'ouverture, choisissez jusqu'à 3 articles avec un budget de ¥3 000. Chacun aide avec certains arguments ou certains clients.",
  "howto.momentum": "<strong>Élan</strong> : il monte quand vous faites rire (max 3) et booste les ventes des bobards. Un bobard avec l'élan au max tourne à l'émeute. Passez à la Franchise ou au Coup de main pour encaisser votre élan en ventes.",
  "play.customers": "Clients +{n}",
  "play.next": "Acte suivant ▶",
  "play.result": "Bilan du jour ▶",
  "play.quit": "Fermer boutique et revenir à l'écran titre ?",
  "stamp.overheat": "Emballé !",
  "stamp.flop": "Gros bide !",
  "stamp.hit": "Carton !",
  "stamp.uproar": "Émeute !",
  "stamp.ninjo": "Touchant !",
  "stamp.sale": "Merci !",
  "result.kicker": "Et le rideau tombe sur la journée",
  "result.new": "Nouvelle fin découverte !",
  "result.ending": "« {name} »",
  "result.honor": "Titre : ",
  "result.best": "Nouveau record !",
  "result.log": "Revoir les boniments du jour",
  "result.logHead": "{act} : {title}",
  "result.retry": "Rouvrir boutique",
  "result.toTitle": "Retour au titre",
  "redo.button": "📺 Voir une pub pour rejouer ce choix",
  "redo.done": "Choisissez à nouveau votre boniment.",
  "redo.loading": "Chargement de la pub…",
  "redo.unavailable": "Impossible de charger une pub. Réessayez dans un instant.",
  "redo.skipped": "Regardez la pub jusqu'au bout pour rejouer.",
  "share.heading": "Partager le résultat",
  "share.native": "📤 Partager",
  "share.x": "𝕏 Publier",
  "share.copy": "🔗 Copier l'URL",
  "share.copied": "URL copiée !",
  "share.copyFail": "Copie impossible. URL : {url}",
  "share.title": "Tankabai ! La rue commerçante Shōwa",
  "share.text": "J'ai atteint la fin « {name} » dans Tankabai ! La rue commerçante Shōwa — titre : « {title} », ventes : {revenue}.",
  "share.hashtag": "Tankabai",
  "share.dialog": "Partager votre résultat",
  "howto.heading": "Règles du jeu",
  "howto.1": "Vous êtes <strong>Makoto Kazama</strong>, camelot ambulant. Tenez un étal dans la rue commerçante de Hiyori pendant <strong>cinq actes</strong>. (Le <em>tankabai</em>, c'est le boniment au débit rapide des vieux camelots japonais.)",
  "howto.2": "Chaque acte amène un client ou une pagaille. Choisissez l'un des <strong>trois boniments</strong><span class=\"kbd-only\"> (ou touches 1–3)</span>.",
  "howto.3": "Chaque boniment a un type :",
  "howto.bluff": "Gros rires et ventes, mais plus d'ennuis.",
  "howto.wit": "Bon équilibre entre ventes et rires.",
  "howto.honest": "Fait monter le cœur. Ventes modestes.",
  "howto.flatter": "Séduit les gens — sauf s'ils voient clair.",
  "howto.help": "Fait beaucoup monter le cœur, mais peut coûter des ventes.",
  "howto.4": "Chaque client a des <strong>boniments qu'il adore ou déteste</strong>. Au début, vous l'ignorez, mais les grands succès et les gros ratés sont notés dans votre <strong>carnet des habitués</strong>, et les choix sont marqués la fois suivante.",
  "howto.5": "<strong>Enchaîner les bobards vous rend « emballé »</strong> et ajoute des ennuis.",
  "howto.6": "À la fin, l'équilibre entre ventes, rires, cœur et ennuis décide de la <strong>fin</strong>. Collectionnez les 5 fins !",
  "howto.ok": "Compris !",
  "records.heading": "Registre (records)",
  "records.plays": "Parties jouées",
  "records.best": "Meilleures ventes",
  "records.lastTitle": "Dernier titre",
  "records.zukan": "Fins",
  "records.count": "({n} / {total})",
  "records.num": "N° {n}",
  "records.unknown": "???",
  "records.unseen": "Pas encore vue",
  "records.honor": "Titre : {t}",
  "records.warning": "* Ce navigateur ne peut pas enregistrer les records. Vous pouvez quand même jouer.",
  "records.close": "Fermer",
  "sep.list": ", ",
  "sep.colon": ": ",
  "sep.slash": " / ",
  "sep.space": " "
 },
 "data": {
  "characters": {
   "makoto": {
    "name": "Makoto Kazama",
    "role": "Camelot ambulant (vous)",
    "trait": "Un beau parleur au cœur tendre, incapable de passer à côté de quelqu'un dans le pétrin."
   },
   "toki": {
    "name": "Toki Hanamura",
    "role": "Présidente de la rue commerçante",
    "hint": "Dirige l'association des commerçants. Ne supporte rien de louche.",
    "trait": "Dure en affaires, mais tendre avec quiconque joue franc-jeu.",
    "reactions": {
     "like": "« Hmph. Pour une fois, tu dis quelque chose de sensé. »",
     "dislike": "« Toi, c'est tout dans la bouche et rien dans les manières ! »"
    }
   },
   "genzo": {
    "name": "Genzo Ono",
    "role": "Horloger têtu",
    "hint": "Un artisan qui a vécu de son savoir-faire. Se méfie des beaux parleurs.",
    "trait": "Déteste les bobards et la flatterie. Respecte la franchise et le vrai savoir-faire.",
    "reactions": {
     "like": "« Tiens. Ce petit jeune a du bon sens. »",
     "dislike": "« Ne te moque pas d'un artisan ! »"
    }
   },
   "koharu": {
    "name": "Koharu",
    "role": "Cliente curieuse",
    "hint": "Une cliente qui trouve tout amusant.",
    "trait": "Adore tout ce qui est drôle — et adore encore plus le raconter partout.",
    "reactions": {
     "like": "« Ahaha ! Je vais le raconter à tout le monde ! »"
    }
   },
   "matsuko": {
    "name": "Matsuko",
    "role": "Championne du marchandage",
    "hint": "Une pro du marchandage. N'ouvre jamais son porte-monnaie pour rien.",
    "trait": "La meilleure marchandeuse du quartier. Craque pour les bonnes affaires futées et les compliments.",
    "reactions": {
     "like": "« Oh, là, vous parlez ma langue ! »",
     "dislike": "« N'essayez pas de m'embobiner ! »"
    }
   },
   "ginji": {
    "name": "Ginji",
    "role": "Étal rival",
    "hint": "Le marchand rival de l'étal d'à côté.",
    "trait": "Un rival, mais il ne dit jamais non à un bon duel bien malin.",
    "reactions": {
     "like": "« Héhé. Pas mal, l'ami. »",
     "dislike": "« Ah, c'est comme ça ? Alors je ne vais pas me retenir non plus ! »"
    }
   },
   "kenta": {
    "name": "Kenta",
    "role": "Gamin du quartier",
    "hint": "Un gamin du quartier qui flaire les excuses des grands.",
    "trait": "Démasque les combines par des questions pointues. Aime les réponses franches.",
    "reactions": {
     "like": "« Héhé, m'sieur, t'es un chic type ! »",
     "dislike": "« C'est de la triche ! »"
    }
   },
   "sayori": {
    "name": "Sayori",
    "role": "Voyageuse égarée",
    "hint": "Une voyageuse discrète qui s'est perdue.",
    "trait": "Discrète et sincère. N'oublie jamais un coup de main dans le besoin.",
    "reactions": {
     "like": "« C'est si gentil… merci, vraiment. »",
     "dislike": "« Euh… c'est un peu exagéré. »"
    }
   },
   "crowd": {
    "name": "Les badauds",
    "role": "La foule de la rue",
    "hint": "Les gens qui regardent depuis la rue.",
    "trait": "Ils applaudissent une bonne réplique et chahutent ceux qui vont trop loin.",
    "reactions": {
     "like": "« Bien envoyé ! » « Vas-y, l'ami ! »"
    }
   },
   "tamura": {
    "name": "Agent Tamura",
    "role": "Agent du quartier",
    "hint": "L'agent de police du quartier. Strict sur le règlement.",
    "trait": "Ne laisse passer aucune entourloupe, mais s'adoucit devant une réponse franche ou une bonne action.",
    "reactions": {
     "like": "« Hm. Attitude louable. »",
     "dislike": "« Vous essayez de vous payer la tête d'un agent ? »"
    }
   },
   "ume": {
    "name": "Mémé Ume",
    "role": "La mémoire vivante de la rue",
    "hint": "Une vieille dame bavarde.",
    "trait": "Adore qui écoute ses histoires jusqu'au bout, et une bonne blague. Voit clair dans la flatterie.",
    "reactions": {
     "like": "« Hoho, t'as quelque chose, toi, mon petit. »",
     "dislike": "« Flatter une vieille femme ne te rapportera rien. »"
    }
   },
   "shinji": {
    "name": "Shinji",
    "role": "Employé lèche-vitrine",
    "hint": "On ne sait jamais si ce client compte vraiment acheter.",
    "trait": "Se laisse emporter par un bobard vivant ou une bonne repartie, mais s'ennuie devant trop de franchise.",
    "reactions": {
     "like": "« Ha, t'es marrant, toi. J'en prends un. »",
     "dislike": "« Bof. C'est ennuyeux. »"
    }
   },
   "tatsu": {
    "name": "Tatsugoro",
    "role": "Patron des pêcheurs",
    "hint": "Le chef des pêcheurs du port de Shiomi.",
    "trait": "Adore les grands discours joyeux et ceux qui suent à la tâche. Déteste la flatterie.",
    "reactions": {
     "like": "« Ha ! Tu me plais ! »",
     "dislike": "« Les beaux parleurs, on les jette à la mer. »"
    }
   },
   "minami": {
    "name": "Minami",
    "role": "Plongeuse du port",
    "hint": "Une plongeuse adorée des gamins de la plage.",
    "trait": "Veille sur les enfants. Aime le franc-parler et les bonnes blagues, déteste l'exagération.",
    "reactions": {
     "like": "« Hé. T'es un bon, toi. »",
     "dislike": "« Les gamins croient ce genre de trucs. Arrête. »"
    }
   },
   "seikichi": {
    "name": "Seikichi",
    "role": "Jeune aubergiste",
    "hint": "Le jeune maître d'une vieille auberge de Yunosawa.",
    "trait": "Sensible à la flatterie, adore une formule de vente bien trouvée. Trop de franchise lui coupe l'envie.",
    "reactions": {
     "like": "« Oh, ça me plaît. »",
     "dislike": "« Eh bien, quel rabat-joie. »"
    }
   },
   "shige": {
    "name": "Shigezo",
    "role": "Vieux curiste",
    "hint": "Un vieux monsieur venu soigner son mal de dos aux sources.",
    "trait": "Sensible à la franchise et à la gentillesse. Ne croit pas aux remèdes miracles.",
    "reactions": {
     "like": "« Hm. Toi, je peux te faire confiance. »",
     "dislike": "« Ne te moque pas d'un vieil homme. »"
    }
   },
   "oshin": {
    "name": "Oshin",
    "role": "Patronne de maison de thé",
    "hint": "Tient seule la maison de thé de montagne.",
    "trait": "Aime la gentillesse envers les voyageurs et le commerce honnête. Ne supporte pas les bobards.",
    "reactions": {
     "like": "« Pour un voyageur, t'es plein d'égards. »",
     "dislike": "« Raconte des bobards sur ce col et le tengu t'enlèvera. »"
    }
   },
   "genta": {
    "name": "Genta",
    "role": "Routier",
    "hint": "Un routier gueulard qui fait la route du col tous les jours.",
    "trait": "Adore les grands discours et les blagues bien senties. Déteste la lèche.",
    "reactions": {
     "like": "« Ha ! Tu me plais — monte ! »",
     "dislike": "« La flatterie, ça ne te paiera pas le trajet. »"
    }
   },
   "mido": {
    "name": "Le vieux maître Mido",
    "role": "Doyen d'une maison de samouraïs",
    "hint": "Un ancien plein de fierté qui vit dans un vieux manoir au pied du château.",
    "trait": "Apprécie les éloges polis et la sincérité. Trouve les plaisanteries vulgaires.",
    "reactions": {
     "like": "« Hm. Vous connaissez les bonnes manières. »",
     "dislike": "« Surveillez votre langue désinvolte. »"
    }
   },
   "chiyo": {
    "name": "Chiyo",
    "role": "Fille du confiseur",
    "hint": "Le visage souriant d'une vieille confiserie de la ville-château.",
    "trait": "Aime les paroles futées et rendre service. Repère les bobards en un instant.",
    "reactions": {
     "like": "« Hé, t'es drôle, toi. »",
     "dislike": "« C'est un mensonge, hein ? »"
    }
   },
   "fumi": {
    "name": "Fumi",
    "role": "Marchande du marché",
    "hint": "Une marchande coriace, au marché avant l'aube.",
    "trait": "Aime le commerce honnête et les bonnes blagues. Ne se fie jamais aux flatteurs.",
    "reactions": {
     "like": "« Là, tu causes ! »",
     "dislike": "« Il gèle, mais toi, t'as la langue bien chaude. »"
    }
   },
   "fuyukichi": {
    "name": "Fuyukichi",
    "role": "Jeune revenu de la ville",
    "hint": "Un brave jeune homme tout juste rentré de son travail en ville.",
    "trait": "Fond sous les compliments et ne sait pas refuser d'aider. Il en a assez des bobards.",
    "reactions": {
     "like": "« Hé, tu me fais rougir. »",
     "dislike": "« Je me suis fait avoir par des discours comme ça, en ville… »"
    }
   },
   "chinnen": {
    "name": "Chinnen",
    "role": "Apprenti du Gardien",
    "hint": "Le jeune apprenti espiègle du Gardien du vieux pavillon.",
    "trait": "Adore les histoires drôles et les gros bobards. Dit que la flatterie gêne son apprentissage.",
    "reactions": {
     "like": "« Waouh, génial ! Ne le dis pas au Gardien. »",
     "dislike": "« La flatterie ne raccourcira pas mes corvées. »"
    }
   },
   "kakunen": {
    "name": "Kakunen, le Gardien",
    "role": "Gardien du pavillon Komyo",
    "hint": "Un homme doux qui veille sur le bourg du vieux pavillon.",
    "trait": "Touché par les paroles sincères et les coups de main. Fronce discrètement les sourcils devant les bobards.",
    "reactions": {
     "like": "« Bel état d'esprit. La chance sourit aux cœurs droits. »",
     "dislike": "« Un petit mensonge commode, poussé trop loin, reste un mensonge. »"
    }
   },
   "iwao": {
    "name": "Iwao",
    "role": "Mineur de charbon",
    "hint": "Un mineur fier de sa force.",
    "trait": "Aime les paroles audacieuses et ceux qui suent. Ne supporte pas les jeux de mots savants.",
    "reactions": {
     "like": "« Ha ! Tu me plais, petit ! »",
     "dislike": "« Parle simplement — je comprends rien à tes grands mots ! »"
    }
   },
   "tome": {
    "name": "Tome",
    "role": "La mère des corons",
    "hint": "La maman au grand cœur qui veille sur les corons des mineurs.",
    "trait": "Aime les gens honnêtes, gentils avec les enfants et les anciens. Lassée des belles paroles.",
    "reactions": {
     "like": "« T'es un bon petit. »",
     "dislike": "« Garde ça pour les hommes le jour de paie. »"
    }
   },
   "manabu": {
    "name": "Manabu",
    "role": "Étudiant fauché",
    "hint": "Un étudiant amoureux de la logique, qui vit avec trois sous.",
    "trait": "Aime les arguments solides et l'esprit vif. Insensible à la flatterie.",
    "reactions": {
     "like": "« Je vois — c'est logique. »",
     "dislike": "« La flatterie n'ouvrira pas mon portefeuille. De toute façon, il est vide. »"
    }
   },
   "poem": {
    "name": "Le patron du Poème",
    "role": "Patron de café",
    "hint": "Le patron du Café Poème, dans le quartier étudiant.",
    "trait": "Craque pour les formules élégantes et les compliments. Trouve les bobards vulgaires.",
    "reactions": {
     "like": "« Très stylé. Le café, c'est pour moi. »",
     "dislike": "« Que c'est vulgaire. »"
    }
   },
   "kaizo": {
    "name": "Kaizo",
    "role": "Capitaine du ferry",
    "hint": "Capitaine du ferry qui relie l'île au continent.",
    "trait": "Aime le franc-parler et les grands discours joyeux. Jette la flatterie par-dessus bord.",
    "reactions": {
     "like": "« Bon, tu me plais. Je te fais un prix sur le retour. »",
     "dislike": "« Que les vagues emportent ta flatterie. »"
    }
   },
   "kame": {
    "name": "Mamie Kame",
    "role": "La mémoire de l'île",
    "hint": "Une vieille dame qui sait tout sur l'île.",
    "trait": "Aime les gens gentils et les bonnes blagues. Répand le moindre bobard dans toute l'île.",
    "reactions": {
     "like": "« Oh là là, t'es drôle, toi. »",
     "dislike": "« Mens sur cette île, et tout le monde le saura demain. »"
    }
   }
  },
  "towns": {
   "hiyori": {
    "name": "Rue commerçante de Hiyori",
    "blurb": "Une rue commerçante à l'ancienne, pleine de visages familiers."
   },
   "shiomi": {
    "name": "Port de Shiomi",
    "blurb": "Un port de pêcheurs et de plongeuses. Les grands discours y marchent bien."
   },
   "yunosawa": {
    "name": "Sources chaudes de Yunosawa",
    "blurb": "Une ville thermale pleine de vapeur. Les clients des auberges y délient leur bourse."
   },
   "touge": {
    "name": "Relais du col de Toge",
    "blurb": "Un relais sur le col où les voyageurs font halte pour le thé. Clients pressés, maison de thé tranquille."
   },
   "joka": {
    "name": "Ville-château de Tsurumi",
    "blurb": "Une ville-château réputée pour ses douceurs. Beaucoup de gens à cheval sur la tradition."
   },
   "yukimi": {
    "name": "Marché du matin de Yukimi",
    "blurb": "Une ville enneigée du nord. Le marché ouvre avant l'aube."
   },
   "monzen": {
    "name": "Bourg du pavillon Komyo",
    "blurb": "Un bourg au pied d'un vieux pavillon, animé par les visiteurs et les foires."
   },
   "kuroiwa": {
    "name": "Cité minière de Kuroiwa",
    "blurb": "Une ville de mines de charbon. Le jour de paie, toute la ville s'anime."
   },
   "aoba": {
    "name": "Quartier étudiant d'Aobadai",
    "blurb": "Une ville universitaire sur la colline. Pas d'argent, mais des débats et des rires à n'en plus finir."
   },
   "nagi": {
    "name": "Île de Nagi",
    "blurb": "Une petite île qu'on rejoint en ferry, où tout le monde se connaît."
   }
  },
  "goods": {
   "candy": {
    "name": "Pastilles arc-en-ciel à la menthe",
    "blurb": "Ventes Bobard +20 %"
   },
   "opener": {
    "name": "L'Ouvre-Tout",
    "blurb": "Ventes Repartie +25 %"
   },
   "cat": {
    "name": "Chat porte-bonheur",
    "blurb": "Franchise / Coup de main : Cœur +4"
   },
   "driver": {
    "name": "Tournevis universel",
    "blurb": "Ventes +40 % avec l'artisan ou l'agent"
   },
   "fan": {
    "name": "Éventails en papier washi",
    "blurb": "Ventes +30 % au dernier acte (le soir)"
   },
   "whistle": {
    "name": "Sifflet jouet",
    "blurb": "Avec Kenta ou Koharu : Rires +6, Cœur +2"
   }
  },
  "endings": {
   "chaos": {
    "name": "Émeute dans la rue commerçante",
    "title": "Légende du bobard",
    "text": "Le boniment a fait un tel carton que la foule a débordé, et l'association des commerçants l'a mis à l'ordre du jour. Makoto a remballé avant l'aube et s'est éclipsé de la ville sans bruit."
   },
   "humanity": {
    "name": "Le vagabond au grand cœur",
    "title": "Toujours le bienvenu",
    "text": "Les ventes étaient modestes, mais au départ, le marchand de légumes a offert des légumes, et la boutique de dango une douceur emballée. « Reviens quand tu veux » — ces mots-là valaient tous les bénéfices."
   },
   "prosperity": {
    "name": "Un étal florissant",
    "title": "Meilleur bonimenteur de Hiyori",
    "text": "Tout vendu, portefeuille bien rempli… du moins jusqu'à ce qu'un parent et son enfant dans la peine, croisés sur le chemin du retour, repartent on ne sait comment avec la moitié de la recette."
   },
   "laughter": {
    "name": "Maître du rire",
    "title": "Roi de la foule",
    "text": "Ventes moyennes. Mais « je veux réentendre le boniment de ce gars ! » — et le lendemain matin, une foule attendait déjà."
   },
   "wander": {
    "name": "Demain, un autre ciel",
    "title": "Camelot insouciant",
    "text": "Ni gros profit, ni gros ennuis. Sous le soleil couchant, Makoto charge son ballot et part pour la ville suivante. « Bon, où vais-je m'installer demain ? »"
   }
  },
  "journeyEndings": {
   "j_grand": {
    "name": "Un grand final",
    "title": "Camelot de renom",
    "text": "Dix villes de profits, de rires et de nouveaux liens. Quand Makoto ferme son dernier étal sur la plage de Nagi, une liasse de lettres venues de chaque ville l'attend sur le ferry."
   },
   "j_chaos": {
    "name": "L'oiseau de malheur",
    "title": "Fauteur de troubles notoire",
    "text": "Les ennuis ont suivi Makoto de ville en ville — certains jours ont fini presque en fuite. Avant même d'atteindre la dernière île, la rumeur courait : « Ce bonimenteur arrive ! » Pourtant, Makoto continue d'un pas léger."
   },
   "j_kind": {
    "name": "La route du cœur",
    "title": "Bienvenu partout",
    "text": "Les profits étaient modestes. Mais dans les dix villes, quelqu'un dit désormais : « Reviens quand tu veux. » C'est la plus belle des fortunes."
   },
   "j_rich": {
    "name": "Camelot célèbre",
    "title": "Voyageur aux grosses recettes",
    "text": "Dix villes, des ventes et encore des ventes. Serrant un portefeuille bien lourd, Makoto déplie la carte du prochain voyage."
   },
   "j_onward": {
    "name": "En route pour le prochain voyage",
    "title": "Vagabond des vents",
    "text": "Dix villes sans grande fortune ni grands ennuis — mais chacune a laissé un petit souvenir. Aujourd'hui encore, Makoto repart pour un nouveau voyage."
   }
  },
  "townEndings": {
   "shiomi": {
    "chaos": {
     "name": "Émeute au port de Shiomi",
     "title": "Roi légendaire du bobard",
     "text": "Échauffés par le boniment, les pêcheurs ont fait une fête monstre sur les quais, et Makoto a été convoqué par la coopérative de pêche. Il a filé à l'aube, dans le sillage du premier bateau."
    },
    "humanity": {
     "name": "Gentillesse dans la brise marine",
     "title": "Toujours le bienvenu",
     "text": "Les ventes étaient modestes, mais au départ, les pêcheurs lui ont donné du poisson séché et les plongeuses un collier de coquillages. « Reviens, hein ? » — porté par la brise marine, c'était le plus beau des bénéfices."
    },
    "prosperity": {
     "name": "Port florissant",
     "title": "Meilleur bonimenteur de Shiomi",
     "text": "Tout vendu, portefeuille bien rempli… du moins jusqu'à ce qu'il croise sur le quai un jeune pêcheur qui avait perdu ses filets, et se retrouve à lui donner la moitié de la recette."
    },
    "laughter": {
     "name": "Le comique du port",
     "title": "Maître du rire",
     "text": "Ventes moyennes. Mais les pêcheurs ont ri de son boniment toute la soirée au comptoir — et encore le lendemain matin, sur les bateaux."
    },
    "wander": {
     "name": "Demain, l'odeur de la mer",
     "title": "Camelot insouciant",
     "text": "Ni gros profit, ni gros ennuis. Ballot sur l'épaule dans le port au couchant, Makoto repart, poussé par l'air marin. « Bon, où vais-je m'installer demain ? »"
    }
   },
   "yunosawa": {
    "chaos": {
     "name": "Émeute aux sources de Yunosawa",
     "title": "Roi légendaire du bobard",
     "text": "Survoltés par son boniment, les curistes ont fait la fête toute la nuit, et il est devenu le sujet de la réunion des aubergistes. Makoto s'est éclipsé à la faveur de la vapeur."
    },
    "humanity": {
     "name": "Gentillesse dans la vapeur",
     "title": "Toujours le bienvenu",
     "text": "Les ventes étaient modestes, mais au départ, la servante de l'auberge lui a donné des brioches vapeur et un curiste une serviette. « Revenez nous voir » — c'était le plus beau des bénéfices."
    },
    "prosperity": {
     "name": "Ville thermale florissante",
     "title": "Meilleur bonimenteur de Yunosawa",
     "text": "Tout vendu, portefeuille bien rempli… jusqu'à ce qu'il croise un vieux couple incapable de payer l'auberge, et se retrouve à leur donner la moitié de la recette."
    },
    "laughter": {
     "name": "Le comique de la vapeur",
     "title": "Maître du rire",
     "text": "Ventes moyennes. Mais les clients disaient avoir « éclaté de rire dans le bain en repensant à ce boniment », et sont revenus en kimono le lendemain."
    },
    "wander": {
     "name": "Demain, au-delà de la vapeur",
     "title": "Camelot insouciant",
     "text": "Ni gros profit, ni gros ennuis. Après un bon bain, Makoto charge son ballot et s'éloigne dans la vapeur. « Bon, où vais-je m'installer demain ? »"
    }
   },
   "touge": {
    "chaos": {
     "name": "Émeute sur le col",
     "title": "Roi légendaire du bobard",
     "text": "Des voyageurs qui avaient pris son boniment au sérieux ont semé la pagaille sur la route du col, et il a été convoqué au bureau du relais. Makoto a dévalé la montagne dans le brouillard."
    },
    "humanity": {
     "name": "Gentillesse sur le col",
     "title": "Toujours le bienvenu",
     "text": "Les ventes étaient modestes, mais au départ, la patronne de la maison de thé lui a préparé des boulettes de riz et un routier lui a gardé une place dans le camion. « Repasse le col un de ces jours » — c'était le plus beau des bénéfices."
    },
    "prosperity": {
     "name": "Relais florissant",
     "title": "Meilleur bonimenteur du col",
     "text": "Tout vendu, portefeuille bien rempli… jusqu'à ce qu'il croise une vieille colporteuse qui s'était tordu la cheville sur le col, et se retrouve à lui donner la moitié de la recette."
    },
    "laughter": {
     "name": "Le comique du col",
     "title": "Maître du rire",
     "text": "Ventes moyennes. Mais les voyageurs disaient avoir « ri tout le long du col », et ont emporté l'histoire avec eux."
    },
    "wander": {
     "name": "Demain, par-delà le col",
     "title": "Camelot insouciant",
     "text": "Ni gros profit, ni gros ennuis. Après une tasse de thé, Makoto charge son ballot et descend le col au couchant. « Bon, où vais-je m'installer demain ? »"
    }
   },
   "joka": {
    "chaos": {
     "name": "Émeute à la ville-château",
     "title": "Roi légendaire du bobard",
     "text": "Son boniment a fait jaser toute la ville-château, et des officiers du château sont venus inspecter. Makoto a remballé avant l'aube et quitté la ville sans bruit."
    },
    "humanity": {
     "name": "Gentillesse de la ville-château",
     "title": "Toujours le bienvenu",
     "text": "Les ventes étaient modestes, mais au départ, la fille du confiseur lui a donné des dango et le vieux maître un éventail d'adieu. « Revenez donc » — c'était le plus beau des bénéfices."
    },
    "prosperity": {
     "name": "Ville-château florissante",
     "title": "Meilleur bonimenteur de Tsurumi",
     "text": "Tout vendu, portefeuille bien rempli… jusqu'à ce qu'il croise un vieil artisan sur le point de fermer boutique, et se retrouve à lui donner la moitié de la recette."
    },
    "laughter": {
     "name": "Le comique de la ville-château",
     "title": "Maître du rire",
     "text": "Ventes moyennes. Mais on disait que « jamais personne n'avait ri comme ça dans cette ville guindée », et la foule est revenue le lendemain."
    },
    "wander": {
     "name": "Demain, le château dans le dos",
     "title": "Camelot insouciant",
     "text": "Ni gros profit, ni gros ennuis. Un dernier regard vers le château au couchant, et Makoto charge son ballot. « Bon, où vais-je m'installer demain ? »"
    }
   },
   "yukimi": {
    "chaos": {
     "name": "Émeute au marché du matin",
     "title": "Roi légendaire du bobard",
     "text": "Son boniment a semé le chaos dans tout le marché, et il est devenu le sujet du comité de déneigement. Makoto a remballé à la lueur de la neige et s'en est allé sans bruit."
    },
    "humanity": {
     "name": "Gentillesse du pays de neige",
     "title": "Toujours le bienvenu",
     "text": "Les ventes étaient modestes, mais au départ, la marchande lui a donné des légumes marinés et Fuyukichi un bonnet tricoté main. « Reviens quand il neigera » — c'était le plus beau des bénéfices."
    },
    "prosperity": {
     "name": "Marché du matin florissant",
     "title": "Meilleur bonimenteur de Yukimi",
     "text": "Tout vendu, portefeuille bien rempli… jusqu'à ce qu'il croise une famille dont le toit s'était effondré sous la neige, et se retrouve à lui donner la moitié de la recette."
    },
    "laughter": {
     "name": "Le comique du marché du matin",
     "title": "Maître du rire",
     "text": "Ventes moyennes. Mais on disait que « son boniment fait oublier le froid », et tout le monde s'est rassemblé de nouveau avant l'aube le lendemain."
    },
    "wander": {
     "name": "Demain, la route enneigée",
     "title": "Camelot insouciant",
     "text": "Ni gros profit, ni gros ennuis. Laissant ses empreintes dans la neige fraîche, Makoto charge son ballot. « Bon, où vais-je m'installer demain ? »"
    }
   },
   "monzen": {
    "chaos": {
     "name": "Émeute au bourg du pavillon",
     "title": "Roi légendaire du bobard",
     "text": "La foule a débordé jusqu'à l'entrée du pavillon, et il est devenu le sujet de la réunion du conseil du pavillon. Makoto s'est éclipsé avant la cloche de l'aube."
    },
    "humanity": {
     "name": "Gentillesse au pied du pavillon",
     "title": "Toujours le bienvenu",
     "text": "Les ventes étaient modestes, mais au départ, le Gardien lui a donné un porte-bonheur et le petit Chinnen lui a glissé en douce une brioche. « Revenez nous voir » — c'était le plus beau des bénéfices."
    },
    "prosperity": {
     "name": "Bourg florissant",
     "title": "Meilleur bonimenteur du pavillon",
     "text": "Tout vendu, portefeuille bien rempli… jusqu'à ce qu'il voie une mère et son enfant venus en visite sans un sou, et se retrouve à leur donner la moitié de la recette."
    },
    "laughter": {
     "name": "Le comique du bourg",
     "title": "Maître du rire",
     "text": "Ventes moyennes. Mais tant de gens venaient « plus pour son boniment que pour la visite » que même le Gardien a souri en coin."
    },
    "wander": {
     "name": "Demain, au son de la cloche",
     "title": "Camelot insouciant",
     "text": "Ni gros profit, ni gros ennuis. Au son de la cloche du soir, Makoto charge son ballot. « Bon, où vais-je m'installer demain ? »"
    }
   },
   "kuroiwa": {
    "chaos": {
     "name": "Émeute à la cité minière",
     "title": "Roi légendaire du bobard",
     "text": "Les mineurs se sont tellement échauffés qu'ils agitaient leurs enveloppes de paie dans les rues, et il est devenu le sujet de la réunion syndicale. Makoto s'est fondu dans la foule de l'équipe de nuit."
    },
    "humanity": {
     "name": "Gentillesse de la cité minière",
     "title": "Toujours le bienvenu",
     "text": "Les ventes étaient modestes, mais au départ, Tome lui a donné une gamelle et Iwao un morceau de charbon poli porte-bonheur. « Reviens, hein ? » — c'était le plus beau des bénéfices."
    },
    "prosperity": {
     "name": "Le boom du jour de paie",
     "title": "Meilleur bonimenteur de Kuroiwa",
     "text": "Tout vendu, portefeuille bien rempli… jusqu'à ce qu'il croise la famille d'un mineur blessé au travail, et se retrouve à leur donner la moitié de la recette."
    },
    "laughter": {
     "name": "Le comique de la cité minière",
     "title": "Maître du rire",
     "text": "Ventes moyennes. Mais les mineurs disaient avoir « ri même au fond des galeries », et se sont rassemblés de nouveau après le poste le lendemain."
    },
    "wander": {
     "name": "Demain, par-delà le terril",
     "title": "Camelot insouciant",
     "text": "Ni gros profit, ni gros ennuis. Contemplant le terril qui rougeoie au couchant, Makoto charge son ballot. « Bon, où vais-je m'installer demain ? »"
    }
   },
   "aoba": {
    "chaos": {
     "name": "Émeute au quartier étudiant",
     "title": "Roi légendaire du bobard",
     "text": "Les étudiants ont débattu de son boniment toute la nuit, et il a été convoqué par le bureau de la vie étudiante. Makoto a remballé avant l'aube et descendu la colline sans bruit."
    },
    "humanity": {
     "name": "Gentillesse du quartier étudiant",
     "title": "Toujours le bienvenu",
     "text": "Les ventes étaient modestes, mais au départ, Manabu lui a donné un poème de remerciement sur une page de cahier, et le patron un sachet de café en grains. « Revenez nous voir » — c'était le plus beau des bénéfices."
    },
    "prosperity": {
     "name": "La colline florissante",
     "title": "Meilleur bonimenteur d'Aobadai",
     "text": "Tout vendu, portefeuille bien rempli… jusqu'à ce qu'il croise un étudiant privé de pension, incapable de payer ses frais d'inscription, et se retrouve à lui donner la moitié de la recette."
    },
    "laughter": {
     "name": "Le comique du quartier étudiant",
     "title": "Maître du rire",
     "text": "Ventes moyennes. Mais les étudiants trouvaient ça « plus drôle que les cours », et ont séché pour revenir le lendemain."
    },
    "wander": {
     "name": "Demain, par-delà la colline",
     "title": "Camelot insouciant",
     "text": "Ni gros profit, ni gros ennuis. Avec les chants des étudiants dans le dos, Makoto charge son ballot et descend la colline. « Bon, où vais-je m'installer demain ? »"
    }
   },
   "nagi": {
    "chaos": {
     "name": "Émeute sur l'île de Nagi",
     "title": "Roi légendaire du bobard",
     "text": "La nouvelle de son boniment a fait le tour de l'île en une nuit, et il est devenu le sujet du conseil de l'île. Makoto a sauté dans le premier ferry et s'en est allé sans bruit."
    },
    "humanity": {
     "name": "Gentillesse de l'île",
     "title": "Toujours le bienvenu",
     "text": "Les ventes étaient modestes, mais au départ, Mamie Kame lui a donné du sucre brun et le capitaine Kaizo lui a gardé la meilleure place du ferry. « Reviens traverser » — c'était le plus beau des bénéfices."
    },
    "prosperity": {
     "name": "Île florissante",
     "title": "Meilleur bonimenteur de Nagi",
     "text": "Tout vendu, portefeuille bien rempli… jusqu'à ce qu'il croise un pêcheur de l'île dont le bateau avait été brisé par le typhon, et se retrouve à lui donner la moitié de la recette."
    },
    "laughter": {
     "name": "Le comique de l'île",
     "title": "Maître du rire",
     "text": "Ventes moyennes. Mais « toute l'île imite ce boniment », disait-on, et on s'est rassemblé de nouveau au quai le lendemain."
    },
    "wander": {
     "name": "Demain, la mer calme",
     "title": "Camelot insouciant",
     "text": "Ni gros profit, ni gros ennuis. Contemplant la mer calme du soir, Makoto charge son ballot et monte sur le ferry. « Bon, où vais-je m'installer demain ? »"
    }
   }
  },
  "events": {
   "E01": {
    "title": "La marchandeuse",
    "product": {
     "name": "Pastilles arc-en-ciel à la menthe",
     "blurb": "Elles changent de couleur en fondant — une spécialité de Hiyori"
    },
    "dialogue": "Dites donc, elles sont chères, vos pastilles. Faites-moi moitié prix et j'en prends trois sachets.",
    "choices": {
     "A": {
      "text": "« Moitié prix ? Ce sont des pastilles arc-en-ciel ! À moitié prix, vous n'aurez que trois couleurs et demie ! »",
      "result": "La foule s'esclaffe, et la dame ouvre son porte-monnaie en riant : « Trois et demie, ça ne va pas du tout ! »"
     },
     "B": {
      "text": "« Moitié prix, impossible. Mais pour trois sachets, je vous offre le quatrième ! »",
      "result": "« Vous êtes doué, vous », dit-elle, et elle prend les quatre."
     },
     "C": {
      "text": "« Face à un œil aussi aiguisé, je n'ai aucune chance. Moins vingt pour cent, rien que pour vous. »",
      "result": "« Un œil aiguisé, moi ? Ohoho ! » La voilà d'excellente humeur."
     }
    }
   },
   "E02": {
    "title": "Montrez-nous !",
    "product": {
     "name": "L'Ouvre-Tout",
     "blurb": "Bocaux, conserves et plus encore — un seul outil"
    },
    "dialogue": "Dis, dis, ça ouvre vraiment tout, ce truc ? Montre-moi, tout de suite !",
    "choices": {
     "A": {
      "text": "« Facile ! Bocaux, portes de grenier, et même le cœur verrouillé d'une demoiselle — pop, tout s'ouvre ! »",
      "result": "« Même les cœurs ?! » Le cri de Koharu attire les badauds de toute la rue."
     },
     "B": {
      "text": "« Voir, c'est croire. Mademoiselle, prêtez-moi cette bouteille de limonade récalcitrante. »",
      "result": "La capsule saute dans un pschitt, et quelques applaudissements éclatent."
     },
     "C": {
      "text": "« Franchement ? Ça n'ouvre vraiment que les bocaux et les conserves… »",
      "result": "« Ooh, c'est tout ? » dit-elle — et elle en achète un quand même."
     }
    }
   },
   "E03": {
    "title": "C'est cassé !",
    "product": {
     "name": "Parapluie pliable en sept",
     "blurb": "Une invention qui tient dans la paume"
    },
    "dialogue": "En pleine démo, un CRAC sinistre. « Hé, il a cassé ! Tu vends de la camelote, toi ? »",
    "choices": {
     "A": {
      "text": "« Quelle honte ! L'échantillon a lâché. Si vous doutez, prenez-en un gratuitement. »",
      "result": "Des excuses si nettes que plusieurs personnes en achètent un quand même."
     },
     "B": {
      "text": "« Admirez : “Plié, mais jamais brisé dans l'âme !” …Bon, il est brisé. C'est là qu'on rit ! »",
      "result": "Un silence… puis toute la foule éclate de rire."
     },
     "C": {
      "text": "« Il n'est pas cassé, il s'est transformé ! Voici… sa deuxième forme ! »",
      "result": "« Sa deuxième forme ! » La rumeur enfle jusqu'à ce que la foule bloque toute la rue."
     }
    }
   },
   "E04": {
    "title": "Le rival",
    "product": {
     "name": "Tapote-Épaules Pon-Pon",
     "blurb": "Plus on tapote, plus les épaules s'allègent"
    },
    "dialogue": "Héhé. Désolé, l'ami. Aujourd'hui, tous les clients viennent à mon étal.",
    "choices": {
     "A": {
      "text": "« Approchez ! Ses articles tapotent vos épaules — les miens frappent à la porte du destin ! »",
      "result": "La foule revient vers vous, et Ginji croise les bras, l'air renfrogné."
     },
     "B": {
      "text": "« Ginji, ça te dit ? On fait un duo comique, tous les deux. »",
      "result": "Le numéro improvisé fait un tabac. Les deux étals attirent du monde."
     },
     "C": {
      "text": "« Arrêtons de nous voler les clients. J'enverrai chacun à l'étal qui lui convient. »",
      "result": "Ginji cligne des yeux, puis sourit, gêné : « T'es un drôle de type. »"
     }
    }
   },
   "E05": {
    "title": "La question du gamin",
    "product": {
     "name": "Chat porte-bonheur",
     "blurb": "Il attire la chance… peut-être"
    },
    "dialogue": "M'sieur, ce chat porte vraiment bonheur ? Le monsieur qui en a acheté un l'an dernier a perdu à la tombola.",
    "choices": {
     "A": {
      "text": "« Il l'a mis à l'envers ! Patte droite pour l'argent, patte gauche pour les amis, les deux pattes en l'air… et on abandonne ! »",
      "result": "La foule rit aux éclats, mais Kenta boude : « C'est de la triche. »"
     },
     "B": {
      "text": "« La chance ne vient pas du chat — c'est toi qui l'attires. Lui, il t'encourage, c'est tout. »",
      "result": "« Alors il peut m'encourager », dit Kenta, qui en achète un avec son argent de poche."
     },
     "C": {
      "text": "« Malin, le gamin ! Garde-le aujourd'hui et teste-le. Si la chance vient, tu me paies. »",
      "result": "Kenta est ravi. Le soir même, sa mère passe sagement payer."
     }
    }
   },
   "E06": {
    "title": "L'artisan têtu",
    "product": {
     "name": "Le Tournevis Spécial Artisan",
     "blurb": "Des embouts pour toutes les vis, grandes ou petites"
    },
    "dialogue": "Épargne-moi ton baratin. On va voir si c'est du sérieux — sur cette vieille horloge murale.",
    "choices": {
     "A": {
      "text": "« Rien ne vaut l'essai à la main. Allez-y, testez autant que vous voulez. »",
      "result": "Genzo tourne les vis de l'horloge en silence, puis lâche juste : « …Pas mal. »"
     },
     "B": {
      "text": "« Avec ça en main, même un amateur devient un maître du jour au lendemain ! »",
      "result": "« Ne te moque pas des maîtres ! » Le tonnerre de Genzo résonne dans toute la rue."
     },
     "C": {
      "text": "« Avec des mains comme les vôtres, monsieur, n'importe quel outil devient un chef-d'œuvre. »",
      "result": "Genzo renifle. « Je t'ai dit que la flatterie, très peu pour moi. »"
     }
    }
   },
   "E07": {
    "title": "Un savon",
    "dialogue": "Makoto ! C'est quoi, ce boucan ? Cette rue n'est pas ta scène personnelle !",
    "choices": {
     "A": {
      "text": "« Pardon, je me suis emballé. Laissez-moi aider à ranger. »",
      "result": "Toki le fusille du regard un moment, puis désigne le coin : « …Le balai est là-bas. »"
     },
     "B": {
      "text": "« Ha ! Se faire passer un savon par vous, c'est une des attractions de la rue ! »",
      "result": "La foule rit, mais le pli sur le front de Toki ne fait que se creuser."
     },
     "C": {
      "text": "« Pour me faire pardonner, mettez une part des ventes du jour pour la fête d'été. »",
      "result": "« …C'est bien la seule chose qui m'empêche de t'en vouloir. »"
     }
    }
   },
   "E08": {
    "title": "La voyageuse égarée",
    "product": {
     "name": "Sachet porte-bonheur bon voyage",
     "blurb": "Un sachet cousu main pour souhaiter un bon voyage"
    },
    "dialogue": "Excusez-moi, je cherche le vieux pavillon au bord de la rivière, mais je suis complètement perdue…",
    "choices": {
     "A": {
      "text": "« Je ferme un moment et je vous y accompagne. »",
      "result": "Sayori s'incline profondément devant le pavillon, et Makoto revient en fredonnant sans savoir pourquoi."
     },
     "B": {
      "text": "« Pour cette balade, ce sachet porte-bonheur est parfait. Je vous écris le chemin au dos. »",
      "result": "Sayori pouffe et achète un des sachets."
     },
     "C": {
      "text": "« Tout droit par là ! Et essayez mes pastilles Bon Voyage — vous arriverez pile en finissant la première ! »",
      "result": "Sayori achète les pastilles sur-le-champ… mais tout droit par là, c'est une impasse."
     }
    }
   },
   "E09": {
    "title": "Averse soudaine",
    "echo": "Genzo lance : « Mets-toi sous mon auvent », et prête celui de son atelier. Articles et clients restent au sec.",
    "product": {
     "name": "Éventails en papier washi",
     "blurb": "Imprimés à la main, parfaits pour les fêtes d'été"
    },
    "dialogue": "Une averse soudaine trempe vos éventails en papier. Les badauds crient : « Ouh, ça tombe ! Personne n'a de parapluie ! »",
    "choices": {
     "A": {
      "text": "« Oubliez la marchandise ! Tout le monde sous l'auvent de mon étal ! »",
      "result": "Serrés les uns contre les autres à l'abri, tout le monde se sent bientôt entre vieux amis."
     },
     "B": {
      "text": "« Désolé, si mon stock prend l'eau, je suis fichu. Je range d'abord ! »",
      "result": "Le stock est sauvé et le reste se vend après l'averse — mais voir les gens partir trempés pique un peu."
     },
     "C": {
      "text": "« Un éventail sur la tête et filez à la gare ! Cent yens pièce ! »",
      "result": "Une file de gens détale, éventail sur la tête, en riant sous la pluie."
     }
    }
   },
   "E10": {
    "title": "Le dernier client du jour",
    "echo": "Kenta amène sa mère : « Ce monsieur est trop gentil ! » Elle en achète un aussi, tant qu'à faire.",
    "product": {
     "name": "Le dernier chat porte-bonheur",
     "blurb": "Plus qu'un seul aujourd'hui"
    },
    "dialogue": "Au crépuscule, Kenta et un monsieur bien mis tendent la main en même temps vers le dernier chat porte-bonheur. « Oh… »",
    "choices": {
     "A": {
      "text": "« Il est à toi, petit. Paie juste ce que ton argent de poche permet. »",
      "result": "Kenta file en serrant le chat, et le monsieur soulève son chapeau : « Joli geste. »"
     },
     "B": {
      "text": "« Alors, aux enchères ! Le dernier chat porte-bonheur au plus offrant ! »",
      "result": "Le monsieur l'emporte avec une liasse de billets, et Kenta rentre en larmes."
     },
     "C": {
      "text": "« Monsieur, je vous livre le même demain. Aujourd'hui, c'est le tour du petit ! »",
      "result": "Les deux clients repartent contents. Makoto note la livraison à l'encre sur sa paume pour ne pas oublier."
     }
    }
   },
   "E11": {
    "title": "Visiteurs reconnaissants",
    "product": {
     "name": "Sachet porte-bonheur bon voyage",
     "blurb": "Un sachet cousu main pour souhaiter un bon voyage"
    },
    "dialogue": "Merci pour tout à l'heure. J'ai parlé de vous à tout le monde au vieux pavillon, et ils ont tous voulu passer…",
    "choices": {
     "A": {
      "text": "« Ça alors. Je n'ai fait qu'indiquer le chemin — c'est trop gentil. »",
      "result": "Les visiteurs prennent sachet sur sachet, et l'étal est bientôt vide."
     },
     "B": {
      "text": "« Approchez, tout le monde ! Avec ce sachet, votre chance est multipliée par dix ! »",
      "result": "Ça se vend bien, mais Makoto n'a pas manqué le petit air triste de Sayori."
     },
     "C": {
      "text": "« Vous êtes venus de loin — tenez, un chacun, c'est offert. »",
      "result": "« Vous en avez tant fait pour nous », disent les visiteurs en s'inclinant encore et encore."
     }
    }
   },
   "E12": {
    "title": "La plainte de l'impasse",
    "dialogue": "Makoto, la jeune voyageuse de tout à l'heure s'est retrouvée coincée dans une impasse ! Qu'est-ce que tu lui as raconté ?",
    "choices": {
     "A": {
      "text": "« Oh non ! Je la retrouve tout de suite et je l'accompagne au pavillon moi-même. »",
      "result": "Hors d'haleine, Makoto la rattrape, s'excuse mille fois et l'accompagne. Au retour, le visage de Toki s'est un peu radouci."
     },
     "B": {
      "text": "« J'ai honte. Je voulais juste vendre et j'ai parlé sans réfléchir. »",
      "result": "« Du moment que tu le sais. Ne refais jamais ça. »"
     },
     "C": {
      "text": "« Bah, une impasse, c'est juste un petit détour de la vie… »",
      "result": "Les badauds rient, mais Toki hurle : « Il n'y a pas de quoi rire ! »"
     }
    }
   },
   "E13": {
    "title": "Ginji donne un coup de main",
    "product": {
     "name": "Tapote-Épaules Pon-Pon",
     "blurb": "Plus on tapote, plus les épaules s'allègent"
    },
    "dialogue": "Dis donc, l'ami, j'ai tout vendu. Je t'envoie mes clients — on remet ça, notre duo ?",
    "choices": {
     "A": {
      "text": "« J'attendais que ça ! Le célèbre duo de Hiyori, deuxième prise ! »",
      "result": "Le numéro parfaitement rodé attire la foule, et les affaires tournent à plein jusqu'à la fermeture."
     },
     "B": {
      "text": "« Merci bien. Je dirai à tout le monde que c'est Ginji qui les envoie. »",
      "result": "Les clients font la navette entre les deux étals, et Ginji rit : « On se serre les coudes. »"
     },
     "C": {
      "text": "« Tous les clients que tu m'envoies sont à moi, maintenant ! »",
      "result": "Les ventes grimpent, mais Ginji tourne le dos : « Tu mords la main qui te nourrit, hein. »"
     }
    }
   },
   "E14": {
    "title": "La revanche de Ginji",
    "product": {
     "name": "Pastilles arc-en-ciel à la menthe",
     "blurb": "Elles changent de couleur en fondant — une spécialité de Hiyori"
    },
    "dialogue": "Hé, tu m'as bien eu tout à l'heure. Maintenant, je vends les mêmes pastilles à moitié prix !",
    "choices": {
     "A": {
      "text": "« Pastilles à moitié prix, moitié moins de couleurs ! Le vrai arc-en-ciel, c'est ici ! »",
      "result": "La guerre des prix tourne à la foire d'empoigne verbale, et la rue se remplit de curieux."
     },
     "B": {
      "text": "« Désolé pour tout à l'heure. Et si on arrêtait de se disputer les clients ? »",
      "result": "Ginji se frotte le nez. « …Du moment que t'as compris », dit-il en remettant son ancienne étiquette."
     },
     "C": {
      "text": "« Je te prends tes pastilles à moitié prix, j'ajoute mon boniment et je les revends le double. Marché conclu ? »",
      "result": "Ginji éclate d'un rire incrédule, et la revanche devient on ne sait comment une vente commune."
     }
    }
   },
   "E15": {
    "title": "La ronde de l'agent",
    "product": {
     "name": "Permis d'étal",
     "blurb": "Dûment déclaré… en principe"
    },
    "dialogue": "Bonsoir. Je fais ma ronde. Cet étal est bien déclaré ?",
    "choices": {
     "A": {
      "text": "« Oui, le voici. S'il manque quoi que ce soit, je corrige tout de suite. »",
      "result": "L'agent vérifie le permis, hoche la tête — « Très bien » — et achète un paquet de pastilles."
     },
     "B": {
      "text": "« Tout est en règle. Et cet article mettra aussi en règle vos épaules raides, monsieur l'agent. »",
      "result": "L'agent s'éclaircit la gorge, mais le coin de ses lèvres frémit."
     },
     "C": {
      "text": "« Déclaré ? Mon boniment, c'est mon seul permis ! »",
      "result": "« Montrez-moi votre permis ! » À l'aboiement de l'agent, les badauds se dispersent."
     }
    }
   },
   "E16": {
    "title": "Je ne fais que regarder",
    "product": {
     "name": "L'Ouvre-Tout",
     "blurb": "Bocaux, conserves et plus encore — un seul outil"
    },
    "dialogue": "Tiens, ça a l'air intéressant. Mais je ne fais que regarder.",
    "choices": {
     "A": {
      "text": "« Regarder, c'est gratuit ! Mais une fois qu'on regarde, la main ouvre le portefeuille toute seule ! »",
      "result": "« Toute seule ! » Shinji rit — et ouvre vraiment son portefeuille."
     },
     "B": {
      "text": "« Regarder, c'est gratuit, mais on en apprend plus en touchant. Allez, prenez-le. »",
      "result": "À peine l'a-t-il en main que Shinji murmure : « Tiens, c'est bien, ça. »"
     },
     "C": {
      "text": "« Les curieux sont les bienvenus. Si ça ne vous plaît pas, n'achetez pas. »",
      "result": "« D'accord, je n'achète pas », dit Shinji, et il part les mains vides."
     }
    }
   },
   "E17": {
    "title": "Les vieilles histoires de Mémé Ume",
    "product": {
     "name": "Éventails en papier washi",
     "blurb": "Imprimés à la main, parfaits pour les fêtes d'été"
    },
    "dialogue": "Tu sais, autrefois, cette rue était bordée d'étals de nuit. Plein de bonimenteurs comme toi, à l'époque…",
    "choices": {
     "A": {
      "text": "« Vraiment ? Et ensuite ? Prenez votre temps, je vous écoute. »",
      "result": "Après une longue causette, Mémé Ume achète trois éventails : « C'est pour m'avoir écoutée. »"
     },
     "B": {
      "text": "« À côté des bonimenteurs de votre temps, Mémé, je ne suis que la première partie. »",
      "result": "« Ah oui, les bonimenteurs d'alors… » L'histoire s'emballe, et une foule s'assemble pour l'écouter."
     },
     "C": {
      "text": "« Mémé, je parie que vous étiez la plus jolie fille du quartier. »",
      "result": "« La flatterie ne te rapportera rien », dit-elle — sans avoir l'air mécontente."
     }
    }
   },
   "E18": {
    "title": "Le journal du quartier",
    "product": {
     "name": "Chat porte-bonheur",
     "blurb": "Il attire la chance… peut-être"
    },
    "dialogue": "Dis, tu veux que je parle de ton étal dans le journal du quartier ? J'écris quoi ?",
    "choices": {
     "A": {
      "text": "« Écris : “La chance en personne est arrivée à Hiyori. Ce chat garantit le gros lot !” »",
      "result": "Le lendemain matin, les lecteurs assaillent l'étal : « Alors, on gagne quand ? »"
     },
     "B": {
      "text": "« Que dis-tu de : “Besoin d'un coup de patte ? Désolé, nos chats porte-bonheur ne se louent pas.” »",
      "result": "La formule amuse les lecteurs, et pas mal de monde passe."
     },
     "C": {
      "text": "« Juste : “Un petit étal de rue. Passez si le cœur vous en dit.” Ça suffit. »",
      "result": "La modestie plaît, et les voisins passent au compte-gouttes."
     }
    }
   },
   "E19": {
    "title": "Pas tout à fait arc-en-ciel",
    "product": {
     "name": "Pastilles arc-en-ciel à la menthe",
     "blurb": "Elles changent de couleur en fondant — une spécialité de Hiyori"
    },
    "dialogue": "Hé, vous ! Les pastilles que j'ai achetées n'ont changé que trois fois de couleur !",
    "choices": {
     "A": {
      "text": "« Désolé — l'humidité a dû les ternir. Je vous les échange contre des neuves. »",
      "result": "« Eh bien, c'était simple », dit Matsuko, rassérénée — et elle reprend un sachet."
     },
     "B": {
      "text": "« Votre sourire fournira les quatre autres couleurs, madame. »",
      "result": "« Beau parleur », rit Matsuko, et elle prend deux sachets tant qu'à faire."
     },
     "C": {
      "text": "« Si vous ne voyez pas sept couleurs, c'est que votre cœur est voilé ! »",
      "result": "« Qui a le cœur voilé ?! » La voix de Matsuko résonne dans toute la rue."
     }
    }
   },
   "E20": {
    "title": "Une file d'enfants",
    "product": {
     "name": "Pastilles arc-en-ciel à la menthe",
     "blurb": "Elles changent de couleur en fondant — une spécialité de Hiyori"
    },
    "dialogue": "M'sieur, j'ai amené mes copains ! Fais-nous goûter une pastille à tous !",
    "choices": {
     "A": {
      "text": "« Allez, une pastille chacun — servez-vous ! »",
      "result": "Attirés par les cris des enfants, les parents achètent pastille sur pastille."
     },
     "B": {
      "text": "« Les échantillons pour qui trouve ma devinette ! Quel bonbon change de couleur quand on le suce ? »",
      "result": "« Les pastilles arc-en-ciel ! » crient les enfants en chœur, et même les adultes s'arrêtent."
     },
     "C": {
      "text": "« Sucez-en une et vous aurez dix à l'interro de demain, garanti ! »",
      "result": "Les enfants achètent, ravis, mais Makoto sent que les parents viendront se plaindre."
     }
    }
   },
   "E21": {
    "title": "Le mauvais article",
    "product": {
     "name": "Tapote-Épaules Pon-Pon",
     "blurb": "Plus on tapote, plus les épaules s'allègent"
    },
    "dialogue": "Un badaud lance : « Hé l'ami, t'as donné un gratte-dos à ce client, pas un tapote-épaules ! »",
    "choices": {
     "A": {
      "text": "« Oh non ! Je cours le rattraper pour l'échanger ! »",
      "result": "Makoto le rattrape au bout de la rue et fait l'échange. « Désolé pour le dérangement », rit le client."
     },
     "B": {
      "text": "« Tapotez-vous les épaules avec un gratte-dos, c'est un tapote-épaules ; grattez-vous le dos avec un tapote-épaules, c'est un gratte-dos. Tout est juste ! »",
      "result": "Les badauds hurlent de rire devant cette logique qui n'a aucun sens."
     },
     "C": {
      "text": "« Toutes mes excuses. La prochaine fois que ce client vient, il repart avec les deux. »",
      "result": "« Ça, c'est un vrai commerçant ! » crie quelqu'un dans la foule."
     }
    }
   },
   "E22": {
    "title": "La requête de Genzo",
    "product": {
     "name": "Le Tournevis Spécial Artisan",
     "blurb": "Des embouts pour toutes les vis, grandes ou petites"
    },
    "dialogue": "…Je voudrais offrir quelque chose à mon petit-enfant pour son anniversaire. T'as un truc digne du petit-enfant d'un artisan ?",
    "choices": {
     "A": {
      "text": "« Franchement, je ne sais pas si mes articles sont à votre niveau. Choisissons ensemble. »",
      "result": "Ils passent tout en revue ensemble, et Genzo prend un petit tournevis : « Celui-là. »"
     },
     "B": {
      "text": "« Dites à votre petit-enfant que cet outil s'appelle “Apprenti de Papi n° 1”. »",
      "result": "Genzo éclate de rire — « Elle est bonne » — et en achète deux."
     },
     "C": {
      "text": "« Votre petit-enfant deviendra un maître, quel que soit l'outil que vous lui offrez. »",
      "result": "« Garde ta flatterie. » Genzo fronce les sourcils et part sans rien acheter."
     }
    }
   },
   "E23": {
    "title": "Les préparatifs de la fête",
    "dialogue": "Makoto, désolée de te demander ça, mais on manque de bras pour monter la tour de la fête. Et ton étal ?",
    "choices": {
     "A": {
      "text": "« Je ferme et je viens aider ! Les gros travaux, c'est pour moi. »",
      "result": "Après un après-midi de sueur, Toki tend une limonade glacée."
     },
     "B": {
      "text": "« J'aide — et je fais un boniment du haut de la tour, tant qu'à faire ! »",
      "result": "Le boniment du haut de la tour fait un carton, mais le chantier prend un peu de retard."
     },
     "C": {
      "text": "« Avec vous aux commandes, pas besoin de bras en plus ! »",
      "result": "« Toujours que des paroles. » Toki soupire et va chercher quelqu'un d'autre."
     }
    }
   },
   "E24": {
    "title": "La grosse commande",
    "product": {
     "name": "Éventails en papier washi",
     "blurb": "Imprimés à la main, parfaits pour les fêtes d'été"
    },
    "dialogue": "Le comité de quartier veut cent éventails pour la danse d'été. Vous nous faites un prix de gros, bien sûr ?",
    "choices": {
     "A": {
      "text": "« Pour cent, j'imprime le nom du comité sur chaque éventail. »",
      "result": "« Ça, c'est attentionné ! » Matsuko laisse un acompte, ravie."
     },
     "B": {
      "text": "« Je ne peux rien refuser à l'œil le plus aiguisé du quartier. Moins trente pour cent ! »",
      "result": "« Vous avez compris », dit Matsuko en tamponnant le bon de commande, toute guillerette."
     },
     "C": {
      "text": "« Pourquoi s'arrêter à cent ? Prenez-en deux cents et vous êtes parés pour l'an prochain — ça, c'est la classe ! »",
      "result": "« Ne t'emballe pas », raille Matsuko, qui ramène la commande à quatre-vingts."
     }
    }
   },
   "E25": {
    "title": "L'enfant perdue",
    "dialogue": "Au crépuscule, une petite fille pleure devant l'étal. Les badauds : « On dirait qu'elle est perdue. Quelqu'un la connaît ? »",
    "choices": {
     "A": {
      "text": "« Oubliez l'étal — cherchons ses parents tous ensemble ! Ça va aller, ma puce. »",
      "result": "Toute la rue appelle en chœur, et sa mère accourt en s'inclinant encore et encore."
     },
     "B": {
      "text": "« Tiens, suce cette pastille. Quand elle aura changé trois fois de couleur, ta maman sera là. »",
      "result": "Pendant qu'elle regarde les couleurs changer, sa mère arrive pour de bon."
     },
     "C": {
      "text": "« Les parents de la petite égarée sont priés de s'approcher ! Et prenez un souvenir tant que vous y êtes ! »",
      "result": "Le boniment retrouve les parents, mais quelqu'un lance : « On ne fait pas de la réclame avec une enfant perdue ! »"
     }
    }
   },
   "E26": {
    "title": "Le concours de boniment",
    "product": {
     "name": "Pastilles arc-en-ciel à la menthe",
     "blurb": "Elles changent de couleur en fondant — une spécialité de Hiyori"
    },
    "dialogue": "Ce soir, c'est le concours de boniment de la rue. Les voyageurs peuvent participer aussi. Tu t'inscris ?",
    "choices": {
     "A": {
      "text": "« J'en suis ! Admirez le plus grand boniment de tout le Japon ! »",
      "result": "Le boniment démesuré fait lever la foule. Pas de trophée, mais les pastilles s'arrachent."
     },
     "B": {
      "text": "« Un camelot de passage, venu offrir un boniment à Hiyori ! »",
      "result": "Un boniment truffé de spécialités locales déclenche des fous rires — et un prix spécial."
     },
     "C": {
      "text": "« Ce soir, je m'assois dans le public pour apprendre de vos boniments. »",
      "result": "« Quelle modestie », rit Toki, et les concurrents commandent des pastilles à l'étal."
     }
    }
   },
   "S01": {
    "title": "On fête la grosse pêche",
    "product": {
     "name": "Chat porte-bonheur",
     "blurb": "Il attire la chance… peut-être"
    },
    "dialogue": "Pêche énorme aujourd'hui ! Allez, l'ami, fais-nous un boniment digne de la fête !",
    "choices": {
     "A": {
      "text": "« Le chat porte-bonheur qui appelle le poisson ! Demain, vos filets vont craquer ! »",
      "result": "Les pêcheurs rugissent de rire et achètent un chat porte-bonheur par bateau."
     },
     "B": {
      "text": "« Voilà notre patron — le plus viril des hommes de la mer ! »",
      "result": "« Arrête. Les paroles, c'est comme le poisson — tout est dans la fraîcheur », rit le patron."
     },
     "C": {
      "text": "« Je vous aide à raccommoder les filets. Le boniment peut attendre. »",
      "result": "Le raccommodage fini, les pêcheurs lui tendent du poisson séché — « Merci bien » — et achètent quelques articles."
     }
    }
   },
   "S02": {
    "title": "La requête de la plongeuse",
    "product": {
     "name": "Éventails en papier washi",
     "blurb": "Imprimés à la main, parfaits pour les fêtes d'été"
    },
    "dialogue": "T'aurais quelque chose qui ferait un joli souvenir d'été pour les gamins de cette plage ?",
    "choices": {
     "A": {
      "text": "« Rien d'extraordinaire, mais ces éventails sont pile à la taille des petites mains. »",
      "result": "Minami achète un éventail par enfant, et la plage fleurit d'éventails."
     },
     "B": {
      "text": "« Jetez ce bonbon à la mer et il devient un poisson arc-en-ciel… non, en fait non. Mais les gamins adorent. »",
      "result": "« En fait non ? » Minami éclate de rire et achète un gros sachet."
     },
     "C": {
      "text": "« Soufflez dans ce sifflet et les dauphins arrivent ! »",
      "result": "Les enfants sifflent toute la journée, et la plage tourne au chaos."
     }
    }
   },
   "S03": {
    "title": "Alerte tempête",
    "dialogue": "Hé, une tempête arrive cet après-midi ! Faut arrimer la cargaison sur les quais !",
    "choices": {
     "A": {
      "text": "« Je ferme et je viens aider ! »",
      "result": "La dernière caisse à peine rangée, la pluie commence. Les pêcheurs regardent Makoto autrement."
     },
     "B": {
      "text": "« Avant la tempête — des soldes sans prix orageux ! »",
      "result": "Les acheteurs de dernière minute vident le stock, mais Makoto rate le rangement."
     },
     "C": {
      "text": "« Désolé, je dois d'abord protéger ma marchandise. »",
      "result": "La marchandise est sauve, mais Makoto ne trouve jamais vraiment sa place parmi les pêcheurs."
     }
    }
   },
   "S04": {
    "title": "Feux d'artifice sur la plage",
    "product": {
     "name": "Pastilles arc-en-ciel à la menthe",
     "blurb": "Elles changent de couleur en fondant — une spécialité de Hiyori"
    },
    "dialogue": "On tire un petit feu d'artifice sur la plage ce soir. Tu installes ton étal ?",
    "choices": {
     "A": {
      "text": "« Entre chaque fusée, je lance un boniment de mon cru ! »",
      "result": "Fusées et boniments alternent, toute la plage applaudit, et le moindre article se vend."
     },
     "B": {
      "text": "« Au lieu de vendre, distribuons des cierges magiques aux enfants. »",
      "result": "Makoto n'oubliera jamais les visages des enfants éclairés par ces petites étincelles."
     },
     "C": {
      "text": "« La plus grosse fusée de ce port ? Mon boniment ! »",
      "result": "L'ambiance est telle que des bateaux de curieux s'entassent au rivage, et les pêcheurs crient sur tout le monde."
     }
    }
   },
   "Y01": {
    "title": "Le jeune aubergiste",
    "product": {
     "name": "Pastilles arc-en-ciel à la menthe",
     "blurb": "Elles changent de couleur en fondant — une spécialité de Hiyori"
    },
    "dialogue": "T'as des souvenirs amusants pour les clients de mon auberge ? Si ça se vend, je les mets à l'accueil.",
    "choices": {
     "A": {
      "text": "« Choisi par le jeune maître de la meilleure auberge de Yunosawa ? Quel honneur. »",
      "result": "Le jeune maître se rengorge et aligne les articles à l'accueil."
     },
     "B": {
      "text": "« Que diriez-vous de pastilles arc-en-ciel édition Yunosawa, qui changent de couleur dans la vapeur ? »",
      "result": "Le mot « édition » fait mouche, et les clients de l'auberge se les arrachent."
     },
     "C": {
      "text": "« Franchement, rien ne vaut les brioches vapeur du coin. »",
      "result": "« Bon, ça ne m'aide pas beaucoup », dit le jeune maître, dégonflé."
     }
    }
   },
   "Y02": {
    "title": "La question du curiste",
    "product": {
     "name": "Tapote-Épaules Pon-Pon",
     "blurb": "Plus on tapote, plus les épaules s'allègent"
    },
    "dialogue": "J'ai mal au dos. Vous auriez quelque chose pour me soulager ?",
    "choices": {
     "A": {
      "text": "« Rien qui le guérisse. Mais ce tapote-épaules pourrait aider un peu. »",
      "result": "« J'aime votre franchise », sourit Shigezo, qui en achète deux."
     },
     "B": {
      "text": "« Avec ce tapote-épaules, votre dos aura vingt ans en un rien de temps ! »",
      "result": "Shigezo fronce les sourcils. « Mieux que les sources chaudes ? C'est beaucoup dire », fait-il en secouant la tête."
     },
     "C": {
      "text": "« Laissez-moi porter vos bagages jusqu'à l'auberge. »",
      "result": "À l'auberge, Shigezo achète trois souvenirs : « Pour ta peine. »"
     }
    }
   },
   "Y03": {
    "title": "Boniment au bain de pieds",
    "product": {
     "name": "L'Ouvre-Tout",
     "blurb": "Bocaux, conserves et plus encore — un seul outil"
    },
    "dialogue": "Les badauds : « Hé l'ami, fais-nous un boniment pendant que tu trempes tes pieds ! »",
    "choices": {
     "A": {
      "text": "« L'eau est à la bonne température, et mon boniment aussi ! »",
      "result": "Les baigneurs rient et achètent quelque chose à chaque fois qu'ils sortent."
     },
     "B": {
      "text": "« Trempez-vous dans ce bain de pieds et la chance de mes articles double ! »",
      "result": "Les gens envahissent le bain de pieds, et l'auberge se plaint de la cohue."
     },
     "C": {
      "text": "« Un bain de pieds, c'est fait pour tremper. Les affaires attendront — aujourd'hui, je profite. »",
      "result": "À bavarder dans l'eau chaude, les clients finissent par venir d'eux-mêmes."
     }
    }
   },
   "Y04": {
    "title": "Le numéro du banquet",
    "dialogue": "J'aimerais que tu animes le banquet de ce soir. Un boniment — je paie bien.",
    "choices": {
     "A": {
      "text": "« Avec le plus grand boniment du pays, je vais mettre cette salle sens dessus dessous ! »",
      "result": "La salle est en délire. Un plateau se renverse, mais personne ne s'en soucie."
     },
     "B": {
      "text": "« Invité au banquet de votre auberge — un camelot ne saurait rêver mieux. »",
      "result": "Le jeune maître, ravi, donne un généreux pourboire."
     },
     "C": {
      "text": "« Pas besoin de payer. Disons que c'est un merci à toute l'auberge. »",
      "result": "Le personnel est si touché par ce spectacle gratuit que tout le monde fait la haie pour saluer Makoto le lendemain matin."
     }
    }
   },
   "S05": {
    "title": "Une place au marché du matin",
    "product": {
     "name": "Pastilles arc-en-ciel à la menthe",
     "blurb": "Elles changent de couleur en fondant — une spécialité de Hiyori"
    },
    "dialogue": "Les badauds : « Le marché du matin a déjà commencé ! Tu t'installes où, l'ami ? »",
    "choices": {
     "A": {
      "text": "« Juste à côté du poissonnier — avec des prix si bas que même les poissons en restent bouche bée ! »",
      "result": "Même le poissonnier rit, et les clients font la navette entre les deux étals."
     },
     "B": {
      "text": "« Le bout du marché me va très bien. Je m'installe là où je ne gêne personne. »",
      "result": "Ce choix modeste fait bonne impression, et les gens du marché passent jeter un œil."
     },
     "C": {
      "text": "« La meilleure place, en plein milieu du marché, c'est pour moi ! »",
      "result": "Une dispute éclate pour la place, et l'organisateur du marché convoque Makoto."
     }
    }
   },
   "Y05": {
    "title": "Souvenirs d'après-bain",
    "product": {
     "name": "Éventails en papier washi",
     "blurb": "Imprimés à la main, parfaits pour les fêtes d'été"
    },
    "dialogue": "Les badauds : « On est bien détendus après le bain. Montre-nous un truc amusant ! »",
    "choices": {
     "A": {
      "text": "« Tout juste sortis du bain ? Goûtez ce bonbon — il réchauffe comme un deuxième bain ! »",
      "result": "Les curistes en kimono de coton achètent des pastilles en riant aux éclats."
     },
     "B": {
      "text": "« Éventez-vous avant d'attraper froid… attendez, c'est comme ça qu'on attrape froid ! »",
      "result": "Ce numéro de comique solo fait rire les curistes, et les éventails partent."
     },
     "C": {
      "text": "« Attention à la marche. Je vous éclaire avec une lanterne jusqu'à l'auberge. »",
      "result": "Après que Makoto les a raccompagnés, les clients passent tous à l'étal le lendemain matin."
     }
    }
   },
   "T01": {
    "title": "Une pause au col",
    "product": {
     "name": "Pastilles menthe des montagnes",
     "blurb": "Une pastille, et même la montée paraît fraîche"
    },
    "dialogue": "Tous ceux qui passent le col sont épuisés. T'as quelque chose pour les requinquer ?",
    "choices": {
     "A": {
      "text": "« Laissez-moi d'abord aider à porter le thé, madame. Les bonbons peuvent attendre. »",
      "result": "Le thé servi, les voyageurs réclament « les bonbons du jeune homme »."
     },
     "B": {
      "text": "« Des pastilles à la menthe. Je ne dirai pas qu'elles guérissent la fatigue, mais elles rafraîchissent. »",
      "result": "« Quelle franchise », rit Oshin, qui met les pastilles sur l'étagère de sa maison de thé."
     },
     "C": {
      "text": "« Sucez-en une et vous survolerez le col ! »",
      "result": "Un voyageur qui n'a pas réussi à voler revient se plaindre, et la maison de thé est en émoi."
     }
    }
   },
   "T02": {
    "title": "Sur le plateau du camion",
    "product": {
     "name": "Radio à manivelle",
     "blurb": "Sans piles — elle marche même au col"
    },
    "dialogue": "Hé, la route du col, c'est mortel d'ennui. Vends-moi un truc qui bouge !",
    "choices": {
     "A": {
      "text": "« Au sommet du col, cette radio capte les stations étrangères ! »",
      "result": "Genta en achète une, ravi, et repart en la faisant hurler depuis son camion."
     },
     "B": {
      "text": "« Avec une radio, même une route de montagne ennuyeuse devient un café-théâtre. »",
      "result": "« Un café-théâtre, hein ? J'adore ! » Genta en achète aussi pour ses copains."
     },
     "C": {
      "text": "« Le roi du col ! Regardez-moi ce coup de volant ! »",
      "result": "« La flatterie, ça ne te paiera pas le trajet », dit Genta en haussant les épaules."
     }
    }
   },
   "T03": {
    "title": "À l'abri de la pluie",
    "product": {
     "name": "Ombrelle en papier huilé",
     "blurb": "Fiable sous une averse soudaine"
    },
    "dialogue": "Oh là là, il pleut à verse d'un coup ! Les voyageurs vont être trempés !",
    "choices": {
     "A": {
      "text": "« Vous paierez les ombrelles plus tard. Tout le monde sous l'avant-toit ! »",
      "result": "La pluie passée, les voyageurs le remercient l'un après l'autre, et Oshin lui offre le thé."
     },
     "B": {
      "text": "« Une ombrelle en papier sur un col pluvieux — ça, c'est un tableau. »",
      "result": "À l'idée de ressembler à une estampe, les voyageurs s'arrachent les ombrelles."
     },
     "C": {
      "text": "« Cette ombrelle arrête même la foudre ! »",
      "result": "Pile à ce moment, un vrai coup de tonnerre éclate, et les voyageurs lâchent tout et s'enfuient."
     }
    }
   },
   "T04": {
    "title": "Le routier du col",
    "product": {
     "name": "Boussole de poche",
     "blurb": "Trouvez le nord même perdu au col"
    },
    "dialogue": "L'ami, je passe le col de nuit ce soir. Une dernière grosse affaire, ça te dit ?",
    "choices": {
     "A": {
      "text": "« Avec cette boussole, vous roulerez au col la nuit comme en plein midi ! »",
      "result": "Genta rameute ses copains routiers, et ils achètent une caisse entière."
     },
     "B": {
      "text": "« Perdu ? Tournez-vous vers le nord. La vie et les routes de montagne, c'est pareil. »",
      "result": "« Bien dit ! » Genta se tape sur la cuisse et fait passer le mot."
     },
     "C": {
      "text": "« Le col est dangereux la nuit. Mieux vaut attendre le matin que se fier à une boussole. »",
      "result": "Genta repousse son départ en ronchonnant, et le lendemain achète deux boussoles pour le remercier."
     }
    }
   },
   "T05": {
    "title": "Les badauds de la maison de thé",
    "product": {
     "name": "Carillon à vent",
     "blurb": "Tinte joliment dans la brise des montagnes"
    },
    "dialogue": "Les badauds : « Le vent est froid, là-haut. Fais-nous rire, l'ami ! »",
    "choices": {
     "A": {
      "text": "« Un carillon qui tinte au vent du col — ramenez-le chez vous et gardez la fraîcheur tout l'été ! »",
      "result": "La foule éclate de rire, et les carillons partent comme souvenirs."
     },
     "B": {
      "text": "« Vous avez tous passé le col ? Quelles jambes solides ! »",
      "result": "Les voyageurs flattés sourient, gênés, et achètent un carillon en passant."
     },
     "C": {
      "text": "« Quand ce carillon tinte, un tengu apparaît ! »",
      "result": "Les enfants fondent en larmes, et la patronne de la maison de thé le gronde."
     }
    }
   },
   "J01": {
    "title": "La promenade de l'ancien",
    "product": {
     "name": "Pinceau fin",
     "blurb": "Un pinceau de qualité qui glisse tout seul"
    },
    "dialogue": "Vous, là. Si vous vendez dans cette ville, j'espère que votre boniment est convenable ?",
    "choices": {
     "A": {
      "text": "« Un pinceau que j'aimerais montrer à un connaisseur tel que vous, monsieur. »",
      "result": "L'ancien hoche la tête, satisfait, et achète trois pinceaux."
     },
     "B": {
      "text": "« Il est bon, sans être exceptionnel. Mais je réponds de son tracé. »",
      "result": "« Honnête. Bien », dit l'ancien, qui l'essaie et en achète un."
     },
     "C": {
      "text": "« Écrivez avec et votre écriture s'améliore toute seule… enfin, pas vraiment. »",
      "result": "« Désinvolte », grimace l'ancien, et seuls les badauds pouffent."
     }
    }
   },
   "J02": {
    "title": "La fille du confiseur",
    "product": {
     "name": "Moule à dango",
     "blurb": "Faites les dango de la ville-château chez vous"
    },
    "dialogue": "Nos dango ne se vendent plus trop ces temps-ci. Une bonne idée ?",
    "choices": {
     "A": {
      "text": "« Trois dango par brochette. Venez à trois, et une brochette offerte ? »",
      "result": "Chiyo applaudit de joie et affiche une nouvelle pancarte. Elle achète un moule pour le remercier."
     },
     "B": {
      "text": "« Vendons aussi vos dango à mon étal aujourd'hui. »",
      "result": "Avec l'étal et la confiserie côte à côte, les deux vendent bien."
     },
     "C": {
      "text": "« Les dango de ce moule ont été mangés par le seigneur en personne ! »",
      "result": "« C'est un mensonge, hein ? » Chiyo n'est pas dupe, et la rumeur fait le tour de la ville."
     }
    }
   },
   "J03": {
    "title": "La cérémonie du thé au château",
    "product": {
     "name": "Fouet à thé",
     "blurb": "Pour s'exercer à la cérémonie du thé"
    },
    "dialogue": "Il y a une cérémonie du thé au château ce soir. Voyons si vos articles passent l'œil d'un maître de thé ?",
    "choices": {
     "A": {
      "text": "« Je ne peux pas dire s'ils passeront. Mais chacun est fait main. »",
      "result": "L'ancien raconte l'histoire à la cérémonie, et des maîtres de thé viennent chercher des fouets."
     },
     "B": {
      "text": "« S'ils passent votre œil, monsieur, ils passeront celui de n'importe qui. »",
      "result": "Content, l'ancien en achète un lot à offrir pour la cérémonie."
     },
     "C": {
      "text": "« Fouettez la mousse et la conversation mousse aussi ! »",
      "result": "« Ne prenez pas la cérémonie du thé à la légère ! » tonne l'ancien."
     }
    }
   },
   "J04": {
    "title": "Fête de nuit à la ville-château",
    "product": {
     "name": "Lanternes en papier",
     "blurb": "Des lanternes faites main pour la fête de nuit"
    },
    "dialogue": "C'est la fête de nuit de la ville-château ce soir. On fait équipe pour un dernier effort ?",
    "choices": {
     "A": {
      "text": "« Dango dans une main, lanterne dans l'autre… il faudra manger sans les mains ! »",
      "result": "Chiyo éclate de rire, et leur duo attire la foule de la fête."
     },
     "B": {
      "text": "« De la lumière pour les rues sombres. Lanternes offertes aux anciens. »",
      "result": "Dans la rue illuminée, Chiyo sourit : « Tu es quelqu'un de bien. »"
     },
     "C": {
      "text": "« Cette lanterne était accrochée au donjon du château ! »",
      "result": "Un officier du château vient vérifier, et la fête tourne un moment à la pagaille."
     }
    }
   },
   "J05": {
    "title": "Les badauds de la ville-château",
    "product": {
     "name": "Poupée kokeshi",
     "blurb": "Des poupées en bois toutes simples, sculptées par des artisans locaux"
    },
    "dialogue": "Les badauds : « Les gens de la ville-château ont l'œil. Alors, comment tu vas vendre ? »",
    "choices": {
     "A": {
      "text": "« Chaque kokeshi est sculptée à la main. Pas deux visages pareils. »",
      "result": "La foule compare les visages, et chacun achète sa préférée."
     },
     "B": {
      "text": "« Ces poupées vous ressemblent à tous — des visages de connaisseurs ! »",
      "result": "Éclats de rire — « Celle-là, c'est ma grand-mère ! » — et elles partent vite."
     },
     "C": {
      "text": "« Les clients de la ville-château ont un goût si raffiné ! »",
      "result": "« Tu as compris », dit la foule, ravie, et elle achète."
     }
    }
   },
   "W01": {
    "title": "Le marché avant l'aube",
    "product": {
     "name": "Gants en laine",
     "blurb": "Pour braver le froid du marché du matin"
    },
    "dialogue": "Tenir un étal par un matin aussi glacial ? T'as du cran. Tu vends quoi ?",
    "choices": {
     "A": {
      "text": "« Des gants en laine. Le tricot est grossier, mais la chaleur est bien réelle. »",
      "result": "Fumi les enfile — « C'est vrai » — et les recommande aux autres marchands."
     },
     "B": {
      "text": "« Avec ça, le froid ne pourra pas lever le petit doigt sur vous ! »",
      "result": "« Elle est bonne ! » Fumi rit et fait passer le mot dans tout le marché."
     },
     "C": {
      "text": "« Madame, votre sourire est charmant même par ce froid ! »",
      "result": "« Il gèle, mais toi, t'as la langue bien chaude », renifle Fumi."
     }
    }
   },
   "W02": {
    "title": "Des cadeaux pour la famille",
    "product": {
     "name": "Petits sacs cadeaux",
     "blurb": "Des présents pour la famille qui attend"
    },
    "dialogue": "Je rentre au village pour la première fois depuis des années. Je voudrais des cadeaux pour ma famille…",
    "choices": {
     "A": {
      "text": "« Parlez-moi de votre famille. On choisira quelque chose pour chacun. »",
      "result": "Fuyukichi choisit en pensant à chaque visage et repart heureux."
     },
     "B": {
      "text": "« Des cadeaux d'un fils qui a trimé en ville ? Ils adoreront n'importe quoi. »",
      "result": "Rouge comme une pivoine, Fuyukichi remplit les sacs cadeaux."
     },
     "C": {
      "text": "« C'est la grande mode en ville ! Vous pourrez frimer au village ! »",
      "result": "« Je me suis fait avoir par des discours comme ça, en ville… », soupire Fuyukichi."
     }
    }
   },
   "W03": {
    "title": "Matin de blizzard",
    "product": {
     "name": "Écharpes en laine",
     "blurb": "Indispensables par un matin de neige"
    },
    "dialogue": "Aïe, un blizzard arrive ! La marchandise du marché va être ensevelie !",
    "choices": {
     "A": {
      "text": "« Oubliez les écharpes ! Mettons la marchandise de tout le monde sous l'avant-toit ! »",
      "result": "Le blizzard passé, tout le marché vient le remercier, et les écharpes se vendent aussi."
     },
     "B": {
      "text": "« Jour de blizzard, jour d'écharpe ! Protégez votre cou, protégez votre commerce ! »",
      "result": "« Beau parleur », rit Fumi, tandis que des clients gelés réclament des écharpes."
     },
     "C": {
      "text": "« Pas d'affaires dans ce blizzard. Je ferme pour aujourd'hui. »",
      "result": "« Sage », approuve Fumi — mais les ventes sont quasi nulles."
     }
    }
   },
   "W04": {
    "title": "La fête des neiges",
    "product": {
     "name": "Bougies des neiges",
     "blurb": "De grosses bougies pour éclairer les nuits enneigées"
    },
    "dialogue": "Ce soir, c'est la fête des neiges du village. Tu viens vendre avec moi ?",
    "choices": {
     "A": {
      "text": "« Cette fête célèbre votre retour. Si l'invité d'honneur recommande, tout le monde achète. »",
      "result": "Tout rouge, Fuyukichi recommande les bougies, et chaque maison du village s'illumine."
     },
     "B": {
      "text": "« Laissez-moi aider à préparer la fête. Les ventes attendront. »",
      "result": "Les préparatifs finis, les villageois achètent toutes les bougies pour le remercier."
     },
     "C": {
      "text": "« Cette bougie fait venir le printemps en une seule nuit ! »",
      "result": "Le printemps ne vient pas — seulement de la cire fondue. Fuyukichi a le cœur brisé."
     }
    }
   },
   "W05": {
    "title": "Les badauds du marché du matin",
    "product": {
     "name": "Papier pour patates douces",
     "blurb": "Plus chaud que le papier journal"
    },
    "dialogue": "Les badauds : « Il fait si froid que nos porte-monnaie sont gelés. Dégèle-les ! »",
    "choices": {
     "A": {
      "text": "« Porte-monnaie gelés ? Réchauffons-les avec des patates douces grillées ! »",
      "result": "La vapeur attire la foule, et les porte-monnaie se dégèlent."
     },
     "B": {
      "text": "« Emballez-y n'importe quoi, même la neige devient patate douce ! »",
      "result": "Des enfants qui ont emballé de la neige fondent en larmes, et le marché est sens dessus dessous."
     },
     "C": {
      "text": "« C'est juste du papier d'emballage, mais doublé pour garder la nourriture au chaud. »",
      "result": "Les marchandes disent « Bien pratique » et en achètent par paquets."
     }
    }
   },
   "M01": {
    "title": "La course de l'apprenti",
    "product": {
     "name": "Poupée mécanique",
     "blurb": "Une petite poupée qui marche grâce à un ressort"
    },
    "dialogue": "Je fais une course pour le Gardien, mais… je peux jeter un œil à cette poupée ?",
    "choices": {
     "A": {
      "text": "« Cette poupée s'arrête quand on récite ses leçons. Pas assez d'entraînement, vois-tu. »",
      "result": "Chinnen hurle de rire et dépense son argent de poche en poupées pour ses copains."
     },
     "B": {
      "text": "« La nuit, cette poupée se promène dans tout le grand pavillon ! »",
      "result": "Chinnen en achète une, tout joyeux — et se fait gronder pour l'avoir remontée dans le pavillon à minuit."
     },
     "C": {
      "text": "« Quel jeune apprenti dévoué ! »",
      "result": "« La flatterie ne raccourcira pas mes corvées », bougonne Chinnen."
     }
    }
   },
   "M02": {
    "title": "La requête du Gardien",
    "product": {
     "name": "Bracelet de perles en bois",
     "blurb": "Des perles simples, agréables au toucher"
    },
    "dialogue": "Si vous commercez devant notre pavillon, veillez à ne pas froisser les visiteurs.",
    "choices": {
     "A": {
      "text": "« Entendu. J'afficherai aussi des prix clairs. »",
      "result": "Le Gardien sourit et recommande l'étal aux visiteurs."
     },
     "B": {
      "text": "« Laissez-moi aider à balayer la cour du pavillon. »",
      "result": "Le balayage fini, le Gardien achète dix bracelets pour la boutique du pavillon."
     },
     "C": {
      "text": "« Portez ce bracelet et tous vos vœux se réalisent ! »",
      "result": "« Un petit mensonge commode, poussé trop loin, reste un mensonge », reprend doucement le Gardien."
     }
    }
   },
   "M03": {
    "title": "Perdu à la foire",
    "product": {
     "name": "Ballons en papier",
     "blurb": "Un jouet d'antan qu'on gonfle en soufflant"
    },
    "dialogue": "Oh non ! Un petit s'est perdu à la foire ! Il pleure et ne veut pas bouger !",
    "choices": {
     "A": {
      "text": "« Donnons-lui un ballon pour le calmer. Cherchons ses parents ensemble. »",
      "result": "Quand les parents arrivent, Chinnen rayonne : « M'sieur, c'était trop classe ! »"
     },
     "B": {
      "text": "« Suis le ballon — tes parents sont là où il s'envole ! …Peut-être. »",
      "result": "L'enfant se met à rire, les parents accourent au bruit, et les badauds achètent des ballons."
     },
     "C": {
      "text": "« Tiens ce ballon et tu ne te perdras plus jamais ! »",
      "result": "Les enfants de la foire se ruent sur les ballons, et de nouveaux enfants perdus surgissent partout."
     }
    }
   },
   "M04": {
    "title": "La nuit de la grande foire",
    "product": {
     "name": "Clochettes",
     "blurb": "Des clochettes cristallines pour porte-bonheur"
    },
    "dialogue": "Ce soir, c'est la grande foire de Komyo. Que votre commerce finisse en beauté.",
    "choices": {
     "A": {
      "text": "« Ce ne sont que des clochettes. Mais à chaque tintement, vous vous souviendrez d'aujourd'hui. »",
      "result": "« Belles paroles », dit le Gardien, et les visiteurs font la queue pour des clochettes."
     },
     "B": {
      "text": "« Je donne une part des ventes de ce soir pour réparer le pavillon. »",
      "result": "Le Gardien s'incline profondément, et les habitants saluent un commerçant admirable."
     },
     "C": {
      "text": "« Faites tinter la clochette et la chance se retourne vers vous… paraît-il — demandez au Gardien ! »",
      "result": "Même le Gardien ne peut retenir un sourire en coin, et la cour se remplit de rires."
     }
    }
   },
   "M05": {
    "title": "Les visiteurs du pavillon",
    "product": {
     "name": "Galettes de riz anti-malchance",
     "blurb": "Une galette croustillante en revenant du pavillon"
    },
    "dialogue": "Les badauds : « On vient de visiter le pavillon. T'as un truc qui porte chance ? »",
    "choices": {
     "A": {
      "text": "« La chance, je ne la promets pas, mais elles sont toutes chaudes et délicieuses. »",
      "result": "Les visiteurs rient — « Un honnête homme ! » — et achètent des galettes en souvenir."
     },
     "B": {
      "text": "« Mangez-en une et la malchance vous fuit toute l'année ! »",
      "result": "Un employé du pavillon l'entend, et une dispute éclate parmi les visiteurs."
     },
     "C": {
      "text": "« Si elle se casse, c'est la preuve que la malchance est cassée aussi ! »",
      "result": "Les visiteurs cassent leurs galettes exprès, rient, et en rachètent une."
     }
    }
   },
   "K01": {
    "title": "Les mineurs le jour de paie",
    "product": {
     "name": "Petite flasque à saké",
     "blurb": "Pour un verre après le travail"
    },
    "dialogue": "C'est jour de paie ! Petit, sors-nous un truc qui bouge !",
    "choices": {
     "A": {
      "text": "« Buvez dans cette flasque et le saké est deux fois meilleur ! »",
      "result": "Iwao rit, achète une flasque et revient avec ses copains."
     },
     "B": {
      "text": "« Laissez-moi porter ces sacs lourds jusque chez vous. »",
      "result": "Le travail fini, Iwao dit « Tu me plais » et achète trois flasques."
     },
     "C": {
      "text": "« Une flasque a le goulot étroit. Gardez aussi votre enveloppe de paie bien serrée. »",
      "result": "« Parle simplement — je comprends rien à tes grands mots ! » grimace Iwao."
     }
    }
   },
   "K02": {
    "title": "Au puits des corons",
    "product": {
     "name": "Paniers en bambou",
     "blurb": "Pour le linge comme pour les courses"
    },
    "dialogue": "Si tu vends dans les corons, fais attention aux gamins et aux anciens.",
    "choices": {
     "A": {
      "text": "« Ces paniers sont solides. Et je fais un petit prix pour les corons. »",
      "result": "« T'as compris », approuve Tome, qui le recommande aux femmes du puits."
     },
     "B": {
      "text": "« J'en livre un chez la vieille dame. »",
      "result": "À son retour, Tome dit « T'es un bon petit » et achète deux paniers."
     },
     "C": {
      "text": "« Madame, vous êtes la plus jolie de tous les corons ! »",
      "result": "« Garde ça pour les hommes le jour de paie », rit Tome."
     }
    }
   },
   "K03": {
    "title": "L'alerte à la mine",
    "product": {
     "name": "Lampes torches",
     "blurb": "Rassurantes dans les galeries sombres"
    },
    "dialogue": "La cloche de la mine sonne ! Plus de courant — les gars dans les galeries ne peuvent pas sortir !",
    "choices": {
     "A": {
      "text": "« Prenez toutes les lampes ! C'est gratuit ! »",
      "result": "Quand les mineurs sortent sains et saufs, Iwao lui passe un bras autour du cou : « Je te dois une fière chandelle. »"
     },
     "B": {
      "text": "« Cette lampe éclaire jusqu'à l'autre versant de la montagne ! »",
      "result": "Les mineurs hurlent devant ce bobard, et l'entrée de la mine est en émoi."
     },
     "C": {
      "text": "« C'est tout ce que j'ai. On complétera avec des bougies. »",
      "result": "« Ça aide », approuve Iwao, qui achète les lampes et les distribue."
     }
    }
   },
   "K04": {
    "title": "La danse d'été de la mine",
    "product": {
     "name": "Petites serviettes",
     "blurb": "Pour s'éponger pendant la danse d'été"
    },
    "dialogue": "Ce soir, c'est la danse d'été de la mine. Rends toute la ville heureuse pour finir.",
    "choices": {
     "A": {
      "text": "« Je vais aider à monter la tour de la danse ! »",
      "result": "Une fois la tour montée, Tome achète toutes les serviettes : « Maintenant, tu danses aussi. »"
     },
     "B": {
      "text": "« J'ai apporté ces serviettes pour la sueur de nos courageux mineurs. »",
      "result": "Impressionnée, Tome fait passer le mot, et les serviettes s'agitent dans la ronde."
     },
     "C": {
      "text": "« Agitez cette serviette et vous danserez mieux ! »",
      "result": "Quelqu'un l'agite trop fort, est éjecté de la ronde, et la danse tourne au chaos."
     }
    }
   },
   "K05": {
    "title": "Les badauds de la cité minière",
    "product": {
     "name": "Kendama",
     "blurb": "Un gros succès auprès des enfants de mineurs"
    },
    "dialogue": "Les badauds : « On est crevés après le poste. T'as un truc amusant ? »",
    "choices": {
     "A": {
      "text": "« Maîtrisez ce kendama et vous fendrez la roche d'un seul coup ! »",
      "result": "Les mineurs relèvent le défi très sérieusement, et les kendamas s'envolent du stand."
     },
     "B": {
      "text": "« Le kendama unit la boule et la coupe — réussissez, et votre couple reste heureux ! »",
      "result": "Les épouses gloussent et obligent leurs maris à en acheter un."
     },
     "C": {
      "text": "« Je vais apprendre aux enfants à jouer. »",
      "result": "Les enfants sont accros, et leurs parents achètent des kendamas pour le remercier."
     }
    }
   },
   "A01": {
    "title": "L'étudiant marchandeur",
    "product": {
     "name": "Lot de crayons",
     "blurb": "Indispensables avant les examens"
    },
    "dialogue": "Logiquement parlant, vous ne trouvez pas ce prix trop élevé pour des crayons ?",
    "choices": {
     "A": {
      "text": "« Logiquement, toute réponse écrite avec ces crayons est juste… pas forcément. »",
      "result": "Manabu rit — « Je vois » — et en achète pour ses amis avant les examens."
     },
     "B": {
      "text": "« Ils ne sont pas donnés. Mais la mine ne casse vraiment pas facilement. »",
      "result": "Manabu en teste un — « C'est logique » — et achète un lot."
     },
     "C": {
      "text": "« Un étudiant ! Quelle intelligence ! »",
      "result": "« La flatterie n'ouvrira pas mon portefeuille. De toute façon, il est vide », dit Manabu en haussant les épaules."
     }
    }
   },
   "A02": {
    "title": "Café Poème",
    "product": {
     "name": "Tasses à café",
     "blurb": "Des tasses épaisses comme au café"
    },
    "dialogue": "Vendre juste devant mon café ? Je l'autorise — si ton boniment a du style.",
    "choices": {
     "A": {
      "text": "« Buvez un café noir dans cette tasse, et il a le goût de la vie même. »",
      "result": "« Très stylé », rit le patron, qui achète des tasses pour le café."
     },
     "B": {
      "text": "« Un honneur de vendre devant le café le plus stylé de la ville. »",
      "result": "Pas mécontent, le patron recommande les tasses à ses habitués."
     },
     "C": {
      "text": "« Ces tasses servent dans un célèbre café de Paris ! »",
      "result": "« Que c'est vulgaire », grimace le patron, et les étudiants se mettent à débattre pour savoir si c'est vrai."
     }
    }
   },
   "A03": {
    "title": "La veille de l'examen",
    "product": {
     "name": "Cahiers d'étudiant",
     "blurb": "Lignés pour écrire facilement"
    },
    "dialogue": "L'examen, c'est demain, et j'ai perdu toutes mes notes… Je fais quoi ?",
    "choices": {
     "A": {
      "text": "« Empruntons les notes de vos camarades. Je viens demander avec vous. »",
      "result": "Ses camarades prêtent leurs notes, et Manabu le remercie les larmes aux yeux."
     },
     "B": {
      "text": "« Avec un cahier neuf, vous pourrez faire des erreurs toutes neuves ! »",
      "result": "Manabu éclate de rire, se ressaisit et achète un cahier."
     },
     "C": {
      "text": "« Je vends des cahiers, pas ce qu'on met dedans. Veillez et révisez ce soir. »",
      "result": "« Parfaitement juste », approuve Manabu, qui achète cinq cahiers."
     }
    }
   },
   "A04": {
    "title": "La nuit de la fête de la fac",
    "product": {
     "name": "Harmonicas",
     "blurb": "Pour accompagner les chants des étudiants"
    },
    "dialogue": "Ce soir, c'est la fête de la fac, et j'organise un concert au café. Un dernier boniment stylé ?",
    "choices": {
     "A": {
      "text": "« L'harmonica joue qu'on souffle ou qu'on aspire. Que la vie soit pareille ! »",
      "result": "« Une devise à suivre », applaudit le patron, et le public achète des harmonicas."
     },
     "B": {
      "text": "« Si c'est vous qui organisez, tous les étudiants de la ville viendront. »",
      "result": "Tout content, le patron fait la promotion de l'étal, et les harmonicas se vendent bien."
     },
     "C": {
      "text": "« Soufflez dans cet harmonica et n'importe qui devient chanteur ! »",
      "result": "Les étudiants se mettent tous à souffler en même temps, et la fête se noie dans le vacarme."
     }
    }
   },
   "A05": {
    "title": "Les étudiants de la colline",
    "product": {
     "name": "Jeux de cartes",
     "blurb": "Pour les soirées à la pension"
    },
    "dialogue": "Les badauds (étudiants) : « On n'a pas d'argent mais plein de temps. Fais-nous rire et on achète ! »",
    "choices": {
     "A": {
      "text": "« Pas d'argent, plein de temps — les cartes changent le temps en trésor ! »",
      "result": "Les étudiants applaudissent — « Bien vu ! » — et chaque pension achète un jeu."
     },
     "B": {
      "text": "« Ils ne coûtent pas cher, mais un seul jeu occupe une pension pendant des années. »",
      "result": "« Quelle aubaine », disent les étudiants, qui se cotisent pour acheter."
     },
     "C": {
      "text": "« Gagnez avec ces cartes et vous réussirez vos examens ! »",
      "result": "Des étudiants qui ont joué aux cartes toute la nuit ratent leurs examens et viennent se plaindre."
     }
    }
   },
   "N01": {
    "title": "Le capitaine du ferry",
    "product": {
     "name": "Ancre porte-bonheur en laiton",
     "blurb": "Le porte-bonheur des marins"
    },
    "dialogue": "Vendre sur l'île ? C'est rare. Ici, les gens ne tombent pas dans les bonnes affaires trop belles.",
    "choices": {
     "A": {
      "text": "« Pas d'affaire trop belle. Mais cette ancre est en laiton et ne rouillera pas. »",
      "result": "« Un homme droit », rit Kaizo, qui en achète une pour son bateau."
     },
     "B": {
      "text": "« Accrochez cette ancre et aucune tempête ne coulera jamais votre navire ! »",
      "result": "« Quelle vantardise ! » Kaizo part d'un grand rire et la recommande à son équipage."
     },
     "C": {
      "text": "« Le meilleur capitaine de l'île — quelle prestance ! »",
      "result": "« Que les vagues emportent ta flatterie », fait Kaizo en le congédiant d'un geste."
     }
    }
   },
   "N02": {
    "title": "La mamie qui sait tout",
    "product": {
     "name": "Colliers de coquillages",
     "blurb": "Faits de coquillages ramassés sur la plage de l'île"
    },
    "dialogue": "Oh, tu viens du continent ? Tu veux savoir des choses sur l'île ? Demande-moi d'abord.",
    "choices": {
     "A": {
      "text": "« Mamie, laissez-moi porter ça jusque chez vous. »",
      "result": "Une fois rentrée, Mamie annonce à toute l'île qu'« un brave garçon est arrivé »."
     },
     "B": {
      "text": "« Demandez à la mémoire de l'île, et vous saurez d'où viennent ces coquillages. »",
      "result": "Mamie rit — « Celui-là vient de la plage là-bas » — et achète un collier."
     },
     "C": {
      "text": "« C'est une sirène qui a fait ce collier ! »",
      "result": "« Mens sur cette île, et tout le monde le saura demain », lance Mamie, le regard noir."
     }
    }
   },
   "N03": {
    "title": "Ferry annulé",
    "product": {
     "name": "Fil de pêche",
     "blurb": "Indispensable pour les pêcheurs de l'île"
    },
    "dialogue": "Mauvaise nouvelle — un typhon arrive, le ferry de demain est annulé. Des gens avaient à faire sur le continent…",
    "choices": {
     "A": {
      "text": "« Je note les commissions de tout le monde. Quand le ferry repartira, je m'en charge. »",
      "result": "Les insulaires viennent le remercier l'un après l'autre, et Kaizo s'incline : « Je te dois une fière chandelle. »"
     },
     "B": {
      "text": "« Pas de ferry ? Temps idéal pour la pêche ! Avec ce fil, grosse prise garantie ! »",
      "result": "« Quelle vantardise », rit Kaizo, et les pêcheurs de l'île font le plein de fil."
     },
     "C": {
      "text": "« Pas d'affaires pendant un typhon. J'attends le ferry, moi aussi. »",
      "result": "« Sage », approuve Kaizo — mais les ventes sont quasi nulles."
     }
    }
   },
   "N04": {
    "title": "La fête d'été de l'île",
    "product": {
     "name": "Cierges magiques",
     "blurb": "De petites fleurs de feu dans la nuit de l'île"
    },
    "dialogue": "Ce soir, c'est la fête d'été de l'île. Un gars du continent qui tient un étal ? Une première depuis des décennies.",
    "choices": {
     "A": {
      "text": "« On m'a dit que sur cette île, plus la dernière étincelle est grosse, plus votre vœu se réalise. »",
      "result": "« Je viens de l'inventer moi-même », rit Mamie, et toute l'île achète des cierges magiques."
     },
     "B": {
      "text": "« J'offre un cierge magique à chaque enfant de l'île. »",
      "result": "Devant les sourires des enfants, Mamie a les larmes aux yeux : « Reviens nous voir, hein ? »"
     },
     "C": {
      "text": "« La même poudre que le grand feu d'artifice du continent ! »",
      "result": "Au matin, toute l'île le connaît comme « le marchand menteur »."
     }
    }
   },
   "N05": {
    "title": "Les badauds de l'embarcadère",
    "product": {
     "name": "Limonade ramune",
     "blurb": "Une bouteille pétillante contre la chaleur de l'île"
    },
    "dialogue": "Les badauds : « Attendre le ferry, c'est barbant. Fais un truc amusant ! »",
    "choices": {
     "A": {
      "text": "« Sortez la bille de la bouteille de ramune et vous serez champion de l'île. Avis aux amateurs ! »",
      "result": "Les passagers en attente se prennent au jeu, et la ramune se vend bouteille après bouteille."
     },
     "B": {
      "text": "« Ramune bien fraîche. Il fait chaud sur le ferry, prenez-en une. »",
      "result": "« Attentionné », disent les passagers en achetant des bouteilles pour la traversée."
     },
     "C": {
      "text": "« Buvez cette ramune et vous n'aurez pas le mal de mer ! »",
      "result": "Des passagers malades reviennent du ferry, et l'embarcadère est sens dessus dessous."
     }
    }
   },
   "SR1": {
    "title": "Encore ce gars-là",
    "product": {
     "name": "Serviettes grande pêche",
     "blurb": "Pour la sueur des gars du port"
    },
    "dialogue": "Hé, t'es le gars qui est passé l'autre jour ! Cette fois, tu restes pour de bon, hein ?",
    "choices": {
     "A": {
      "text": "« Cette fois, je remplis le port d'un bout à l'autre avec mon boniment ! »",
      "result": "« Quelle vantardise ! » rugit Tatsugoro, qui revient avec tout son équipage."
     },
     "B": {
      "text": "« Pour vous remercier de la dernière fois, j'aide à décharger la pêche du matin. »",
      "result": "Le déchargement fini, les pêcheurs achètent des serviettes : « Quel gars dévoué. »"
     },
     "C": {
      "text": "« Je suis revenu rien que pour vous voir, patron ! »",
      "result": "« Je te l'ai dit la dernière fois — pas de flatterie », ricane Tatsugoro."
     }
    }
   },
   "SR2": {
    "title": "La requête des enfants de la plage",
    "product": {
     "name": "Cerfs-volants calmar",
     "blurb": "Ils montent haut dans la brise marine"
    },
    "dialogue": "Encore toi ! Les gamins de la plage ont dit que si tu revenais, ils voulaient faire des cerfs-volants avec toi.",
    "choices": {
     "A": {
      "text": "« D'accord, on en fait un chacun, ensemble. »",
      "result": "Les cerfs-volants remplissent le ciel de la plage, et Minami sourit : « Tu as tenu parole. »"
     },
     "B": {
      "text": "« Un cerf-volant au fil cassé, c'est libre comme l'air — comme moi ! »",
      "result": "Minami éclate de rire, et les gamins traînent leurs parents pour acheter des cerfs-volants."
     },
     "C": {
      "text": "« Ce cerf-volant volera jusqu'à l'île d'en face ! »",
      "result": "Un gamin coupe vraiment le fil et fond en larmes ; la plage est en émoi."
     }
    }
   },
   "SR3": {
    "title": "La fête d'adieu du port",
    "product": {
     "name": "Coupes à saké de fête",
     "blurb": "Des coupes en bois pour trinquer à un nouveau départ"
    },
    "dialogue": "T'es venu deux fois, alors les gars du port t'organisent une fête d'adieu. Un dernier boniment, hein ?",
    "choices": {
     "A": {
      "text": "« Buvez dans cette coupe et la prochaine grosse pêche est quasi promise ! »",
      "result": "Les pêcheurs lèvent leurs coupes dans un chœur tonitruant, et le port a des airs de fête."
     },
     "B": {
      "text": "« Je suis revenu parce que j'aime les gens d'ici. »",
      "result": "Tatsugoro achète une coupe en silence et dit seulement : « Reviens. »"
     },
     "C": {
      "text": "« Je range après la fête. Vous, continuez de boire. »",
      "result": "Le rangement fini, les pêcheurs achètent jusqu'à la dernière coupe."
     }
    }
   },
   "YR1": {
    "title": "Retrouvailles avec le jeune maître",
    "product": {
     "name": "Sels de source chaude",
     "blurb": "L'ambiance des sources chaudes à la maison"
    },
    "dialogue": "Tiens, mais c'est le bonimenteur ! Les clients ont parlé de toi après ton départ. Tu restes un peu, cette fois ?",
    "choices": {
     "A": {
      "text": "« C'est la réputation de votre auberge qui m'a donné envie de revenir. »",
      "result": "Seikichi rayonne et met les sels en vente comme souvenirs de l'auberge."
     },
     "B": {
      "text": "« Si je reste trop longtemps, je vais fondre avant les sels. »",
      "result": "Seikichi applaudit en riant et amène des clients à l'étal."
     },
     "C": {
      "text": "« Ce ne sont que des minéraux de source séchés. Effets variables. »",
      "result": "« Quel rabat-joie », dit Seikichi en haussant les épaules — mais les curistes, impressionnés, achètent."
     }
    }
   },
   "YR2": {
    "title": "Le dos de Shigezo",
    "product": {
     "name": "Coussins chauffe-dos",
     "blurb": "Un compagnon de cure"
    },
    "dialogue": "Ah, c'est toi. Mon dos va mieux depuis notre discussion… ou c'est peut-être les sources.",
    "choices": {
     "A": {
      "text": "« Ce sont les sources. Mais rester au chaud avec ce coussin compte aussi. »",
      "result": "« Un honnête homme », approuve Shigezo, qui en achète deux."
     },
     "B": {
      "text": "« Appuyez-vous sur moi dans l'escalier de l'auberge. Je porte vos affaires. »",
      "result": "À l'auberge, Shigezo le présente à ses amis curistes : « Un brave garçon. »"
     },
     "C": {
      "text": "« Dormez là-dessus et demain, vous courrez ! »",
      "result": "« Ne te moque pas d'un vieil homme », le reprend Shigezo."
     }
    }
   },
   "YR3": {
    "title": "Grand final dans la vapeur",
    "product": {
     "name": "Feux d'artifice de la vapeur",
     "blurb": "Pour le ciel nocturne de la ville thermale"
    },
    "dialogue": "Les badauds : « Deuxième fois ici, hein ? Toute la ville thermale te dit au revoir ce soir. Finis en beauté ! »",
    "choices": {
     "A": {
      "text": "« Des feux d'artifice au-delà de la vapeur — admirez-les avant d'avoir la tête qui tourne ! »",
      "result": "Les curistes en kimono achètent fusée sur fusée, et le ciel nocturne s'illumine."
     },
     "B": {
      "text": "« Une ville aussi chaleureuse — ce sont les gens, pas l'eau. »",
      "result": "La foule sourit, gênée, et achète des feux d'artifice en souvenir."
     },
     "C": {
      "text": "« Même la légende des sources viendra les admirer ! »",
      "result": "Les clients veillent toute la nuit en attendant la légende, et le syndicat des aubergistes désespère."
     }
    }
   },
   "TR1": {
    "title": "Un habitué de la maison de thé",
    "product": {
     "name": "Emballages en gaine de bambou",
     "blurb": "Pour les boulettes de riz au col"
    },
    "dialogue": "Oh, c'est le voyageur de l'autre fois. Passer le col deux fois ? T'es un drôle de numéro.",
    "choices": {
     "A": {
      "text": "« Je n'ai pas pu oublier votre thé, madame. »",
      "result": "Rougissante, Oshin sert le thé et achète des emballages pour sa boutique."
     },
     "B": {
      "text": "« Aujourd'hui, je vous fends du bois. »",
      "result": "Devant la pile de bois, Oshin achète tous les emballages : « Avec ça, on passera l'hiver. »"
     },
     "C": {
      "text": "« Passez le col deux fois et vous devenez ami avec le tengu ! »",
      "result": "« Le tengu va t'enlever », lance Oshin, le regard noir."
     }
    }
   },
   "TR2": {
    "title": "La promesse du camion",
    "product": {
     "name": "Casquettes de routier",
     "blurb": "Avec l'emblème de l'hirondelle du col"
    },
    "dialogue": "Hé, on se retrouve ! Tu montes à l'arrière cette fois ? Seulement si tu racontes des histoires drôles !",
    "choices": {
     "A": {
      "text": "« En échange du trajet, une histoire drôle à chaque montée ! »",
      "result": "Genta conduit en riant tout le long et recommande les casquettes à ses copains."
     },
     "B": {
      "text": "« Mettez cette casquette et votre camion ne calera jamais au col ! »",
      "result": "« Ça, c'est utile ! » Genta en achète un lot."
     },
     "C": {
      "text": "« Avec vous au volant, je me sentirais en sécurité n'importe où ! »",
      "result": "« La flatterie, ça ne te paiera pas le trajet », rit Genta."
     }
    }
   },
   "TR3": {
    "title": "Adieux au col",
    "product": {
     "name": "Lanternes de voyage",
     "blurb": "Pour éclairer la route du col la nuit"
    },
    "dialogue": "Tes deuxièmes adieux, hein ? Toute la maison de thé va t'accompagner jusqu'en haut du col.",
    "choices": {
     "A": {
      "text": "« Je reviendrai à ce col, promis. Ces lanternes en sont le gage. »",
      "result": "Les yeux d'Oshin s'embuent, et les voyageurs achètent des lanternes."
     },
     "B": {
      "text": "« On se quitte au sommet, et ensuite tout est en descente. Que la vie soit pareille ! »",
      "result": "Les clients de la maison de thé éclatent de rire, et les lanternes s'envolent du stand."
     },
     "C": {
      "text": "« Je laisserai des lanternes dans les passages sombres de la descente. »",
      "result": "« T'es vraiment un cœur tendre », rit Oshin."
     }
    }
   },
   "JR1": {
    "title": "L'ancien se souvient",
    "product": {
     "name": "Papier à lettres en rouleau",
     "blurb": "Un beau papier pour écrire des lettres"
    },
    "dialogue": "Vous êtes déjà venu. Je n'oublie jamais un visage.",
    "choices": {
     "A": {
      "text": "« C'est un honneur que vous vous souveniez de moi, monsieur. »",
      "result": "Satisfait, l'ancien achète du papier pour écrire à ses connaissances."
     },
     "B": {
      "text": "« La dernière fois n'était qu'un détour — pardonnez-moi. Aujourd'hui, je suis là pour de bon. »",
      "result": "« Louable », dit l'ancien, qui achète un lot."
     },
     "C": {
      "text": "« Votre mémoire est encore plus longue que ce rouleau, monsieur. »",
      "result": "« Désinvolte », grimace l'ancien."
     }
    }
   },
   "JR2": {
    "title": "De nouveaux dango",
    "product": {
     "name": "Brochettes à dango",
     "blurb": "De longues piques en bambou taillé"
    },
    "dialogue": "Oh, c'est toi ! L'offre des trois par brochette cartonne en ville. J'ai imaginé un truc nouveau — tu veux voir ?",
    "choices": {
     "A": {
      "text": "« Allongez la brochette et reliez toute la ville ! »",
      "result": "Chiyo rit aux éclats, et les dango à longue brochette manquent de devenir une spécialité locale."
     },
     "B": {
      "text": "« Je m'occupe de distribuer les échantillons gratuits. »",
      "result": "Les échantillons disparaissent en un rien de temps, et une file se forme devant la boutique de Chiyo."
     },
     "C": {
      "text": "« Mangez sur cette brochette et c'est le repas du seigneur en personne ! »",
      "result": "« Encore un mensonge ? » soupire Chiyo."
     }
    }
   },
   "JR3": {
    "title": "Adieux à la ville-château",
    "product": {
     "name": "Éventails de la ville-château",
     "blurb": "Des éventails peints du château"
    },
    "dialogue": "Venir deux fois dans cette ville — c'est qu'un lien vous y attache. Écoutons un dernier boniment digne de ce nom.",
    "choices": {
     "A": {
      "text": "« Les bonnes manières apprises ici, je les garderai dans chaque ville à venir. »",
      "result": "L'ancien ouvre un éventail — « Portez-vous bien » — et les habitants réclament des éventails."
     },
     "B": {
      "text": "« La dignité de cette ville, c'est vous, monsieur. »",
      "result": "Ravi, l'ancien achète un lot d'éventails à offrir."
     },
     "C": {
      "text": "« Éventez-vous et vous aurez le vent dans le dos jusqu'à la ville suivante ! »",
      "result": "« Désinvolte jusqu'au bout », soupire l'ancien — mais les jeunes rient."
     }
    }
   },
   "MR1": {
    "title": "Encore l'apprenti",
    "product": {
     "name": "Hélicoptères en bambou",
     "blurb": "Ils volent super bien dans la cour du pavillon"
    },
    "dialogue": "Hé, c'est toi ! Le Gardien a trouvé la poupée mécanique et me l'a confisquée…",
    "choices": {
     "A": {
      "text": "« Alors essaie un hélicoptère en bambou. S'il s'envole dans le ciel, personne ne pourra le prendre ! »",
      "result": "Chinnen est ravi et fait voler des hélicoptères avec ses copains du pavillon."
     },
     "B": {
      "text": "« Allons nous excuser auprès du Gardien ensemble. Après, on jouera. »",
      "result": "Le Gardien en rit, et Chinnen reçoit un hélicoptère."
     },
     "C": {
      "text": "« On dirait que ton apprentissage avance, Chinnen ! »",
      "result": "« La flatterie ne raccourcira pas mes corvées », boude Chinnen."
     }
    }
   },
   "MR2": {
    "title": "Le thé avec le Gardien",
    "product": {
     "name": "Bancha de Komyo",
     "blurb": "Un thé torréfié parfumé"
    },
    "dialogue": "Ah, vous revoilà. Les liens sont de curieuses choses. Restez prendre un thé.",
    "choices": {
     "A": {
      "text": "« Avant le thé, laissez-moi nettoyer le grand pavillon. »",
      "result": "Impressionné, le Gardien achète du thé en quantité et le sert aux visiteurs."
     },
     "B": {
      "text": "« La dernière fois, j'étais pressé. Aujourd'hui, j'aimerais écouter vos histoires. »",
      "result": "Le Gardien parle longuement et recommande le thé en partant."
     },
     "C": {
      "text": "« Buvez ce thé et vous atteindrez la sagesse ! »",
      "result": "« La sagesse ne vient pas du thé », sourit doucement le Gardien."
     }
    }
   },
   "MR3": {
    "title": "Adieux un soir de foire",
    "product": {
     "name": "Carillons à vœux",
     "blurb": "Écrivez un vœu et accrochez-le"
    },
    "dialogue": "M'sieur, tu pars déjà ? Alors fais le plus grand boniment de toute la foire !",
    "choices": {
     "A": {
      "text": "« Écrivez un vœu sur ce carillon, et je reviendrai pour la foire de l'an prochain ! »",
      "result": "Chinnen écrit le premier vœu, et les visiteurs de la foire achètent carillon sur carillon."
     },
     "B": {
      "text": "« Chaque fois que le carillon tinte, souvenez-vous de mon boniment et riez ! »",
      "result": "Chinnen agite la main, riant à travers ses larmes, tandis que les carillons tintent dans toute la ville."
     },
     "C": {
      "text": "« J'aide à ranger la foire avant de partir. »",
      "result": "Une fois fini, le Gardien et Chinnen l'accompagnent jusqu'à l'entrée du pavillon."
     }
    }
   },
   "AR1": {
    "title": "Les résultats de l'examen",
    "product": {
     "name": "Équerres",
     "blurb": "Indispensables en cours de dessin technique"
    },
    "dialogue": "Oh, c'est vous ! J'ai finalement réussi cet examen. Je voulais vous le dire !",
    "choices": {
     "A": {
      "text": "« C'est parce que vous avez travaillé dur. Félicitations. »",
      "result": "Rougissant, Manabu achète une équerre pour son prochain cours."
     },
     "B": {
      "text": "« Une équerre pour fêter ça — que votre vie n'ait jamais d'angles vifs ! »",
      "result": "« Mais elle n'a que ça, des angles ! » rit Manabu, qui en achète pour ses amis."
     },
     "C": {
      "text": "« L'étudiant le plus brillant d'Aobadai ! »",
      "result": "« La flatterie n'ouvrira pas mon portefeuille », dit Manabu, comme d'habitude."
     }
    }
   },
   "AR2": {
    "title": "C'est la maison qui offre",
    "product": {
     "name": "Moulins à café",
     "blurb": "Des moulins à grains à manivelle"
    },
    "dialogue": "Tiens, te revoilà. Mes habitués imitent ton boniment. Le café, c'est pour moi.",
    "choices": {
     "A": {
      "text": "« Je suis revenu pour votre café, patron. »",
      "result": "Tout content, le patron achète un moulin pour le café."
     },
     "B": {
      "text": "« S'ils m'imitent, je prendrai mes droits d'auteur en café. »",
      "result": "« Très stylé », rit le patron, qui recommande les moulins à ses habitués."
     },
     "C": {
      "text": "« Moulez avec ça et n'importe quel grain devient du Blue Mountain ! »",
      "result": "« Que c'est vulgaire », soupire le patron."
     }
    }
   },
   "AR3": {
    "title": "Fête d'adieu sur la colline",
    "product": {
     "name": "Cordes de guitare folk",
     "blurb": "Pour les chansons des étudiants"
    },
    "dialogue": "Les badauds (étudiants) : « T'es venu deux fois, alors on te dit au revoir en chanson. Un dernier boniment ? »",
    "choices": {
     "A": {
      "text": "« Si vous me chantez au revoir, que mes ventes montent comme une chanson ! »",
      "result": "Les étudiants chantent en chœur, et les cordes se vendent les unes après les autres."
     },
     "B": {
      "text": "« Vous riez même sans le sou — c'est vous qui m'avez donné le plus d'énergie. »",
      "result": "Un peu gênés, les étudiants se cotisent pour acheter des cordes."
     },
     "C": {
      "text": "« Montez ces cordes et demain, vous serez une star ! »",
      "result": "Les étudiants chantent toute la nuit, et les plaintes affluent des pensions."
     }
    }
   },
   "WR1": {
    "title": "Un visage connu au marché",
    "product": {
     "name": "Baguettes laquées",
     "blurb": "Faites main par les artisans du pays de neige"
    },
    "dialogue": "Oh, te revoilà ! Par ce froid ? T'es un drôle de numéro. Je t'ai gardé une bonne place aujourd'hui.",
    "choices": {
     "A": {
      "text": "« Merci pour la place. Prix honnêtes aujourd'hui. »",
      "result": "« Voilà l'esprit », rit Fumi, qui recommande les baguettes aux autres marchands."
     },
     "B": {
      "text": "« Les baguettes vont par paire — vous et moi, une paire de vendeurs aujourd'hui ! »",
      "result": "Fumi éclate de rire, et leurs échanges attirent la foule."
     },
     "C": {
      "text": "« J'ai traversé les routes enneigées rien que pour vous voir, madame ! »",
      "result": "« T'as toujours la langue bien chaude, à ce que je vois », rit Fumi."
     }
    }
   },
   "WR2": {
    "title": "Des nouvelles de Fuyukichi",
    "product": {
     "name": "Lapins des neiges en céramique",
     "blurb": "Petits lapins blancs en céramique"
    },
    "dialogue": "Hé ! Ma famille a adoré les cadeaux de la dernière fois. Là, c'est l'anniversaire de ma petite sœur…",
    "choices": {
     "A": {
      "text": "« Réfléchissons ensemble à ce qu'elle aime. »",
      "result": "Fuyukichi choisit un lapin des neiges et s'incline : « Merci à toi. »"
     },
     "B": {
      "text": "« Avec un grand frère aussi gentil, votre sœur a de la chance. »",
      "result": "Fuyukichi vire au rouge vif et achète deux lapins."
     },
     "C": {
      "text": "« Un lapin des neiges qui ne fond jamais ! »",
      "result": "« Ben, c'est de la céramique, alors… » Fuyukichi penche la tête."
     }
    }
   },
   "WR3": {
    "title": "Adieux un matin de neige",
    "product": {
     "name": "Écharpes du marché",
     "blurb": "Tricotées main par les marchandes"
    },
    "dialogue": "T'es venu deux fois, alors tout le marché vend avec toi aujourd'hui. Fais-nous un boniment !",
    "choices": {
     "A": {
      "text": "« Enroulez cette écharpe et la gentillesse du pays de neige ne quittera plus votre cou ! »",
      "result": "Tout le marché se remplit de rires, et les écharpes sont épuisées en un rien de temps."
     },
     "B": {
      "text": "« Elles sont tricotées main par les marchandes. Je garantis la chaleur. »",
      "result": "Fumi et les autres bombent le torse, et les clients affluent."
     },
     "C": {
      "text": "« Les femmes de Yukimi sont les plus travailleuses du Japon ! »",
      "result": "« Beau parleur jusqu'au bout », rit Fumi — les ventes sont moyennes."
     }
    }
   },
   "KR1": {
    "title": "Le bras de fer d'Iwao",
    "product": {
     "name": "Pinces de musculation",
     "blurb": "Pour les mineurs qui aiment montrer leur force"
    },
    "dialogue": "Hé, encore toi, petit ! Cette fois, bras de fer. Si je perds, j'achète tout !",
    "choices": {
     "A": {
      "text": "« Pari tenu ! Mon bras est encore plus fort que ma langue ! »",
      "result": "Il perd en un éclair, mais Iwao rit et achète tout : « Je paie pour ton cran. »"
     },
     "B": {
      "text": "« Avant le bras de fer, laissez-moi aider à porter les outils de la mine. »",
      "result": "En le voyant trempé de sueur, Iwao rit : « Le match peut attendre. »"
     },
     "C": {
      "text": "« Le bras de fer, c'est juste une poignée de main — donc on est déjà amis. »",
      "result": "« Parle simplement — je comprends rien ! » grimace Iwao."
     }
    }
   },
   "KR2": {
    "title": "Les enfants des corons",
    "product": {
     "name": "Crayons de cire",
     "blurb": "Pour les enfants des corons"
    },
    "dialogue": "Te revoilà, hein ? Les gamins n'arrêtent pas de me demander : « Il est là, le monsieur ? »",
    "choices": {
     "A": {
      "text": "« Dessinons sur le mur des corons avec les enfants. »",
      "result": "Devant le mur couvert de dessins, Tome a les larmes aux yeux : « T'es un bon petit. »"
     },
     "B": {
      "text": "« Ces crayons ne sont pas chers, mais je fais un prix pour que chaque enfant ait sa boîte. »",
      "result": "« T'as compris », dit Tome, qui en commande pour tous les corons."
     },
     "C": {
      "text": "« Madame, vous êtes la meilleure maman du Japon ! »",
      "result": "« Garde ça pour les hommes le jour de paie », rit Tome."
     }
    }
   },
   "KR3": {
    "title": "Adieux de la mine",
    "product": {
     "name": "Lampes de sûreté",
     "blurb": "Le porte-bonheur du mineur"
    },
    "dialogue": "T'es venu deux fois, petit, alors toute la mine te dit au revoir. Un grand boniment pour finir !",
    "choices": {
     "A": {
      "text": "« Allumez cette lampe et, selon la vieille légende, la montagne vous protégera tous ! »",
      "result": "Les mineurs rugissent, et la moindre lampe se vend."
     },
     "B": {
      "text": "« Partagez les lampes entre vous. Payez ce que vous voulez. »",
      "result": "Iwao lui passe un bras autour du cou : « T'es des nôtres, maintenant. »"
     },
     "C": {
      "text": "« Même avec une lampe, ne forcez pas trop, s'il vous plaît. »",
      "result": "Iwao hoche la tête en silence et achète des lampes pour toute son équipe."
     }
    }
   },
   "NR1": {
    "title": "Rumeurs de l'île",
    "product": {
     "name": "Objets en écaille",
     "blurb": "Des porte-bonheur faits par les artisans de l'île"
    },
    "dialogue": "Oh là là, c'est toi ! Ton histoire fait déjà le tour de l'île.",
    "choices": {
     "A": {
      "text": "« Si je fais le tour de l'île, aujourd'hui je viens vendre la suite. »",
      "result": "Mamie Kame part d'un grand rire et rassemble les insulaires."
     },
     "B": {
      "text": "« Mamie, laissez-moi vous aider aux champs aujourd'hui. »",
      "result": "De retour des champs, Mamie distribue les porte-bonheur à ses amies de l'île."
     },
     "C": {
      "text": "« Gardez ce porte-bonheur et vous vivrez cent ans, comme une tortue ! »",
      "result": "« Mens sur cette île, et tout le monde le saura demain », lance Mamie, le regard noir."
     }
    }
   },
   "NR2": {
    "title": "Le service du capitaine",
    "product": {
     "name": "Cartes postales de l'île",
     "blurb": "Pour écrire au continent"
    },
    "dialogue": "De retour sur l'île ? Ça tombe bien — plein d'anciens veulent envoyer des lettres au continent. Donne un coup de main.",
    "choices": {
     "A": {
      "text": "« J'écrirai pour eux. Laissez-moi écouter l'histoire de chacun. »",
      "result": "« Je te dois une fière chandelle », dit Kaizo, qui met les cartes en vente à la boutique du ferry."
     },
     "B": {
      "text": "« Dix yens la carte. Les timbres, c'est moi qui offre. »",
      "result": "Les anciens de l'île font la queue, et les cartes se vendent les unes après les autres."
     },
     "C": {
      "text": "« Avec ces cartes, vos lettres arrivent au continent dès demain ! »",
      "result": "« Quelle vantardise — le ferry passe deux fois par semaine », rit Kaizo."
     }
    }
   },
   "NR3": {
    "title": "La chanson d'adieu de l'île",
    "product": {
     "name": "Conques",
     "blurb": "On souffle dedans aux fêtes de l'île"
    },
    "dialogue": "Quiconque traverse deux fois a droit à la chanson d'adieu de l'île. Dis-nous un mot aussi, avant de partir.",
    "choices": {
     "A": {
      "text": "« Soufflez dans la conque et les bobards sont pardonnés ! …Juste pour aujourd'hui. »",
      "result": "Mamie rit à s'en tenir les côtes, et toute l'île l'accompagne en soufflant dans les conques."
     },
     "B": {
      "text": "« Je n'oublierai jamais mes jours sur cette île. »",
      "result": "Au son de la chanson d'adieu des insulaires, Makoto s'incline profondément depuis le ferry."
     },
     "C": {
      "text": "« Le son de cette conque porte jusqu'au bout du continent ! »",
      "result": "Toute l'île souffle de toutes ses forces, et la mairie du continent appelle pour savoir ce qui se passe."
     }
    }
   }
  }
 }
};
})(typeof globalThis !== "undefined" ? globalThis : window);
