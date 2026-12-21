/* 表示言語：Português（pt）。画面の文言（ui）と、人物・場面・結末などの訳（data）。日本語の原文は data/*.js */
(function (root) {
  "use strict";
  (root.TankaLangs = root.TankaLangs || {})["pt"] = {
 "name": "Português",
 "dir": "ltr",
 "ui": {
  "product.label": "Item do dia",
  "doc.title": "Tankabai! Rua Comercial Showa",
  "doc.desc": "Venda, arranque risadas, faça besteira e conquiste a freguesia no coração. Um jogo de comédia e escolhas sobre um mascate de rua, para jogar no navegador.",
  "title.kicker": "Uma comédia da era Showa — {town}",
  "title.main": "Tankabai!",
  "title.sub": "Rua Comercial Showa",
  "title.copy": "Venda, arranque risadas, faça besteira — e conquiste todos no coração.",
  "title.shop1": "Doces",
  "title.shop2": "Dango",
  "title.shop3": "Ferragens",
  "title.shop4": "Verduras",
  "title.menu": "Menu inicial",
  "title.start": "Abrir a Banca",
  "title.howto": "Como Jogar",
  "title.records": "Registros",
  "title.note": "* Obra original inspirada nas bancas de rua da era Showa e em comédias de bom coração. Todos os personagens e falas são fictícios.",
  "opt.music": "Música",
  "opt.sfx": "Efeitos",
  "opt.motion": "Menos efeitos",
  "legal.privacy": "Política de Privacidade",
  "store.playSmall": "Também disponível como app",
  "store.play": "Disponível no Google Play",
  "store.howto": "No celular, você também pode jogar a versão em app: ",
  "store.howtoLink": "Android (Google Play)",
  "legal.adSettings": "Config. de anúncios",
  "url.privacy": "https://techgym.jp/privacy-policy-en/",
  "act.1": "Ato I",
  "act.2": "Ato II",
  "act.3": "Ato III",
  "act.4": "Ato IV",
  "act.5": "Ato V",
  "hud.of": " / 5 atos",
  "hud.params": "Status",
  "hud.sep": "·",
  "hud.momentum": "Embalo",
  "hud.momentumFull": "No máximo! Mais uma lorota e vira bagunça",
  "hud.momentumAria": "Embalo {n} / 3",
  "stat.revenue": "Vendas",
  "stat.customers": "Fregueses",
  "stat.customersLong": "Fregueses",
  "stat.laughter": "Risadas",
  "stat.humanity": "Coração",
  "stat.trouble": "Encrenca",
  "money": "¥{n}",
  "people": "{n}",
  "times": "{n}",
  "mute.off": "Silenciar",
  "mute.on": "Ativar som",
  "type.bluff": "Lorota",
  "type.wit": "Tirada",
  "type.honest": "Franqueza",
  "type.flatter": "Bajulação",
  "type.help": "Ajuda",
  "play.trait": "Anotação: {t}",
  "play.known": "Caderno de fregueses — {list}",
  "play.learned": "Você anotou o gosto de {name} no caderno de fregueses.",
  "choice.knownLike": "◎ Gosta",
  "choice.knownDislike": "× Detesta",
  "records.regulars": "Caderno de Fregueses",
  "records.regularsEmpty": "Você ainda não conhece o gosto de ninguém. Ele é anotado quando você acerta em cheio ou erra feio.",
  "records.likes": "Gosta",
  "stock.heading": "Abasteça Antes de Abrir",
  "stock.headingTown": "Abasteça em {town}",
  "title.journey": "Cair na Estrada",
  "journey.stockHeading": "Cidade {n}: {town}",
  "journey.hud": "Viagem {n}/{total}: {town}",
  "journey.hudDetour": "Desvio: {town}",
  "journey.stockHeadingDetour": "Desvio: {town}",
  "journey.logDetour": "Desvio {town} — Vendas {revenue} · Coração {humanity} (não conta)",
  "journey.townDone": "Negócios em {town} encerrados",
  "journey.townText": "Levando sua fama (Coração {humanity}) e seus laços, você segue para a próxima cidade.",
  "journey.townTextBack": "Levando sua fama (Coração {humanity}) e seus laços, você volta para {town}. Dá para voltar aqui quando chegar a vez desta cidade.",
  "journey.nextTown": "Próxima Cidade ▶",
  "map.heading": "Cidades da Viagem",
  "map.lead": "A viagem passa pelas 10 cidades em ordem — complete todas para o grande final. Se voltar ao início no meio do caminho, você continua de onde parou.",
  "map.step": "Próxima cidade: {town}",
  "map.progress": "Progresso da viagem {n} / {total}",
  "map.num": "{n}.",
  "map.go": "Vender aqui ▶",
  "map.back": "Voltar às Cidades",
  "map.done": "Feito · Vendas {revenue}",
  "map.locked": "🔒 Abre quando chegar a vez",
  "map.detourDone": "Desvio feito · Vendas {revenue} (jogue de novo quando chegar a vez)",
  "map.unlock": "📺 Veja um anúncio para liberar (1 vez por viagem)",
  "map.unlocked": "Liberado! Agora você pode ir para essa cidade.",
  "map.unlockSkipped": "Assista ao anúncio até o fim para liberar.",
  "journey.again": "Nova Viagem",
  "journey.logLine": "{n}. {town} — Vendas {revenue} · Coração {humanity}",
  "journey.total": "Vendas totais da viagem: {revenue}",
  "journey.best": "(Novo recorde de viagem!)",
  "journey.ending": "Fim da viagem: “{name}”",
  "records.journeys": "Finais de Viagem",
  "records.journeyBest": "Recorde de vendas na viagem: {revenue}",
  "records.towns": "Cidades Visitadas",
  "records.townBest": "Recorde de vendas {revenue}",
  "records.townUnseen": "Ainda não visitada",
  "share.journeyText": "Viajei por 10 cidades em Tankabai! Rua Comercial Showa e cheguei ao final “{name}” — título: “{title}”, vendas da viagem: {revenue}.",
  "howto.journey": "<strong>Cair na estrada</strong>: Visite as 10 cidades em ordem — complete todas para o grande final. Reabasteça em cada cidade e leve metade do seu Coração (fama) e seus laços para a próxima. Se parar no meio, você continua de onde parou. No app, veja um anúncio para fazer, uma vez por viagem, um desvio de 3 atos a uma cidade antes da vez dela (depois você volta para onde estava; quando chegar a vez dessa cidade, quem se lembra de você espera com cenas novas). \"Abrir a Banca\" abre uma banca de um dia na cidade onde você está agora (a última cidade em que vendeu numa viagem).",
  "stock.lead": "Escolha até 3 mercadorias dentro do orçamento. Cada uma ajuda com lábias ou fregueses diferentes.",
  "stock.budget": "Orçamento {budget} · Resta {left} ({n} / {max} itens)",
  "stock.open": "Abrir com Estas ▶",
  "stock.cost": "Custo",
  "play.goods": "Seu estoque de {names} valeu a pena!",
  "records.dislikes": "Detesta",
  "play.choices": "Escolha sua lábia (teclas 1–3 também funcionam)",
  "play.deltas": "Mudanças nesta rodada",
  "play.voice": "{name}: {text}",
  "play.like": "Em cheio — {name} adora esse tipo de lábia!",
  "play.dislike": "Errou feio — {name} não suporta esse tipo de lábia...",
  "play.overheat": "Lorota atrás de lorota — você se empolgou demais! Encrenca extra.",
  "play.echo": "Um encontro anterior rendeu frutos! {text}",
  "play.tie": "Este encontro pode voltar num ato futuro...",
  "play.followUpTag": "Laço",
  "play.momentumUp": "Você está embalado! (Embalo {n})",
  "play.momentumBonus": "O embalo turbina as vendas +{amount}",
  "play.cashOut": "Você converteu o embalo em vendas! +{amount}",
  "play.momentumLost": "O embalo esfriou...",
  "play.bust": "Empolgado demais — virou bagunça! A encrenca dispara e o embalo some.",
  "stamp.bust": "Bagunça Total!",
  "howto.stock": "<strong>Abastecer</strong>: Antes de abrir, escolha até 3 mercadorias com orçamento de ¥3.000. Cada uma ajuda com lábias ou fregueses diferentes.",
  "howto.momentum": "<strong>Embalo</strong>: Sobe quando você arranca risadas (máx. 3) e turbina as vendas com Lorota. Conte uma lorota com o embalo no máximo e tudo vira bagunça. Mude para Franqueza ou Ajuda para converter o embalo em vendas.",
  "play.customers": "Fregueses +{n}",
  "play.next": "Próximo Ato ▶",
  "play.result": "Ver Resultado do Dia ▶",
  "play.quit": "Fechar a banca e voltar à tela inicial?",
  "stamp.overheat": "Empolgou Demais!",
  "stamp.flop": "Fiasco Total!",
  "stamp.hit": "Gargalhada Geral!",
  "stamp.uproar": "Bagunça!",
  "stamp.ninjo": "Que Coisa Boa!",
  "stamp.sale": "Obrigado!",
  "result.kicker": "E assim cai o pano sobre as vendas de hoje",
  "result.new": "Novo final descoberto!",
  "result.ending": "“{name}”",
  "result.honor": "Título: ",
  "result.best": "Novo recorde!",
  "result.log": "Relembre as lábias de hoje",
  "result.logHead": "{act}: {title}",
  "result.retry": "Vender de Novo",
  "result.toTitle": "Tela Inicial",
  "redo.button": "📺 Veja um anúncio para refazer a lábia",
  "redo.done": "Escolha sua lábia de novo.",
  "redo.loading": "Carregando anúncio…",
  "redo.unavailable": "Não foi possível carregar o anúncio. Tente de novo daqui a pouco.",
  "redo.skipped": "Assista ao anúncio até o fim para refazer.",
  "share.heading": "Compartilhe o Resultado",
  "share.native": "📤 Compartilhar",
  "share.x": "𝕏 Postar",
  "share.copy": "🔗 Copiar URL",
  "share.copied": "URL copiada!",
  "share.copyFail": "Não deu para copiar. URL: {url}",
  "share.title": "Tankabai! Rua Comercial Showa",
  "share.text": "Cheguei ao final “{name}” em Tankabai! Rua Comercial Showa — título: “{title}”, vendas: {revenue}.",
  "share.hashtag": "Tankabai",
  "share.dialog": "Compartilhe seu resultado",
  "howto.heading": "Como Jogar",
  "howto.1": "Você é <strong>Makoto Kazama</strong>, um mascate viajante. Toque uma banca na Rua Comercial de Hiyori-cho ao longo de <strong>cinco atos</strong>. (<em>Tankabai</em> é a lábia rápida dos antigos vendedores de rua do Japão.)",
  "howto.2": "Cada ato traz um freguês ou uma confusão. Escolha uma de <strong>três lábias</strong><span class=\"kbd-only\"> (ou aperte as teclas 1–3)</span>.",
  "howto.3": "Cada lábia tem um tipo:",
  "howto.bluff": "Muitas risadas e vendas, mas mais encrenca.",
  "howto.wit": "Bom equilíbrio entre vendas e risadas.",
  "howto.honest": "Aumenta o coração. Vendas modestas.",
  "howto.flatter": "Conquista as pessoas — a menos que percebam.",
  "howto.help": "Aumenta muito o coração, mas pode custar vendas.",
  "howto.4": "Cada freguês tem <strong>lábias que adora e que detesta</strong>. No começo você não sabe, mas acertos e erros feios ficam no seu <strong>caderno de fregueses</strong>, e as opções vêm marcadas da próxima vez.",
  "howto.5": "<strong>Contar lorotas seguidas faz você “se empolgar demais”</strong> e gera encrenca extra.",
  "howto.6": "No fim, o equilíbrio entre vendas, risadas, coração e encrenca decide o <strong>final</strong>. Colecione os 5 finais!",
  "howto.ok": "Entendi!",
  "records.heading": "Livro-Caixa (Registros)",
  "records.plays": "Partidas",
  "records.best": "Recorde de vendas",
  "records.lastTitle": "Último título",
  "records.zukan": "Finais",
  "records.count": "({n} / {total})",
  "records.num": "Nº {n}",
  "records.unknown": "???",
  "records.unseen": "Ainda não visto",
  "records.honor": "Título: {t}",
  "records.warning": "* Não é possível salvar registros neste navegador. Você ainda pode jogar.",
  "records.close": "Fechar",
  "sep.list": ", ",
  "sep.colon": ": ",
  "sep.slash": " / ",
  "sep.space": " "
 },
 "data": {
  "characters": {
   "makoto": {
    "name": "Makoto Kazama",
    "role": "Mascate viajante (você)",
    "trait": "Bom de papo e mole de coração: não consegue passar reto por quem está em apuros."
   },
   "toki": {
    "name": "Toki Hanamura",
    "role": "Líder da rua comercial",
    "hint": "Comanda a associação da rua comercial. Não tolera nada torto.",
    "trait": "Durona nos negócios, mas amolece com quem joga limpo.",
    "reactions": {
     "like": "\"Hunf. Pela primeira vez você falou coisa com coisa.\"",
     "dislike": "\"Muita boca e nenhuma educação, isso sim!\""
    }
   },
   "genzo": {
    "name": "Genzo Ono",
    "role": "Relojoeiro teimoso",
    "hint": "Um artesão que vive do próprio ofício. Não confia em gente de conversa mole.",
    "trait": "Odeia lorota e bajulação. Respeita franqueza e habilidade de verdade.",
    "reactions": {
     "like": "\"Hum. Esse moleque tem juízo.\"",
     "dislike": "\"Não venha zombar de um artesão!\""
    }
   },
   "koharu": {
    "name": "Koharu",
    "role": "Freguesa curiosa",
    "hint": "Uma freguesa que acha tudo divertido.",
    "trait": "Adora tudo que é divertido — e adora ainda mais espalhar por aí.",
    "reactions": {
     "like": "\"Hahaha! Vou contar pra todo mundo!\""
    }
   },
   "matsuko": {
    "name": "Matsuko",
    "role": "Campeã da pechincha",
    "hint": "Mestre da pechincha. Não abre a bolsa à toa.",
    "trait": "A maior pechinchadora do bairro. Fraca para negócios espertos e elogios.",
    "reactions": {
     "like": "\"Ora, agora sim você fala a minha língua!\"",
     "dislike": "\"Nem tente me enrolar com conversa doce!\""
    }
   },
   "ginji": {
    "name": "Ginji",
    "role": "Dono da banca rival",
    "hint": "O dono da banca rival ao lado.",
    "trait": "Rival, mas nunca recusa um bom duelo de esperteza.",
    "reactions": {
     "like": "\"Heh. Nada mal, parceiro.\"",
     "dislike": "\"Ah, é assim? Então eu também não vou pegar leve!\""
    }
   },
   "kenta": {
    "name": "Kenta",
    "role": "Garoto do bairro",
    "hint": "Um garoto do bairro com faro para desculpa de adulto.",
    "trait": "Desmascara truques com perguntas afiadas. Gosta de resposta direta.",
    "reactions": {
     "like": "\"Hehe, moço, você é gente boa!\"",
     "dislike": "\"Isso é trapaça!\""
    }
   },
   "sayori": {
    "name": "Sayori",
    "role": "Viajante perdida",
    "hint": "Uma viajante quieta que se perdeu no caminho.",
    "trait": "Quieta e sincera. Nunca esquece uma gentileza num aperto.",
    "reactions": {
     "like": "\"Que gentileza... obrigada, de verdade.\"",
     "dislike": "\"Hum... isso já é demais.\""
    }
   },
   "crowd": {
    "name": "Os Curiosos",
    "role": "Povo da rua comercial",
    "hint": "O pessoal que assiste da rua.",
    "trait": "Aplaudem uma boa tirada e vaiam quem passa do ponto.",
    "reactions": {
     "like": "\"Boa!\" \"Manda ver, parceiro!\""
    }
   },
   "tamura": {
    "name": "Guarda Tamura",
    "role": "Policial do bairro",
    "hint": "O policial que faz a ronda. Rígido com as regras.",
    "trait": "Não deixa enrolação passar, mas amolece com resposta direta ou boa ação.",
    "reactions": {
     "like": "\"Hum. Atitude louvável.\"",
     "dislike": "\"Está tentando fazer um policial de bobo?\""
    }
   },
   "ume": {
    "name": "Vovó Ume",
    "role": "A memória viva da rua",
    "hint": "Uma senhora tagarela.",
    "trait": "Adora quem aguenta ouvir suas histórias e uma boa piada. Enxerga bajulação de longe.",
    "reactions": {
     "like": "\"Ho ho, você tem algo especial, meu bem.\"",
     "dislike": "\"Bajular uma velha não vai te levar a lugar nenhum.\""
    }
   },
   "shinji": {
    "name": "Shinji",
    "role": "Escriturário que só olha vitrine",
    "hint": "Nunca dá para saber se esse freguês quer mesmo comprar.",
    "trait": "Embarca numa lorota animada ou numa tirada, mas se entedia com franqueza demais.",
    "reactions": {
     "like": "\"Ha, você é engraçado. Vou levar um.\"",
     "dislike": "\"Hum. Que chato.\""
    }
   },
   "tatsu": {
    "name": "Tatsugoro",
    "role": "Chefe dos pescadores",
    "hint": "O líder dos pescadores do Porto de Shiomi.",
    "trait": "Adora conversa grande e animada e gente que sua a camisa. Odeia bajulação.",
    "reactions": {
     "like": "\"Ha! Gostei de você!\"",
     "dislike": "\"Quem tem conversa mole vai parar no mar.\""
    }
   },
   "minami": {
    "name": "Minami",
    "role": "Mergulhadora do porto",
    "hint": "Uma mergulhadora que as crianças da praia adoram.",
    "trait": "Cuida das crianças. Gosta de papo reto e de uma boa piada, não gosta de exagero.",
    "reactions": {
     "like": "\"Heh. Você é dos bons.\"",
     "dislike": "\"Criança acredita nessas coisas. Para com isso.\""
    }
   },
   "seikichi": {
    "name": "Seikichi",
    "role": "Jovem dono de pousada",
    "hint": "O jovem patrão de uma antiga pousada de Yunosawa.",
    "trait": "Fraco para bajulação e adora uma frase de venda esperta. Franqueza demais acaba com o ânimo dele.",
    "reactions": {
     "like": "\"Opa, gostei disso.\"",
     "dislike": "\"Bom, que balde de água fria.\""
    }
   },
   "shige": {
    "name": "Shigezo",
    "role": "Idoso hóspede das termas",
    "hint": "Um senhor que veio às águas cuidar da coluna.",
    "trait": "Amolece com franqueza e gentileza. Não acredita em promessas mirabolantes.",
    "reactions": {
     "like": "\"Hum. Em você eu confio.\"",
     "dislike": "\"Não zombe de um velho.\""
    }
   },
   "oshin": {
    "name": "Oshin",
    "role": "Dona da casa de chá",
    "hint": "Toca sozinha a casa de chá da serra.",
    "trait": "Aprecia gentileza com viajantes e comércio honesto. Não suporta lorota.",
    "reactions": {
     "like": "\"Para um forasteiro, você é bem atencioso.\"",
     "dislike": "\"Conte lorota nesta serra e o tengu te carrega.\""
    }
   },
   "genta": {
    "name": "Genta",
    "role": "Caminhoneiro",
    "hint": "Um motorista barulhento que sobe a serra todo dia.",
    "trait": "Adora conversa grande e piada afiada. Odeia puxa-saco.",
    "reactions": {
     "like": "\"Ha! Gostei de você — sobe aí!\"",
     "dislike": "\"Bajulação não te garante carona.\""
    }
   },
   "mido": {
    "name": "Velho Senhor Mido",
    "role": "Ancião de antiga casa samurai",
    "hint": "Um ancião orgulhoso que mora num velho casarão ao pé do castelo.",
    "trait": "Aprecia elogio educado e sinceridade. Acha piadinha uma vulgaridade.",
    "reactions": {
     "like": "\"Hum. Você tem boas maneiras.\"",
     "dislike": "\"Modere essa língua leviana.\""
    }
   },
   "chiyo": {
    "name": "Chiyo",
    "role": "Filha da doceria",
    "hint": "O rosto alegre de uma antiga doceria da cidade do castelo.",
    "trait": "Gosta de conversa esperta e de ajudar. Desmascara lorota na hora.",
    "reactions": {
     "like": "\"Heh, você é engraçado.\"",
     "dislike": "\"Isso é mentira, né?\""
    }
   },
   "fumi": {
    "name": "Fumi",
    "role": "Feirante da manhã",
    "hint": "Uma feirante durona que chega à feira antes do amanhecer.",
    "trait": "Gosta de comércio honesto e boas piadas. Nunca confia em bajulador.",
    "reactions": {
     "like": "\"Agora sim, falou bonito!\"",
     "dislike": "\"Está um gelo, mas essa sua boca está quentinha, hein.\""
    }
   },
   "fuyukichi": {
    "name": "Fuyukichi",
    "role": "Rapaz que voltou da cidade grande",
    "hint": "Um rapaz bonachão que acabou de voltar do trabalho na cidade grande.",
    "trait": "Derrete com elogio e não sabe recusar ajuda. Já cansou de lorota.",
    "reactions": {
     "like": "\"Hehe, assim você me deixa sem graça.\"",
     "dislike": "\"Caí numa conversa dessas lá na cidade grande...\""
    }
   },
   "chinnen": {
    "name": "Chinnen",
    "role": "Aprendiz do Zelador",
    "hint": "O jovem aprendiz travesso do Zelador do velho salão.",
    "trait": "Adora histórias engraçadas e lorotas grandes. Diz que bajulação atrapalha o treino.",
    "reactions": {
     "like": "\"Uau, incrível! Não conta pro Zelador.\"",
     "dislike": "\"Bajulação não vai diminuir as minhas tarefas.\""
    }
   },
   "kakunen": {
    "name": "Zelador Kakunen",
    "role": "Zelador do Salão Komyo",
    "hint": "Um zelador gentil que cuida da vila do velho salão.",
    "trait": "Se alegra com palavras sinceras e mãos que ajudam. Franze a testa em silêncio para lorotas.",
    "reactions": {
     "like": "\"Belo espírito. A sorte sorri para quem é assim.\"",
     "dislike": "\"Uma mentirinha conveniente, esticada demais, vira mentira.\""
    }
   },
   "iwao": {
    "name": "Iwao",
    "role": "Mineiro de carvão",
    "hint": "Um mineiro orgulhoso da própria força.",
    "trait": "Gosta de conversa ousada e de gente que sua. Não suporta jogo de palavras.",
    "reactions": {
     "like": "\"Ha! Gostei de você, garoto!\"",
     "dislike": "\"Fala direito — não entendo essas palavras difíceis!\""
    }
   },
   "tome": {
    "name": "Tome",
    "role": "Matriarca da vila dos mineiros",
    "hint": "A mãezona que cuida das casas dos mineiros.",
    "trait": "Gosta de gente honesta e gentil com crianças e idosos. Cansada de conversa doce.",
    "reactions": {
     "like": "\"Você é um bom menino.\"",
     "dislike": "\"Guarda isso para os homens em dia de pagamento.\""
    }
   },
   "manabu": {
    "name": "Manabu",
    "role": "Estudante duro",
    "hint": "Um estudante que ama a lógica e vive de mesada minúscula.",
    "trait": "Gosta de argumentos sólidos e raciocínio rápido. Imune a bajulação.",
    "reactions": {
     "like": "\"Entendi — faz sentido.\"",
     "dislike": "\"Bajulação não abre a minha carteira. Até porque está vazia.\""
    }
   },
   "poem": {
    "name": "O Mestre do Poem",
    "role": "Dono de café",
    "hint": "Dono do Café Poem, no bairro estudantil.",
    "trait": "Não resiste a frases elegantes e elogios. Acha lorota cafona.",
    "reactions": {
     "like": "\"Muito elegante. O café é por minha conta.\"",
     "dislike": "\"Que cafona.\""
    }
   },
   "kaizo": {
    "name": "Kaizo",
    "role": "Capitão da balsa",
    "hint": "Capitão da balsa que liga a ilha ao continente.",
    "trait": "Gosta de papo reto e de conversa grande e animada. Joga bajulação ao mar.",
    "reactions": {
     "like": "\"Certo, gostei de você. Te dou um desconto na passagem de volta.\"",
     "dislike": "\"Que as ondas levem essa sua bajulação.\""
    }
   },
   "kame": {
    "name": "Vovó Kame",
    "role": "Sabe-tudo da ilha",
    "hint": "Uma senhora que sabe tudo sobre a ilha.",
    "trait": "Gosta de gente gentil e de boas piadas. Espalha qualquer lorota pela ilha inteira.",
    "reactions": {
     "like": "\"Ora, ora, você é engraçado.\"",
     "dislike": "\"Mentiu nesta ilha, amanhã todo mundo fica sabendo.\""
    }
   }
  },
  "towns": {
   "hiyori": {
    "name": "Rua Comercial de Hiyori-cho",
    "blurb": "Uma rua comercial à moda antiga, cheia de rostos conhecidos."
   },
   "shiomi": {
    "name": "Porto de Shiomi",
    "blurb": "Uma cidade portuária de pescadores e mergulhadoras. Conversa grande faz sucesso."
   },
   "yunosawa": {
    "name": "Termas de Yunosawa",
    "blurb": "Uma cidade de águas termais cheia de vapor. Os hóspedes das pousadas afrouxam a carteira."
   },
   "touge": {
    "name": "Casa de Chá da Serra de Toge",
    "blurb": "Uma vila de estrada na serra onde viajantes param para um chá. Hóspedes apressados, casa de chá sem pressa."
   },
   "joka": {
    "name": "Cidade do Castelo de Tsurumi",
    "blurb": "Uma cidade de castelo famosa pelos doces. Cheia de gente exigente com a tradição."
   },
   "yukimi": {
    "name": "Feira Matinal de Yukimi",
    "blurb": "Uma cidade nevada do norte. A feira abre antes do amanhecer."
   },
   "monzen": {
    "name": "Vila do Salão Komyo",
    "blurb": "Uma vila ao redor de um grande e antigo salão, movimentada por visitantes e feiras."
   },
   "kuroiwa": {
    "name": "Vila Mineira de Kuroiwa",
    "blurb": "Uma cidade de minas de carvão. No dia do pagamento, a cidade inteira ganha vida."
   },
   "aoba": {
    "name": "Bairro Estudantil de Aobadai",
    "blurb": "Um bairro universitário no morro. Sem dinheiro, mas com debate e risada sem fim."
   },
   "nagi": {
    "name": "Ilha Nagi",
    "blurb": "Uma ilhota que se alcança de balsa, onde todo mundo se conhece."
   }
  },
  "goods": {
   "candy": {
    "name": "Balas de Menta Arco-Íris",
    "blurb": "Vendas com Lorota +20%"
   },
   "opener": {
    "name": "O Abre-Tudo",
    "blurb": "Vendas com Tirada +25%"
   },
   "cat": {
    "name": "Gato da Sorte",
    "blurb": "Franqueza / Ajuda: Coração +4"
   },
   "driver": {
    "name": "Chave de Fenda Universal",
    "blurb": "Vendas +40% com o artesão ou o guarda"
   },
   "fan": {
    "name": "Leques de Papel Washi",
    "blurb": "Vendas +30% no último ato (fim de tarde)"
   },
   "whistle": {
    "name": "Apito de Brinquedo",
    "blurb": "Com Kenta ou Koharu: Risadas +6, Coração +2"
   }
  },
  "endings": {
   "chaos": {
    "name": "Bagunça na Rua Comercial",
    "title": "Lenda da Lorota",
    "text": "A lábia fez tanto sucesso que a multidão transbordou, e a associação dos lojistas colocou o assunto em pauta. Makoto fechou a banca antes do amanhecer e saiu da cidade de fininho."
   },
   "humanity": {
    "name": "O Andarilho de Bom Coração",
    "title": "Sempre Bem-Vindo",
    "text": "As vendas foram modestas, mas na saída o verdureiro deu umas verduras e a casa de dango um docinho embrulhado. \"Volte quando quiser\" — essas palavras foram o maior lucro de todos."
   },
   "prosperity": {
    "name": "Banca de Sucesso",
    "title": "Melhor Vendedor de Hiyori-cho",
    "text": "Tudo vendido, carteira estufada... ou quase: no caminho de volta, um pai e um filho em apuros acabaram, sabe-se lá como, com metade do faturamento do dia."
   },
   "laughter": {
    "name": "Mestre das Risadas",
    "title": "Queridinho do Público",
    "text": "As vendas foram mais ou menos. Mas \"quero ouvir a lábia daquele sujeito de novo!\" — e na manhã seguinte já havia uma multidão esperando."
   },
   "wander": {
    "name": "Amanhã, Outro Horizonte",
    "title": "Mascate Despreocupado",
    "text": "Nem grande lucro, nem grande encrenca. Sob o pôr do sol, Makoto põe a trouxa nas costas e segue para a próxima cidade. \"Bem, onde será que monto a banca amanhã?\""
   }
  },
  "journeyEndings": {
   "j_grand": {
    "name": "Um Grande Final",
    "title": "Mascate de Renome",
    "text": "Dez cidades de lucro, risadas e novos laços. Quando Makoto fecha a última banca na praia de Nagi, um maço de cartas de todas as cidades espera na balsa."
   },
   "j_chaos": {
    "name": "Ave de Mau Agouro",
    "title": "Encrenqueiro Famoso",
    "text": "A encrenca seguiu Makoto de cidade em cidade — teve dia que terminou quase a pontapés. Antes mesmo de chegar à última ilha, a notícia correu: \"Aquele vendedor está vindo!\" Ainda assim, Makoto segue em frente, de passo leve."
   },
   "j_kind": {
    "name": "A Estrada da Gentileza",
    "title": "Bem-Vindo em Toda Parte",
    "text": "Os lucros foram modestos. Mas em todas as dez cidades agora tem alguém que diz: \"Volte quando quiser.\" Essa é a maior fortuna de todas."
   },
   "j_rich": {
    "name": "Mascate Famoso",
    "title": "Viajante Mais Lucrativo",
    "text": "Dez cidades, vendendo e vendendo de novo. Abraçado a uma carteira pesada, Makoto desdobra o mapa da próxima viagem."
   },
   "j_onward": {
    "name": "Rumo à Próxima Viagem",
    "title": "Andarilho dos Ventos",
    "text": "Dez cidades sem grande fortuna nem grande encrenca — mas cada uma deixou uma pequena lembrança. Hoje, mais uma vez, Makoto parte para a próxima viagem."
   }
  },
  "townEndings": {
   "shiomi": {
    "chaos": {
     "name": "Bagunça no Porto de Shiomi",
     "title": "Lendário Contador de Lorotas",
     "text": "Animados com a lábia, os pescadores deram uma festança no cais, e Makoto foi chamado pela cooperativa de pesca. Ele escapuliu atrás do primeiro barco que saiu de madrugada."
    },
    "humanity": {
     "name": "Gentileza na Brisa do Mar",
     "title": "Sempre Bem-Vindo",
     "text": "As vendas foram modestas, mas na saída os pescadores deram peixe seco e as mergulhadoras um colar de conchas. \"Volte, viu?\" — levadas pela brisa do mar, essas palavras foram o maior lucro de todos."
    },
    "prosperity": {
     "name": "Porto de Sucesso",
     "title": "Melhor Vendedor de Shiomi",
     "text": "Tudo vendido, carteira estufada... ou assim parecia, até ele encontrar no cais um jovem pescador que tinha perdido as redes, e se pegar entregando metade do faturamento."
    },
    "laughter": {
     "name": "Comediante do Porto",
     "title": "Mestre das Risadas",
     "text": "As vendas foram mais ou menos. Mas os pescadores riram da lábia dele na bebida — e de novo nos barcos na manhã seguinte."
    },
    "wander": {
     "name": "Amanhã, Cheiro de Mar",
     "title": "Mascate Despreocupado",
     "text": "Nem grande lucro, nem grande encrenca. Com a trouxa nas costas no porto ao pôr do sol, Makoto parte, empurrado pela maresia. \"Bem, onde será que monto a banca amanhã?\""
    }
   },
   "yunosawa": {
    "chaos": {
     "name": "Bagunça nas Termas de Yunosawa",
     "title": "Lendário Contador de Lorotas",
     "text": "Os hóspedes, esquentados pela lábia, festejaram a noite toda, e ele virou assunto na reunião dos donos de pousada. Makoto escapuliu escondido no vapor."
    },
    "humanity": {
     "name": "Gentileza no Vapor",
     "title": "Sempre Bem-Vindo",
     "text": "As vendas foram modestas, mas na saída a camareira da pousada deu bolinhos das termas e um hóspede uma toalha. \"Volte mais vezes\" — esse foi o maior lucro de todos."
    },
    "prosperity": {
     "name": "Termas de Sucesso",
     "title": "Melhor Vendedor de Yunosawa",
     "text": "Tudo vendido, carteira estufada... até ele encontrar um casal de idosos que não conseguia pagar a pousada, e se pegar entregando metade do faturamento."
    },
    "laughter": {
     "name": "Comediante do Vapor",
     "title": "Mestre das Risadas",
     "text": "As vendas foram mais ou menos. Mas os hóspedes diziam que \"caíam na gargalhada no banho lembrando daquela lábia\", e voltaram de roupão no dia seguinte."
    },
    "wander": {
     "name": "Amanhã, Além do Vapor",
     "title": "Mascate Despreocupado",
     "text": "Nem grande lucro, nem grande encrenca. Depois de um banho quente, Makoto põe a trouxa nas costas e some no vapor. \"Bem, onde será que monto a banca amanhã?\""
    }
   },
   "touge": {
    "chaos": {
     "name": "Bagunça na Serra",
     "title": "Lendário Contador de Lorotas",
     "text": "Viajantes que levaram a lábia a sério armaram um tumulto na estrada da serra, e ele foi chamado ao posto da vila. Makoto desceu a montanha escondido na neblina."
    },
    "humanity": {
     "name": "Gentileza na Serra",
     "title": "Sempre Bem-Vindo",
     "text": "As vendas foram modestas, mas na saída a dona da casa de chá preparou bolinhos de arroz e um motorista guardou um lugar no caminhão. \"Volte a cruzar a serra um dia\" — esse foi o maior lucro de todos."
    },
    "prosperity": {
     "name": "Casa de Chá de Sucesso",
     "title": "Melhor Vendedor da Serra",
     "text": "Tudo vendido, carteira estufada... até ele encontrar uma velha mascate que torceu o tornozelo na serra, e se pegar entregando metade do faturamento."
    },
    "laughter": {
     "name": "Comediante da Serra",
     "title": "Mestre das Risadas",
     "text": "As vendas foram mais ou menos. Mas os viajantes diziam que \"riram a serra inteira\", e levaram a história com eles."
    },
    "wander": {
     "name": "Amanhã, do Outro Lado da Serra",
     "title": "Mascate Despreocupado",
     "text": "Nem grande lucro, nem grande encrenca. Depois de uma xícara de chá, Makoto põe a trouxa nas costas e desce a serra ao pôr do sol. \"Bem, onde será que monto a banca amanhã?\""
    }
   },
   "joka": {
    "chaos": {
     "name": "Bagunça na Cidade do Castelo",
     "title": "Lendário Contador de Lorotas",
     "text": "A lábia virou o assunto da cidade do castelo, e oficiais vieram inspecionar. Makoto fechou a banca antes do amanhecer e saiu da cidade de fininho."
    },
    "humanity": {
     "name": "Gentileza na Cidade do Castelo",
     "title": "Sempre Bem-Vindo",
     "text": "As vendas foram modestas, mas na saída a moça da doceria deu bolinhos e o velho senhor um leque de despedida. \"Volte sempre\" — esse foi o maior lucro de todos."
    },
    "prosperity": {
     "name": "Cidade do Castelo de Sucesso",
     "title": "Melhor Vendedor de Tsurumi",
     "text": "Tudo vendido, carteira estufada... até ele encontrar um velho artesão prestes a fechar a loja, e se pegar entregando metade do faturamento."
    },
    "laughter": {
     "name": "Comediante da Cidade do Castelo",
     "title": "Mestre das Risadas",
     "text": "As vendas foram mais ou menos. Mas o povo dizia que \"foi a primeira vez que alguém riu assim nesta cidade sisuda\", e a multidão voltou no dia seguinte."
    },
    "wander": {
     "name": "Amanhã, o Castelo Fica Para Trás",
     "title": "Mascate Despreocupado",
     "text": "Nem grande lucro, nem grande encrenca. Com uma última olhada no castelo ao pôr do sol, Makoto põe a trouxa nas costas. \"Bem, onde será que monto a banca amanhã?\""
    }
   },
   "yukimi": {
    "chaos": {
     "name": "Bagunça na Feira Matinal",
     "title": "Lendário Contador de Lorotas",
     "text": "A lábia virou a feira inteira de cabeça para baixo, e ele virou assunto no comitê de limpeza da neve. Makoto fechou a banca à luz da neve e saiu de fininho."
    },
    "humanity": {
     "name": "Gentileza na Terra da Neve",
     "title": "Sempre Bem-Vindo",
     "text": "As vendas foram modestas, mas na saída a feirante deu conservas e Fuyukichi um gorro de tricô. \"Volte quando nevar\" — esse foi o maior lucro de todos."
    },
    "prosperity": {
     "name": "Feira Matinal de Sucesso",
     "title": "Melhor Vendedor de Yukimi",
     "text": "Tudo vendido, carteira estufada... até ele encontrar uma família cujo telhado desabou com a neve, e se pegar entregando metade do faturamento."
    },
    "laughter": {
     "name": "Comediante da Feira Matinal",
     "title": "Mestre das Risadas",
     "text": "As vendas foram mais ou menos. Mas o povo dizia que \"a lábia dele faz esquecer o frio\", e voltou a se juntar antes do amanhecer no dia seguinte."
    },
    "wander": {
     "name": "Amanhã, a Estrada Nevada",
     "title": "Mascate Despreocupado",
     "text": "Nem grande lucro, nem grande encrenca. Deixando pegadas na neve fresca, Makoto põe a trouxa nas costas. \"Bem, onde será que monto a banca amanhã?\""
    }
   },
   "monzen": {
    "chaos": {
     "name": "Bagunça na Vila do Salão",
     "title": "Lendário Contador de Lorotas",
     "text": "A multidão transbordou pelo portão do velho salão, e ele virou assunto na reunião da administração do salão. Makoto escapuliu antes de soar o sino da madrugada."
    },
    "humanity": {
     "name": "Gentileza no Portão do Salão",
     "title": "Sempre Bem-Vindo",
     "text": "As vendas foram modestas, mas na saída o Zelador deu um amuleto da sorte e o pequeno Chinnen passou um bolinho escondido. \"Venha nos visitar de novo\" — esse foi o maior lucro de todos."
    },
    "prosperity": {
     "name": "Vila do Salão de Sucesso",
     "title": "Melhor Vendedor do Portão",
     "text": "Tudo vendido, carteira estufada... até ele ver uma mãe e um filho visitando o salão sem nada no bolso, e se pegar entregando metade do faturamento."
    },
    "laughter": {
     "name": "Comediante da Vila do Salão",
     "title": "Mestre das Risadas",
     "text": "As vendas foram mais ou menos. Mas tanta gente vinha \"mais pela lábia dele do que pelo passeio\" que até o Zelador deu um sorriso amarelo."
    },
    "wander": {
     "name": "Amanhã, ao Som do Sino",
     "title": "Mascate Despreocupado",
     "text": "Nem grande lucro, nem grande encrenca. Ao toque do sino do entardecer, Makoto põe a trouxa nas costas. \"Bem, onde será que monto a banca amanhã?\""
    }
   },
   "kuroiwa": {
    "chaos": {
     "name": "Bagunça na Vila Mineira",
     "title": "Lendário Contador de Lorotas",
     "text": "Os mineiros ficaram tão agitados que saíram sacudindo os envelopes de pagamento pelas ruas, e ele virou assunto na reunião do sindicato. Makoto escapuliu no meio do pessoal do turno da noite."
    },
    "humanity": {
     "name": "Gentileza na Vila Mineira",
     "title": "Sempre Bem-Vindo",
     "text": "As vendas foram modestas, mas na saída Tome deu uma marmita e Iwao uma pedra de carvão polida para dar sorte. \"Volte, viu?\" — esse foi o maior lucro de todos."
    },
    "prosperity": {
     "name": "Festa do Pagamento",
     "title": "Melhor Vendedor de Kuroiwa",
     "text": "Tudo vendido, carteira estufada... até ele encontrar a família de um mineiro ferido no trabalho, e se pegar entregando metade do faturamento."
    },
    "laughter": {
     "name": "Comediante da Vila Mineira",
     "title": "Mestre das Risadas",
     "text": "As vendas foram mais ou menos. Mas os mineiros diziam que \"continuaram rindo até lá embaixo nos túneis\", e se juntaram de novo depois do turno no dia seguinte."
    },
    "wander": {
     "name": "Amanhã, Além da Escória",
     "title": "Mascate Despreocupado",
     "text": "Nem grande lucro, nem grande encrenca. Olhando o monte de escória brilhando ao pôr do sol, Makoto põe a trouxa nas costas. \"Bem, onde será que monto a banca amanhã?\""
    }
   },
   "aoba": {
    "chaos": {
     "name": "Bagunça no Bairro Estudantil",
     "title": "Lendário Contador de Lorotas",
     "text": "Os estudantes debateram a lábia dele a noite inteira, e ele foi chamado pela secretaria da universidade. Makoto fechou a banca antes do amanhecer e desceu o morro de fininho."
    },
    "humanity": {
     "name": "Gentileza no Bairro Estudantil",
     "title": "Sempre Bem-Vindo",
     "text": "As vendas foram modestas, mas na saída Manabu deu um poema de agradecimento num pedaço de caderno e o mestre um saco de café em grãos. \"Volte mais vezes\" — esse foi o maior lucro de todos."
    },
    "prosperity": {
     "name": "Sucesso no Morro",
     "title": "Melhor Vendedor de Aobadai",
     "text": "Tudo vendido, carteira estufada... até ele encontrar um estudante cuja mesada parou de chegar e que não conseguia pagar a faculdade, e se pegar entregando metade do faturamento."
    },
    "laughter": {
     "name": "Comediante do Bairro Estudantil",
     "title": "Mestre das Risadas",
     "text": "As vendas foram mais ou menos. Mas os estudantes acharam \"mais divertido que estudar\" e mataram aula para se juntar de novo no dia seguinte."
    },
    "wander": {
     "name": "Amanhã, Além do Morro",
     "title": "Mascate Despreocupado",
     "text": "Nem grande lucro, nem grande encrenca. Com a cantoria dos estudantes ficando para trás, Makoto põe a trouxa nas costas e desce o morro. \"Bem, onde será que monto a banca amanhã?\""
    }
   },
   "nagi": {
    "chaos": {
     "name": "Bagunça na Ilha Nagi",
     "title": "Lendário Contador de Lorotas",
     "text": "A fama da lábia dele se espalhou pela ilha numa noite só, e ele virou assunto na reunião da ilha. Makoto pulou na primeira balsa e saiu de fininho."
    },
    "humanity": {
     "name": "Gentileza da Ilha",
     "title": "Sempre Bem-Vindo",
     "text": "As vendas foram modestas, mas na saída a Vovó Kame deu açúcar mascavo e o Capitão Kaizo guardou o melhor lugar da balsa. \"Atravesse de novo\" — esse foi o maior lucro de todos."
    },
    "prosperity": {
     "name": "Ilha de Sucesso",
     "title": "Melhor Vendedor de Nagi",
     "text": "Tudo vendido, carteira estufada... até ele encontrar um pescador da ilha cujo barco foi destruído pelo tufão, e se pegar entregando metade do faturamento."
    },
    "laughter": {
     "name": "Comediante da Ilha",
     "title": "Mestre das Risadas",
     "text": "As vendas foram mais ou menos. Mas \"a ilha inteira está imitando aquela lábia\", diziam, e se juntaram no cais de novo no dia seguinte."
    },
    "wander": {
     "name": "Amanhã, o Mar Calmo",
     "title": "Mascate Despreocupado",
     "text": "Nem grande lucro, nem grande encrenca. Olhando o mar calmo do entardecer, Makoto põe a trouxa nas costas e embarca na balsa. \"Bem, onde será que monto a banca amanhã?\""
    }
   }
  },
  "events": {
   "E01": {
    "title": "A Pechincheira",
    "product": {
     "name": "Balas de Menta Arco-Íris",
     "blurb": "Muda de cor enquanto você chupa — especialidade de Hiyori-cho"
    },
    "dialogue": "Puxa, que balas caras. Faz pela metade e eu levo três pacotes.",
    "choices": {
     "A": {
      "text": "\"Metade? Mas são balas arco-íris! Cortando o preço pela metade, você só leva três cores e meia!\"",
      "result": "A multidão cai na risada, e a senhora abre a bolsa rindo: \"Três e meia não serve!\""
     },
     "B": {
      "text": "\"Metade não dá. Mas leve três pacotes que o quarto sai de brinde!\"",
      "result": "\"Ah, você é bom nisso\", diz ela, e leva os quatro."
     },
     "C": {
      "text": "\"Contra um olho clínico como o seu, não tenho chance. Vinte por cento de desconto, só pra senhora.\"",
      "result": "\"Olho clínico, é? Ohoho!\" Agora ela está toda contente."
     }
    }
   },
   "E02": {
    "title": "Mostra Aí!",
    "product": {
     "name": "O Abre-Tudo",
     "blurb": "Tampas de pote, latas e muito mais — tudo com uma ferramenta só"
    },
    "dialogue": "Ei, ei, isso abre tudo mesmo? Mostra agora!",
    "choices": {
     "A": {
      "text": "\"Moleza! Tampa de pote, porta de depósito, até coração de mocinha trancado — pop, abre tudo!\"",
      "result": "\"Até coração?!\" O grito de Koharu atrai curiosos da rua inteira."
     },
     "B": {
      "text": "\"Ver para crer. Moça, me empresta essa garrafa de refrigerante teimosa.\"",
      "result": "A tampinha salta com um chiado, e rola uma pequena salva de palmas."
     },
     "C": {
      "text": "\"Sinceramente? Ela só abre mesmo pote e lata...\"",
      "result": "\"Aaah, só isso?\", diz ela — e compra uma assim mesmo."
     }
    }
   },
   "E03": {
    "title": "Quebrou!",
    "product": {
     "name": "Guarda-Chuva Dobra-Sete",
     "blurb": "Nova invenção que dobra até caber na palma da mão"
    },
    "dialogue": "No meio da demonstração, um CREC feio. \"Ei, quebrou! Você vende uma porcaria dessas?\"",
    "choices": {
     "A": {
      "text": "\"Que vergonha! A amostra quebrou. Se ficou com dúvida, leve um de graça.\"",
      "result": "O pedido de desculpas é tão limpo que várias pessoas compram assim mesmo."
     },
     "B": {
      "text": "\"Eis aqui: 'Entorta, mas não perde o ânimo!' ...Tá, quebrou. Agora é a hora de rir!\"",
      "result": "Um segundo de silêncio — e a multidão inteira cai na gargalhada."
     },
     "C": {
      "text": "\"Não quebrou, ele se transformou! Contemplem — a segunda forma!\"",
      "result": "\"Segunda forma!\" O burburinho cresce até a multidão bloquear a rua inteira."
     }
    }
   },
   "E04": {
    "title": "O Rival",
    "product": {
     "name": "Massageador Pom-Pom",
     "blurb": "Quanto mais você bate, mais leves ficam os ombros"
    },
    "dialogue": "Heh heh. Foi mal, parceiro. Hoje todo freguês vai pra minha banca.",
    "choices": {
     "A": {
      "text": "\"Cheguem mais! A mercadoria dele bate nos seus ombros — a minha bate na porta do destino!\"",
      "result": "A multidão volta para o seu lado, e Ginji cruza os braços de cara amarrada."
     },
     "B": {
      "text": "\"Ginji, que tal? Vamos fazer uma dupla.\"",
      "result": "O número improvisado é um estouro. As duas bancas lotam."
     },
     "C": {
      "text": "\"Chega de brigar por freguês. Eu mando cada um para a banca que combina com ele.\"",
      "result": "Ginji pisca, depois sorri sem graça: \"Você é um sujeito estranho.\""
     }
    }
   },
   "E05": {
    "title": "A Pergunta do Garoto",
    "product": {
     "name": "Gato da Sorte",
     "blurb": "Traz boa sorte... talvez"
    },
    "dialogue": "Moço, esse gato traz sorte mesmo? O cara que comprou um ano passado perdeu na rifa.",
    "choices": {
     "A": {
      "text": "\"Ele usou o gato ao contrário! Pata direita é dinheiro, esquerda é amigos, as duas pra cima... é que ele se rendeu!\"",
      "result": "A multidão racha de rir, mas Kenta faz bico: \"Isso é trapaça.\""
     },
     "B": {
      "text": "\"A sorte não vem do gato — quem traz é você. Esse carinha só torce por você.\"",
      "result": "\"Então ele pode torcer por mim\", diz Kenta, comprando um com a mesada."
     },
     "C": {
      "text": "\"Garoto esperto! Leve hoje e teste. Se a sorte vier, você me paga.\"",
      "result": "Kenta fica radiante. À noite, a mãe dele passa direitinho para pagar."
     }
    }
   },
   "E06": {
    "title": "O Artesão Teimoso",
    "product": {
     "name": "Chave de Fenda à Prova de Artesão",
     "blurb": "Pontas extras para qualquer parafuso, grande ou pequeno"
    },
    "dialogue": "Poupe-me da lábia. Vamos ver se isso é coisa séria — neste velho relógio de parede.",
    "choices": {
     "A": {
      "text": "\"O melhor é julgar com as próprias mãos. Fique à vontade, teste quanto quiser.\"",
      "result": "Genzo gira os parafusos do relógio em silêncio e diz só uma coisa: \"...Nada mal.\""
     },
     "B": {
      "text": "\"Segurando isto, até um amador vira mestre da noite para o dia!\"",
      "result": "\"Não zombe dos mestres!\" O trovão de Genzo ecoa pela rua inteira."
     },
     "C": {
      "text": "\"Com mãos como as suas, senhor, qualquer ferramenta vira obra-prima.\"",
      "result": "Genzo bufa. \"Já disse que bajulação não me serve pra nada.\""
     }
    }
   },
   "E07": {
    "title": "Uma Bronca",
    "dialogue": "Makoto! Que barulheira é essa? Esta rua comercial não é o seu palco particular!",
    "choices": {
     "A": {
      "text": "\"Desculpe, me empolguei. Deixa eu ajudar a limpar.\"",
      "result": "Toki fica um tempo de cara feia, depois aponta o canto: \"...A vassoura está ali.\""
     },
     "B": {
      "text": "\"Ha! Levar bronca da senhora é um dos pontos turísticos desta rua!\"",
      "result": "A multidão ri, mas a ruga na testa de Toki só aumenta."
     },
     "C": {
      "text": "\"Para compensar, por favor, use parte das vendas de hoje na festa de verão.\"",
      "result": "\"...É a única coisa em você que não me deixa ficar brava.\""
     }
    }
   },
   "E08": {
    "title": "A Viajante Perdida",
    "product": {
     "name": "Saquinho de Boa Viagem",
     "blurb": "Um saquinho costurado à mão que deseja boa viagem"
    },
    "dialogue": "Com licença, estou tentando chegar ao velho salão à beira do rio, mas me perdi completamente...",
    "choices": {
     "A": {
      "text": "\"Vou fechar um pouquinho e levo você até lá.\"",
      "result": "Sayori faz uma reverência profunda no portão do salão, e Makoto volta cantarolando sem saber por quê."
     },
     "B": {
      "text": "\"Para um passeio até o salão, este saquinho é perfeito. Escrevo o caminho no verso.\"",
      "result": "Sayori dá uma risadinha e compra um dos saquinhos."
     },
     "C": {
      "text": "\"É só seguir reto por aqui! E prove minhas Balas de Boa Viagem — você chega quando terminar uma!\"",
      "result": "Sayori compra as balas na hora... mas seguindo reto por ali é um beco sem saída."
     }
    }
   },
   "E09": {
    "title": "Chuva de Repente",
    "echo": "Genzo grita: \"Use o meu beiral\", e empresta o toldo da oficina. A mercadoria e os fregueses ficam secos.",
    "product": {
     "name": "Leques de Papel Washi",
     "blurb": "Leques estampados à mão, perfeitos para as festas de verão"
    },
    "dialogue": "Um temporal repentino encharca seus leques de papel. Os curiosos gritam: \"Eita, que aguaceiro! Ninguém trouxe guarda-chuva!\"",
    "choices": {
     "A": {
      "text": "\"Esqueçam a mercadoria! Todo mundo pra baixo do toldo da minha banca!\"",
      "result": "Espremidos para fugir da chuva, todos começam a se sentir velhos amigos."
     },
     "B": {
      "text": "\"Desculpem, se meu estoque molhar estou perdido. Deixa eu guardar primeiro!\"",
      "result": "A mercadoria se salva e o resto vende quando a chuva passa — mas ver o povo correndo encharcado ainda dói um pouco."
     },
     "C": {
      "text": "\"Leque na cabeça e corram para a estação! Cem ienes cada!\"",
      "result": "Uma fila de gente sai correndo com leques na cabeça, rindo debaixo da chuva."
     }
    }
   },
   "E10": {
    "title": "Último Freguês do Dia",
    "echo": "Kenta traz a mãe: \"Esse moço é muito legal!\" Ela aproveita e compra um também.",
    "product": {
     "name": "O Último Gato da Sorte",
     "blurb": "Só resta um hoje"
    },
    "dialogue": "Ao entardecer, Kenta e um senhor bem-vestido estendem a mão para o último gato da sorte ao mesmo tempo. \"Ah...\"",
    "choices": {
     "A": {
      "text": "\"É seu, garoto. Pague só o que a sua mesada der.\"",
      "result": "Kenta sai correndo abraçado ao gato, e o senhor tira o chapéu: \"Que classe.\""
     },
     "B": {
      "text": "\"Então vamos fazer um leilão! O último gato da sorte vai para quem der mais!\"",
      "result": "O senhor arremata com um maço gordo de notas, e Kenta volta para casa chorando."
     },
     "C": {
      "text": "\"Senhor, entrego um igualzinho amanhã. Hoje é a vez do garoto!\"",
      "result": "Os dois saem felizes. Makoto anota a entrega na palma da mão para não esquecer."
     }
    }
   },
   "E11": {
    "title": "Visitantes Agradecidos",
    "product": {
     "name": "Saquinho de Boa Viagem",
     "blurb": "Um saquinho costurado à mão que deseja boa viagem"
    },
    "dialogue": "Obrigada pela ajuda de antes. Contei de você para todo mundo no salão, e todos quiseram passar aqui...",
    "choices": {
     "A": {
      "text": "\"Ora, vejam só. Eu só apontei o caminho — é gentileza demais.\"",
      "result": "Os visitantes levam saquinho atrás de saquinho, e logo a banca está vazia."
     },
     "B": {
      "text": "\"Cheguem mais, pessoal! Quem carrega este saquinho tem a sorte multiplicada por dez!\"",
      "result": "Vende bem, mas Makoto não deixa de notar o olhar triste no rosto de Sayori."
     },
     "C": {
      "text": "\"Já que vieram de tão longe, por favor — um para cada, por conta da casa.\"",
      "result": "\"Você já fez tanto por nós\", dizem os visitantes, curvando-se várias vezes ao ir embora."
     }
    }
   },
   "E12": {
    "title": "A Queixa do Beco Sem Saída",
    "dialogue": "Makoto, aquela jovem viajante de agora há pouco ficou presa num beco sem saída! O que foi que você disse pra ela?",
    "choices": {
     "A": {
      "text": "\"Ai, não! Vou achá-la agora mesmo e levá-la pessoalmente ao salão.\"",
      "result": "Sem fôlego, Makoto a alcança, pede desculpas mil vezes e a acompanha até lá. Na volta, o rosto de Toki amolece um pouco."
     },
     "B": {
      "text": "\"Estou envergonhado. Só pensei na venda e falei sem pensar.\"",
      "result": "\"Contanto que você saiba. Nunca mais faça isso.\""
     },
     "C": {
      "text": "\"Bom, um beco sem saída é só um dos pequenos desvios da vida...\"",
      "result": "Os curiosos riem, mas Toki grita: \"Isso não tem graça nenhuma!\""
     }
    }
   },
   "E13": {
    "title": "Ginji Dá uma Mão",
    "product": {
     "name": "Massageador Pom-Pom",
     "blurb": "Quanto mais você bate, mais leves ficam os ombros"
    },
    "dialogue": "Ô parceiro, vendi tudo. Vou mandar meus fregueses pra você — que tal mais uma rodada daquela dupla?",
    "choices": {
     "A": {
      "text": "\"Estava esperando por isso! A famosa dupla de Hiyori-cho, parte dois!\"",
      "result": "O número com timing perfeito junta gente, e as vendas bombam até a hora de fechar."
     },
     "B": {
      "text": "\"Muito obrigado. Vou dizer a todo mundo que foi o Ginji que mandou.\"",
      "result": "Os fregueses vão e vêm entre as duas bancas, e Ginji ri: \"Um cuida do outro.\""
     },
     "C": {
      "text": "\"Todo freguês que você mandar agora é meu!\"",
      "result": "As vendas sobem, mas Ginji vira as costas: \"Mordendo a mão que te alimenta, hein.\""
     }
    }
   },
   "E14": {
    "title": "A Vingança de Ginji",
    "product": {
     "name": "Balas de Menta Arco-Íris",
     "blurb": "Muda de cor enquanto você chupa — especialidade de Hiyori-cho"
    },
    "dialogue": "Heh, você me pegou direitinho antes. Agora estou vendendo as mesmas balas pela metade do preço!",
    "choices": {
     "A": {
      "text": "\"Bala pela metade do preço, metade das cores! O arco-íris de verdade só tem aqui!\"",
      "result": "A guerra de preços vira um festival de provocações, e a rua enche de curiosos."
     },
     "B": {
      "text": "\"Desculpa por antes. Que tal pararmos de brigar por freguês?\"",
      "result": "Ginji coça o nariz. \"...Contanto que você entenda\", diz, e volta a etiqueta de preço antiga."
     },
     "C": {
      "text": "\"Eu compro suas balas pela metade, ponho minha lábia e vendo pelo dobro. Fechado?\"",
      "result": "Ginji cai na gargalhada sem acreditar, e a vingança vira, sabe-se lá como, uma venda em parceria."
     }
    }
   },
   "E15": {
    "title": "A Ronda do Guarda",
    "product": {
     "name": "Licença de Banca de Rua",
     "blurb": "Devidamente registrada... supostamente"
    },
    "dialogue": "Boa noite. Só fazendo a ronda. Esta banca está devidamente registrada?",
    "choices": {
     "A": {
      "text": "\"Sim, está aqui. Se faltar alguma coisa, resolvo na hora.\"",
      "result": "O guarda confere a licença, assente — \"Muito bem\" — e compra um pacote de balas."
     },
     "B": {
      "text": "\"Tudo em ordem. E este item deixa em ordem os seus ombros duros também, seu guarda.\"",
      "result": "O guarda pigarreia, mas o canto da boca dele treme."
     },
     "C": {
      "text": "\"Registro? Minha lábia é a única licença de que preciso!\"",
      "result": "\"Mostre a licença!\" Com o berro do guarda, os curiosos se espalham."
     }
    }
   },
   "E16": {
    "title": "Só Olhando",
    "product": {
     "name": "O Abre-Tudo",
     "blurb": "Tampas de pote, latas e muito mais — tudo com uma ferramenta só"
    },
    "dialogue": "Hum, parece interessante. Mas estou só olhando.",
    "choices": {
     "A": {
      "text": "\"Olhar é de graça! Mas depois de olhar, a mão abre a carteira sozinha!\"",
      "result": "\"Sozinha!\" Shinji ri — e abre mesmo a carteira."
     },
     "B": {
      "text": "\"Olhar é de graça, mas pegando se aprende mais. Vai, segura aí.\"",
      "result": "No momento em que pega, Shinji murmura: \"Opa, isso é bom.\""
     },
     "C": {
      "text": "\"Quem só olha é bem-vindo. Se não gostar, não compre.\"",
      "result": "\"Tá, não compro\", diz Shinji, e vai embora sem levar nada."
     }
    }
   },
   "E17": {
    "title": "As Histórias da Vovó Ume",
    "product": {
     "name": "Leques de Papel Washi",
     "blurb": "Leques estampados à mão, perfeitos para as festas de verão"
    },
    "dialogue": "Sabe, esta rua era cheia de barracas noturnas. Tinha um monte de vendedor falador como você naquele tempo...",
    "choices": {
     "A": {
      "text": "\"É mesmo? E aí? Pode contar com calma, estou ouvindo.\"",
      "result": "Depois de um longo papo, a Vovó Ume compra três leques: \"Isso é por me ouvir.\""
     },
     "B": {
      "text": "\"Perto dos vendedores do seu tempo, vovó, eu sou só o número de abertura.\"",
      "result": "\"Ah, os vendedores daquela época...\" A história ganha embalo, e um grupo se junta para ouvir."
     },
     "C": {
      "text": "\"Vovó, aposto que a senhora era a moça mais bonita da cidade.\"",
      "result": "\"Bajulação não vai te dar nada\", diz ela — mas não parece nada desgostosa."
     }
    }
   },
   "E18": {
    "title": "O Boletim do Bairro",
    "product": {
     "name": "Gato da Sorte",
     "blurb": "Traz boa sorte... talvez"
    },
    "dialogue": "Ei, quer que eu escreva sobre a sua banca no boletim do bairro? O que eu ponho?",
    "choices": {
     "A": {
      "text": "\"Escreve: 'A sorte grande chegou a Hiyori-cho. Este gato garante o prêmio da loteria!'\"",
      "result": "Na manhã seguinte, os leitores cercam a banca: \"E aí, quando a gente ganha?\""
     },
     "B": {
      "text": "\"Que tal: 'Precisa de uma mãozinha? Desculpe, nossos gatos da sorte não dão a pata.'\"",
      "result": "Os leitores riem da frase, e bastante gente passa por lá."
     },
     "C": {
      "text": "\"Só: 'Uma pequena banca de rua. Passe aqui se der vontade.' Já está ótimo.\"",
      "result": "A frase modesta cai bem, e os vizinhos vão chegando aos poucos."
     }
    }
   },
   "E19": {
    "title": "Arco-Íris Pela Metade",
    "product": {
     "name": "Balas de Menta Arco-Íris",
     "blurb": "Muda de cor enquanto você chupa — especialidade de Hiyori-cho"
    },
    "dialogue": "Ei, você! Aquelas balas que eu comprei só mudaram três cores!",
    "choices": {
     "A": {
      "text": "\"Desculpe — a umidade deve ter desbotado. Troco por novas.\"",
      "result": "\"Bom, foi fácil\", diz Matsuko, animada — e leva mais um pacote."
     },
     "B": {
      "text": "\"O seu sorriso completa as outras quatro cores, madame.\"",
      "result": "\"Que conversa mole\", ri Matsuko, e aproveita para levar dois pacotes."
     },
     "C": {
      "text": "\"Se a senhora não vê sete cores, deve estar com o coração nublado!\"",
      "result": "\"Coração nublado é o seu!\" A voz de Matsuko ecoa pela rua inteira."
     }
    }
   },
   "E20": {
    "title": "Uma Fila de Crianças",
    "product": {
     "name": "Balas de Menta Arco-Íris",
     "blurb": "Muda de cor enquanto você chupa — especialidade de Hiyori-cho"
    },
    "dialogue": "Moço, trouxe meus amigos! Deixa a gente provar uma bala!",
    "choices": {
     "A": {
      "text": "\"Tá bom, uma bala pra cada — podem pegar!\"",
      "result": "Atraídos pela algazarra das crianças, os pais compram balas um atrás do outro."
     },
     "B": {
      "text": "\"Amostra só pra quem acertar a charada! Que bala muda de cor enquanto você chupa?\"",
      "result": "\"Balas de Menta Arco-Íris!\", gritam as crianças em coro, e até adultos que passam param para olhar."
     },
     "C": {
      "text": "\"Chupem uma destas e tiram dez na prova de amanhã, garantido!\"",
      "result": "As crianças compram felizes, mas Makoto tem a impressão de que os pais vão reclamar depois."
     }
    }
   },
   "E21": {
    "title": "O Item Errado",
    "product": {
     "name": "Massageador Pom-Pom",
     "blurb": "Quanto mais você bate, mais leves ficam os ombros"
    },
    "dialogue": "Um curioso grita: \"Ô parceiro, você deu um coçador de costas pro freguês, não um massageador!\"",
    "choices": {
     "A": {
      "text": "\"Ai, não! Vou correr atrás e trocar!\"",
      "result": "Makoto alcança o freguês no fim da rua e troca. \"Desculpe o incômodo\", ri o freguês."
     },
     "B": {
      "text": "\"Bate no ombro com o coçador, é massageador; coça as costas com o massageador, é coçador. Os dois estão certos!\"",
      "result": "Os curiosos rolam de rir com uma lógica que não faz o menor sentido."
     },
     "C": {
      "text": "\"Minhas desculpas. Da próxima vez que esse freguês vier, leva os dois.\"",
      "result": "\"Isso é que é comerciante!\", grita alguém na multidão."
     }
    }
   },
   "E22": {
    "title": "O Pedido de Genzo",
    "product": {
     "name": "Chave de Fenda à Prova de Artesão",
     "blurb": "Pontas extras para qualquer parafuso, grande ou pequeno"
    },
    "dialogue": "...Quero dar alguma coisa pro meu neto no aniversário. Tem algo à altura do neto de um artesão?",
    "choices": {
     "A": {
      "text": "\"Sinceramente, não sei se minha mercadoria está à sua altura. Vamos escolher juntos.\"",
      "result": "Os dois examinam tudo juntos, e Genzo pega uma chave de fenda pequena: \"Esta aqui.\""
     },
     "B": {
      "text": "\"Diga ao seu neto que esta ferramenta se chama 'Aprendiz Nº 1 do Vovô'.\"",
      "result": "Genzo cai na gargalhada — \"Essa foi boa\" — e leva duas."
     },
     "C": {
      "text": "\"Seu neto vai ser um mestre com qualquer ferramenta que o senhor der.\"",
      "result": "\"Poupe-me da bajulação.\" Genzo fecha a cara e vai embora sem comprar."
     }
    }
   },
   "E23": {
    "title": "Preparativos da Festa",
    "dialogue": "Makoto, desculpe pedir, mas falta gente para montar a torre da festa. E a sua banca?",
    "choices": {
     "A": {
      "text": "\"Eu fecho e ajudo! Deixa o trabalho pesado comigo.\"",
      "result": "Depois de uma tarde suada de trabalho, Toki entrega um refrigerante geladinho."
     },
     "B": {
      "text": "\"Eu ajudo — e aproveito para fazer uma lábia lá do alto da torre!\"",
      "result": "A lábia do alto da torre faz sucesso, mas o trabalho atrasa um pouquinho."
     },
     "C": {
      "text": "\"Com a senhora no comando, nem precisa de mais gente!\"",
      "result": "\"Só conversa, como sempre.\" Toki suspira e vai procurar outra pessoa."
     }
    }
   },
   "E24": {
    "title": "A Grande Encomenda",
    "product": {
     "name": "Leques de Papel Washi",
     "blurb": "Leques estampados à mão, perfeitos para as festas de verão"
    },
    "dialogue": "A associação do bairro quer cem leques para a dança de verão. Você vai dar desconto no atacado, claro?",
    "choices": {
     "A": {
      "text": "\"Para cem, eu imprimo o nome da associação em cada leque.\"",
      "result": "\"Que atencioso!\" Matsuko deixa um sinal, encantada."
     },
     "B": {
      "text": "\"Não posso recusar o olho mais clínico do bairro. Trinta por cento de desconto!\"",
      "result": "\"Você entende das coisas\", diz Matsuko, carimbando o pedido toda animada."
     },
     "C": {
      "text": "\"Por que parar em cem? Leve duzentos e já fica pronta pro ano que vem — isso é estilo!\"",
      "result": "\"Não se empolgue\", desdenha Matsuko, e reduz o pedido para oitenta."
     }
    }
   },
   "E25": {
    "title": "A Criança Perdida",
    "dialogue": "Ao entardecer, uma menininha chora na frente da banca. Os curiosos: \"Parece que ela se perdeu. Alguém conhece?\"",
    "choices": {
     "A": {
      "text": "\"Esqueçam a banca — vamos todos achar os pais dela! Agora está tudo bem, pequena.\"",
      "result": "A rua inteira chama junto, e a mãe vem correndo, agradecendo sem parar."
     },
     "B": {
      "text": "\"Toma, chupa esta bala. Quando ela mudar de cor três vezes, sua mãe vai estar aqui.\"",
      "result": "Enquanto ela se distrai vendo as cores mudarem, a mãe chega de verdade."
     },
     "C": {
      "text": "\"Atenção, pais da menina perdida — cheguem mais! E aproveitem para levar uma lembrancinha!\"",
      "result": "A lábia acha os pais, mas alguém vaia: \"Não use criança perdida para fazer propaganda!\""
     }
    }
   },
   "E26": {
    "title": "O Concurso de Lábia",
    "product": {
     "name": "Balas de Menta Arco-Íris",
     "blurb": "Muda de cor enquanto você chupa — especialidade de Hiyori-cho"
    },
    "dialogue": "Hoje à noite tem o concurso de lábia da rua comercial. Forasteiros também podem participar. Quer entrar?",
    "choices": {
     "A": {
      "text": "\"Tô dentro! Contemplem a maior lábia de todo o Japão!\"",
      "result": "A lábia exagerada põe a plateia de pé. Nada de troféu, mas as balas voam da banca."
     },
     "B": {
      "text": "\"Um mascate errante, aqui para dar uma lábia a Hiyori-cho!\"",
      "result": "Uma lábia recheada de especialidades locais arranca gargalhadas — e um prêmio especial."
     },
     "C": {
      "text": "\"Hoje vou ficar na plateia aprendendo com a lábia de todo mundo.\"",
      "result": "\"Quanta modéstia\", ri Toki, e os participantes encomendam balas na banca."
     }
    }
   },
   "S01": {
    "title": "Festejando a Grande Pesca",
    "product": {
     "name": "Gato da Sorte",
     "blurb": "Traz boa sorte... talvez"
    },
    "dialogue": "Pescaria enorme hoje! Vamos, parceiro, manda uma lábia à altura da festa!",
    "choices": {
     "A": {
      "text": "\"O gato da sorte que chama o peixe! Amanhã suas redes vão estourar de tanto peixe!\"",
      "result": "Os pescadores rolam de rir e compram um gato da sorte para cada barco."
     },
     "B": {
      "text": "\"Esse é o nosso chefe — o homem mais macho do mar!\"",
      "result": "\"Poupe-me. Conversa é que nem peixe — o que vale é ser fresca\", o chefe ri e deixa pra lá."
     },
     "C": {
      "text": "\"Deixa eu ajudar a remendar as redes. A lábia pode esperar.\"",
      "result": "Quando o remendo termina, os pescadores entregam peixe seco — \"Nosso obrigado\" — e ainda compram umas mercadorias."
     }
    }
   },
   "S02": {
    "title": "O Pedido da Mergulhadora",
    "product": {
     "name": "Leques de Papel Washi",
     "blurb": "Leques estampados à mão, perfeitos para as festas de verão"
    },
    "dialogue": "Tem alguma coisa que vire uma boa lembrança de verão para as crianças desta praia?",
    "choices": {
     "A": {
      "text": "\"Nada sofisticado, mas estes leques têm o tamanho certinho para mãos pequenas.\"",
      "result": "Minami compra um leque para cada criança, e a praia floresce de leques."
     },
     "B": {
      "text": "\"Jogue esta bala no mar e ela vira um peixe arco-íris... não, não vira. Mas criança adora.\"",
      "result": "\"Não vira?\" Minami cai na gargalhada e compra um pacotão."
     },
     "C": {
      "text": "\"Sopre este apito e os golfinhos aparecem!\"",
      "result": "As crianças apitam o dia inteiro, e a praia vira um caos."
     }
    }
   },
   "S03": {
    "title": "Alerta de Tempestade",
    "dialogue": "Ei, vem tempestade à tarde! Temos que amarrar a carga no cais!",
    "choices": {
     "A": {
      "text": "\"Eu fecho e ajudo!\"",
      "result": "Bem quando o último caixote é guardado, a chuva começa. Agora os pescadores olham Makoto de outro jeito."
     },
     "B": {
      "text": "\"Antes da tempestade — uma liquidação sem preço tempestuoso!\"",
      "result": "Os compradores de última hora limpam o estoque, mas Makoto perde a arrumação."
     },
     "C": {
      "text": "\"Desculpem, primeiro preciso proteger minha mercadoria.\"",
      "result": "A mercadoria se salva, mas Makoto nunca chega a entrar na roda dos pescadores."
     }
    }
   },
   "S04": {
    "title": "Fogos na Praia",
    "product": {
     "name": "Balas de Menta Arco-Íris",
     "blurb": "Muda de cor enquanto você chupa — especialidade de Hiyori-cho"
    },
    "dialogue": "Hoje à noite vai ter uns fogos pequenos na praia. Vai montar a banca?",
    "choices": {
     "A": {
      "text": "\"Entre um fogo e outro, eu solto uma lábia minha!\"",
      "result": "Fogos e lábia se revezam, a praia inteira aplaude, e não sobra um item."
     },
     "B": {
      "text": "\"Em vez de vender, vamos distribuir estrelinhas para as crianças.\"",
      "result": "Makoto nunca vai esquecer o rosto das crianças iluminado por aquelas faísquinhas."
     },
     "C": {
      "text": "\"O maior fogo de artifício deste porto? A minha lábia!\"",
      "result": "Fica tão animado que barcos de curiosos lotam a margem, e os pescadores brigam com todo mundo."
     }
    }
   },
   "Y01": {
    "title": "O Jovem Dono da Pousada",
    "product": {
     "name": "Balas de Menta Arco-Íris",
     "blurb": "Muda de cor enquanto você chupa — especialidade de Hiyori-cho"
    },
    "dialogue": "Tem alguma lembrancinha divertida para os hóspedes da minha pousada? Se vender, ponho na recepção.",
    "choices": {
     "A": {
      "text": "\"Escolhido pelo jovem patrão da melhor pousada de Yunosawa? Que honra.\"",
      "result": "O jovem patrão estufa o peito de orgulho e enfileira a mercadoria na recepção."
     },
     "B": {
      "text": "\"Que tal balas arco-íris exclusivas de Yunosawa, que mudam de cor no vapor?\"",
      "result": "A palavra \"exclusivas\" faz efeito, e os hóspedes levam tudo."
     },
     "C": {
      "text": "\"Sinceramente, nada supera os bolinhos no vapor daqui.\"",
      "result": "\"Bom, isso não ajuda muito\", diz o jovem patrão, murcho."
     }
    }
   },
   "Y02": {
    "title": "A Pergunta do Hóspede",
    "product": {
     "name": "Massageador Pom-Pom",
     "blurb": "Quanto mais você bate, mais leves ficam os ombros"
    },
    "dialogue": "Minhas costas andam ruins. Você tem algo que possa aliviar?",
    "choices": {
     "A": {
      "text": "\"Nada que cure. Mas este massageador pode ajudar um pouco.\"",
      "result": "\"Gosto da sua franqueza\", sorri Shigezo, e leva dois."
     },
     "B": {
      "text": "\"Com este massageador, suas costas vão se sentir com vinte anos rapidinho!\"",
      "result": "Shigezo franze a testa. \"Melhor que as águas termais? Que pretensão\", diz, balançando a cabeça."
     },
     "C": {
      "text": "\"Deixa eu levar suas malas até a pousada.\"",
      "result": "Na pousada, Shigezo compra três lembrancinhas: \"Pelo seu trabalho.\""
     }
    }
   },
   "Y03": {
    "title": "Lábia no Escalda-Pés",
    "product": {
     "name": "O Abre-Tudo",
     "blurb": "Tampas de pote, latas e muito mais — tudo com uma ferramenta só"
    },
    "dialogue": "Os curiosos: \"Ô parceiro, manda uma lábia enquanto molha os pés!\"",
    "choices": {
     "A": {
      "text": "\"A água está no ponto, e a minha lábia também!\"",
      "result": "O pessoal do escalda-pés ri e compra alguma coisa toda vez que sai da água."
     },
     "B": {
      "text": "\"Molhe os pés aqui e a sorte da minha mercadoria dobra!\"",
      "result": "O povo invade o escalda-pés, e a pousada reclama da lotação."
     },
     "C": {
      "text": "\"Escalda-pés é para relaxar. Os negócios podem esperar — hoje vou curtir a água.\"",
      "result": "Batendo papo na água quente, os fregueses começam a chegar por conta própria."
     }
    }
   },
   "Y04": {
    "title": "O Número do Banquete",
    "dialogue": "Quero que você se apresente no banquete de hoje à noite. Uma lábia só — pago bem.",
    "choices": {
     "A": {
      "text": "\"Com a maior lábia do país, vou virar este salão de banquete de cabeça para baixo!\"",
      "result": "O salão vai à loucura. Uma bandeja vira, mas ninguém liga."
     },
     "B": {
      "text": "\"Convidado para o banquete da sua pousada — um mascate não podia pedir mais.\"",
      "result": "O jovem patrão, todo animado, dá uma gorjeta generosa."
     },
     "C": {
      "text": "\"Não precisa pagar. Considere um agradecimento a todos da pousada.\"",
      "result": "Os funcionários ficam tão comovidos com o show de graça que, na manhã seguinte, fazem fila para se despedir de Makoto."
     }
    }
   },
   "S05": {
    "title": "Garantindo Lugar na Feira",
    "product": {
     "name": "Balas de Menta Arco-Íris",
     "blurb": "Muda de cor enquanto você chupa — especialidade de Hiyori-cho"
    },
    "dialogue": "Os curiosos: \"A feira da manhã já começou! Onde você vai montar, parceiro?\"",
    "choices": {
     "A": {
      "text": "\"Bem do lado do peixeiro — com preços tão baixos que até o peixe leva um susto!\"",
      "result": "Até o peixeiro ri, e os fregueses vão e vêm entre as duas bancas."
     },
     "B": {
      "text": "\"Lá no fundo está ótimo. Monto onde não atrapalho ninguém.\"",
      "result": "A escolha modesta causa boa impressão, e o pessoal da feira passa para dar uma olhada."
     },
     "C": {
      "text": "\"O melhor lugar, bem no meio da feira, é meu!\"",
      "result": "Estoura uma briga pelo lugar, e o organizador da feira chama Makoto para conversar."
     }
    }
   },
   "Y05": {
    "title": "Lembrancinhas Pós-Banho",
    "product": {
     "name": "Leques de Papel Washi",
     "blurb": "Leques estampados à mão, perfeitos para as festas de verão"
    },
    "dialogue": "Os curiosos: \"Estamos ótimos depois do banho. Mostra alguma coisa divertida!\"",
    "choices": {
     "A": {
      "text": "\"Saídos do banho? Provem esta bala — esquenta como outro mergulho!\"",
      "result": "Hóspedes de roupão de algodão compram balas, rindo alto."
     },
     "B": {
      "text": "\"Abanem-se antes de pegar um resfriado... opa, assim que vocês pegam!\"",
      "result": "O número de comédia de um homem só faz os hóspedes rolarem de rir, e os leques vendem."
     },
     "C": {
      "text": "\"Cuidado onde pisam. Eu levo uma lanterna até a pousada para vocês.\"",
      "result": "Depois que Makoto ilumina o caminho, os hóspedes todos passam na banca na manhã seguinte."
     }
    }
   },
   "T01": {
    "title": "Uma Pausa na Serra",
    "product": {
     "name": "Balas de Menta da Montanha",
     "blurb": "Uma bala e até a subida fica fresquinha"
    },
    "dialogue": "Todo mundo que cruza a serra chega exausto. Tem algo que os anime?",
    "choices": {
     "A": {
      "text": "\"Deixa eu ajudar a servir o chá primeiro, senhora. As balas podem esperar.\"",
      "result": "Depois do chá servido, os viajantes pedem \"as balas daquele rapaz\"."
     },
     "B": {
      "text": "\"Balas de menta. Não digo que curam o cansaço, mas refrescam.\"",
      "result": "\"Que honesto\", ri Oshin, e põe as balas na prateleira da casa de chá."
     },
     "C": {
      "text": "\"Chupe uma destas e você atravessa a serra voando!\"",
      "result": "Um viajante que não conseguiu voar volta para reclamar, e a casa de chá vira um alvoroço."
     }
    }
   },
   "T02": {
    "title": "Na Carroceria",
    "product": {
     "name": "Rádio a Manivela",
     "blurb": "Não precisa de pilha — funciona até na serra"
    },
    "dialogue": "Ô, a estrada da serra é chata que dói. Me vende alguma coisa animada!",
    "choices": {
     "A": {
      "text": "\"No alto da serra, este rádio pega até estação estrangeira!\"",
      "result": "Genta compra um todo feliz e sai dirigindo com o rádio no talo na carroceria."
     },
     "B": {
      "text": "\"Com um rádio, até a estrada mais chata vira teatro de comédia.\"",
      "result": "\"Teatro de comédia, é? Adorei!\" Genta compra também para os colegas."
     },
     "C": {
      "text": "\"O Rei da Serra! Olha só essa pilotagem!\"",
      "result": "\"Bajulação não te garante carona\", Genta dá de ombros."
     }
    }
   },
   "T03": {
    "title": "Abrigo da Chuva",
    "product": {
     "name": "Sombrinha de Papel Encerado",
     "blurb": "Confiável num temporal repentino"
    },
    "dialogue": "Ai, ai, caiu um toró de repente! Os viajantes vão ficar encharcados!",
    "choices": {
     "A": {
      "text": "\"Paguem as sombrinhas depois. Todo mundo pra baixo do beiral!\"",
      "result": "Quando a chuva para, os viajantes agradecem um atrás do outro, e Oshin oferece um chá."
     },
     "B": {
      "text": "\"Uma sombrinha de papel numa serra chuvosa — isso sim é uma pintura.\"",
      "result": "Ouvindo que vão parecer um quadro, os viajantes levam sombrinhas um atrás do outro."
     },
     "C": {
      "text": "\"Esta sombrinha protege até de raio!\"",
      "result": "Bem nessa hora estoura um trovão de verdade, e os viajantes largam as sombrinhas e fogem."
     }
    }
   },
   "T04": {
    "title": "O Caminhoneiro da Serra",
    "product": {
     "name": "Bússola de Bolso",
     "blurb": "Ache o norte mesmo perdido na serra"
    },
    "dialogue": "Parceiro, hoje à noite vou levar carga pela serra. Que tal um último negócio grande?",
    "choices": {
     "A": {
      "text": "\"Com esta bússola, você dirige na serra à noite como se fosse meio-dia!\"",
      "result": "Genta junta os colegas motoristas, e eles compram uma caixa inteira."
     },
     "B": {
      "text": "\"Quando estiver perdido, olhe para o norte. A vida e a estrada da serra são parecidas.\"",
      "result": "\"Bem dito!\" Genta bate no joelho e espalha a notícia."
     },
     "C": {
      "text": "\"A serra é perigosa à noite. Melhor esperar a manhã do que confiar numa bússola.\"",
      "result": "Genta adia a contragosto, e na manhã seguinte compra duas bússolas como agradecimento."
     }
    }
   },
   "T05": {
    "title": "Os Curiosos da Casa de Chá",
    "product": {
     "name": "Sininho de Vento",
     "blurb": "Toca lindamente na brisa da montanha"
    },
    "dialogue": "Os curiosos: \"O vento aqui em cima é gelado. Faz a gente rir, parceiro!\"",
    "choices": {
     "A": {
      "text": "\"Um sininho que toca no vento da serra — leve pra casa e fique fresquinho o verão todo!\"",
      "result": "A multidão cai na gargalhada, e os sininhos vendem como lembrancinha."
     },
     "B": {
      "text": "\"Vocês todos atravessaram a serra? Que pernas fortes!\"",
      "result": "Os viajantes elogiados sorriem sem graça e compram um sininho de passagem."
     },
     "C": {
      "text": "\"Quando este sininho toca, aparece um tengu!\"",
      "result": "As crianças caem no choro, e a dona da casa de chá dá uma bronca nele."
     }
    }
   },
   "J01": {
    "title": "O Passeio do Ancião",
    "product": {
     "name": "Pincel Fino",
     "blurb": "Um pincel de qualidade que desliza na escrita"
    },
    "dialogue": "Você aí. Se vende nesta cidade, suponho que tenha uma lábia à altura?",
    "choices": {
     "A": {
      "text": "\"Um pincel que eu gostaria de mostrar a um conhecedor como o senhor.\"",
      "result": "O ancião assente, satisfeito, e compra três pincéis."
     },
     "B": {
      "text": "\"É bom, mas nada de especial. Pela escrita dele, porém, eu respondo.\"",
      "result": "\"Honesto. Muito bem\", diz o ancião; testa o pincel e compra um."
     },
     "C": {
      "text": "\"Escreva com isto e sua letra melhora sozinha... bom, não exatamente.\"",
      "result": "\"Leviano\", o ancião franze a testa, e só os curiosos dão risadinhas."
     }
    }
   },
   "J02": {
    "title": "A Moça da Doceria",
    "product": {
     "name": "Forma de Bolinho",
     "blurb": "Faça os bolinhos da cidade do castelo em casa"
    },
    "dialogue": "Nossos bolinhos não andam vendendo. Alguma boa ideia?",
    "choices": {
     "A": {
      "text": "\"Três bolinhos por espetinho. Que tal: veio em trio, ganha um espetinho?\"",
      "result": "Chiyo bate palmas de alegria e pendura uma placa nova. Compra uma forma como agradecimento."
     },
     "B": {
      "text": "\"Vamos vender seus bolinhos na minha banca hoje também.\"",
      "result": "Com a banca e a doceria lado a lado, as duas vendem bem."
     },
     "C": {
      "text": "\"Bolinhos feitos nesta forma foram comidos pelo próprio senhor do castelo!\"",
      "result": "\"Isso é mentira, né?\" Chiyo percebe na hora, e os boatos correm a cidade."
     }
    }
   },
   "J03": {
    "title": "A Cerimônia do Chá no Castelo",
    "product": {
     "name": "Batedor de Chá",
     "blurb": "Para praticar a cerimônia do chá"
    },
    "dialogue": "Hoje há uma cerimônia do chá no castelo. Vamos ver se sua mercadoria passa pelo olhar de um mestre do chá?",
    "choices": {
     "A": {
      "text": "\"Não sei se vão passar. Mas cada um é feito à mão.\"",
      "result": "O ancião conta essa história na cerimônia, e mestres do chá vêm procurar batedores."
     },
     "B": {
      "text": "\"Se passarem pelo seu olhar, senhor, passam pelo de qualquer um.\"",
      "result": "Satisfeito, o ancião compra um lote para presentear na cerimônia."
     },
     "C": {
      "text": "\"Bata uma espuminha e a conversa também floresce!\"",
      "result": "\"Não faça pouco da cerimônia do chá!\", troveja o ancião."
     }
    }
   },
   "J04": {
    "title": "Festa Noturna da Cidade do Castelo",
    "product": {
     "name": "Lanternas de Papel",
     "blurb": "Lanternas feitas à mão para a festa noturna"
    },
    "dialogue": "Hoje é a festa noturna da cidade do castelo. Vamos nos juntar para um último esforço?",
    "choices": {
     "A": {
      "text": "\"Bolinho numa mão, lanterna na outra... vai ter que comer só com a boca!\"",
      "result": "Chiyo cai na gargalhada, e a dupla atrai o público da festa."
     },
     "B": {
      "text": "\"Luz para os caminhos escuros. Lanterna de graça para os idosos.\"",
      "result": "No caminho iluminado, Chiyo sorri: \"Você é uma boa pessoa.\""
     },
     "C": {
      "text": "\"Esta lanterna já esteve pendurada na torre do castelo!\"",
      "result": "Um oficial do castelo vem conferir, e a festa vira um caos por um tempo."
     }
    }
   },
   "J05": {
    "title": "Os Curiosos da Cidade do Castelo",
    "product": {
     "name": "Boneca Kokeshi",
     "blurb": "Bonecas simples de madeira entalhadas por artesãos locais"
    },
    "dialogue": "Os curiosos: \"O povo da cidade do castelo tem olho exigente. E aí, como vai vender?\"",
    "choices": {
     "A": {
      "text": "\"Cada kokeshi é entalhada à mão. Não existem dois rostos iguais.\"",
      "result": "O povo compara os rostos, e cada um leva a sua favorita."
     },
     "B": {
      "text": "\"Estas bonecas são a cara de vocês — rostos exigentes!\"",
      "result": "Explode uma risada — \"Essa é a cara da minha avó!\" — e elas vendem rapidinho."
     },
     "C": {
      "text": "\"Os fregueses da cidade do castelo têm um gosto tão refinado!\"",
      "result": "\"Você entende das coisas\", diz o povo, satisfeito, e compra."
     }
    }
   },
   "W01": {
    "title": "Feira Antes do Amanhecer",
    "product": {
     "name": "Luvas de Lã",
     "blurb": "Espante o frio da feira matinal"
    },
    "dialogue": "Tocando banca numa manhã gelada dessas? Você tem coragem. O que está vendendo?",
    "choices": {
     "A": {
      "text": "\"Luvas de lã. O tricô é grosseiro, mas o calor é de verdade.\"",
      "result": "Fumi experimenta — \"É verdade\" — e recomenda aos outros feirantes."
     },
     "B": {
      "text": "\"Com estas, o frio não põe um dedo em você!\"",
      "result": "\"Essa foi boa!\" Fumi ri e espalha a notícia pela feira."
     },
     "C": {
      "text": "\"Senhora, seu sorriso é lindo até neste frio!\"",
      "result": "\"Está um gelo, mas essa sua boca está quentinha, hein\", bufa Fumi."
     }
    }
   },
   "W02": {
    "title": "Presentes para Casa",
    "product": {
     "name": "Saquinhos de Presente",
     "blurb": "Presentes para a família que espera em casa"
    },
    "dialogue": "Vou voltar para minha vila pela primeira vez em anos. Quero presentes para a família...",
    "choices": {
     "A": {
      "text": "\"Me fale da sua família. Vamos escolher algo para cada um.\"",
      "result": "Fuyukichi escolhe pensando em cada rosto e vai embora feliz."
     },
     "B": {
      "text": "\"Presente de um filho que deu duro na cidade grande? Eles vão amar qualquer coisa.\"",
      "result": "Corado, Fuyukichi enche os saquinhos de presente."
     },
     "C": {
      "text": "\"Isto é a última moda na cidade grande! Dá para se exibir lá na vila!\"",
      "result": "\"Caí numa conversa dessas lá na cidade grande...\", suspira Fuyukichi."
     }
    }
   },
   "W03": {
    "title": "Manhã de Nevasca",
    "product": {
     "name": "Cachecóis de Lã",
     "blurb": "Indispensável numa manhã de neve"
    },
    "dialogue": "Xi, vem nevasca aí! A mercadoria da feira vai ficar soterrada!",
    "choices": {
     "A": {
      "text": "\"Esqueçam os cachecóis! Vamos pôr a mercadoria de todo mundo debaixo do beiral!\"",
      "result": "Quando a nevasca passa, a feira inteira vem agradecer, e os cachecóis vendem também."
     },
     "B": {
      "text": "\"Dia de nevasca é dia de cachecol! Proteja o pescoço, proteja o negócio!\"",
      "result": "\"Que conversa mole\", ri Fumi, enquanto fregueses congelados pedem cachecóis."
     },
     "C": {
      "text": "\"Não dá para vender nesta nevasca. Hoje eu fecho.\"",
      "result": "\"Sensato\", assente Fumi — mas as vendas são quase zero."
     }
    }
   },
   "W04": {
    "title": "Festa da Neve",
    "product": {
     "name": "Velas da Neve",
     "blurb": "Velas grossas para iluminar noites de neve"
    },
    "dialogue": "Hoje à noite é a festa da neve da vila. Não quer vir vender alguma coisa comigo?",
    "choices": {
     "A": {
      "text": "\"A festa é para celebrar a sua volta. Se o convidado de honra recomendar, todo mundo compra.\"",
      "result": "Corado, Fuyukichi recomenda as velas, e todas as casas da vila se iluminam."
     },
     "B": {
      "text": "\"Deixa eu ajudar a preparar a festa. As vendas podem esperar.\"",
      "result": "Terminados os preparativos, os moradores compram todas as velas como agradecimento."
     },
     "C": {
      "text": "\"Esta vela traz a primavera numa noite só!\"",
      "result": "A primavera não vem — só cera derretida. Fuyukichi fica arrasado."
     }
    }
   },
   "W05": {
    "title": "Os Curiosos da Feira Matinal",
    "product": {
     "name": "Papel para Batata-Doce",
     "blurb": "Mais quentinho que jornal"
    },
    "dialogue": "Os curiosos: \"Está tão frio que nossas carteiras congelaram fechadas. Descongela aí!\"",
    "choices": {
     "A": {
      "text": "\"Carteira congelada? Vamos esquentar com batata-doce assada!\"",
      "result": "O vapor atrai uma multidão, e as carteiras se afrouxam."
     },
     "B": {
      "text": "\"Embrulhe nisto e até neve vira batata-doce!\"",
      "result": "Crianças que embrulharam neve caem no choro, e a feira vira um alvoroço."
     },
     "C": {
      "text": "\"É só papel de embrulho, mas é duplo para manter a comida quente.\"",
      "result": "As feirantes dizem \"Que prático\" e compram aos montes."
     }
    }
   },
   "M01": {
    "title": "O Recado do Aprendiz",
    "product": {
     "name": "Boneco de Corda",
     "blurb": "Um bonequinho que anda com uma mola"
    },
    "dialogue": "Estou fazendo um recado para o Zelador, mas... posso dar uma olhadinha nesse boneco?",
    "choices": {
     "A": {
      "text": "\"Este boneco para quando você recita as lições. Falta de treino, sabe como é.\"",
      "result": "Chinnen rola de rir e gasta a mesada em bonecos para os amigos."
     },
     "B": {
      "text": "\"De noite, este boneco anda pelo salão inteiro!\"",
      "result": "Chinnen compra um, todo feliz — e leva bronca por dar corda nele no salão à meia-noite."
     },
     "C": {
      "text": "\"Que jovem aprendiz dedicado!\"",
      "result": "\"Bajulação não vai diminuir as minhas tarefas\", bufa Chinnen."
     }
    }
   },
   "M02": {
    "title": "O Pedido do Zelador",
    "product": {
     "name": "Pulseira de Contas de Madeira",
     "blurb": "Contas simples, gostosas de segurar"
    },
    "dialogue": "Se vai vender no nosso portão, tome cuidado para não ofender os visitantes.",
    "choices": {
     "A": {
      "text": "\"Entendido. Vou deixar os preços bem à vista também.\"",
      "result": "O Zelador sorri e recomenda a banca aos visitantes."
     },
     "B": {
      "text": "\"Deixa eu ajudar a varrer o pátio do salão.\"",
      "result": "Depois da varrição, o Zelador compra dez pulseiras para a lojinha do salão."
     },
     "C": {
      "text": "\"Segure estas contas e todo desejo se realiza!\"",
      "result": "\"Uma mentirinha conveniente, esticada demais, vira mentira\", repreende o Zelador com gentileza."
     }
    }
   },
   "M03": {
    "title": "Perdido na Feira",
    "product": {
     "name": "Balões de Papel",
     "blurb": "Um brinquedo antigo que se enche soprando"
    },
    "dialogue": "Ai, não! Uma criancinha se perdeu na feira! Está chorando e não sai do lugar!",
    "choices": {
     "A": {
      "text": "\"Dá um balão para ela se acalmar. Vamos achar os pais juntos.\"",
      "result": "Quando os pais aparecem, Chinnen abre um sorrisão: \"Moço, isso foi demais!\""
     },
     "B": {
      "text": "\"Siga o balão — os pais estão para onde ele voar! ...Talvez.\"",
      "result": "A criança começa a rir, os pais correm atrás do som, e os curiosos compram balões."
     },
     "C": {
      "text": "\"Segure este balão e você nunca mais se perde!\"",
      "result": "As crianças da feira avançam nos balões, e surgem novas crianças perdidas por todo lado."
     }
    }
   },
   "M04": {
    "title": "Noite da Grande Feira",
    "product": {
     "name": "Guizinhos",
     "blurb": "Guizos de som claro para amuletos da sorte"
    },
    "dialogue": "Hoje é a grande feira do Salão Komyo. Encerre seus negócios de um jeito à altura.",
    "choices": {
     "A": {
      "text": "\"São só guizos. Mas toda vez que tocarem, você vai se lembrar de hoje.\"",
      "result": "\"Belas palavras\", diz o Zelador, e os visitantes fazem fila pelos guizos."
     },
     "B": {
      "text": "\"Vou doar parte das vendas de hoje para a reforma do salão.\"",
      "result": "O Zelador faz uma reverência profunda, e o povo da vila diz que é um comerciante de respeito."
     },
     "C": {
      "text": "\"Toque o guizo e a sorte vira pro seu lado... pelo menos é o que dizem — pergunte ao Zelador!\"",
      "result": "Até o Zelador não segura um sorriso amarelo, e o pátio se enche de risadas."
     }
    }
   },
   "M05": {
    "title": "Visitantes no Portão",
    "product": {
     "name": "Biscoitos de Arroz Espanta-Azar",
     "blurb": "Um biscoito crocante na volta do passeio ao salão"
    },
    "dialogue": "Os curiosos: \"Acabamos de visitar o salão. Tem alguma coisa que traga boa sorte?\"",
    "choices": {
     "A": {
      "text": "\"Sorte não posso prometer, mas são fresquinhos e deliciosos.\"",
      "result": "Os visitantes riem — \"Um homem honesto!\" — e compram biscoitos de lembrança."
     },
     "B": {
      "text": "\"Coma um e o azar fica longe o ano inteiro!\"",
      "result": "Um funcionário do salão ouve, e estoura uma discussão entre os visitantes."
     },
     "C": {
      "text": "\"Se quebrar, é prova de que o azar quebrou também!\"",
      "result": "Os visitantes quebram os biscoitos de propósito, riem e compram outro."
     }
    }
   },
   "K01": {
    "title": "Mineiros em Dia de Pagamento",
    "product": {
     "name": "Garrafinha de Saquê",
     "blurb": "Para um trago depois do trabalho"
    },
    "dialogue": "É dia de pagamento! Garoto, traz alguma coisa animada!",
    "choices": {
     "A": {
      "text": "\"Beba desta garrafinha e o saquê fica duas vezes mais gostoso!\"",
      "result": "Iwao ri, compra uma garrafinha e volta com os colegas."
     },
     "B": {
      "text": "\"Deixa eu levar essas sacolas pesadas até sua casa.\"",
      "result": "Terminado o serviço, Iwao diz \"Gostei de você\" e compra três garrafinhas."
     },
     "C": {
      "text": "\"A garrafinha tem gargalo estreito. Mantenha o envelope de pagamento estreito também.\"",
      "result": "\"Fala direito — não entendo essas palavras difíceis!\", Iwao fecha a cara."
     }
    }
   },
   "K02": {
    "title": "No Poço da Vila",
    "product": {
     "name": "Cestos de Bambu",
     "blurb": "Para roupa e para compras"
    },
    "dialogue": "Se vai vender na vila dos mineiros, cuide das crianças e dos velhos.",
    "choices": {
     "A": {
      "text": "\"Estes cestos são firmes. E faço preço camarada para a vila.\"",
      "result": "\"Você entende das coisas\", assente Tome, e o recomenda às mulheres do poço."
     },
     "B": {
      "text": "\"Eu entrego um na casa da velhinha.\"",
      "result": "Quando ele volta, Tome diz \"Você é um bom menino\" e compra dois cestos."
     },
     "C": {
      "text": "\"Senhora, a senhora é a mais bonita da vila inteira!\"",
      "result": "\"Guarda isso para os homens em dia de pagamento\", Tome ri e deixa pra lá."
     }
    }
   },
   "K03": {
    "title": "O Alarme da Mina",
    "product": {
     "name": "Lanternas de Mão",
     "blurb": "Tranquilidade nos túneis escuros"
    },
    "dialogue": "O sino da mina está tocando! Acabou a luz — o pessoal nos túneis não consegue sair!",
    "choices": {
     "A": {
      "text": "\"Levem todas as lanternas! Sem cobrar nada!\"",
      "result": "Quando os mineiros saem em segurança, Iwao passa o braço no ombro dele: \"Te devo uma.\""
     },
     "B": {
      "text": "\"Esta lanterna ilumina até o outro lado da montanha!\"",
      "result": "Os mineiros gritam com a lorota, e a entrada da mina vira um alvoroço."
     },
     "C": {
      "text": "\"É tudo o que eu tenho. O resto a gente completa com velas.\"",
      "result": "\"Já ajuda\", assente Iwao, compra as lanternas e as distribui."
     }
    }
   },
   "K04": {
    "title": "A Dança de Verão da Mina",
    "product": {
     "name": "Toalhinhas de Mão",
     "blurb": "Para enxugar o suor na dança de verão"
    },
    "dialogue": "Hoje à noite é a dança de verão da mina. Para fechar, deixe a cidade inteira feliz.",
    "choices": {
     "A": {
      "text": "\"Eu ajudo a montar a torre da dança!\"",
      "result": "Com a torre de pé, Tome compra todas as toalhinhas: \"Agora você dança também.\""
     },
     "B": {
      "text": "\"Trouxe estas toalhinhas para o suor dos mineiros trabalhadores.\"",
      "result": "Impressionada, Tome espalha a notícia, e as toalhinhas balançam na roda de dança."
     },
     "C": {
      "text": "\"Balance esta toalhinha e você dança melhor!\"",
      "result": "Alguém balança forte demais, sai voando da roda, e a dança vira um caos."
     }
    }
   },
   "K05": {
    "title": "Os Curiosos da Vila Mineira",
    "product": {
     "name": "Kendama",
     "blurb": "Sucesso entre os filhos dos mineiros"
    },
    "dialogue": "Os curiosos: \"Estamos moídos depois do turno. Tem algo divertido?\"",
    "choices": {
     "A": {
      "text": "\"Domine este kendama e você racha pedra da mina com um golpe só!\"",
      "result": "Os mineiros levam o desafio a sério, e os kendamas voam da banca."
     },
     "B": {
      "text": "\"O kendama une bola e copinho — acertando, o casamento continua feliz!\"",
      "result": "As esposas dão risadinhas e fazem os maridos comprarem um."
     },
     "C": {
      "text": "\"Eu ensino as crianças a brincar.\"",
      "result": "As crianças ficam viciadas, e os pais compram kendamas como agradecimento."
     }
    }
   },
   "A01": {
    "title": "O Estudante Pechincheiro",
    "product": {
     "name": "Maço de Lápis",
     "blurb": "Essencial antes das provas"
    },
    "dialogue": "Logicamente falando, você não acha esse preço alto demais para esses lápis?",
    "choices": {
     "A": {
      "text": "\"Logicamente, toda resposta escrita com eles está certa... não necessariamente.\"",
      "result": "Manabu ri — \"Entendi\" — e compra alguns para os amigos antes das provas."
     },
     "B": {
      "text": "\"Não são baratos. Mas o grafite realmente não quebra fácil.\"",
      "result": "Manabu testa um — \"Faz sentido\" — e compra um maço."
     },
     "C": {
      "text": "\"Um universitário! Que inteligente!\"",
      "result": "\"Bajulação não abre a minha carteira. Até porque está vazia\", Manabu dá de ombros."
     }
    }
   },
   "A02": {
    "title": "Café Poem",
    "product": {
     "name": "Xícaras de Café",
     "blurb": "Xícaras grossas como as do café"
    },
    "dialogue": "Vendendo bem na frente do meu café? Eu permito — se a sua lábia tiver estilo.",
    "choices": {
     "A": {
      "text": "\"Tome café preto nesta xícara e ele tem gosto da própria vida.\"",
      "result": "\"Muito elegante\", ri o mestre, e compra xícaras para o café."
     },
     "B": {
      "text": "\"Uma honra vender na frente do café mais elegante da cidade.\"",
      "result": "Nada desgostoso, o mestre recomenda as xícaras aos fregueses dele."
     },
     "C": {
      "text": "\"Estas xícaras são usadas num café famoso de Paris!\"",
      "result": "\"Que cafona\", o mestre franze a testa, e os estudantes começam a debater se é verdade."
     }
    }
   },
   "A03": {
    "title": "Véspera de Prova",
    "product": {
     "name": "Cadernos Universitários",
     "blurb": "Pautados para escrever com facilidade"
    },
    "dialogue": "A prova é amanhã e eu perdi todas as minhas anotações... O que eu faço?",
    "choices": {
     "A": {
      "text": "\"Vamos pegar emprestado o caderno dos colegas. Eu vou pedir com você.\"",
      "result": "Os colegas emprestam as anotações, e Manabu agradece com os olhos marejados."
     },
     "B": {
      "text": "\"Com um caderno novo, você pode cometer erros novinhos em folha!\"",
      "result": "Manabu cai na gargalhada, se recompõe e compra um caderno."
     },
     "C": {
      "text": "\"Eu vendo cadernos, não o que vai dentro deles. Vire a noite estudando.\"",
      "result": "\"Exatamente\", assente Manabu, e compra cinco cadernos."
     }
    }
   },
   "A04": {
    "title": "Noite da Festa da Faculdade",
    "product": {
     "name": "Gaitas",
     "blurb": "Para acompanhar a cantoria dos estudantes"
    },
    "dialogue": "Hoje é a festa da faculdade, e vou fazer um show no café. Que tal uma última lábia com estilo?",
    "choices": {
     "A": {
      "text": "\"A gaita toca soprando ou puxando o ar. Que a vida seja igual!\"",
      "result": "\"Palavras para levar pra vida\", aplaude o mestre, e o público do show compra gaitas."
     },
     "B": {
      "text": "\"Com você no comando, todo estudante da cidade vai aparecer.\"",
      "result": "Todo animado, o mestre divulga a banca, e as gaitas vendem bem."
     },
     "C": {
      "text": "\"Sopre esta gaita e qualquer um vira cantor!\"",
      "result": "Os estudantes começam a soprar todos ao mesmo tempo, e a festa se afoga no barulho."
     }
    }
   },
   "A05": {
    "title": "Estudantes no Morro",
    "product": {
     "name": "Baralho",
     "blurb": "Para as noites na república"
    },
    "dialogue": "Os curiosos (estudantes): \"Não temos dinheiro, mas temos tempo de sobra. Faz a gente rir que a gente compra!\"",
    "choices": {
     "A": {
      "text": "\"Sem dinheiro, com tempo de sobra — o baralho transforma tempo em tesouro!\"",
      "result": "Os estudantes aplaudem — \"Essa foi boa!\" — e cada república compra um baralho."
     },
     "B": {
      "text": "\"É barato, mas um baralho diverte uma república por anos.\"",
      "result": "\"Que maravilha\", dizem os estudantes, juntando moedas para comprar."
     },
     "C": {
      "text": "\"Ganhe com este baralho e você gabarita as provas!\"",
      "result": "Os estudantes que jogaram a noite toda são reprovados e vêm reclamar."
     }
    }
   },
   "N01": {
    "title": "O Capitão da Balsa",
    "product": {
     "name": "Âncora da Sorte de Latão",
     "blurb": "O amuleto da sorte do marinheiro"
    },
    "dialogue": "Vendendo na ilha? Isso é raro. O povo daqui não cai em negócio fácil.",
    "choices": {
     "A": {
      "text": "\"Nada de negócio fácil. Mas esta âncora é de latão e não enferruja.\"",
      "result": "\"Papo reto\", ri Kaizo, e compra uma para o barco."
     },
     "B": {
      "text": "\"Pendure esta âncora e nenhuma tempestade afunda o seu barco!\"",
      "result": "\"Que conversa grande!\" Kaizo cai na gargalhada e recomenda à tripulação."
     },
     "C": {
      "text": "\"O melhor capitão da ilha — que presença!\"",
      "result": "\"Que as ondas levem essa sua bajulação\", Kaizo o dispensa com a mão."
     }
    }
   },
   "N02": {
    "title": "A Vovó Que Sabe Tudo",
    "product": {
     "name": "Colares de Conchas",
     "blurb": "Feitos com conchas da praia da ilha"
    },
    "dialogue": "Ora, do continente? Quer saber da ilha? Pergunte a mim primeiro.",
    "choices": {
     "A": {
      "text": "\"Vovó, deixa eu levar isso até sua casa.\"",
      "result": "Chegando em casa, a vovó conta para a ilha inteira que \"chegou uma pessoa boa\"."
     },
     "B": {
      "text": "\"Pergunte à sabe-tudo da ilha e você descobre de onde vieram estas conchas.\"",
      "result": "A vovó ri — \"Essa concha é daquela praia ali\" — e compra um colar."
     },
     "C": {
      "text": "\"Foi uma sereia que fez este colar!\"",
      "result": "\"Mentiu nesta ilha, amanhã todo mundo fica sabendo\", a vovó encara."
     }
    }
   },
   "N03": {
    "title": "Balsa Cancelada",
    "product": {
     "name": "Linha de Pesca",
     "blurb": "Indispensável para os pescadores da ilha"
    },
    "dialogue": "Má notícia — vem tufão, a balsa de amanhã foi cancelada. O povo tinha coisas a resolver no continente...",
    "choices": {
     "A": {
      "text": "\"Vou anotar os recados de todo mundo. Quando a balsa voltar, eu resolvo.\"",
      "result": "Os moradores vêm agradecer um atrás do outro, e Kaizo se curva: \"Te devo uma.\""
     },
     "B": {
      "text": "\"Sem balsa? Tempo perfeito para pescar! Com esta linha, pescaria grande garantida!\"",
      "result": "\"Que conversa grande\", ri Kaizo, e os pescadores da ilha se abastecem de linha."
     },
     "C": {
      "text": "\"Não dá para vender com tufão. Vou esperar a balsa também.\"",
      "result": "\"Sensato\", assente Kaizo — mas as vendas são quase zero."
     }
    }
   },
   "N04": {
    "title": "Festa de Verão da Ilha",
    "product": {
     "name": "Estrelinhas",
     "blurb": "Florzinhas de fogo numa noite na ilha"
    },
    "dialogue": "Hoje é a festa de verão da ilha. Alguém do continente com banca? Primeira vez em décadas.",
    "choices": {
     "A": {
      "text": "\"Ouvi dizer nesta ilha: quanto maior a última faísca, mais o seu desejo se realiza.\"",
      "result": "\"Isso eu acabei de inventar\", ri a vovó, e a ilha inteira compra estrelinhas."
     },
     "B": {
      "text": "\"Vou dar uma estrelinha para cada criança da ilha.\"",
      "result": "Vendo o sorriso das crianças, a vovó se emociona: \"Volte de novo, viu?\""
     },
     "C": {
      "text": "\"Estas usam a mesma pólvora do grande show de fogos do continente!\"",
      "result": "De manhã, a ilha inteira já o conhece como \"o comerciante mentiroso\"."
     }
    }
   },
   "N05": {
    "title": "Os Curiosos do Cais",
    "product": {
     "name": "Refrigerante Ramune",
     "blurb": "Uma garrafa gasosa para o calor da ilha"
    },
    "dialogue": "Os curiosos: \"Esperar a balsa é um tédio. Faz alguma coisa divertida!\"",
    "choices": {
     "A": {
      "text": "\"Tirou a bolinha da garrafa de ramune, virou mestre da ilha. Procuram-se desafiantes!\"",
      "result": "Os passageiros esperando ficam viciados, e o ramune vende garrafa atrás de garrafa."
     },
     "B": {
      "text": "\"Ramune gelado. Na balsa faz calor, leve um.\"",
      "result": "\"Que atencioso\", dizem os passageiros, comprando garrafas para levar a bordo."
     },
     "C": {
      "text": "\"Beba este ramune e você não enjoa no mar!\"",
      "result": "Passageiros enjoados voltam da balsa, e o cais vira um alvoroço."
     }
    }
   },
   "SR1": {
    "title": "Aquele Sujeito de Novo",
    "product": {
     "name": "Toalhas Bandeira da Pesca",
     "blurb": "Para o suor do homem do porto"
    },
    "dialogue": "Ei, você é aquele sujeito que apareceu outro dia! Desta vez vai ficar direito, né?",
    "choices": {
     "A": {
      "text": "\"Desta vez vou encher o porto de ponta a ponta com a minha lábia!\"",
      "result": "\"Que conversa grande!\", berra Tatsugoro, e volta com a tripulação inteira."
     },
     "B": {
      "text": "\"Para agradecer a última vez, vou ajudar com a pesca da manhã.\"",
      "result": "Depois do desembarque, os pescadores compram toalhas: \"Que sujeito prestativo.\""
     },
     "C": {
      "text": "\"Voltei só para ver o senhor, chefe!\"",
      "result": "\"Já te disse da última vez — nada de bajulação\", Tatsugoro dá um sorrisinho."
     }
    }
   },
   "SR2": {
    "title": "O Pedido das Crianças da Praia",
    "product": {
     "name": "Pipas de Lula",
     "blurb": "Pipas que voam alto na brisa do mar"
    },
    "dialogue": "Você de novo! As crianças da praia disseram que, se você voltasse, queriam fazer pipas com você.",
    "choices": {
     "A": {
      "text": "\"Beleza, vamos fazer uma pra cada, juntos.\"",
      "result": "As pipas enchem o céu sobre a praia, e Minami sorri: \"Você cumpriu a promessa.\""
     },
     "B": {
      "text": "\"Pipa de linha arrebentada é livre — igualzinho a mim!\"",
      "result": "Minami cai na gargalhada, e as crianças arrastam os pais para comprar pipas."
     },
     "C": {
      "text": "\"Esta pipa voa até a próxima ilha!\"",
      "result": "Uma criança corta mesmo a linha e cai no choro; a praia vira um alvoroço."
     }
    }
   },
   "SR3": {
    "title": "Festa de Despedida no Porto",
    "product": {
     "name": "Copinhos de Saquê da Celebração",
     "blurb": "Copinhos de madeira para brindar um novo começo"
    },
    "dialogue": "Você veio duas vezes, então o pessoal do porto vai fazer uma festa de despedida. Uma última lábia, hein?",
    "choices": {
     "A": {
      "text": "\"Beba deste copinho e a próxima grande pesca está praticamente prometida!\"",
      "result": "Os pescadores erguem os copinhos num coro estrondoso, e o porto parece uma festa."
     },
     "B": {
      "text": "\"Vim duas vezes porque gosto do povo daqui.\"",
      "result": "Tatsugoro compra um copinho em silêncio e diz só: \"Volte.\""
     },
     "C": {
      "text": "\"Eu arrumo tudo depois da festa. Vocês continuem bebendo.\"",
      "result": "Terminada a arrumação, os pescadores compram até o último copinho."
     }
    }
   },
   "YR1": {
    "title": "Reencontro com o Jovem Patrão",
    "product": {
     "name": "Sais de Banho Termal",
     "blurb": "Clima de águas termais em casa"
    },
    "dialogue": "Ora, se não é o vendedor falador! Os hóspedes falaram de você depois que foi embora. Vai ficar um tempo desta vez?",
    "choices": {
     "A": {
      "text": "\"A fama da sua pousada me fez querer voltar.\"",
      "result": "Seikichi se ilumina e põe os sais à venda como lembrancinha da pousada."
     },
     "B": {
      "text": "\"Se eu ficar muito, amoleço antes dos sais.\"",
      "result": "Seikichi bate palmas de tanto rir e traz hóspedes para a banca."
     },
     "C": {
      "text": "\"São só minerais secos da fonte. O efeito varia.\"",
      "result": "\"Que sem graça\", Seikichi dá de ombros — mas os hóspedes ficam impressionados e compram."
     }
    }
   },
   "YR2": {
    "title": "As Costas de Shigezo",
    "product": {
     "name": "Almofadas Aquece-Costas",
     "blurb": "Companheiras para a estadia nas termas"
    },
    "dialogue": "Ah, é você. Minhas costas melhoraram desde a nossa conversa... ou talvez sejam as águas.",
    "choices": {
     "A": {
      "text": "\"São as águas. Mas se manter aquecido com esta almofada também conta.\"",
      "result": "\"Um homem honesto\", assente Shigezo, e leva duas."
     },
     "B": {
      "text": "\"Se apoie em mim na escada da pousada. Eu levo suas coisas.\"",
      "result": "Na pousada, Shigezo o apresenta aos amigos das termas: \"Um bom homem.\""
     },
     "C": {
      "text": "\"Durma nisto e amanhã o senhor sai correndo!\"",
      "result": "\"Não zombe de um velho\", repreende Shigezo."
     }
    }
   },
   "YR3": {
    "title": "Grande Final no Vapor",
    "product": {
     "name": "Fogos do Vapor",
     "blurb": "Para o céu noturno da cidade termal"
    },
    "dialogue": "Os curiosos: \"Segunda vez aqui, é? A cidade termal inteira vai se despedir de você hoje. Saia em grande estilo!\"",
    "choices": {
     "A": {
      "text": "\"Fogos além do vapor — vejam antes de ficarem tontos!\"",
      "result": "Hóspedes de roupão compram fogos um atrás do outro, e o céu da noite se ilumina."
     },
     "B": {
      "text": "\"Uma cidade tão calorosa — é o povo, não a água.\"",
      "result": "A multidão sorri sem graça e compra fogos de lembrança."
     },
     "C": {
      "text": "\"Até a garça da velha lenda das termas vai vir assistir!\"",
      "result": "Os hóspedes passam a noite em claro esperando a garça, e a associação das pousadas se desespera."
     }
    }
   },
   "TR1": {
    "title": "Freguês da Casa de Chá",
    "product": {
     "name": "Embrulhos de Palha de Bambu",
     "blurb": "Para os bolinhos de arroz da serra"
    },
    "dialogue": "Ah, é o viajante de antes. Cruzando a serra duas vezes? Você é esquisito.",
    "choices": {
     "A": {
      "text": "\"Não consegui esquecer o seu chá, senhora.\"",
      "result": "Corada, Oshin serve chá e compra embrulhos para a casa de chá."
     },
     "B": {
      "text": "\"Hoje eu racho lenha para a senhora.\"",
      "result": "Vendo a pilha de lenha, Oshin compra todos os embrulhos: \"Agora a gente aguenta o inverno.\""
     },
     "C": {
      "text": "\"Cruze a serra duas vezes e você vira amigo do tengu!\"",
      "result": "\"O tengu vai te carregar\", Oshin encara."
     }
    }
   },
   "TR2": {
    "title": "A Promessa da Carroceria",
    "product": {
     "name": "Bonés de Motorista",
     "blurb": "Com o emblema da andorinha da serra"
    },
    "dialogue": "Ei, nos encontramos de novo! Quer ir na carroceria desta vez? Só se contar histórias engraçadas!",
    "choices": {
     "A": {
      "text": "\"Em troca da carona, uma história engraçada a cada subida!\"",
      "result": "Genta dirige rindo o caminho todo e recomenda os bonés aos colegas."
     },
     "B": {
      "text": "\"Use este boné e seu caminhão nunca morre na serra!\"",
      "result": "\"Isso sim é útil!\" Genta compra um lote."
     },
     "C": {
      "text": "\"Com você no volante, eu me sinto seguro em qualquer lugar!\"",
      "result": "\"Bajulação não te garante carona de graça\", ri Genta."
     }
    }
   },
   "TR3": {
    "title": "Despedida na Serra",
    "product": {
     "name": "Lanternas de Viagem",
     "blurb": "Para iluminar a estrada da serra à noite"
    },
    "dialogue": "Sua segunda despedida, é? A casa de chá inteira vai te acompanhar até o alto da serra.",
    "choices": {
     "A": {
      "text": "\"Eu volto para esta serra, prometo. Estas lanternas são a minha palavra.\"",
      "result": "Os olhos de Oshin se enchem de lágrimas, e os viajantes compram lanternas."
     },
     "B": {
      "text": "\"Separou no alto, depois é só descida. Que a vida seja igual!\"",
      "result": "Os fregueses da casa de chá caem na gargalhada, e as lanternas voam da banca."
     },
     "C": {
      "text": "\"Vou deixar lanternas nos trechos escuros da descida.\"",
      "result": "\"Você é mesmo um coração mole\", ri Oshin."
     }
    }
   },
   "JR1": {
    "title": "O Ancião Se Lembra",
    "product": {
     "name": "Papel de Carta em Rolo",
     "blurb": "Papel fino para escrever cartas"
    },
    "dialogue": "Você já esteve aqui. Eu nunca esqueço um rosto.",
    "choices": {
     "A": {
      "text": "\"É uma honra ser lembrado pelo senhor.\"",
      "result": "Satisfeito, o ancião compra papel para cartas aos conhecidos."
     },
     "B": {
      "text": "\"Da última vez foi só um desvio — me perdoe. Hoje vim como se deve.\"",
      "result": "\"Louvável\", diz o ancião, e compra um maço."
     },
     "C": {
      "text": "\"A memória do senhor é ainda mais comprida que este rolo.\"",
      "result": "\"Leviano\", o ancião franze a testa."
     }
    }
   },
   "JR2": {
    "title": "Bolinhos Novos",
    "product": {
     "name": "Espetinhos para Bolinho",
     "blurb": "Espetos compridos de bambu lascado"
    },
    "dialogue": "Ah, é você! Aquele bônus do trio é um sucesso na cidade. Inventei uma coisa nova — quer ver?",
    "choices": {
     "A": {
      "text": "\"Faz o espeto mais comprido e liga a cidade inteira!\"",
      "result": "Chiyo ri alto, e o bolinho de espeto comprido quase vira especialidade local."
     },
     "B": {
      "text": "\"Eu distribuo as amostras grátis.\"",
      "result": "As amostras somem num instante, e forma-se fila na loja de Chiyo."
     },
     "C": {
      "text": "\"Coma deste espeto e o gosto é de banquete do senhor do castelo!\"",
      "result": "\"Mentindo de novo?\", suspira Chiyo."
     }
    }
   },
   "JR3": {
    "title": "Despedida da Cidade do Castelo",
    "product": {
     "name": "Leques da Cidade do Castelo",
     "blurb": "Leques pintados com o castelo"
    },
    "dialogue": "Visitar esta cidade duas vezes — deve haver um laço entre vocês. Vamos ouvir uma lábia final à altura.",
    "choices": {
     "A": {
      "text": "\"Vou levar as boas maneiras que aprendi aqui para todas as cidades adiante.\"",
      "result": "O ancião abre um leque — \"Boa viagem\" — e o povo da cidade pede leques."
     },
     "B": {
      "text": "\"A dignidade desta cidade é o próprio senhor.\"",
      "result": "Encantado, o ancião compra um lote de leques para presentear."
     },
     "C": {
      "text": "\"Abane-se e você terá vento a favor até a próxima cidade!\"",
      "result": "\"Leviano até o fim\", suspira o ancião — mas os jovens riem."
     }
    }
   },
   "MR1": {
    "title": "O Aprendiz de Novo",
    "product": {
     "name": "Helicópteros de Bambu",
     "blurb": "Voam que é uma beleza no pátio do salão"
    },
    "dialogue": "Ei, é você! O Zelador achou aquele boneco de corda e tomou de mim...",
    "choices": {
     "A": {
      "text": "\"Então experimente um helicóptero de bambu. Se voar pro alto, ninguém tira de você!\"",
      "result": "Chinnen fica radiante e solta helicópteros com os amigos do salão."
     },
     "B": {
      "text": "\"Vamos pedir desculpas ao Zelador juntos. Depois a gente brinca.\"",
      "result": "O Zelador ri e deixa pra lá, e Chinnen ganha um helicóptero."
     },
     "C": {
      "text": "\"Parece que o seu treino progrediu, Chinnen!\"",
      "result": "\"Bajulação não diminui as minhas tarefas\", Chinnen faz bico."
     }
    }
   },
   "MR2": {
    "title": "Chá com o Zelador",
    "product": {
     "name": "Bancha do Portão do Salão",
     "blurb": "Chá torrado e perfumado"
    },
    "dialogue": "Ah, você voltou. Os laços são coisas curiosas. Fique e tome um chá.",
    "choices": {
     "A": {
      "text": "\"Antes do chá, deixa eu limpar o salão principal.\"",
      "result": "Impressionado, o Zelador compra chá aos montes e serve aos visitantes."
     },
     "B": {
      "text": "\"Da última vez eu estava com pressa. Hoje quero ouvir suas histórias.\"",
      "result": "O Zelador fala longamente e, na saída, recomenda o chá."
     },
     "C": {
      "text": "\"Beba este chá e você alcança a sabedoria suprema!\"",
      "result": "\"Sabedoria não vem do chá\", sorri o Zelador, em silêncio."
     }
    }
   },
   "MR3": {
    "title": "Despedida na Noite da Feira",
    "product": {
     "name": "Sininhos com Papel de Desejo",
     "blurb": "Escreva um desejo e pendure"
    },
    "dialogue": "Moço, já vai embora? Então faz a maior lábia da feira inteira!",
    "choices": {
     "A": {
      "text": "\"Escreva um desejo neste sininho e eu volto para a feira do ano que vem!\"",
      "result": "Chinnen escreve o primeiro desejo, e o povo da feira compra sininhos um atrás do outro."
     },
     "B": {
      "text": "\"Toda vez que o sininho tocar, lembrem da minha lábia e riam!\"",
      "result": "Chinnen acena, rindo entre lágrimas, enquanto sininhos tocam pela vila."
     },
     "C": {
      "text": "\"Vou ajudar a arrumar a feira antes de ir.\"",
      "result": "Quando termina, o Zelador e Chinnen o acompanham até o portão do salão."
     }
    }
   },
   "AR1": {
    "title": "Resultado da Prova",
    "product": {
     "name": "Esquadros",
     "blurb": "Indispensáveis na aula de desenho técnico"
    },
    "dialogue": "Ah, é você! Passei naquela prova, afinal. Queria te contar!",
    "choices": {
     "A": {
      "text": "\"É porque você se esforçou. Parabéns.\"",
      "result": "Corado, Manabu compra um esquadro para a próxima aula."
     },
     "B": {
      "text": "\"Um esquadro para comemorar — que sua vida não tenha cantos afiados!\"",
      "result": "\"Mas ele é só canto!\", ri Manabu, e compra alguns para os amigos."
     },
     "C": {
      "text": "\"O estudante mais inteligente de Aobadai!\"",
      "result": "\"Bajulação não abre a minha carteira\", diz Manabu, como sempre."
     }
    }
   },
   "AR2": {
    "title": "Por Conta da Casa",
    "product": {
     "name": "Moedores de Café",
     "blurb": "Moedores de grãos a manivela"
    },
    "dialogue": "Ora, você voltou. Meus fregueses andam imitando a sua lábia. O café é por minha conta.",
    "choices": {
     "A": {
      "text": "\"Voltei pelo seu café, mestre.\"",
      "result": "Todo animado, o mestre compra um moedor para o café."
     },
     "B": {
      "text": "\"Se estão me imitando, eu cobro os direitos autorais em café.\"",
      "result": "\"Muito elegante\", ri o mestre, recomendando os moedores aos fregueses."
     },
     "C": {
      "text": "\"Moa com isto e qualquer grão vira Blue Mountain!\"",
      "result": "\"Que cafona\", suspira o mestre."
     }
    }
   },
   "AR3": {
    "title": "Festa de Despedida no Morro",
    "product": {
     "name": "Cordas de Violão",
     "blurb": "Para as canções dos estudantes"
    },
    "dialogue": "Os curiosos (estudantes): \"Você veio duas vezes, então vamos te despedir com uma canção. Uma última lábia?\"",
    "choices": {
     "A": {
      "text": "\"Se vão me despedir cantando, que minhas vendas subam como uma canção!\"",
      "result": "Os estudantes cantam em coro, e as cordas vendem uma atrás da outra."
     },
     "B": {
      "text": "\"Vocês riem até sem dinheiro — foram vocês que mais me deram ânimo.\"",
      "result": "Os estudantes, meio sem graça, juntam moedas para comprar cordas."
     },
     "C": {
      "text": "\"Encorde com estas e amanhã você é uma estrela!\"",
      "result": "Os estudantes cantam a noite toda, e chovem reclamações das repúblicas."
     }
    }
   },
   "WR1": {
    "title": "Rosto Conhecido na Feira",
    "product": {
     "name": "Hashis Laqueados",
     "blurb": "Feitos à mão por artesãos da terra da neve"
    },
    "dialogue": "Ora, você voltou! Neste frio? Você é esquisito. Guardei um lugar bom pra você hoje.",
    "choices": {
     "A": {
      "text": "\"Obrigado pelo lugar. Hoje, preço honesto.\"",
      "result": "\"Assim é que se fala\", ri Fumi, recomendando os hashis aos outros feirantes."
     },
     "B": {
      "text": "\"Hashi vem em par — você e eu, uma dupla de vendedores hoje!\"",
      "result": "Fumi cai na gargalhada, e as brincadeiras dos dois atraem uma multidão."
     },
     "C": {
      "text": "\"Cruzei estradas nevadas só para ver a senhora!\"",
      "result": "\"Essa sua boca continua quentinha, hein\", ri Fumi."
     }
    }
   },
   "WR2": {
    "title": "A Notícia de Fuyukichi",
    "product": {
     "name": "Coelhinhos de Neve",
     "blurb": "Coelhinhos brancos de cerâmica"
    },
    "dialogue": "Ei! Minha família adorou os presentes da última vez. Agora é aniversário da minha irmãzinha...",
    "choices": {
     "A": {
      "text": "\"Vamos pensar juntos no que ela gosta.\"",
      "result": "Fuyukichi escolhe um coelhinho de neve e se curva: \"Graças a você.\""
     },
     "B": {
      "text": "\"Com um irmão mais velho tão bondoso, sua irmã tem sorte.\"",
      "result": "Fuyukichi fica vermelho como um pimentão e compra dois coelhinhos."
     },
     "C": {
      "text": "\"Um coelho de neve que nunca derrete!\"",
      "result": "\"Bom, é de cerâmica, então...\" Fuyukichi inclina a cabeça."
     }
    }
   },
   "WR3": {
    "title": "Despedida Numa Manhã de Neve",
    "product": {
     "name": "Cachecóis da Feira",
     "blurb": "Tricotados à mão pelas feirantes"
    },
    "dialogue": "Você veio duas vezes, então a feira inteira vai vender com você hoje. Manda uma lábia!",
    "choices": {
     "A": {
      "text": "\"Enrole este cachecol e a gentileza da terra da neve nunca mais sai do seu pescoço!\"",
      "result": "A feira inteira se enche de risadas, e os cachecóis esgotam num instante."
     },
     "B": {
      "text": "\"Estes foram tricotados à mão pelas feirantes. Eu garanto o calor.\"",
      "result": "Fumi e as outras estufam o peito de orgulho, e os fregueses correm para comprar."
     },
     "C": {
      "text": "\"As mulheres de Yukimi são as mais trabalhadoras do Japão!\"",
      "result": "\"Conversa doce até o fim\", ri Fumi — as vendas ficam só mais ou menos."
     }
    }
   },
   "KR1": {
    "title": "A Queda de Braço de Iwao",
    "product": {
     "name": "Fortalecedores de Mão",
     "blurb": "Para mineiros que adoram mostrar força"
    },
    "dialogue": "Ei, é você de novo, garoto! Desta vez, queda de braço. Se eu perder, compro tudo!",
    "choices": {
     "A": {
      "text": "\"Topo! Meu braço é ainda mais forte que a minha boca!\"",
      "result": "Ele perde num piscar de olhos, mas Iwao ri e compra tudo: \"Pago por essa coragem.\""
     },
     "B": {
      "text": "\"Antes da queda de braço, deixa eu ajudar a carregar as ferramentas da mina.\"",
      "result": "Vendo-o encharcado de suor, Iwao ri: \"A disputa pode esperar.\""
     },
     "C": {
      "text": "\"Queda de braço é só um aperto de mão — então já somos amigos.\"",
      "result": "\"Fala direito — não entendi nada!\", Iwao fecha a cara."
     }
    }
   },
   "KR2": {
    "title": "As Crianças da Vila",
    "product": {
     "name": "Gizes de Cera",
     "blurb": "Para as crianças da vila dos mineiros"
    },
    "dialogue": "Voltou, é? As crianças não param de perguntar: \"Aquele moço já chegou?\"",
    "choices": {
     "A": {
      "text": "\"Vamos desenhar no muro da vila junto com as crianças.\"",
      "result": "Vendo o muro coberto de desenhos, Tome se emociona: \"Você é um bom menino.\""
     },
     "B": {
      "text": "\"Estes gizes são baratos, mas faço um preço para cada criança ganhar uma caixa.\"",
      "result": "\"Você entende das coisas\", diz Tome, encomendando para a vila inteira."
     },
     "C": {
      "text": "\"Senhora, a senhora é a melhor mãe do Japão!\"",
      "result": "\"Guarda isso para os homens em dia de pagamento\", Tome ri e deixa pra lá."
     }
    }
   },
   "KR3": {
    "title": "Despedida da Mina",
    "product": {
     "name": "Lampiões de Segurança",
     "blurb": "O amuleto da sorte do mineiro"
    },
    "dialogue": "Você veio duas vezes, garoto, então a mina inteira vai se despedir de você. Uma lábia grandona para fechar!",
    "choices": {
     "A": {
      "text": "\"Acendam este lampião e a sorte da montanha vai proteger cada um de vocês!\"",
      "result": "Os mineiros vibram, e até o último lampião é vendido."
     },
     "B": {
      "text": "\"Dividam os lampiões entre vocês. Paguem o quanto acharem justo.\"",
      "result": "Iwao passa o braço no ombro dele: \"Agora você é um de nós.\""
     },
     "C": {
      "text": "\"Mesmo com lampião, por favor, não se esforcem demais.\"",
      "result": "Iwao assente em silêncio e compra lampiões para a turma inteira."
     }
    }
   },
   "NR1": {
    "title": "Boatos da Ilha",
    "product": {
     "name": "Artesanato de Casco de Tartaruga",
     "blurb": "Amuletos da sorte feitos por artesãos da ilha"
    },
    "dialogue": "Ora, ora, é você! A sua história já é o assunto da ilha.",
    "choices": {
     "A": {
      "text": "\"Se eu sou o assunto da ilha, hoje vim vender a continuação.\"",
      "result": "A Vovó Kame cai na gargalhada e reúne os moradores."
     },
     "B": {
      "text": "\"Vovó, deixa eu ajudar na sua roça hoje.\"",
      "result": "De volta da roça, a vovó distribui os amuletos para os amigos da ilha."
     },
     "C": {
      "text": "\"Segure este amuleto e você vive cem anos, que nem tartaruga!\"",
      "result": "\"Mentiu nesta ilha, amanhã todo mundo fica sabendo\", a vovó encara."
     }
    }
   },
   "NR2": {
    "title": "O Pedido do Capitão",
    "product": {
     "name": "Cartões-Postais da Ilha",
     "blurb": "Para cartas ao continente"
    },
    "dialogue": "Atravessou de novo? Na hora certa — tem muito velhinho querendo mandar carta pro continente. Dá uma mão.",
    "choices": {
     "A": {
      "text": "\"Eu escrevo para eles. Deixa eu ouvir a história de cada um.\"",
      "result": "\"Te devo uma\", diz Kaizo, colocando os postais à venda na lojinha da balsa."
     },
     "B": {
      "text": "\"Dez ienes o cartão. O selo é por minha conta.\"",
      "result": "Os idosos da ilha fazem fila, e os postais vendem um atrás do outro."
     },
     "C": {
      "text": "\"Com estes, suas cartas chegam ao continente amanhã!\"",
      "result": "\"Que conversa grande — a balsa passa duas vezes por semana\", ri Kaizo."
     }
    }
   },
   "NR3": {
    "title": "A Canção de Despedida da Ilha",
    "product": {
     "name": "Búzios",
     "blurb": "Soprados nas festas da ilha"
    },
    "dialogue": "Quem atravessa duas vezes é despedido com a canção da ilha. Diga também umas palavras antes de ir.",
    "choices": {
     "A": {
      "text": "\"Soprou o búzio, lorota perdoada! ...Só por hoje.\"",
      "result": "A vovó ri até doer a barriga, e a ilha inteira se despede dele soprando búzios."
     },
     "B": {
      "text": "\"Nunca vou esquecer meus dias nesta ilha.\"",
      "result": "Ao som da canção de despedida, Makoto se curva profundamente na balsa."
     },
     "C": {
      "text": "\"O som deste búzio chega até o outro lado do continente!\"",
      "result": "A ilha inteira sopra com toda a força, e a prefeitura do continente liga para perguntar o que está acontecendo."
     }
    }
   }
  }
 }
};
})(typeof globalThis !== "undefined" ? globalThis : window);
