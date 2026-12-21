/* 表示言語：Türkçe（tr）。画面の文言（ui）と、人物・場面・結末などの訳（data）。日本語の原文は data/*.js */
(function (root) {
  "use strict";
  (root.TankaLangs = root.TankaLangs || {})["tr"] = {
 "name": "Türkçe",
 "dir": "ltr",
 "ui": {
  "product.label": "Günün ürünü",
  "doc.title": "Tankabai! Showa Çarşısı",
  "doc.desc": "Sat, güldür, çuvalla ve gönülleri kazan. Tarayıcında oynanan, gezgin bir seyyar satıcının seçimli komedi oyunu.",
  "title.kicker": "Bir Showa Dönemi Komedisi — {town}",
  "title.main": "Tankabai!",
  "title.sub": "Showa Çarşısı",
  "title.copy": "Sat, güldür, çuvalla — ve gönülleri kazan.",
  "title.shop1": "Şekerci",
  "title.shop2": "Dango",
  "title.shop3": "Hırdavat",
  "title.shop4": "Manav",
  "title.menu": "Ana menü",
  "title.start": "Tezgâhı Aç",
  "title.howto": "Nasıl Oynanır",
  "title.records": "Kayıtlar",
  "title.note": "* Showa dönemi sokak tezgâhlarından ve içten komedilerden esinlenen özgün bir eserdir. Tüm karakterler ve sözler hayal ürünüdür.",
  "opt.music": "Müzik",
  "opt.sfx": "Ses efekti",
  "opt.motion": "Efektleri azalt",
  "legal.privacy": "Gizlilik Politikası",
  "store.playSmall": "Uygulama olarak da var",
  "store.play": "Google Play'den edinin",
  "store.howto": "Telefonunda uygulama sürümünü de oynayabilirsin: ",
  "store.howtoLink": "Android (Google Play)",
  "legal.adSettings": "Reklam ayarları",
  "url.privacy": "https://techgym.jp/privacy-policy-en/",
  "act.1": "1. Perde",
  "act.2": "2. Perde",
  "act.3": "3. Perde",
  "act.4": "4. Perde",
  "act.5": "5. Perde",
  "hud.of": " / 5 Perde",
  "hud.params": "Durum",
  "hud.sep": "·",
  "hud.momentum": "Coşku",
  "hud.momentumFull": "Dolu! Bir palavra daha olursa ortalık karışır",
  "hud.momentumAria": "Coşku {n} / 3",
  "stat.revenue": "Satış",
  "stat.customers": "Müşteri",
  "stat.customersLong": "Müşteri",
  "stat.laughter": "Kahkaha",
  "stat.humanity": "Gönül",
  "stat.trouble": "Bela",
  "money": "¥{n}",
  "people": "{n}",
  "times": "{n}",
  "mute.off": "Sessiz",
  "mute.on": "Sesi aç",
  "type.bluff": "Palavra",
  "type.wit": "Nükte",
  "type.honest": "Dürüstlük",
  "type.flatter": "Pohpoh",
  "type.help": "Yardım",
  "play.trait": "Not: {t}",
  "play.known": "Müdavim defteri — {list}",
  "play.learned": "{name} adlı müşterinin zevkini müdavim defterine yazdın.",
  "choice.knownLike": "◎ Sever",
  "choice.knownDislike": "× Sevmez",
  "records.regulars": "Müdavim Defteri",
  "records.regularsEmpty": "Henüz kimsenin zevkini bilmiyorsun. Çok iyi ya da çok kötü bir eşleşmede deftere yazılır.",
  "records.likes": "Sever",
  "stock.heading": "Açılıştan Önce Mal Al",
  "stock.headingTown": "{town}: Mal Al",
  "title.journey": "Yola Çık",
  "journey.stockHeading": "{n}. Kasaba: {town}",
  "journey.hud": "Yolculuk {n}/{total}: {town}",
  "journey.hudDetour": "Sapma: {town}",
  "journey.stockHeadingDetour": "Sapma: {town}",
  "journey.logDetour": "Sapma {town} — Satış {revenue} · Gönül {humanity} (sayılmaz)",
  "journey.townDone": "{town} faslı bitti",
  "journey.townText": "Şöhretini (Gönül {humanity}) ve bağlarını yanına alıp bir sonraki kasabaya yola düşüyorsun.",
  "journey.townTextBack": "Şöhretini (Gönül {humanity}) ve bağlarını yanına alıp {town} yoluna geri dönüyorsun. Sırası gelince buraya yine uğrayabilirsin.",
  "journey.nextTown": "Sonraki Kasaba ▶",
  "map.heading": "Yolculuktaki Kasabalar",
  "map.lead": "Yolculukta 10 kasabanın hepsine sırayla uğrarsın — hepsini bitir, büyük finale ulaş. Yarıda ana ekrana dönersen kaldığın yerden devam edersin.",
  "map.step": "Sıradaki kasaba: {town}",
  "map.progress": "Yolculuk ilerlemesi {n} / {total}",
  "map.num": "{n}.",
  "map.go": "Burada satış yap ▶",
  "map.back": "Kasabalara Dön",
  "map.done": "Bitti · Satış {revenue}",
  "map.locked": "🔒 Sırası gelince açılır",
  "map.detourDone": "Sapma bitti · Satış {revenue} (sırası gelince yine oyna)",
  "map.unlock": "📺 Reklam izle, kilidi aç (yolculukta bir kez)",
  "map.unlocked": "Kilit açıldı! Artık o kasabaya gidebilirsin.",
  "map.unlockSkipped": "Kilidi açmak için reklamı sonuna kadar izle.",
  "journey.again": "Yeniden Yola Çık",
  "journey.logLine": "{n}. {town} — Satış {revenue} · Gönül {humanity}",
  "journey.total": "Yolculuk satış toplamı: {revenue}",
  "journey.best": "(Yeni yolculuk rekoru!)",
  "journey.ending": "Yolun sonu: “{name}”",
  "records.journeys": "Yolculuk Sonları",
  "records.journeyBest": "En iyi yolculuk satışı: {revenue}",
  "records.towns": "Gezilen Kasabalar",
  "records.townBest": "En iyi satış {revenue}",
  "records.townUnseen": "Henüz gidilmedi",
  "share.journeyText": "Tankabai! Showa Çarşısı'nda 10 kasaba gezdim ve “{name}” sonuna ulaştım — unvan: “{title}”, yolculuk satışı: {revenue}.",
  "howto.journey": "<strong>Yola çık</strong>: 10 kasabanın hepsine sırayla uğra — hepsini bitir, büyük finale ulaş. Her kasabada yeniden mal al; Gönül'ünün (şöhretinin) yarısını ve bağlarını bir sonrakine taşı. Yarıda bırakırsan kaldığın yerden devam edersin. Uygulamada, yolculuk başına bir kez reklam izleyerek sırası gelmemiş bir kasabaya 3 perdelik bir sapma yapabilirsin (sonra kaldığın yere dönersin; o kasabanın sırası gelince seni hatırlayanlar yeni sahnelerle bekler). “Tezgâhı Aç”, şu an bulunduğun kasabada (yolculukta en son satış yaptığın kasabada) tek günlük bir tezgâh açar.",
  "stock.lead": "Bütçen dahilinde en fazla 3 mal seç. Her biri farklı tekliflere ya da müşterilere yarar.",
  "stock.budget": "Bütçe {budget} · Kalan {left} ({n} / {max} mal)",
  "stock.open": "Bu Mallarla Aç ▶",
  "stock.cost": "Mal maliyeti",
  "play.goods": "{names} işe yaradı!",
  "records.dislikes": "Sevmez",
  "play.choices": "Teklifini seç (1–3 tuşları da olur)",
  "play.deltas": "Bu turdaki değişim",
  "play.voice": "{name}: {text}",
  "play.like": "Tam isabet — {name} böyle teklife bayılır!",
  "play.dislike": "Ters düştü — {name} böyle tekliften hiç hoşlanmaz...",
  "play.overheat": "Üst üste fazla palavra — kendini kaptırdın! Ekstra bela.",
  "play.echo": "Eski bir karşılaşma meyvesini verdi! {text}",
  "play.tie": "Bu karşılaşma sonraki bir perdede karşına çıkabilir...",
  "play.followUpTag": "Bağ",
  "play.momentumUp": "Coştun! (Coşku {n})",
  "play.momentumBonus": "Coşku satışı artırdı +{amount}",
  "play.cashOut": "Coşkunu satışa çevirdin! +{amount}",
  "play.momentumLost": "Coşkun söndü...",
  "play.bust": "Coşkuya kapıldın — ortalık karıştı! Bela fırladı, coşkun bitti.",
  "stamp.bust": "Ortalık Karıştı!",
  "howto.stock": "<strong>Mal al</strong>: Açılıştan önce ¥3.000 bütçeyle en fazla 3 mal seç. Her biri farklı tekliflere ya da müşterilere yarar.",
  "howto.momentum": "<strong>Coşku</strong>: Kahkaha topladıkça artar (en fazla 3) ve palavra satışlarını yükseltir. Coşku doluyken palavra atarsan ortalık karışır. Dürüstlük ya da Yardım'a geçersen coşkunu satışa çevirirsin.",
  "play.customers": "Müşteri +{n}",
  "play.next": "Sonraki Perde ▶",
  "play.result": "Günün Sonucunu Gör ▶",
  "play.quit": "Tezgâhı kapatıp ana ekrana dönülsün mü?",
  "stamp.overheat": "Kaptırdın!",
  "stamp.flop": "Tam Fiyasko!",
  "stamp.hit": "Kahkaha Tufanı!",
  "stamp.uproar": "Kıyamet Koptu!",
  "stamp.ninjo": "İçimi Isıttın!",
  "stamp.sale": "Sağ Olun!",
  "result.kicker": "Ve günün alışverişinde perde iner",
  "result.new": "Yeni son keşfedildi!",
  "result.ending": "“{name}”",
  "result.honor": "Unvan: ",
  "result.best": "Yeni rekor!",
  "result.log": "Bugünkü tekliflere dön bak",
  "result.logHead": "{act}: {title}",
  "result.retry": "Yeniden Satışa Çık",
  "result.toTitle": "Ana Ekrana Dön",
  "redo.button": "📺 Reklam izle, teklifini değiştir",
  "redo.done": "Teklifini yeniden seç.",
  "redo.loading": "Reklam yükleniyor…",
  "redo.unavailable": "Reklam yüklenemedi. Biraz sonra tekrar dene.",
  "redo.skipped": "Yeniden seçmek için reklamı sonuna kadar izle.",
  "share.heading": "Sonucunu Paylaş",
  "share.native": "📤 Paylaş",
  "share.x": "𝕏 Gönder",
  "share.copy": "🔗 URL'yi kopyala",
  "share.copied": "URL kopyalandı!",
  "share.copyFail": "Kopyalanamadı. URL: {url}",
  "share.title": "Tankabai! Showa Çarşısı",
  "share.text": "Tankabai! Showa Çarşısı'nda “{name}” sonuna ulaştım — unvan: “{title}”, satış: {revenue}.",
  "share.hashtag": "Tankabai",
  "share.dialog": "Sonucunu paylaş",
  "howto.heading": "Nasıl Oynanır",
  "howto.1": "Sen gezgin seyyar satıcı <strong>Makoto Kazama</strong>'sın. Hiyori-cho Çarşısı'nda <strong>beş perde</strong> boyunca bir sokak tezgâhı işlet. (<em>Tankabai</em>, Japonya'nın eski sokak satıcılarının tatlı dilli, hızlı satış nutkudur.)",
  "howto.2": "Her perdede bir müşteri ya da bir olay çıkar. <strong>Üç tekliften</strong> birini seç<span class=\"kbd-only\"> (ya da 1–3 tuşlarına bas)</span>.",
  "howto.3": "Her teklifin bir türü var:",
  "howto.bluff": "Bol kahkaha ve satış, ama bela da artar.",
  "howto.wit": "Satış ve kahkahada iyi denge.",
  "howto.honest": "Gönül artar. Satış mütevazı.",
  "howto.flatter": "Gönül çeler — yeter ki çakmasınlar.",
  "howto.help": "Gönlü çok artırır, ama satıştan yiyebilir.",
  "howto.4": "Her müşterinin <strong>bayıldığı ve nefret ettiği teklifler</strong> var. Başta bilemezsin, ama çok iyi ya da çok kötü eşleşmeler <strong>müdavim defterine</strong> yazılır ve bir dahakine seçenekler işaretlenir.",
  "howto.5": "<strong>Üst üste palavra atarsan “kendini kaptırırsın”</strong> ve ekstra bela çıkar.",
  "howto.6": "Sonunda satış, kahkaha, gönül ve bela dengen <strong>sonu</strong> belirler. 5 sonun hepsini topla!",
  "howto.ok": "Anladım!",
  "records.heading": "Defter (Kayıtlar)",
  "records.plays": "Oynanan oyun",
  "records.best": "En iyi satış",
  "records.lastTitle": "Son unvan",
  "records.zukan": "Sonlar",
  "records.count": "({n} / {total})",
  "records.num": "No. {n}",
  "records.unknown": "???",
  "records.unseen": "Henüz görülmedi",
  "records.honor": "Unvan: {t}",
  "records.warning": "* Bu tarayıcıda kayıt tutulamıyor. Oyunu yine de oynayabilirsin.",
  "records.close": "Kapat",
  "sep.list": ", ",
  "sep.colon": ": ",
  "sep.slash": " / ",
  "sep.space": " "
 },
 "data": {
  "characters": {
   "makoto": {
    "name": "Makoto Kazama",
    "role": "Gezgin seyyar satıcı (sen)",
    "trait": "Dili tatlı, kalbi yumuşak; dertte olanın yanından geçip gidemez."
   },
   "toki": {
    "name": "Toki Hanamura",
    "role": "Çarşı derneği başkanı",
    "hint": "Çarşı derneğini yönetir. Eğri işe hiç tahammülü yoktur.",
    "trait": "İşte serttir ama dürüst olana yumuşar.",
    "reactions": {
     "like": "“Hıh. Bir kez olsun akıllıca konuştun.”",
     "dislike": "“Ağzın var, terbiyen yok senin!”"
    }
   },
   "genzo": {
    "name": "Genzo Ono",
    "role": "İnatçı saatçi",
    "hint": "Ömrünü zanaatına vermiş bir usta. Tatlı dillilere güvenmez.",
    "trait": "Palavra ve pohpohtan nefret eder. Dürüstlüğe ve gerçek ustalığa saygı duyar.",
    "reactions": {
     "like": "“Hm. Bu delikanlının aklı başında.”",
     "dislike": "“Ustayla dalga geçme sen!”"
    }
   },
   "koharu": {
    "name": "Koharu",
    "role": "Meraklı müşteri",
    "hint": "Her şeyi eğlenceli bulan bir müşteri.",
    "trait": "Eğlenceli olan her şeye bayılır — etrafa yaymaya daha da çok.",
    "reactions": {
     "like": "“Ahaha! Bunu herkese anlatacağım!”"
    }
   },
   "matsuko": {
    "name": "Matsuko",
    "role": "Pazarlık şampiyonu",
    "hint": "Pazarlık ustası. Boşuna cüzdan açmaz.",
    "trait": "Mahallenin en iyi pazarlıkçısı. Akıllı fırsatlara ve iltifata zaafı var.",
    "reactions": {
     "like": "“Aman, şimdi benim dilimden konuştun!”",
     "dislike": "“Tatlı dille işin içinden sıyrılmaya kalkma!”"
    }
   },
   "ginji": {
    "name": "Ginji",
    "role": "Rakip tezgâhçı",
    "hint": "Yan tezgâhtaki rakip.",
    "trait": "Rakiptir ama akıllıca bir atışmaya asla hayır demez.",
    "reactions": {
     "like": "“Heh. Fena değil, ahbap.”",
     "dislike": "“Öyle mi? O zaman ben de geri durmam!”"
    }
   },
   "kenta": {
    "name": "Kenta",
    "role": "Mahallenin çocuğu",
    "hint": "Büyüklerin bahanelerini kokusundan tanıyan bir çocuk.",
    "trait": "Keskin sorularla hileyi yakalar. Dobra cevabı sever.",
    "reactions": {
     "like": "“Hihi, abi, sen iyi adamsın!”",
     "dislike": "“Bu hile ama!”"
    }
   },
   "sayori": {
    "name": "Sayori",
    "role": "Yolunu kaybetmiş yolcu",
    "hint": "Yolunu kaybetmiş sessiz bir yolcu.",
    "trait": "Sessiz ve içten. Darda görülen iyiliği asla unutmaz.",
    "reactions": {
     "like": "“Ne kadar naziksiniz... gerçekten teşekkürler.”",
     "dislike": "“Şey... bu biraz fazla.”"
    }
   },
   "crowd": {
    "name": "Seyirciler",
    "role": "Çarşı kalabalığı",
    "hint": "Sokaktan izleyen ahali.",
    "trait": "Zekice laflara tezahürat yapar, ileri gidene laf atar.",
    "reactions": {
     "like": "“Helal!” “Ver coşkuyu, ahbap!”"
    }
   },
   "tamura": {
    "name": "Polis Tamura",
    "role": "Mahalle polisi",
    "hint": "Mahallenin devriye polisi. Kurallara sıkı bağlı.",
    "trait": "Kaçamak cevaba göz yummaz ama dürüst söze ya da iyiliğe yumuşar.",
    "reactions": {
     "like": "“Hm. Takdire şayan bir tavır.”",
     "dislike": "“Polisle alay mı ediyorsun?”"
    }
   },
   "ume": {
    "name": "Ume Nine",
    "role": "Çarşının canlı hafızası",
    "hint": "Konuşkan bir yaşlı hanım.",
    "trait": "Hikâyelerini sonuna kadar dinleyeni ve iyi bir şakayı sever. Pohpohu anında çakar.",
    "reactions": {
     "like": "“Hoho, sende bir şey var, evladım.”",
     "dislike": "“Yaşlı kadını pohpohlayarak bir şey kazanamazsın.”"
    }
   },
   "shinji": {
    "name": "Shinji",
    "role": "Vitrin gezen memur",
    "hint": "Bu müşterinin gerçekten alıp almayacağı hiç belli olmaz.",
    "trait": "Neşeli bir palavraya ya da nükteye uyar, fazla dürüstlükten sıkılır.",
    "reactions": {
     "like": "“Ha, komik adamsın. Bir tane alayım.”",
     "dislike": "“Hıh. Sıkıcı.”"
    }
   },
   "tatsu": {
    "name": "Tatsugoro",
    "role": "Balıkçı reisi",
    "hint": "Shiomi Limanı balıkçılarının reisi.",
    "trait": "Büyük, neşeli lafa ve alnının teriyle çalışana bayılır. Pohpohtan nefret eder.",
    "reactions": {
     "like": "“Ha! Sevdim seni!”",
     "dislike": "“Tatlı dillileri denize atarız.”"
    }
   },
   "minami": {
    "name": "Minami",
    "role": "Liman dalgıcı",
    "hint": "Sahildeki çocukların bayıldığı bir dalgıç.",
    "trait": "Çocukları kollar. Dobra lafı ve iyi şakayı sever, abartıdan hoşlanmaz.",
    "reactions": {
     "like": "“Heh. İyi birisin.”",
     "dislike": "“Çocuklar buna inanır. Kes şunu.”"
    }
   },
   "seikichi": {
    "name": "Seikichi",
    "role": "Genç han sahibi",
    "hint": "Yunosawa'daki eski bir hanın genç efendisi.",
    "trait": "Pohpoha zaafı var, zekice satış lafına bayılır. Fazla dürüstlük keyfini kaçırır.",
    "reactions": {
     "like": "“Oh, bu hoşuma gitti.”",
     "dislike": "“Eh, bu biraz keyif kaçırıcı.”"
    }
   },
   "shige": {
    "name": "Shigezo",
    "role": "Yaşlı kaplıca misafiri",
    "hint": "Ağrıyan belini kaplıcada dinlendirmeye gelmiş yaşlı bir bey.",
    "trait": "Dürüstlüğe ve iyiliğe yumuşar. Mucize vaatlerine inanmaz.",
    "reactions": {
     "like": "“Hm. Sana güvenilir.”",
     "dislike": "“Yaşlı adamla dalga geçme.”"
    }
   },
   "oshin": {
    "name": "Oshin",
    "role": "Çayevi hanımı",
    "hint": "Dağdaki çayevini tek başına işletir.",
    "trait": "Yolcuya iyiliği ve dürüst ticareti sever. Palavraya tahammülü yok.",
    "reactions": {
     "like": "“Yolcu olmana rağmen düşüncelisin.”",
     "dislike": "“Bu geçitte palavra atanı tengu kapar.”"
    }
   },
   "genta": {
    "name": "Genta",
    "role": "Kamyon şoförü",
    "hint": "Geçit yolunu her gün kullanan gürültücü bir şoför.",
    "trait": "Büyük lafa ve keskin şakaya bayılır. Yağcılıktan nefret eder.",
    "reactions": {
     "like": "“Ha! Sevdim seni — atla!”",
     "dislike": "“Pohpohla kamyona binilmez.”"
    }
   },
   "mido": {
    "name": "Mido Efendi",
    "role": "Eski samuray ailesinin büyüğü",
    "hint": "Kalenin eteğindeki eski bir konakta yaşayan gururlu bir yaşlı.",
    "trait": "Kibar övgüyü ve samimiyeti takdir eder. Laf cambazlığını kaba bulur.",
    "reactions": {
     "like": "“Hm. Adap bilirsin.”",
     "dislike": "“Hafif dilini tut.”"
    }
   },
   "chiyo": {
    "name": "Chiyo",
    "role": "Tatlıcının kızı",
    "hint": "Kale kasabasındaki eski tatlıcının güler yüzü.",
    "trait": "Zekice lafı ve yardım etmeyi sever. Palavrayı anında çakar.",
    "reactions": {
     "like": "“Heh, komik birisin.”",
     "dislike": "“Bu yalan, değil mi?”"
    }
   },
   "fumi": {
    "name": "Fumi",
    "role": "Sabah pazarı satıcısı",
    "hint": "Şafaktan önce pazara gelen sert bir satıcı.",
    "trait": "Dürüst ticareti ve iyi şakayı sever. Dalkavuklara asla güvenmez.",
    "reactions": {
     "like": "“İşte şimdi konuştun!”",
     "dislike": "“Hava buz gibi ama senin ağzın sıcacık.”"
    }
   },
   "fuyukichi": {
    "name": "Fuyukichi",
    "role": "Şehirden dönen genç",
    "hint": "Şehirde çalışıp yeni dönmüş iyi kalpli bir genç.",
    "trait": "Övgüye erir, yardıma hayır diyemez. Palavradan bıkmış.",
    "reactions": {
     "like": "“Heh, utandırıyorsun beni.”",
     "dislike": "“Şehirde böyle laflarla kandırılmıştım...”"
    }
   },
   "chinnen": {
    "name": "Chinnen",
    "role": "Kâhyanın çırağı",
    "hint": "Eski köşkteki kâhyanın yaramaz genç çırağı.",
    "trait": "Komik hikâyelere ve büyük palavralara bayılır. Pohpohun çıraklığa engel olduğunu söyler.",
    "reactions": {
     "like": "“Vay, harika! Kâhyaya söyleme ama.”",
     "dislike": "“Pohpohlasan da angaryam kısalmaz.”"
    }
   },
   "kakunen": {
    "name": "Kâhya Kakunen",
    "role": "Komyo Köşkü'nün kâhyası",
    "hint": "Panayır kasabasını kollayan yumuşak huylu bir kâhya.",
    "trait": "İçten söze ve yardım eden ele sevinir. Palavraya sessizce kaşlarını çatar.",
    "reactions": {
     "like": "“Güzel bir yürek. Bu iyilik unutulmaz.”",
     "dislike": "“İşine gelen küçük bir yalan, uzatılınca düpedüz yalan olur.”"
    }
   },
   "iwao": {
    "name": "Iwao",
    "role": "Kömür madencisi",
    "hint": "Gücüyle övünen bir madenci.",
    "trait": "Cesur lafı ve ter dökeni sever. Kelime oyunlarına tahammülü yok.",
    "reactions": {
     "like": "“Ha! Sevdim seni, evlat!”",
     "dislike": "“Düz konuş — süslü laflarından anlamıyorum!”"
    }
   },
   "tome": {
    "name": "Tome",
    "role": "Maden lojmanlarının anası",
    "hint": "Madenci lojmanlarına göz kulak olan koca yürekli ana.",
    "trait": "Çocuklara ve yaşlılara iyi davranan dürüst insanları sever. Tatlı dilden bıkmış.",
    "reactions": {
     "like": "“Sen iyi çocuksun.”",
     "dislike": "“Onu maaş günü erkeklere sakla.”"
    }
   },
   "manabu": {
    "name": "Manabu",
    "role": "Parasız öğrenci",
    "hint": "Üç kuruş harçlıkla geçinen, mantığa bayılan bir öğrenci.",
    "trait": "Sağlam argümanı ve hazırcevaplığı sever. Pohpoha bağışık.",
    "reactions": {
     "like": "“Anladım — mantıklı.”",
     "dislike": "“Pohpohla cüzdanım açılmaz. Zaten boş.”"
    }
   },
   "poem": {
    "name": "Poem'in Patronu",
    "role": "Kahvehane sahibi",
    "hint": "Öğrenci mahallesindeki Kahve Poem'in sahibi.",
    "trait": "Şık lafa ve iltifata zaafı var. Palavrayı bayağı bulur.",
    "reactions": {
     "like": "“Çok şık. Kahve benden.”",
     "dislike": "“Ne bayağı.”"
    }
   },
   "kaizo": {
    "name": "Kaizo",
    "role": "Vapur kaptanı",
    "hint": "Adayla anakarayı bağlayan vapurun kaptanı.",
    "trait": "Dobra lafı ve büyük, neşeli lafı sever. Pohpohu denize atar.",
    "reactions": {
     "like": "“Tamam, sevdim seni. Dönüş biletinden kırarım.”",
     "dislike": "“Pohpohunu dalgalar alıp götürsün.”"
    }
   },
   "kame": {
    "name": "Kame Nine",
    "role": "Adanın her şeyi bileni",
    "hint": "Ada hakkında her şeyi bilen yaşlı bir kadın.",
    "trait": "İyi insanları ve iyi şakayı sever. Her palavrayı bütün adaya yayar.",
    "reactions": {
     "like": "“Aman, ne komik şeysin sen.”",
     "dislike": "“Bu adada yalan söyle, yarın herkes bilir.”"
    }
   }
  },
  "towns": {
   "hiyori": {
    "name": "Hiyori-cho Çarşısı",
    "blurb": "Tanıdık yüzlerle dolu, eski usul bir çarşı."
   },
   "shiomi": {
    "name": "Shiomi Limanı",
    "blurb": "Balıkçıların ve dalgıçların liman kasabası. Büyük laf burada tutar."
   },
   "yunosawa": {
    "name": "Yunosawa Kaplıcaları",
    "blurb": "Buharı tüten bir kaplıca kasabası. Han misafirlerinin keseleri gevşek."
   },
   "touge": {
    "name": "Toge Çay Hanı",
    "blurb": "Dağ geçidinde, yolcuların çay molası verdiği bir menzil. Yolcu aceleci, çayevi ağırdan alır."
   },
   "joka": {
    "name": "Tsurumi Kale Kasabası",
    "blurb": "Tatlılarıyla ünlü bir kale kasabası. Geleneğe titizlenen çok."
   },
   "yukimi": {
    "name": "Yukimi Sabah Pazarı",
    "blurb": "Karlı bir kuzey kasabası. Sabah pazarı şafaktan önce kurulur."
   },
   "monzen": {
    "name": "Komyo Panayır Kasabası",
    "blurb": "Tepedeki eski köşkün etrafında kurulan panayırlarıyla ünlü, ziyaretçi dolu bir kasaba."
   },
   "kuroiwa": {
    "name": "Kuroiwa Maden Kasabası",
    "blurb": "Bir kömür madeni kasabası. Maaş günü bütün kasaba canlanır."
   },
   "aoba": {
    "name": "Aobadai Öğrenci Mahallesi",
    "blurb": "Yokuşlu bir üniversite mahallesi. Para yok ama tartışma ve kahkaha bitmez."
   },
   "nagi": {
    "name": "Nagi Adası",
    "blurb": "Vapurla gidilen, herkesin birbirini tanıdığı küçük bir ada."
   }
  },
  "goods": {
   "candy": {
    "name": "Gökkuşağı Nane Şekeri",
    "blurb": "Palavra satışı +%20"
   },
   "opener": {
    "name": "Açar Mı Açar",
    "blurb": "Nükte satışı +%25"
   },
   "cat": {
    "name": "Uğurlu Kedi Biblosu",
    "blurb": "Dürüstlük / Yardım: Gönül +4"
   },
   "driver": {
    "name": "Her İşe Tornavida",
    "blurb": "Ustaya ya da polise satış +%40"
   },
   "fan": {
    "name": "Washi Kâğıt Yelpaze",
    "blurb": "Son perdede (akşam) satış +%30"
   },
   "whistle": {
    "name": "Oyuncak Düdük",
    "blurb": "Kenta ya da Koharu ile: Kahkaha +6, Gönül +2"
   }
  },
  "endings": {
   "chaos": {
    "name": "Çarşıda Kıyamet",
    "title": "Palavra Efsanesi",
    "text": "Nutuk öyle tuttu ki kalabalık taştı, çarşı esnafı derneği de konuyu gündeme aldı. Makoto şafaktan önce tası tarağı toplayıp sessizce kasabadan sıvıştı."
   },
   "humanity": {
    "name": "İyi Kalpli Gezgin",
    "title": "Her Zaman Beklenen",
    "text": "Satış mütevazıydı ama giderken manav sebze, dangocu da paketlenmiş bir ikram uzattı. “Yine gel” — işte günün en büyük kârı buydu."
   },
   "prosperity": {
    "name": "Kazançlı Tezgâh",
    "title": "Hiyori-cho'nun Ünlü Satıcısı",
    "text": "Mallar tükendi, cüzdan şişti... ta ki dönüş yolunda dertli bir ana-çocuğa rastlayıp günün hasılatının yarısını nasılsa onlara verene dek."
   },
   "laughter": {
    "name": "Kahkaha Ustası",
    "title": "Kalabalıkların Sevgilisi",
    "text": "Satış şöyle böyleydi. Ama “O adamın nutkunu yine dinlemek istiyorum!” diyenler yüzünden ertesi sabah kalabalık çoktan bekliyordu."
   },
   "wander": {
    "name": "Yarın Başka Bir Gökyüzü",
    "title": "Gamsız Seyyar",
    "text": "Ne büyük kâr ne büyük bela. Gün batımında Makoto heybesini sırtlayıp bir sonraki kasabaya yollanır. “Hadi bakalım, yarın tezgâhı nereye kursam?”"
   }
  },
  "journeyEndings": {
   "j_grand": {
    "name": "Büyük Final",
    "title": "Nam Salmış Seyyar",
    "text": "On kasabada kâr, kahkaha ve yeni bağlar. Makoto son tezgâhı Nagi sahilinde kapatırken vapurda her kasabadan gelmiş bir deste mektup bekliyor."
   },
   "j_chaos": {
    "name": "Bela Kuşu",
    "title": "Nam Salmış Baş Belası",
    "text": "Bela, Makoto'yu kasabadan kasabaya izledi — bazı günler neredeyse kovulmakla bitti. Daha son adaya varmadan haber yayılmıştı: “O satıcı geliyor!” Yine de Makoto hafif adımlarla yürümeye devam ediyor."
   },
   "j_kind": {
    "name": "İyilik Yolu",
    "title": "Her Yerde Baş Tacı",
    "text": "Kâr mütevazıydı. Ama on kasabanın her birinde artık birisi “Yine gel” diyor. Bundan büyük servet olmaz."
   },
   "j_rich": {
    "name": "Ünlü Seyyar",
    "title": "En Çok Kazanan Gezgin",
    "text": "On kasaba, sat sat bitmedi. Ağır cüzdanına sarılan Makoto, bir sonraki yolculuğun haritasını açıyor."
   },
   "j_onward": {
    "name": "Yeni Yolculuğa Doğru",
    "title": "Rüzgârların Gezgini",
    "text": "On kasaba; ne büyük servet ne büyük bela — ama her biri küçük bir hatıra bıraktı. Makoto bugün de yeni bir yolculuğa çıkıyor."
   }
  },
  "townEndings": {
   "shiomi": {
    "chaos": {
     "name": "Shiomi Limanı'nda Kıyamet",
     "title": "Efsanevi Palavracı",
     "text": "Nutukla coşan balıkçılar iskelede koca bir şölen kurdu, Makoto da balıkçı kooperatifine çağrıldı. Şafakta ilk tekneyle sessizce sıvıştı."
    },
    "humanity": {
     "name": "Deniz Meltemindeki İyilik",
     "title": "Her Zaman Beklenen",
     "text": "Satış mütevazıydı ama giderken balıkçılar kuru balık, dalgıçlar da deniz kabuğundan kolye uzattı. Deniz meltemiyle gelen “Yine gel, olur mu?” günün en büyük kârıydı."
    },
    "prosperity": {
     "name": "Kazançlı Liman",
     "title": "Shiomi'nin Ünlü Satıcısı",
     "text": "Mallar tükendi, cüzdan şişti... ta ki iskelede ağlarını kaybetmiş genç bir balıkçıya rastlayıp hasılatın yarısını ona verene dek."
    },
    "laughter": {
     "name": "Liman Komedyeni",
     "title": "Kahkaha Ustası",
     "text": "Satış şöyle böyleydi. Ama balıkçılar akşam içkisinde o nutka güldü durdu — ertesi sabah teknelerde de."
    },
    "wander": {
     "name": "Yarın, Deniz Kokusu",
     "title": "Gamsız Seyyar",
     "text": "Ne büyük kâr ne büyük bela. Gün batımında limanda heybesini sırtlayan Makoto, deniz havasının itişiyle yola koyulur. “Hadi bakalım, yarın tezgâhı nereye kursam?”"
    }
   },
   "yunosawa": {
    "chaos": {
     "name": "Yunosawa'da Kıyamet",
     "title": "Efsanevi Palavracı",
     "text": "Nutukla kızışan kaplıca misafirleri sabaha kadar eğlendi, Makoto da han sahipleri toplantısının gündemine girdi. Buharın arkasına saklanıp sessizce sıvıştı."
    },
    "humanity": {
     "name": "Buhardaki İyilik",
     "title": "Her Zaman Beklenen",
     "text": "Satış mütevazıydı ama giderken handaki kız kaplıca çöreği, bir misafir de havlu uzattı. “Yine gelin” — işte günün en büyük kârı buydu."
    },
    "prosperity": {
     "name": "Kazançlı Kaplıca",
     "title": "Yunosawa'nın Ünlü Satıcısı",
     "text": "Mallar tükendi, cüzdan şişti... ta ki han parasını ödeyemeyen yaşlı bir çifte rastlayıp hasılatın yarısını onlara verene dek."
    },
    "laughter": {
     "name": "Buharın Komedyeni",
     "title": "Kahkaha Ustası",
     "text": "Satış şöyle böyleydi. Ama misafirler “havuzda o nutku hatırlayıp kahkahayı bastık” dedi ve ertesi gün bornozlarıyla yine geldi."
    },
    "wander": {
     "name": "Yarın, Buharın Ötesi",
     "title": "Gamsız Seyyar",
     "text": "Ne büyük kâr ne büyük bela. Güzel bir banyodan sonra Makoto heybesini sırtlayıp buharın içinde kaybolur. “Hadi bakalım, yarın tezgâhı nereye kursam?”"
    }
   },
   "touge": {
    "chaos": {
     "name": "Geçitte Kıyamet",
     "title": "Efsanevi Palavracı",
     "text": "Nutku ciddiye alan yolcular geçit yolunu birbirine kattı, Makoto da menzil karakoluna çağrıldı. Sisin içinde dağdan sessizce indi."
    },
    "humanity": {
     "name": "Geçitteki İyilik",
     "title": "Her Zaman Beklenen",
     "text": "Satış mütevazıydı ama giderken çayevi hanımı pirinç topu sardı, bir şoför de kamyonda yer ayırdı. “Geçidi yine aş bir gün” — işte günün en büyük kârı buydu."
    },
    "prosperity": {
     "name": "Kazançlı Çay Hanı",
     "title": "Geçidin Ünlü Satıcısı",
     "text": "Mallar tükendi, cüzdan şişti... ta ki geçitte bileğini burkmuş yaşlı bir seyyar kadına rastlayıp hasılatın yarısını ona verene dek."
    },
    "laughter": {
     "name": "Geçidin Komedyeni",
     "title": "Kahkaha Ustası",
     "text": "Satış şöyle böyleydi. Ama yolcular “geçidi baştan sona gülerek aştık” dedi ve hikâyeyi yanlarında taşıdı."
    },
    "wander": {
     "name": "Yarın, Geçidin Ötesi",
     "title": "Gamsız Seyyar",
     "text": "Ne büyük kâr ne büyük bela. Bir bardak çaydan sonra Makoto heybesini sırtlayıp gün batımında geçitten iner. “Hadi bakalım, yarın tezgâhı nereye kursam?”"
    }
   },
   "joka": {
    "chaos": {
     "name": "Kale Kasabasında Kıyamet",
     "title": "Efsanevi Palavracı",
     "text": "Nutuk kale kasabasının dilinden düşmedi, kale memurları denetime geldi. Makoto şafaktan önce tası tarağı toplayıp sessizce kasabadan ayrıldı."
    },
    "humanity": {
     "name": "Kale Kasabasının İyiliği",
     "title": "Her Zaman Beklenen",
     "text": "Satış mütevazıydı ama giderken tatlıcının kızı dango, Mido Efendi de veda yelpazesi verdi. “Yine buyurun” — işte günün en büyük kârı buydu."
    },
    "prosperity": {
     "name": "Kazançlı Kale Kasabası",
     "title": "Tsurumi'nin Ünlü Satıcısı",
     "text": "Mallar tükendi, cüzdan şişti... ta ki dükkânını kapatmak üzere olan yaşlı bir ustaya rastlayıp hasılatın yarısını ona verene dek."
    },
    "laughter": {
     "name": "Kale Kasabasının Komedyeni",
     "title": "Kahkaha Ustası",
     "text": "Satış şöyle böyleydi. Ama halk “bu ağırbaşlı kasabada ilk kez biri böyle güldürdü” dedi ve ertesi gün kalabalık yine toplandı."
    },
    "wander": {
     "name": "Yarın, Kale Arkamda",
     "title": "Gamsız Seyyar",
     "text": "Ne büyük kâr ne büyük bela. Gün batımındaki kaleye son bir kez bakan Makoto heybesini sırtlar. “Hadi bakalım, yarın tezgâhı nereye kursam?”"
    }
   },
   "yukimi": {
    "chaos": {
     "name": "Sabah Pazarında Kıyamet",
     "title": "Efsanevi Palavracı",
     "text": "Nutuk bütün pazarı birbirine kattı, Makoto da kar küreme komitesinin gündemine girdi. Karın ışığında tezgâhını toplayıp sessizce ayrıldı."
    },
    "humanity": {
     "name": "Kar Diyarının İyiliği",
     "title": "Her Zaman Beklenen",
     "text": "Satış mütevazıydı ama giderken pazarcı kadın turşu, Fuyukichi de elde örülmüş bir bere verdi. “Kar yağınca yine gel” — işte günün en büyük kârı buydu."
    },
    "prosperity": {
     "name": "Kazançlı Sabah Pazarı",
     "title": "Yukimi'nin Ünlü Satıcısı",
     "text": "Mallar tükendi, cüzdan şişti... ta ki çatısı karın altında çökmüş bir aileye rastlayıp hasılatın yarısını onlara verene dek."
    },
    "laughter": {
     "name": "Sabah Pazarının Komedyeni",
     "title": "Kahkaha Ustası",
     "text": "Satış şöyle böyleydi. Ama halk “onun nutku soğuğu unutturuyor” dedi ve ertesi sabah şafaktan önce yine toplandı."
    },
    "wander": {
     "name": "Yarın, Karlı Yol",
     "title": "Gamsız Seyyar",
     "text": "Ne büyük kâr ne büyük bela. Taze karda ayak izleri bırakan Makoto heybesini sırtlar. “Hadi bakalım, yarın tezgâhı nereye kursam?”"
    }
   },
   "monzen": {
    "chaos": {
     "name": "Panayır Kasabasında Kıyamet",
     "title": "Efsanevi Palavracı",
     "text": "Kalabalık eski köşkün kapısından taştı, Makoto da köşk heyetinin gündemine girdi. Şafak çanı çalmadan sessizce sıvıştı."
    },
    "humanity": {
     "name": "Panayırdaki İyilik",
     "title": "Her Zaman Beklenen",
     "text": "Satış mütevazıydı ama giderken kâhya bir uğurluk verdi, küçük Chinnen de gizlice bir çörek sıkıştırdı. “Yine uğra” — işte günün en büyük kârı buydu."
    },
    "prosperity": {
     "name": "Kazançlı Panayır",
     "title": "Panayırın Ünlü Satıcısı",
     "text": "Mallar tükendi, cüzdan şişti... ta ki eli boş bir ana-çocuğun panayırı uzaktan izlediğini görüp hasılatın yarısını onlara verene dek."
    },
    "laughter": {
     "name": "Panayır Komedyeni",
     "title": "Kahkaha Ustası",
     "text": "Satış şöyle böyleydi. Ama “panayırdan çok onun nutku için” gelen o kadar çoktu ki kâhya bile hafifçe gülümsedi."
    },
    "wander": {
     "name": "Yarın, Köşk Çanıyla",
     "title": "Gamsız Seyyar",
     "text": "Ne büyük kâr ne büyük bela. Akşam çanının sesiyle Makoto heybesini sırtlar. “Hadi bakalım, yarın tezgâhı nereye kursam?”"
    }
   },
   "kuroiwa": {
    "chaos": {
     "name": "Maden Kasabasında Kıyamet",
     "title": "Efsanevi Palavracı",
     "text": "Madenciler öyle coştu ki maaş zarflarını sokaklarda salladılar, Makoto da sendika toplantısının gündemine girdi. Gece vardiyasının kalabalığına karışıp sıvıştı."
    },
    "humanity": {
     "name": "Maden Kasabasının İyiliği",
     "title": "Her Zaman Beklenen",
     "text": "Satış mütevazıydı ama giderken Tome bir sefertası, Iwao da uğur getirsin diye cilalı bir kömür parçası verdi. “Yine gel, olur mu?” — işte günün en büyük kârı buydu."
    },
    "prosperity": {
     "name": "Maaş Günü Bolluğu",
     "title": "Kuroiwa'nın Ünlü Satıcısı",
     "text": "Mallar tükendi, cüzdan şişti... ta ki işte yaralanmış bir madencinin ailesine rastlayıp hasılatın yarısını onlara verene dek."
    },
    "laughter": {
     "name": "Maden Kasabasının Komedyeni",
     "title": "Kahkaha Ustası",
     "text": "Satış şöyle böyleydi. Ama madenciler “galeride bile gülmeyi bırakamadık” dedi ve ertesi gün vardiyadan sonra yine toplandı."
    },
    "wander": {
     "name": "Yarın, Cüruf Tepesinin Ötesi",
     "title": "Gamsız Seyyar",
     "text": "Ne büyük kâr ne büyük bela. Gün batımında parlayan cüruf tepesine bakan Makoto heybesini sırtlar. “Hadi bakalım, yarın tezgâhı nereye kursam?”"
    }
   },
   "aoba": {
    "chaos": {
     "name": "Öğrenci Mahallesinde Kıyamet",
     "title": "Efsanevi Palavracı",
     "text": "Öğrenciler nutku sabaha kadar tartıştı, Makoto da üniversitenin öğrenci işlerine çağrıldı. Şafaktan önce tezgâhını toplayıp yokuştan sessizce indi."
    },
    "humanity": {
     "name": "Öğrenci Mahallesinin İyiliği",
     "title": "Her Zaman Beklenen",
     "text": "Satış mütevazıydı ama giderken Manabu defter yaprağına yazılmış bir teşekkür şiiri, Poem'in patronu da bir paket kahve çekirdeği verdi. “Yine gel” — işte günün en büyük kârı buydu."
    },
    "prosperity": {
     "name": "Yokuşta Bolluk",
     "title": "Aobadai'nin Ünlü Satıcısı",
     "text": "Mallar tükendi, cüzdan şişti... ta ki harçlığı kesilip okul taksidini ödeyemeyen bir öğrenciye rastlayıp hasılatın yarısını ona verene dek."
    },
    "laughter": {
     "name": "Öğrenci Mahallesinin Komedyeni",
     "title": "Kahkaha Ustası",
     "text": "Satış şöyle böyleydi. Ama öğrenciler “ders çalışmaktan eğlenceli” dedi ve ertesi gün dersi asıp yine toplandı."
    },
    "wander": {
     "name": "Yarın, Yokuşun Ötesi",
     "title": "Gamsız Seyyar",
     "text": "Ne büyük kâr ne büyük bela. Arkasında öğrencilerin şarkısıyla Makoto heybesini sırtlayıp yokuştan iner. “Hadi bakalım, yarın tezgâhı nereye kursam?”"
    }
   },
   "nagi": {
    "chaos": {
     "name": "Nagi Adası'nda Kıyamet",
     "title": "Efsanevi Palavracı",
     "text": "Nutkun haberi bir gecede bütün adaya yayıldı, Makoto da ada meclisinin gündemine girdi. İlk vapura atlayıp sessizce ayrıldı."
    },
    "humanity": {
     "name": "Adanın İyiliği",
     "title": "Her Zaman Beklenen",
     "text": "Satış mütevazıydı ama giderken Kame Nine esmer şeker verdi, Kaptan Kaizo da vapurdaki en iyi yeri ayırdı. “Yine geç karşıya” — işte günün en büyük kârı buydu."
    },
    "prosperity": {
     "name": "Kazançlı Ada",
     "title": "Nagi'nin Ünlü Satıcısı",
     "text": "Mallar tükendi, cüzdan şişti... ta ki teknesi tayfunda parçalanmış bir adalı balıkçıya rastlayıp hasılatın yarısını ona verene dek."
    },
    "laughter": {
     "name": "Ada Komedyeni",
     "title": "Kahkaha Ustası",
     "text": "Satış şöyle böyleydi. Ama “bütün ada o nutkun taklidini yapıyor” dendi ve ertesi gün iskelede yine toplanıldı."
    },
    "wander": {
     "name": "Yarın, Durgun Deniz",
     "title": "Gamsız Seyyar",
     "text": "Ne büyük kâr ne büyük bela. Durgun akşam denizine bakan Makoto heybesini sırtlayıp vapura biner. “Hadi bakalım, yarın tezgâhı nereye kursam?”"
    }
   }
  },
  "events": {
   "E01": {
    "title": "Pazarlıkçı",
    "product": {
     "name": "Gökkuşağı Nane Şekeri",
     "blurb": "Emdikçe renk değiştirir — Hiyori-cho'nun meşhuru"
    },
    "dialogue": "Aman, bu şekerler pek pahalı. Yarı fiyatına ver, üç paket alayım.",
    "choices": {
     "A": {
      "text": "“Yarı fiyat mı? Bunlar gökkuşağı şekeri! Fiyatı yarıya inerse renkler de üç buçuğa iner!”",
      "result": "Kalabalık kahkahayı basar, hanım da gülerek kesesini açar: “Üç buçuk olmaz ama!”"
     },
     "B": {
      "text": "“Yarısı olmaz. Ama üç paket alana dördüncüsü benden!”",
      "result": "“Aa, işini biliyorsun,” der ve dördünü birden alır."
     },
     "C": {
      "text": "“Sizin gibi keskin bir göze karşı şansım yok. Size özel yüzde yirmi indirim.”",
      "result": "“Keskin göz mü dedin? Ohoho!” Keyfi yerine geldi."
     }
    }
   },
   "E02": {
    "title": "Göster Bakalım!",
    "product": {
     "name": "Açar Mı Açar",
     "blurb": "Kavanoz kapağı, konserve ve dahası — tek aletle"
    },
    "dialogue": "Hey, hey, o gerçekten her şeyi açıyor mu? Hemen göster!",
    "choices": {
     "A": {
      "text": "“Çocuk oyuncağı! Kavanoz kapağı, ambar kapısı, hatta kilitli bir genç kız kalbi — tık, hepsi açılır!”",
      "result": "“Kalpler bile mi?!” Koharu'nun çığlığı sokağın öbür ucundan seyirci toplar."
     },
     "B": {
      "text": "“Görmek inanmaktır. Hanımefendi, şu inatçı gazoz şişesini verir misiniz?”",
      "result": "Kapak fıss diye açılır, ufak bir alkış kopar."
     },
     "C": {
      "text": "“Doğrusu mu? Aslında sadece kavanoz ve konserve açıyor...”",
      "result": "“Ööf, o kadar mı?” der — ama yine de bir tane alır."
     }
    }
   },
   "E03": {
    "title": "Kırıldı!",
    "product": {
     "name": "Yedi Katlı Şemsiye",
     "blurb": "Avuç içi kadar katlanan yeni icat"
    },
    "dialogue": "Gösterinin ortasında kötü bir ÇAT sesi. “Hey, kırıldı! Böyle hurda mı satıyorsun?”",
    "choices": {
     "A": {
      "text": "“Ne ayıp! Numune kırıldı. İçiniz rahat etmezse bir tane bedava alın.”",
      "result": "Öyle temiz bir özür ki birkaç kişi yine de satın alır."
     },
     "B": {
      "text": "“İşte: ‘Eğilir ama ruhu asla kırılmaz!’ ...Tamam, kırıldı. Burada gülüyorsunuz!”",
      "result": "Bir an sessizlik — sonra bütün kalabalık kahkahaya boğulur."
     },
     "C": {
      "text": "“Kırılmadı, dönüştü! Karşınızda — ikinci formu!”",
      "result": "“İkinci form!” Dedikodu öyle yayılır ki kalabalık bütün sokağı tıkar."
     }
    }
   },
   "E04": {
    "title": "Rakip",
    "product": {
     "name": "Pıt Pıt Omuz Tokmağı",
     "blurb": "Vurdukça omuzlar hafifler"
    },
    "dialogue": "Heh heh. Kusura bakma, ahbap. Bugün bütün müşteriler benim tezgâha gelecek.",
    "choices": {
     "A": {
      "text": "“Buyurun buyurun! Onun malı omzunuzu tıklatır — benimki kaderin kapısını!”",
      "result": "Kalabalık size döner, Ginji ekşi suratla kollarını kavuşturur."
     },
     "B": {
      "text": "“Ginji, ne dersin? Birlikte bir ikili gösteri yapalım.”",
      "result": "Doğaçlama gösteri bomba gibi patlar. İki tezgâh da kalabalık toplar."
     },
     "C": {
      "text": "“Müşteri kapmaca yok artık. Herkesi kime uygunsa o tezgâha yollarım.”",
      "result": "Ginji gözlerini kırpıştırır, sonra mahcup sırıtır: “Tuhaf adamsın.”"
     }
    }
   },
   "E05": {
    "title": "Çocuğun Sorusu",
    "product": {
     "name": "Uğurlu Kedi Biblosu",
     "blurb": "Şans getirir... belki"
    },
    "dialogue": "Abi, bu kedi gerçekten şans getiriyor mu? Geçen yıl alan adam piyangoyu kaybetti.",
    "choices": {
     "A": {
      "text": "“Kediyi ters tutmuş! Sağ pati para, sol pati dost, iki pati havada... teslim oldum demek!”",
      "result": "Kalabalık gülmekten kırılır ama Kenta surat asar: “Bu hile.”"
     },
     "B": {
      "text": "“Şans kediden gelmez — onu sen getirirsin. Bu ufaklık sadece sana tezahürat yapar.”",
      "result": "“O zaman benim için tezahürat yapsın,” der Kenta ve harçlığıyla bir tane alır."
     },
     "C": {
      "text": "“Zeki çocuk! Bugün al, dene. Şans gelirse bana ödersin.”",
      "result": "Kenta havalara uçar. Akşam annesi gelip borcu güzelce öder."
     }
    }
   },
   "E06": {
    "title": "İnatçı Usta",
    "product": {
     "name": "Ustaya Dayanıklı Tornavida",
     "blurb": "Büyük küçük her vidaya yedek uç"
    },
    "dialogue": "Nutku bırak. Gerçek mi değil mi görelim — şu eski duvar saatinde.",
    "choices": {
     "A": {
      "text": "“En iyisi elle sınamak. Buyurun, istediğiniz kadar deneyin.”",
      "result": "Genzo saatin vidalarını sessizce çevirir ve tek kelime eder: “...Fena değil.”"
     },
     "B": {
      "text": "“Bunu tutan acemi bile bir gecede usta olur!”",
      "result": "“Ustalarla dalga geçme!” Genzo'nun gürlemesi bütün sokakta yankılanır."
     },
     "C": {
      "text": "“Sizin gibi ellerde her alet şahesere dönüşür, efendim.”",
      "result": "Genzo burnundan solur. “Pohpoha ihtiyacım yok demiştim.”"
     }
    }
   },
   "E07": {
    "title": "Azar",
    "dialogue": "Makoto! Bu ne gürültü? Bu çarşı senin özel sahnen değil!",
    "choices": {
     "A": {
      "text": "“Kusura bakmayın, kendimi kaptırdım. Temizliğe yardım edeyim.”",
      "result": "Toki bir süre dik dik bakar, sonra köşeyi işaret eder: “...Süpürge orada.”"
     },
     "B": {
      "text": "“Ha! Sizden azar yemek bu çarşının meşhur manzaralarından!”",
      "result": "Kalabalık güler ama Toki'nin alnındaki kırışık daha da derinleşir."
     },
     "C": {
      "text": "“Telafi olsun, bugünkü satışın bir kısmını yaz şenliğine ayırın lütfen.”",
      "result": "“...Sana kızgın kalamadığım tek huyun bu.”"
     }
    }
   },
   "E08": {
    "title": "Yolunu Kaybeden Yolcu",
    "product": {
     "name": "İyi Yolculuk Uğur Kesesi",
     "blurb": "İyi yolculuklar dileyen, elde dikilmiş bir kese"
    },
    "dialogue": "Affedersiniz, nehir kenarındaki eski köşke gitmeye çalışıyorum ama tamamen kayboldum...",
    "choices": {
     "A": {
      "text": "“Tezgâhı biraz kapatıp sizi oraya götüreyim.”",
      "result": "Sayori köşkün kapısında derin bir reverans yapar, Makoto da nedense ıslık çalarak döner."
     },
     "B": {
      "text": "“Köşk gezisi için bu uğur kesesi biçilmiş kaftan. Yol tarifini arkasına yazarım.”",
      "result": "Sayori kıkırdar ve keselerden birini alır."
     },
     "C": {
      "text": "“Bu yoldan dümdüz! Bir de İyi Yolculuk Şekerimi deneyin — biri bitince varmış olursunuz!”",
      "result": "Sayori şekerleri hemen alır... ama o yolun dümdüzü çıkmaz sokak."
     }
    }
   },
   "E09": {
    "title": "Ani Sağanak",
    "echo": "Genzo seslenir: “Benim saçağı kullan,” ve atölyesinin tentesini açar. Mallar da müşteriler de kuru kalır.",
    "product": {
     "name": "Washi Kâğıt Yelpaze",
     "blurb": "Elle basılmış yelpazeler, yaz şenlikleri için birebir"
    },
    "dialogue": "Ani bir sağanak kâğıt yelpazeleri sırılsıklam eder. Seyirciler bağırır: “Vay, bardaktan boşanıyor! Kimsede şemsiye yok!”",
    "choices": {
     "A": {
      "text": "“Mallar boş verin! Herkes tezgâhın tentesinin altına!”",
      "result": "Yağmurdan kaçıp birbirine sokulan herkes eski dost gibi hissetmeye başlar."
     },
     "B": {
      "text": "“Kusura bakmayın, mallarım ıslanırsa yandım. Önce onları toplayayım!”",
      "result": "Mallar kurtulur, yağmur dinince kalanlar da satılır — ama sırılsıklam kaçışan insanların görüntüsü biraz içine dokunur."
     },
     "C": {
      "text": "“Yelpazeyi başınıza tutun, istasyona koşun! Tanesi yüz yen!”",
      "result": "Başlarında yelpazeyle bir sıra insan, yağmurda gülerek koşar."
     }
    }
   },
   "E10": {
    "title": "Günün Son Müşterisi",
    "echo": "Kenta annesini getirir: “Bu abi çok iyi!” Annesi de fırsat bu fırsat bir tane alır.",
    "product": {
     "name": "Son Uğurlu Kedi",
     "blurb": "Bugünlük tek bir tane kaldı"
    },
    "dialogue": "Akşamüstü Kenta ile şık giyimli bir bey son uğurlu kediye aynı anda uzanır. “Ah...”",
    "choices": {
     "A": {
      "text": "“Senin, ufaklık. Harçlığın ne kadar yetiyorsa o kadar ver.”",
      "result": "Kenta kediye sarılıp koşar, bey de şapkasını çıkarır: “Asil bir hareket.”"
     },
     "B": {
      "text": "“O zaman mezat yapalım! Son uğurlu kedi en yüksek teklifi verene!”",
      "result": "Bey kalın bir deste parayla kazanır, Kenta da ağlayarak eve gider."
     },
     "C": {
      "text": "“Efendim, aynısını yarın size getiririm. Bugün sıra çocukta!”",
      "result": "İki müşteri de mutlu ayrılır. Makoto unutmamak için teslimatı avucuna mürekkeple yazar."
     }
    }
   },
   "E11": {
    "title": "Minnettar Ziyaretçiler",
    "product": {
     "name": "İyi Yolculuk Uğur Kesesi",
     "blurb": "İyi yolculuklar dileyen, elde dikilmiş bir kese"
    },
    "dialogue": "Az önce için teşekkürler. Köşkte herkese sizi anlattım, hepsi uğramak istedi...",
    "choices": {
     "A": {
      "text": "“Vay be. Ben sadece yolu gösterdim — bu kadarı fazla.”",
      "result": "Ziyaretçiler peş peşe uğur kesesi alır, tezgâh kısa sürede tamtakır kalır."
     },
     "B": {
      "text": "“Buyurun millet! Bu keseyi taşıyanın şansı on katına çıkar!”",
      "result": "İyi satar ama Makoto, Sayori'nin yüzündeki küçük, hüzünlü ifadeyi kaçırmaz."
     },
     "C": {
      "text": "“Madem bu kadar yol geldiniz — herkese bir tane, benden.”",
      "result": "“Bizim için ne çok şey yaptınız,” diyen ziyaretçiler tekrar tekrar eğilerek ayrılır."
     }
    }
   },
   "E12": {
    "title": "Çıkmaz Sokak Şikâyeti",
    "dialogue": "Makoto, az önceki genç yolcu çıkmaz sokakta mahsur kalmış! Ona ne dedin sen?",
    "choices": {
     "A": {
      "text": "“Eyvah! Hemen bulup köşke kendim götüreyim.”",
      "result": "Nefes nefese yetişen Makoto defalarca özür diler ve onu götürür. Dönüşte Toki'nin yüzü biraz yumuşamıştır."
     },
     "B": {
      "text": "“Utanıyorum. Sırf satış için düşüncesizce konuştum.”",
      "result": "“Bildiğin sürece. Bir daha sakın yapma.”"
     },
     "C": {
      "text": "“Eh, çıkmaz sokak da hayatın küçük dolambaçlarından biri...”",
      "result": "Seyirciler güler ama Toki bağırır: “Bu gülünecek bir şey değil!”"
     }
    }
   },
   "E13": {
    "title": "Ginji'den Yardım",
    "product": {
     "name": "Pıt Pıt Omuz Tokmağı",
     "blurb": "Vurdukça omuzlar hafifler"
    },
    "dialogue": "Ahbap, bende mal bitti. Müşterilerimi sana yollarım — o ikili gösteriden bir tur daha?",
    "choices": {
     "A": {
      "text": "“Bunu bekliyordum! Hiyori-cho'nun meşhur ikilisi, ikinci perde!”",
      "result": "Tam zamanlamalı gösteri kalabalık toplar, iş kapanışa kadar tıkır tıkır yürür."
     },
     "B": {
      "text": "“Çok sağ ol. Herkese Ginji'nin yolladığını söylerim.”",
      "result": "Müşteriler iki tezgâh arasında gidip gelir, Ginji güler: “Birbirimizi kollarız.”"
     },
     "C": {
      "text": "“Yolladığın her müşteri artık benim!”",
      "result": "Satış artar ama Ginji sırtını döner: “Ekmek yediğin kaba tükürüyorsun, ha.”"
     }
    }
   },
   "E14": {
    "title": "Ginji'nin İntikamı",
    "product": {
     "name": "Gökkuşağı Nane Şekeri",
     "blurb": "Emdikçe renk değiştirir — Hiyori-cho'nun meşhuru"
    },
    "dialogue": "Heh, az önce beni iyi haklamıştın. Şimdi aynı şekeri yarı fiyatına satıyorum!",
    "choices": {
     "A": {
      "text": "“Yarı fiyat şeker, yarım renk! Gerçek gökkuşağı sadece burada!”",
      "result": "Fiyat savaşı laf atışmasına döner, sokak meraklılarla dolar."
     },
     "B": {
      "text": "“Az önce için kusura bakma. Müşteri kapmacayı bıraksak?”",
      "result": "Ginji burnunu ovar. “...Anladıysan yeter,” der ve eski fiyat etiketini geri takar."
     },
     "C": {
      "text": "“Yarı fiyat şekerlerini alayım, üstüne nutkumu ekleyip iki katına satayım. Anlaştık mı?”",
      "result": "Ginji inanamayıp kahkahayı basar, intikam nasılsa ortak satışa döner."
     }
    }
   },
   "E15": {
    "title": "Devriye",
    "product": {
     "name": "Sokak Tezgâhı İzni",
     "blurb": "Usulüne uygun alındı... güya"
    },
    "dialogue": "İyi akşamlar. Devriyedeyim. Bu tezgâh usulen kayıtlı mı?",
    "choices": {
     "A": {
      "text": "“Evet, işte burada. Eksik varsa hemen tamamlarım.”",
      "result": "Polis izni kontrol eder, başını sallar — “Çok iyi” — ve bir paket şeker alır."
     },
     "B": {
      "text": "“Her şey yolunda. Bu ürün de tutulmuş omuzlarınız için yolunda, memur bey.”",
      "result": "Polis boğazını temizler ama dudak kenarları seğirir."
     },
     "C": {
      "text": "“Kayıt mı? Benim tek iznim dilimdir!”",
      "result": "“İznini göster!” Polisin gürlemesiyle seyirciler dağılır."
     }
    }
   },
   "E16": {
    "title": "Sadece Bakıyorum",
    "product": {
     "name": "Açar Mı Açar",
     "blurb": "Kavanoz kapağı, konserve ve dahası — tek aletle"
    },
    "dialogue": "Hm, ilginç görünüyor. Ama sadece bakıyorum.",
    "choices": {
     "A": {
      "text": "“Bakmak bedava! Ama bir bakan elinin kendiliğinden cüzdanı açtığını görür!”",
      "result": "“Kendiliğinden!” Shinji güler — ve gerçekten cüzdanını açar."
     },
     "B": {
      "text": "“Bakmak bedava ama dokunan daha çok anlar. Hadi, tutun bakalım.”",
      "result": "Eline aldığı anda Shinji mırıldanır: “Aa, bu güzelmiş.”"
     },
     "C": {
      "text": "“Bakana da hoş geldin. Beğenmezseniz almayın.”",
      "result": "“Tamam, almam,” der Shinji ve hiçbir şey almadan gider."
     }
    }
   },
   "E17": {
    "title": "Ume Nine'nin Eski Hikâyeleri",
    "product": {
     "name": "Washi Kâğıt Yelpaze",
     "blurb": "Elle basılmış yelpazeler, yaz şenlikleri için birebir"
    },
    "dialogue": "Bilir misin, bu sokak eskiden gece tezgâhlarıyla doluydu. O zamanlar senin gibi nice satıcı vardı...",
    "choices": {
     "A": {
      "text": "“Sahi mi? Sonra? Acele etmeyin, dinliyorum.”",
      "result": "Uzun bir sohbetten sonra Ume Nine üç yelpaze alır: “Beni dinlediğin için.”"
     },
     "B": {
      "text": "“Sizin zamanınızın satıcılarının yanında ben ancak perde arası olurum, Nine.”",
      "result": "“Ah evet, o zamanın satıcıları...” Hikâye kızışır, dinlemek için kalabalık toplanır."
     },
     "C": {
      "text": "“Nine, eminim o zamanlar kasabanın en güzel kızıydınız.”",
      "result": "“Pohpohla bir şey koparamazsın,” der — ama pek de hoşnutsuz görünmez."
     }
    }
   },
   "E18": {
    "title": "Mahalle Bülteni",
    "product": {
     "name": "Uğurlu Kedi Biblosu",
     "blurb": "Şans getirir... belki"
    },
    "dialogue": "Hey, tezgâhını mahalle bülteninde yazayım mı? Ne diyeyim?",
    "choices": {
     "A": {
      "text": "“Yaz: ‘Hiyori-cho'ya şans kuşu kondu. Bu kediyle piyango garanti!’”",
      "result": "Ertesi sabah okurlar tezgâha üşüşür: “Peki ne zaman kazanıyoruz?”"
     },
     "B": {
      "text": "“Şöyle olsun: ‘Bir pati lazım mı? Kusura bakmayın, uğurlu kedilerimiz kiralık değildir.’”",
      "result": "Okurlar bu lafa kıkırdar, epey kişi uğrar."
     },
     "C": {
      "text": "“Sadece: ‘Küçük bir sokak tezgâhı. Canınız isterse uğrayın.’ Yeter de artar.”",
      "result": "Mütevazı satır beğenilir, komşular yavaş yavaş uğramaya başlar."
     }
    }
   },
   "E19": {
    "title": "Pek Gökkuşağı Değil",
    "product": {
     "name": "Gökkuşağı Nane Şekeri",
     "blurb": "Emdikçe renk değiştirir — Hiyori-cho'nun meşhuru"
    },
    "dialogue": "Hey, sen! Aldığım şekerler sadece üç renk değiştirdi!",
    "choices": {
     "A": {
      "text": "“Kusura bakmayın — nem soldurmuş olabilir. Tazeleriyle değiştireyim.”",
      "result": "“Eh, kolay oldu,” der Matsuko, keyfi yerine gelir — ve bir paket daha alır."
     },
     "B": {
      "text": "“Kalan dört rengi gülüşünüz tamamlar, hanımefendi.”",
      "result": "“Dilli şey,” diye güler Matsuko ve fırsat bu fırsat iki paket alır."
     },
     "C": {
      "text": "“Yedi rengi göremiyorsanız kalbiniz bulanıktır!”",
      "result": "“Kimin kalbi bulanıkmış?!” Matsuko'nun sesi bütün sokakta çınlar."
     }
    }
   },
   "E20": {
    "title": "Çocuk Kuyruğu",
    "product": {
     "name": "Gökkuşağı Nane Şekeri",
     "blurb": "Emdikçe renk değiştirir — Hiyori-cho'nun meşhuru"
    },
    "dialogue": "Abi, arkadaşlarımı getirdim! Hepimiz birer şeker tadalım!",
    "choices": {
     "A": {
      "text": "“Peki, herkese birer tane — buyurun!”",
      "result": "Çocukların sevinç çığlıklarına gelen anne babalar peş peşe şeker alır."
     },
     "B": {
      "text": "“Tadımlık bilmeceyi bilene! Emdikçe renk değiştiren şeker hangisi?”",
      "result": "“Gökkuşağı Nane Şekeri!” diye bağırır çocuklar hep bir ağızdan; geçen büyükler bile durup bakar."
     },
     "C": {
      "text": "“Bundan bir tane emen yarınki sınavdan tam not alır, garanti!”",
      "result": "Çocuklar seve seve alır ama Makoto'nun içinde sonra anne babaların şikâyete geleceğine dair bir his vardır."
     }
    }
   },
   "E21": {
    "title": "Yanlış Mal",
    "product": {
     "name": "Pıt Pıt Omuz Tokmağı",
     "blurb": "Vurdukça omuzlar hafifler"
    },
    "dialogue": "Seyircilerden biri seslenir: “Ahbap, o müşteriye omuz tokmağı değil, sırt kaşağısı verdin!”",
    "choices": {
     "A": {
      "text": "“Eyvah! Peşinden koşup değiştireyim!”",
      "result": "Makoto sokağın sonunda yetişip değiştirir. Müşteri güler: “Zahmet oldu.”"
     },
     "B": {
      "text": "“Kaşağıyla omuza vurursan tokmak olur, tokmakla sırt kaşırsan kaşağı. İkisi de doğru!”",
      "result": "Hiçbir anlamı olmayan bu mantığa seyirciler kahkahayı basar."
     },
     "C": {
      "text": "“Özür dilerim. O müşteri bir dahaki gelişinde ikisini birden alır.”",
      "result": "“İşte esnaf dediğin böyle olur!” diye bağırır biri kalabalıktan."
     }
    }
   },
   "E22": {
    "title": "Genzo'nun Ricası",
    "product": {
     "name": "Ustaya Dayanıklı Tornavida",
     "blurb": "Büyük küçük her vidaya yedek uç"
    },
    "dialogue": "...Torunuma doğum gününde bir şey vermek istiyorum. Usta torununa layık bir şeyin var mı?",
    "choices": {
     "A": {
      "text": "“Doğrusu, mallarım sizin ölçünüze uyar mı bilmem. Birlikte seçelim.”",
      "result": "Her şeye birlikte bakarlar, Genzo küçük bir tornavida alır: “Bu.”"
     },
     "B": {
      "text": "“Torununuza bu aletin adının ‘Dedenin 1 Numaralı Çırağı’ olduğunu söyleyin.”",
      "result": "Genzo kahkahayı basar — “Bu iyiydi” — ve iki tane alır."
     },
     "C": {
      "text": "“Hangi aleti verseniz torununuz usta olur.”",
      "result": "“Pohpohu bırak.” Genzo kaşlarını çatıp bir şey almadan gider."
     }
    }
   },
   "E23": {
    "title": "Şenlik Hazırlığı",
    "dialogue": "Makoto, rica etmesi ayıp ama şenlik kulesini kurarken elimiz eksik. Tezgâhın ne olacak?",
    "choices": {
     "A": {
      "text": "“Kapatıp yardıma gelirim! Ağır işler bende.”",
      "result": "Terli bir öğleden sonranın ardından Toki buz gibi bir gazoz uzatır."
     },
     "B": {
      "text": "“Yardım ederim — hem de kulenin tepesinden nutuk atarım!”",
      "result": "Kuleden nutuk tutar ama iş biraz geride kalır."
     },
     "C": {
      "text": "“Siz başta olduktan sonra başka ele ne gerek var!”",
      "result": "“Her zamanki gibi laf.” Toki iç çekip başka birini aramaya gider."
     }
    }
   },
   "E24": {
    "title": "Büyük Sipariş",
    "product": {
     "name": "Washi Kâğıt Yelpaze",
     "blurb": "Elle basılmış yelpazeler, yaz şenlikleri için birebir"
    },
    "dialogue": "Mahalle derneği yaz dansı için yüz yelpaze istiyor. Toptan indirim yaparsın, değil mi?",
    "choices": {
     "A": {
      "text": "“Yüz taneye her yelpazeye derneğin adını basarım.”",
      "result": "“İşte bu incelik!” Matsuko sevinçle kaparo bırakır."
     },
     "B": {
      "text": "“Mahallenin en keskin gözüne hayır diyemem. Yüzde otuz indirim!”",
      "result": "“Anlıyorsun işi,” der Matsuko ve keyifle sipariş fişini mühürler."
     },
     "C": {
      "text": "“Neden yüzde kalasınız? İki yüz alın, seneye de hazır olun — işte şıklık!”",
      "result": "“Şımarma,” der Matsuko burun kıvırarak ve siparişi seksene düşürür."
     }
    }
   },
   "E25": {
    "title": "Kayıp Çocuk",
    "dialogue": "Akşamüstü tezgâhın önünde küçük bir kız ağlıyor. Seyirciler: “Kaybolmuş galiba. Tanıyan var mı?”",
    "choices": {
     "A": {
      "text": "“Tezgâhı boş verin — hep beraber ailesini bulalım! Artık geçti, ufaklık.”",
      "result": "Bütün sokak bir ağızdan seslenir, annesi koşarak gelip tekrar tekrar eğilir."
     },
     "B": {
      "text": "“Al, bu şekeri em. Üç kez renk değiştirene kadar annen gelmiş olur.”",
      "result": "Kız renklerin değişmesini izlerken annesi gerçekten gelir."
     },
     "C": {
      "text": "“Kayıp kızın ailesi — buyurun buraya! Gelmişken bir hatıralık da alın!”",
      "result": "Nutuk ailesini bulur ama biri laf atar: “Kayıp çocuğu reklam için kullanma!”"
     }
    }
   },
   "E26": {
    "title": "Nutuk Yarışması",
    "product": {
     "name": "Gökkuşağı Nane Şekeri",
     "blurb": "Emdikçe renk değiştirir — Hiyori-cho'nun meşhuru"
    },
    "dialogue": "Bu gece çarşının nutuk yarışması var. Gezginler de katılabilir. Girer misin?",
    "choices": {
     "A": {
      "text": "“Varım! Karşınızda bütün Japonya'nın en büyük nutku!”",
      "result": "Abartılı nutuk kalabalığı ayağa kaldırır. Kupa yok ama şekerler kapış kapış gider."
     },
     "B": {
      "text": "“Gezgin bir seyyar, Hiyori-cho'ya tek bir nutuk sunmaya geldi!”",
      "result": "Yöresel lezzetlerle örülü nutuk bol kahkaha toplar — bir de özel ödül."
     },
     "C": {
      "text": "“Bu gece seyircide oturup herkesin nutkundan bir şeyler öğreneceğim.”",
      "result": "“Ne alçakgönüllü,” diye güler Toki, yarışmacılar da tezgâhtan şeker ısmarlar."
     }
    }
   },
   "S01": {
    "title": "Bol Av Kutlaması",
    "product": {
     "name": "Uğurlu Kedi Biblosu",
     "blurb": "Şans getirir... belki"
    },
    "dialogue": "Bugün av çok bol! Hadi ahbap, kutlamaya yakışır bir nutuk at!",
    "choices": {
     "A": {
      "text": "“Balığı çağıran uğurlu kedi! Yarın ağlarınız balıktan patlayacak!”",
      "result": "Balıkçılar kahkahayı basar ve her tekneye bir uğurlu kedi alır."
     },
     "B": {
      "text": "“İşte reisimiz — denizin en yiğit adamı!”",
      "result": "“Bırak bunları. Laf da balık gibidir — önemli olan tazeliği,” diye güler geçer reis."
     },
     "C": {
      "text": "“Ağları onarmaya yardım edeyim. Nutuk bekleyebilir.”",
      "result": "Onarım bitince balıkçılar kuru balık uzatır — “Sağ ol” — ve birkaç mal da alır."
     }
    }
   },
   "S02": {
    "title": "Dalgıcın Ricası",
    "product": {
     "name": "Washi Kâğıt Yelpaze",
     "blurb": "Elle basılmış yelpazeler, yaz şenlikleri için birebir"
    },
    "dialogue": "Sahildeki çocuklar için güzel bir yaz hatırası olacak bir şeyin var mı?",
    "choices": {
     "A": {
      "text": "“Gösterişli değil ama bu yelpazeler küçük ellere tam göre.”",
      "result": "Minami her çocuğa bir yelpaze alır, sahil yelpazelerle çiçek açar."
     },
     "B": {
      "text": "“Bu şekeri denize atarsanız gökkuşağı balığına dönüşür... hayır, dönüşmez. Ama çocuklar bayılır.”",
      "result": "“Dönüşmez mi?” Minami kahkahayı basar ve koca bir paket alır."
     },
     "C": {
      "text": "“Bu düdüğü öttürün, yunuslar gelir!”",
      "result": "Çocuklar bütün gün düdük öttürür, sahil curcunaya döner."
     }
    }
   },
   "S03": {
    "title": "Fırtına Uyarısı",
    "dialogue": "Hey, öğleden sonra fırtına geliyor! İskeledeki yükü sağlama almalıyız!",
    "choices": {
     "A": {
      "text": "“Kapatıp yardıma geliyorum!”",
      "result": "Son sandık taşındığı anda yağmur başlar. Balıkçılar artık Makoto'ya başka gözle bakar."
     },
     "B": {
      "text": "“Fırtına gelmeden — fırtına gibi değil, esinti gibi fiyatlar!”",
      "result": "Son dakika alıcıları stoku bitirir ama Makoto toparlanmayı kaçırır."
     },
     "C": {
      "text": "“Kusura bakmayın, önce kendi malımı korumam lazım.”",
      "result": "Mallar kurtulur ama Makoto balıkçıların arasına bir türlü karışamaz."
     }
    }
   },
   "S04": {
    "title": "Sahilde Havai Fişek",
    "product": {
     "name": "Gökkuşağı Nane Şekeri",
     "blurb": "Emdikçe renk değiştirir — Hiyori-cho'nun meşhuru"
    },
    "dialogue": "Bu gece sahilde ufak bir havai fişek gösterisi var. Tezgâh kurar mısın?",
    "choices": {
     "A": {
      "text": "“Her fişeğin arasına ben de bir nutuk fırlatırım!”",
      "result": "Fişekle nutuk sırayla patlar, bütün sahil alkışlar, son mal da satılır."
     },
     "B": {
      "text": "“Satmak yerine çocuklara maytap dağıtalım.”",
      "result": "Makoto o minik kıvılcımlarla aydınlanan çocuk yüzlerini asla unutmayacak."
     },
     "C": {
      "text": "“Bu limandaki en büyük havai fişek mi? Benim nutkum!”",
      "result": "Ortalık öyle şenlenir ki seyir tekneleri kıyıya yığılır, balıkçılar da herkese bağırır."
     }
    }
   },
   "Y01": {
    "title": "Genç Han Efendisi",
    "product": {
     "name": "Gökkuşağı Nane Şekeri",
     "blurb": "Emdikçe renk değiştirir — Hiyori-cho'nun meşhuru"
    },
    "dialogue": "Handaki misafirlerim için eğlenceli hediyelik bir şeyin var mı? Satarsa resepsiyona koyarım.",
    "choices": {
     "A": {
      "text": "“Yunosawa'nın en güzel hanının genç efendisi beni mi seçti? Ne şeref.”",
      "result": "Genç efendi gururla kabarır ve malları resepsiyona dizer."
     },
     "B": {
      "text": "“Buharda renk değiştiren, Yunosawa'ya özel gökkuşağı şekerine ne dersiniz?”",
      "result": "“Özel” kelimesi işi görür, han misafirleri kapışır."
     },
     "C": {
      "text": "“Doğrusu, buradaki yöresel buharda çöreği hiçbir şey geçemez.”",
      "result": "“Eh, pek yardımı olmadı,” der genç efendi, hevesi kaçmış halde."
     }
    }
   },
   "Y02": {
    "title": "Kaplıca Misafirinin Sorusu",
    "product": {
     "name": "Pıt Pıt Omuz Tokmağı",
     "blurb": "Vurdukça omuzlar hafifler"
    },
    "dialogue": "Belim kötü. Biraz rahatlatacak bir şeyin var mı?",
    "choices": {
     "A": {
      "text": "“İyileştirecek bir şey yok. Ama bu omuz tokmağı biraz yardımcı olabilir.”",
      "result": "“Dürüstlüğünü sevdim,” diye gülümser Shigezo ve iki tane alır."
     },
     "B": {
      "text": "“Bu tokmakla beliniz kısa sürede yirmi yaşına döner!”",
      "result": "Shigezo kaşlarını çatar. “Kaplıcadan da mı iyi? İddialı laf,” der başını sallayarak."
     },
     "C": {
      "text": "“Çantalarınızı hana kadar taşıyayım.”",
      "result": "Handa Shigezo üç hediyelik alır: “Zahmetine karşılık.”"
     }
    }
   },
   "Y03": {
    "title": "Ayak Havuzundan Nutuk",
    "product": {
     "name": "Açar Mı Açar",
     "blurb": "Kavanoz kapağı, konserve ve dahası — tek aletle"
    },
    "dialogue": "Seyirciler: “Ahbap, ayaklarını suya sokarken bize bir nutuk at!”",
    "choices": {
     "A": {
      "text": "“Su tam kıvamında, nutkum da öyle!”",
      "result": "Ayak havuzundakiler güler ve her çıkışta bir şey alır."
     },
     "B": {
      "text": "“Bu ayak havuzuna girenin mallarımdaki uğuru ikiye katlanır!”",
      "result": "Ayak havuzu insanla dolar taşar, han da kalabalıktan şikâyet eder."
     },
     "C": {
      "text": "“Ayak havuzu dinlenmek içindir. İş bekleyebilir — bugün suyun tadını çıkarıyorum.”",
      "result": "Ilık suda sohbet ederken müşteriler kendiliğinden tezgâha doğru akmaya başlar."
     }
    }
   },
   "Y04": {
    "title": "Ziyafet Gösterisi",
    "dialogue": "Bu akşamki ziyafette sahneye çıkmanı istiyorum. Tek bir nutuk — karşılığını iyi veririm.",
    "choices": {
     "A": {
      "text": "“Diyarın en büyük nutkuyla bu ziyafet salonunu altüst ederim!”",
      "result": "Salon çılgına döner. Bir tepsi devrilir ama kimse aldırmaz."
     },
     "B": {
      "text": "“Hanınızın ziyafetine davet — gezgin bir seyyar bundan fazlasını isteyemez.”",
      "result": "Keyfi yerine gelen genç efendi cömert bir bahşiş verir."
     },
     "C": {
      "text": "“Ücret gerekmez. Handaki herkese teşekkürüm olsun.”",
      "result": "Bedava gösteriden öyle duygulanırlar ki ertesi sabah Makoto'yu uğurlamak için çalışanlar sıraya dizilir."
     }
    }
   },
   "S05": {
    "title": "Sabah Pazarında Yer Kapmaca",
    "product": {
     "name": "Gökkuşağı Nane Şekeri",
     "blurb": "Emdikçe renk değiştirir — Hiyori-cho'nun meşhuru"
    },
    "dialogue": "Seyirciler: “Sabah pazarı çoktan başladı! Nereye kuruyorsun, ahbap?”",
    "choices": {
     "A": {
      "text": "“Balıkçının hemen yanına — balıkların bile ağzı açık kalacak fiyatlarla!”",
      "result": "Balıkçı bile güler, müşteriler iki tezgâh arasında gidip gelir."
     },
     "B": {
      "text": "“En uç da olur. Kimsenin yoluna çıkmayacağım bir yere kurarım.”",
      "result": "Mütevazı seçim iyi izlenim bırakır, pazar ahalisi bakmaya uğrar."
     },
     "C": {
      "text": "“Pazarın tam ortasındaki en iyi yer benim!”",
      "result": "Yer kavgası çıkar, pazar sorumlusu Makoto'yu yanına çağırır."
     }
    }
   },
   "Y05": {
    "title": "Banyo Sonrası Hediyelikler",
    "product": {
     "name": "Washi Kâğıt Yelpaze",
     "blurb": "Elle basılmış yelpazeler, yaz şenlikleri için birebir"
    },
    "dialogue": "Seyirciler: “Banyodan sonra kuş gibiyiz. Bize eğlenceli bir şey göster!”",
    "choices": {
     "A": {
      "text": "“Banyodan yeni mi çıktınız? Bu şekeri deneyin — bir banyo daha yapmış gibi ısıtır!”",
      "result": "Pamuklu kimonolu misafirler gülerek şeker alır."
     },
     "B": {
      "text": "“Üşütmeden önce yelpazelenin... dur, o zaman daha çok üşürsünüz!”",
      "result": "Tek kişilik komedi gösterisi kaplıca misafirlerini kırar geçirir, yelpazeler satılır."
     },
     "C": {
      "text": "“Adımınıza dikkat. Hana kadar size fener tutayım.”",
      "result": "Makoto yollarını aydınlattıktan sonra ertesi sabah misafirlerin hepsi tezgâha uğrar."
     }
    }
   },
   "T01": {
    "title": "Geçitte Mola",
    "product": {
     "name": "Dağ Nanesi Şekeri",
     "blurb": "Bir tane at, yokuş bile serin gelsin"
    },
    "dialogue": "Geçidi aşan herkes bitap. Onları biraz canlandıracak bir şeyin var mı?",
    "choices": {
     "A": {
      "text": "“Önce çayları taşımaya yardım edeyim, teyze. Şeker bekleyebilir.”",
      "result": "Çaylar dağıtıldıktan sonra yolcular “o delikanlının şekerinden” ister."
     },
     "B": {
      "text": "“Nane şekeri. Yorgunluğu geçirir demem ama ferahlatır.”",
      "result": "“Ne dürüst,” diye güler Oshin ve şekerleri çayevinin rafına koyar."
     },
     "C": {
      "text": "“Bundan bir tane emen geçidin üstünden uçar!”",
      "result": "Uçamayan bir yolcu şikâyete döner, çayevi birbirine girer."
     }
    }
   },
   "T02": {
    "title": "Kamyon Kasasında",
    "product": {
     "name": "Kurmalı Radyo",
     "blurb": "Pil gerekmez — geçitte bile çalışır"
    },
    "dialogue": "Hey, geçit yolu çok sıkıcı. Bana neşeli bir şey sat!",
    "choices": {
     "A": {
      "text": "“Geçidin tepesinde bu radyo yabancı istasyonları bile çeker!”",
      "result": "Genta keyifle bir tane alır ve kamyon kasasında sonuna kadar açıp gider."
     },
     "B": {
      "text": "“Radyoyla sıkıcı dağ yolu bile komedi salonuna döner.”",
      "result": "“Komedi salonu, ha? Bayıldım!” Genta arkadaşlarına da alır."
     },
     "C": {
      "text": "“Geçidin Kralı! Şu direksiyon hâkimiyetine bakın!”",
      "result": "“Pohpohla kamyona binilmez,” der Genta omuz silkerek."
     }
    }
   },
   "T03": {
    "title": "Yağmurdan Kaçış",
    "product": {
     "name": "Yağlı Kâğıt Şemsiye",
     "blurb": "Ani sağanakta güvenilir"
    },
    "dialogue": "Eyvah, birden bardaktan boşanırcasına yağıyor! Yolcular sırılsıklam olacak!",
    "choices": {
     "A": {
      "text": "“Şemsiye parasını sonra verirsiniz. Herkes saçağın altına!”",
      "result": "Yağmur dinince yolcular peş peşe teşekkür eder, Oshin de bir çay ısmarlar."
     },
     "B": {
      "text": "“Yağmurlu geçitte kâğıt şemsiye — tablo gibi manzara.”",
      "result": "Tablo gibi görüneceklerini duyan yolcular şemsiyeleri kapışır."
     },
     "C": {
      "text": "“Bu şemsiye yıldırımı bile tutar!”",
      "result": "Tam o anda gerçek bir gök gürler, yolcular şemsiyeleri atıp kaçışır."
     }
    }
   },
   "T04": {
    "title": "Geçidin Nakliyecisi",
    "product": {
     "name": "Cep Pusulası",
     "blurb": "Geçitte kaybolsan da kuzeyi bul"
    },
    "dialogue": "Ahbap, bu gece geçitten yük taşıyorum. Son bir büyük alışverişe ne dersin?",
    "choices": {
     "A": {
      "text": "“Bu pusulayla geçidi gece de öğlen gibi aşarsın!”",
      "result": "Genta şoför arkadaşlarını toplar, bütün bir kutu alırlar."
     },
     "B": {
      "text": "“Kaybolunca kuzeye dön. Hayat da dağ yolu da böyledir.”",
      "result": "“İyi dedin!” Genta dizine vurur ve lafı yayar."
     },
     "C": {
      "text": "“Geçit gece tehlikeli. Pusulaya güvenmektense sabahı bekle.”",
      "result": "Genta homurdanarak yolu erteler, ertesi sabah teşekkür olarak iki pusula alır."
     }
    }
   },
   "T05": {
    "title": "Çayevi Seyircileri",
    "product": {
     "name": "Rüzgâr Çanı",
     "blurb": "Dağ meltemiyle güzel çınlar"
    },
    "dialogue": "Seyirciler: “Burada rüzgâr soğuk. Bizi bir güldür, ahbap!”",
    "choices": {
     "A": {
      "text": "“Geçit rüzgârıyla çınlayan çan — eve götür, bütün yaz serin kal!”",
      "result": "Kalabalık kahkahayı basar, rüzgâr çanları hediyelik olarak satılır."
     },
     "B": {
      "text": "“Geçidi hepiniz yürüyerek mi aştınız? Ne sağlam bacaklar!”",
      "result": "Övülen yolcular mahcup sırıtır ve giderken birer çan alır."
     },
     "C": {
      "text": "“Bu çan çınlayınca tengu ortaya çıkar!”",
      "result": "Çocuklar ağlamaya başlar, çayevi hanımı da azarlar."
     }
    }
   },
   "J01": {
    "title": "Büyüğün Gezintisi",
    "product": {
     "name": "Kaliteli Fırça",
     "blurb": "Yumuşacık yazan kaliteli bir fırça"
    },
    "dialogue": "Sen oradaki. Bu kasabada satış yapacaksan, adam gibi bir nutkun vardır umarım?",
    "choices": {
     "A": {
      "text": "“Sizin gibi bir ehle göstermek istediğim bir fırça, efendim.”",
      "result": "Büyük memnuniyetle başını sallar ve üç fırça alır."
     },
     "B": {
      "text": "“İyidir ama olağanüstü değil. Yazışına kefilim ama.”",
      "result": "“Dürüst. Güzel,” der büyük, dener ve bir tane alır."
     },
     "C": {
      "text": "“Bununla yazan kendiliğinden güzel yazar... yok, aslında öyle değil.”",
      "result": "“Hafiflik,” diye kaşlarını çatar büyük; sadece seyirciler kıkırdar."
     }
    }
   },
   "J02": {
    "title": "Tatlıcının Kızı",
    "product": {
     "name": "Dango Kalıbı",
     "blurb": "Kale kasabası dangosunu evde yap"
    },
    "dialogue": "Son zamanlarda dangolarımız satmıyor. İyi bir fikrin var mı?",
    "choices": {
     "A": {
      "text": "“Bir şişte üç dango. Üç kişi gelene bir şiş bedava?”",
      "result": "Chiyo sevinçle el çırpar ve yeni bir tabela asar. Teşekkür olarak bir kalıp alır."
     },
     "B": {
      "text": "“Bugün dangolarınızı benim tezgâhta da satalım.”",
      "result": "Tezgâh ve tatlıcı yan yana, ikisi de iyi satar."
     },
     "C": {
      "text": "“Bu kalıpta yapılan dangoyu bizzat bey efendi yemiş!”",
      "result": "“Bu yalan, değil mi?” Chiyo hemen çakar, dedikodu kasabaya yayılır."
     }
    }
   },
   "J03": {
    "title": "Kalede Çay Seremonisi",
    "product": {
     "name": "Çay Çırpıcısı",
     "blurb": "Çay seremonisi pratiği için"
    },
    "dialogue": "Bu gece kalede çay seremonisi var. Bakalım malların bir çay ustasının gözünden geçebilecek mi?",
    "choices": {
     "A": {
      "text": "“Geçer mi bilemem. Ama her biri el yapımı.”",
      "result": "Büyük bu hikâyeyi seremonide anlatır, çay ustaları çırpıcı aramaya gelir."
     },
     "B": {
      "text": "“Sizin gözünüzden geçen herkesin gözünden geçer, efendim.”",
      "result": "Memnun kalan büyük seremoni için hediyelik bir parti alır."
     },
     "C": {
      "text": "“Biraz köpük çırpın, sohbet de köpürsün!”",
      "result": "“Çay seremonisini hafife alma!” diye gürler büyük."
     }
    }
   },
   "J04": {
    "title": "Kale Kasabasında Gece Şenliği",
    "product": {
     "name": "Kâğıt Fenerler",
     "blurb": "Gece şenliği için el yapımı fenerler"
    },
    "dialogue": "Bu gece kale kasabasının gece şenliği. Son bir hamle için ortaklık yapalım mı?",
    "choices": {
     "A": {
      "text": "“Bir elde dango, öbüründe fener... yemeği ağzınla tutacaksın artık!”",
      "result": "Chiyo kahkahayı basar, ikilinin gösterisi şenlik kalabalığını toplar."
     },
     "B": {
      "text": "“Karanlık yollara ışık. Yaşlılara fener bedava.”",
      "result": "Aydınlanan yolda Chiyo gülümser: “İyi bir insansın.”"
     },
     "C": {
      "text": "“Bu fener bir zamanlar kalenin burcunda asılıydı!”",
      "result": "Bir kale memuru kontrole gelir, şenlik kısa bir süre birbirine girer."
     }
    }
   },
   "J05": {
    "title": "Kale Kasabası Seyircileri",
    "product": {
     "name": "Kokeşi Bebek",
     "blurb": "Yerel ustaların oyduğu sade ahşap bebekler"
    },
    "dialogue": "Seyirciler: “Kale kasabası halkının gözü keskindir. Bakalım nasıl satacaksın?”",
    "choices": {
     "A": {
      "text": "“Her kokeşi elde oyuldu. İki yüz birbirine benzemez.”",
      "result": "Kalabalık yüzleri karşılaştırır ve herkes en sevdiğini alır."
     },
     "B": {
      "text": "“Bu bebekler tıpkı size benziyor — keskin bakışlı yüzler!”",
      "result": "Kahkaha kopar — “Şu benim nineme benziyor!” — ve hızla satılır."
     },
     "C": {
      "text": "“Kale kasabasının müşterileri ne kadar zevk sahibi!”",
      "result": "“Anlıyorsun işi,” der kalabalık memnun ve satın alır."
     }
    }
   },
   "W01": {
    "title": "Şafaktan Önce Pazar",
    "product": {
     "name": "Yün Eldiven",
     "blurb": "Sabah pazarının ayazına meydan oku"
    },
    "dialogue": "Bu ayazda tezgâh mı açıyorsun? Yüreğin var. Ne satıyorsun?",
    "choices": {
     "A": {
      "text": "“Yün eldiven. Örgüsü kaba ama sıcaklığı gerçek.”",
      "result": "Fumi takar — “Doğruymuş” — ve öbür satıcılara tavsiye eder."
     },
     "B": {
      "text": "“Bunları tak, soğuk sana parmağını bile süremez!”",
      "result": "“Bu iyiydi!” Fumi güler ve lafı bütün pazara yayar."
     },
     "C": {
      "text": "“Teyzeciğim, bu soğukta bile gülüşünüz ne güzel!”",
      "result": "“Hava buz gibi ama senin ağzın sıcacık,” diye burun kıvırır Fumi."
     }
    }
   },
   "W02": {
    "title": "Memlekete Hediyeler",
    "product": {
     "name": "Küçük Hediye Keseleri",
     "blurb": "Evde bekleyen aileye armağanlar"
    },
    "dialogue": "Uzun zamandır ilk kez köyüme dönüyorum. Ailem için hediye istiyorum...",
    "choices": {
     "A": {
      "text": "“Bana aileni anlat. Her birine ayrı bir şey seçelim.”",
      "result": "Fuyukichi her yüzü düşünerek seçer ve mutlu ayrılır."
     },
     "B": {
      "text": "“Şehirde çok çalışmış bir evladın hediyesi mi? Ne alsan bayılırlar.”",
      "result": "Kızaran Fuyukichi hediye keselerini doldurur."
     },
     "C": {
      "text": "“Bu şehirde son moda! Memlekette hava atarsın!”",
      "result": "“Şehirde böyle laflarla kandırılmıştım...” diye iç çeker Fuyukichi."
     }
    }
   },
   "W03": {
    "title": "Tipili Sabah",
    "product": {
     "name": "Yün Atkılar",
     "blurb": "Karlı sabahın olmazsa olmazı"
    },
    "dialogue": "Eyvah, tipi geliyor! Pazarın malları karın altında kalacak!",
    "choices": {
     "A": {
      "text": "“Atkıları boş verin! Herkesin malını saçak altına alalım!”",
      "result": "Tipi dinince bütün pazar teşekküre gelir, atkılar da satılır."
     },
     "B": {
      "text": "“Tipili gün atkı günü! Boynunu koru, işini koru!”",
      "result": "“Dilli şey,” diye güler Fumi; donmuş müşteriler atkı ister."
     },
     "C": {
      "text": "“Bu tipide iş olmaz. Bugün kapatıyorum.”",
      "result": "“Akıllıca,” der Fumi başını sallayarak — ama satış neredeyse sıfır."
     }
    }
   },
   "W04": {
    "title": "Kar Seyri Eğlencesi",
    "product": {
     "name": "Kar Seyri Mumları",
     "blurb": "Karlı geceleri aydınlatan kalın mumlar"
    },
    "dialogue": "Bu gece köyün kar seyri eğlencesi var. Benimle gelip bir şeyler satmaz mısın?",
    "choices": {
     "A": {
      "text": "“Bu eğlence senin dönüşün şerefine. Baş konuk tavsiye ederse herkes alır.”",
      "result": "Kızaran Fuyukichi mumları tavsiye eder, köydeki her ev ışıl ışıl olur."
     },
     "B": {
      "text": "“Eğlencenin hazırlığına yardım edeyim. Satış bekleyebilir.”",
      "result": "Hazırlık bitince köylüler teşekkür olarak bütün mumları alır."
     },
     "C": {
      "text": "“Bu mum tek gecede baharı çağırır!”",
      "result": "Bahar gelmez — sadece eriyen mum kalır. Fuyukichi'nin yüzü düşer."
     }
    }
   },
   "W05": {
    "title": "Sabah Pazarı Seyircileri",
    "product": {
     "name": "Tatlı Patates Kesekâğıdı",
     "blurb": "Gazeteden daha sıcak tutar"
    },
    "dialogue": "Seyirciler: “Öyle soğuk ki cüzdanlarımız dondu. Çözsene şunları!”",
    "choices": {
     "A": {
      "text": "“Cüzdanlar donmuş mu? Közde tatlı patatesle ısıtalım!”",
      "result": "Tüten buhar kalabalık toplar, cüzdanlar gevşer."
     },
     "B": {
      "text": "“Buna sarılan kar bile tatlı patatese döner!”",
      "result": "Kar saran çocuklar ağlamaya başlar, pazar birbirine girer."
     },
     "C": {
      "text": "“Sadece ambalaj kâğıdı ama çift kat, yemek sıcak kalır.”",
      "result": "Pazarcı kadınlar “Ne kullanışlı” deyip toptan alır."
     }
    }
   },
   "M01": {
    "title": "Çırağın Ayak İşi",
    "product": {
     "name": "Kurmalı Bebek",
     "blurb": "Yayla yürüyen küçük bir bebek"
    },
    "dialogue": "Kâhya için ayak işindeyim ama... şu bebeğe şöyle bir bakabilir miyim?",
    "choices": {
     "A": {
      "text": "“Bu bebek ders ezberlenince durur. Onun da çıraklığı eksik, anlarsın.”",
      "result": "Chinnen kahkahalarla güler ve harçlığıyla arkadaşlarına bebek alır."
     },
     "B": {
      "text": "“Geceleri bu bebek büyük salonun her yanında dolaşır!”",
      "result": "Chinnen sevinçle bir tane alır — ve gece yarısı salonda kurarken azar işitir."
     },
     "C": {
      "text": "“Ne kadar çalışkan bir genç çırak!”",
      "result": "“Pohpohlasan da angaryam kısalmaz,” diye homurdanır Chinnen."
     }
    }
   },
   "M02": {
    "title": "Kâhyanın Ricası",
    "product": {
     "name": "Ahşap Boncuk Bileklik",
     "blurb": "Elde hoş duran sade boncuklar"
    },
    "dialogue": "Kapımızın önünde ticaret yapacaksan ziyaretçileri kırmamaya dikkat et.",
    "choices": {
     "A": {
      "text": "“Anlaşıldı. Fiyatları da açıkça yazarım.”",
      "result": "Kâhya gülümser ve tezgâhı ziyaretçilere tavsiye eder."
     },
     "B": {
      "text": "“Köşkün bahçesini süpürmeye yardım edeyim.”",
      "result": "Süpürme bitince kâhya köşkün dükkânı için on bileklik alır."
     },
     "C": {
      "text": "“Bu boncukları tutanın her dileği gerçekleşir!”",
      "result": "“İşine gelen küçük bir yalan, uzatılınca düpedüz yalan olur,” diye nazikçe uyarır kâhya."
     }
    }
   },
   "M03": {
    "title": "Panayırda Kayıp",
    "product": {
     "name": "Kâğıt Balonlar",
     "blurb": "Üfleyip şişirilen eski usul oyuncak"
    },
    "dialogue": "Eyvah! Panayırda küçük bir çocuk kaybolmuş! Ağlıyor, yerinden kıpırdamıyor!",
    "choices": {
     "A": {
      "text": "“Sakinleşsin diye bir balon verin. Ailesini birlikte bulalım.”",
      "result": "Ailesi gelince Chinnen gülümser: “Abi, çok havalıydın!”"
     },
     "B": {
      "text": "“Balonun peşinden git — nereye uçarsa ailen orada! ...Belki.”",
      "result": "Çocuk gülmeye başlar, sesi duyan ailesi koşa koşa gelir, seyirciler de balon alır."
     },
     "C": {
      "text": "“Bu balonu tutan asla kaybolmaz!”",
      "result": "Panayırdaki çocuklar balonlara üşüşür, her yanda yeni kayıp çocuklar peyda olur."
     }
    }
   },
   "M04": {
    "title": "Büyük Panayır Gecesi",
    "product": {
     "name": "Küçük Çıngıraklar",
     "blurb": "Uğurluklar için berrak sesli çıngıraklar"
    },
    "dialogue": "Bu gece Komyo'nun büyük panayırı. Ticaretin buna yakışır biçimde bitsin.",
    "choices": {
     "A": {
      "text": "“Bunlar sadece çıngırak. Ama her çınladıklarında bugünü hatırlarsınız.”",
      "result": "“Güzel söz,” der kâhya, ziyaretçiler de çıngırak için sıraya girer."
     },
     "B": {
      "text": "“Bu geceki satışın bir kısmını köşkün onarımına bağışlarım.”",
      "result": "Kâhya derin bir selam verir, kasaba halkı da ‘örnek esnaf’ der."
     },
     "C": {
      "text": "“Çıngırağı çalın, eski köşkün taş aslanı dönüp bakar... öyle diyorlar — kâhyaya sorun!”",
      "result": "Kâhya bile gülümsemeden edemez, avlu kahkahayla dolar."
     }
    }
   },
   "M05": {
    "title": "Köşk Kapısındaki Ziyaretçiler",
    "product": {
     "name": "Kötü Şans Kovan Kraker",
     "blurb": "Köşk gezisinden dönüşte çıtır bir kraker"
    },
    "dialogue": "Seyirciler: “Köşkü gezmeyi yeni bitirdik. Şans getirecek bir şeyin var mı?”",
    "choices": {
     "A": {
      "text": "“Şans sözü veremem ama taze pişti, çok lezzetli.”",
      "result": "Ziyaretçiler güler — “Dürüst adam!” — ve hediyelik kraker alır."
     },
     "B": {
      "text": "“Bir tane yiyen bütün yıl kötü şanstan uzak durur!”",
      "result": "Bir köşk görevlisi duyar, ziyaretçiler arasında tartışma çıkar."
     },
     "C": {
      "text": "“Kırılırsa kötü şans da kırıldı demektir!”",
      "result": "Ziyaretçiler krakerleri bile bile kırar, güler ve bir tane daha alır."
     }
    }
   },
   "K01": {
    "title": "Maaş Günü Madenciler",
    "product": {
     "name": "Küçük Sake Matarası",
     "blurb": "İş çıkışı bir yudum için"
    },
    "dialogue": "Bugün maaş günü! Evlat, neşeli bir şey çıkar ortaya!",
    "choices": {
     "A": {
      "text": "“Bu mataradan içilen sake iki kat lezzetli olur!”",
      "result": "Iwao güler, bir matara alır ve arkadaşlarıyla geri gelir."
     },
     "B": {
      "text": "“O ağır çantaları eve kadar taşıyayım.”",
      "result": "İş bitince Iwao “Sevdim seni” der ve üç matara alır."
     },
     "C": {
      "text": "“Mataranın boğazı dardır. Maaş zarfınızın ağzını da dar tutun.”",
      "result": "“Düz konuş — süslü laflarından anlamıyorum!” diye kaşlarını çatar Iwao."
     }
    }
   },
   "K02": {
    "title": "Lojman Çeşmesi Başında",
    "product": {
     "name": "Bambu Sepetler",
     "blurb": "Çamaşıra da alışverişe de"
    },
    "dialogue": "Madenci lojmanlarında satacaksan çocuklara ve yaşlılara göz kulak ol.",
    "choices": {
     "A": {
      "text": "“Bu sepetler sağlamdır. Lojman için fiyatı da ucuz tutarım.”",
      "result": "“Anlıyorsun işi,” der Tome başını sallayarak ve çeşme başındaki kadınlara tavsiye eder."
     },
     "B": {
      "text": "“Yaşlı teyzenin evine bir tane götüreyim.”",
      "result": "Döndüğünde Tome “Sen iyi çocuksun” der ve iki sepet alır."
     },
     "C": {
      "text": "“Teyzeciğim, bütün lojmanın en güzeli sizsiniz!”",
      "result": "“Onu maaş günü erkeklere sakla,” diye güler geçer Tome."
     }
    }
   },
   "K03": {
    "title": "Maden Alarmı",
    "product": {
     "name": "El Fenerleri",
     "blurb": "Karanlık galerilerde iç rahatlığı"
    },
    "dialogue": "Maden çanı çalıyor! Elektrik kesildi — galerideki adamlar çıkamıyor!",
    "choices": {
     "A": {
      "text": "“Bütün fenerleri alın! Para yok!”",
      "result": "Madenciler sağ salim çıkınca Iwao kolunu omzuna atar: “Sana borçluyum.”"
     },
     "B": {
      "text": "“Bu fener dağın öbür yüzünü bile aydınlatır!”",
      "result": "Madenciler palavraya bağırır, maden girişi birbirine girer."
     },
     "C": {
      "text": "“Elimdeki bu kadar. Kalanını mumla tamamlarız.”",
      "result": "“Çok işe yarar,” der Iwao, fenerleri alıp dağıtır."
     }
    }
   },
   "K04": {
    "title": "Madenin Yaz Dansı",
    "product": {
     "name": "El Havluları",
     "blurb": "Yaz dansında ter silmek için"
    },
    "dialogue": "Bu gece madenin yaz dansı. Bitirirken bütün kasabayı mutlu et.",
    "choices": {
     "A": {
      "text": "“Dans kulesini kurmaya yardım ederim!”",
      "result": "Kule kurulunca Tome bütün havluları alır: “Hadi, şimdi sen de dans et.”"
     },
     "B": {
      "text": "“Bu havluları çalışkan madencilerin teri için getirdim.”",
      "result": "Etkilenen Tome lafı yayar, dans halkasında havlular dalgalanır."
     },
     "C": {
      "text": "“Bu havluyu sallayan daha iyi dans eder!”",
      "result": "Biri fazla hızlı sallayıp halkanın dışına uçar, dans karmakarışık olur."
     }
    }
   },
   "K05": {
    "title": "Maden Kasabası Seyircileri",
    "product": {
     "name": "Kendama",
     "blurb": "Madenci çocuklarının gözdesi"
    },
    "dialogue": "Seyirciler: “Vardiyadan sonra bittik. Eğlenceli bir şeyin var mı?”",
    "choices": {
     "A": {
      "text": "“Bu kendamada ustalaşan maden taşını tek darbede yarar!”",
      "result": "Madenciler meydan okumayı ciddiye alır, kendamalar kapış kapış gider."
     },
     "B": {
      "text": "“Kendama topla kupayı buluşturur — tam oturtursan evliliğin de mutlu olur!”",
      "result": "Kadınlar kıkırdar ve kocalarına birer tane aldırır."
     },
     "C": {
      "text": "“Çocuklara nasıl oynandığını öğreteyim.”",
      "result": "Çocuklar bağımlı olur, anne babaları da teşekkür olarak kendama alır."
     }
    }
   },
   "A01": {
    "title": "Pazarlıkçı Öğrenci",
    "product": {
     "name": "Bir Deste Kurşun Kalem",
     "blurb": "Sınavdan önce şart"
    },
    "dialogue": "Mantıken düşünürsek, bu kalemler için bu fiyat fazla değil mi?",
    "choices": {
     "A": {
      "text": "“Mantıken, bunlarla yazılan her cevap doğrudur... değil mi acaba?”",
      "result": "Manabu güler — “Anlıyorum” — ve sınav öncesi arkadaşlarına da alır."
     },
     "B": {
      "text": "“Ucuz değil. Ama ucu gerçekten kolay kırılmaz.”",
      "result": "Manabu birini dener — “Mantıklı” — ve bir deste alır."
     },
     "C": {
      "text": "“Üniversiteli! Ne kadar zeki!”",
      "result": "“Pohpohla cüzdanım açılmaz. Zaten boş,” der Manabu omuz silkerek."
     }
    }
   },
   "A02": {
    "title": "Kahve Poem",
    "product": {
     "name": "Kahve Fincanları",
     "blurb": "Kahvehanedekiler gibi kalın fincanlar"
    },
    "dialogue": "Dükkânımın tam önünde mi satıyorsun? İzin veririm — nutkun şıksa.",
    "choices": {
     "A": {
      "text": "“Bu fincandan sade kahve içen, hayatın ta kendisini tadar.”",
      "result": "“Çok şık,” diye güler patron ve dükkân için fincan alır."
     },
     "B": {
      "text": "“Kasabanın en şık dükkânının önünde satmak bir şeref.”",
      "result": "Pek de hoşnutsuz olmayan patron fincanları müdavimlerine tavsiye eder."
     },
     "C": {
      "text": "“Bu fincanlar Paris'teki ünlü bir kafede kullanılıyor!”",
      "result": "“Ne bayağı,” diye kaşlarını çatar patron, öğrenciler de doğru mu diye tartışmaya başlar."
     }
    }
   },
   "A03": {
    "title": "Sınavdan Önceki Gece",
    "product": {
     "name": "Üniversite Defterleri",
     "blurb": "Kolay yazılan çizgili sayfalar"
    },
    "dialogue": "Sınav yarın ve bütün notlarımı kaybettim... Ne yapacağım?",
    "choices": {
     "A": {
      "text": "“Sınıf arkadaşlarının notlarını ödünç alalım. Seninle sormaya gelirim.”",
      "result": "Arkadaşları notlarını verir, Manabu gözleri dolarak teşekkür eder."
     },
     "B": {
      "text": "“Yeni defterle yepyeni hatalar yapabilirsin!”",
      "result": "Manabu kahkahayı basar, kendini toplar ve bir defter alır."
     },
     "C": {
      "text": "“Ben defter satarım, içindekini değil. Bu gece uyuma, çalış.”",
      "result": "“Çok haklısın,” der Manabu ve beş defter alır."
     }
    }
   },
   "A04": {
    "title": "Okul Şenliği Gecesi",
    "product": {
     "name": "Mızıkalar",
     "blurb": "Öğrencilerin şarkılarına eşlik için"
    },
    "dialogue": "Bu gece okul şenliği, dükkânda konser veriyorum. Son bir şık nutuk?",
    "choices": {
     "A": {
      "text": "“Mızıka üfleyince de çekince de çalar. Hayat da öyle olsun!”",
      "result": "“Hayat dersi gibi,” diye alkışlar patron, konser izleyicileri mızıka alır."
     },
     "B": {
      "text": "“Ev sahibi siz olunca kasabadaki her öğrenci gelir.”",
      "result": "Keyfi yerinde patron tezgâhın reklamını yapar, mızıkalar iyi satar."
     },
     "C": {
      "text": "“Bu mızıkayı üfleyen herkes şarkıcı olur!”",
      "result": "Öğrenciler aynı anda üflemeye başlar, şenlik gürültüde boğulur."
     }
    }
   },
   "A05": {
    "title": "Yokuştaki Öğrenciler",
    "product": {
     "name": "İskambil Kâğıtları",
     "blurb": "Pansiyon geceleri için"
    },
    "dialogue": "Seyirciler (öğrenciler): “Paramız yok ama vaktimiz bol. Güldürürsen alırız!”",
    "choices": {
     "A": {
      "text": "“Para yok, vakit bol — iskambil vakti hazineye çevirir!”",
      "result": "Öğrenciler alkışlar — “Bu iyiydi!” — ve her pansiyon bir deste alır."
     },
     "B": {
      "text": "“Ucuz ama bir deste bir pansiyonu yıllarca oyalar.”",
      "result": "“Bu büyük kıyak,” deyip bozukluklarını birleştiren öğrenciler satın alır."
     },
     "C": {
      "text": "“Bu kâğıtlarla kazanan sınavlardan tam not alır!”",
      "result": "Bütün gece kâğıt oynayan öğrenciler sınavlardan kalır ve şikâyete gelir."
     }
    }
   },
   "N01": {
    "title": "Vapur Kaptanı",
    "product": {
     "name": "Pirinç Çapa Uğurluğu",
     "blurb": "Denizcinin şans getiren uğurluğu"
    },
    "dialogue": "Adada satış mı? Pek görülmez. Buranın ahalisi tatlı pazarlığa kanmaz.",
    "choices": {
     "A": {
      "text": "“Tatlı pazarlık yok. Ama bu çapa uğurluğu pirinçtendir, paslanmaz.”",
      "result": "“Dobra adammış,” diye güler Kaizo ve teknesi için bir tane alır."
     },
     "B": {
      "text": "“Bu çapayı asan teknesini hiçbir fırtına batıramaz!”",
      "result": "“Büyük laf!” Kaizo kahkahayı basar ve tayfasına tavsiye eder."
     },
     "C": {
      "text": "“Adanın en iyi kaptanı — ne heybet!”",
      "result": "“Pohpohunu dalgalar alıp götürsün,” diyerek eliyle savuşturur Kaizo."
     }
    }
   },
   "N02": {
    "title": "Her Şeyi Bilen Nine",
    "product": {
     "name": "Deniz Kabuğu Kolyeler",
     "blurb": "Adanın sahilinden toplanan kabuklardan"
    },
    "dialogue": "Aa, anakaradan mı geldin? Adayı mı merak ediyorsun? Önce bana sor.",
    "choices": {
     "A": {
      "text": "“Nine, şunu eve kadar taşıyayım.”",
      "result": "Eve varınca Nine bütün adaya “iyi biri geldi” diye anlatır."
     },
     "B": {
      "text": "“Adanın her şeyi bilenine sorarsanız bu kabukların nereden geldiğini öğrenirsiniz.”",
      "result": "Nine güler — “O kabuk şu ilerideki sahildendir” — ve bir kolye alır."
     },
     "C": {
      "text": "“Bu kolyeyi bir deniz kızı yaptı!”",
      "result": "“Bu adada yalan söyle, yarın herkes bilir,” diye dik dik bakar Nine."
     }
    }
   },
   "N03": {
    "title": "Vapur İptal",
    "product": {
     "name": "Olta Misinası",
     "blurb": "Adalı balıkçıların olmazsa olmazı"
    },
    "dialogue": "Kötü haber — tayfun geliyor, yarınki vapur iptal. İnsanların anakarada işi vardı...",
    "choices": {
     "A": {
      "text": "“Herkesin işini not alayım. Vapur kalkınca ben hallederim.”",
      "result": "Adalılar peş peşe teşekküre gelir, Kaizo da eğilir: “Sana borçluyum.”"
     },
     "B": {
      "text": "“Vapur yok mu? Tam balık havası! Bu misinayla bol av garanti!”",
      "result": "“Büyük laf,” diye güler Kaizo, adalı balıkçılar da misina stoklar."
     },
     "C": {
      "text": "“Tayfunda iş olmaz. Ben de vapuru beklerim.”",
      "result": "“Akıllıca,” der Kaizo başını sallayarak — ama satış neredeyse sıfır."
     }
    }
   },
   "N04": {
    "title": "Adanın Yaz Şenliği",
    "product": {
     "name": "Maytaplar",
     "blurb": "Ada gecesinde küçük ateş çiçekleri"
    },
    "dialogue": "Bu gece adanın yaz şenliği. Anakaralı biri tezgâh mı açıyor? Onlarca yıldır ilk kez.",
    "choices": {
     "A": {
      "text": "“Bu adada duydum: son kıvılcım ne kadar büyükse dileğin o kadar gerçekleşirmiş.”",
      "result": "“Onu ben az önce uydurmuştum,” diye güler Nine, bütün ada maytap alır."
     },
     "B": {
      "text": "“Adadaki her çocuğa bir maytap vereceğim.”",
      "result": "Çocukların gülüşlerini gören Nine'nin gözleri dolar: “Yine gel, olur mu?”"
     },
     "C": {
      "text": "“Bunlarda anakaradaki büyük havai fişek gösterisiyle aynı barut var!”",
      "result": "Sabaha kadar bütün ada onu “yalancı tüccar” diye tanır."
     }
    }
   },
   "N05": {
    "title": "İskeledeki Seyirciler",
    "product": {
     "name": "Ramune Gazozu",
     "blurb": "Ada sıcağı için köpüren bir şişe"
    },
    "dialogue": "Seyirciler: “Vapur beklemek çok sıkıcı. Eğlenceli bir şey yap!”",
    "choices": {
     "A": {
      "text": "“Ramune şişesinden bilyeyi çıkaran adanın ustasıdır. Meydan okuyan var mı?”",
      "result": "Bekleyen yolcular bağımlı olur, ramune şişe şişe satılır."
     },
     "B": {
      "text": "“Soğuk ramune. Vapurda sıcak olur, bir tane kapın.”",
      "result": "“Düşünceli,” diyen yolcular gemiye götürmek için şişe alır."
     },
     "C": {
      "text": "“Bu ramuneyi içen deniz tutmaz!”",
      "result": "Deniz tutmuş yolcular vapurdan geri gelir, iskele birbirine girer."
     }
    }
   },
   "SR1": {
    "title": "Yine O Adam",
    "product": {
     "name": "Bol Av Bayrağı Havlular",
     "blurb": "Liman adamının teri için"
    },
    "dialogue": "Hey, sen geçen gün şöyle bir uğrayan adamsın! Bu sefer adam gibi kalıyorsun, değil mi?",
    "choices": {
     "A": {
      "text": "“Bu sefer limanı uçtan uca nutkumla dolduracağım!”",
      "result": "“Büyük laf!” diye gürler Tatsugoro ve bütün tayfasıyla geri gelir."
     },
     "B": {
      "text": "“Geçen seferin teşekkürü olarak sabah avına yardım edeyim.”",
      "result": "Boşaltma bitince balıkçılar havlu alır: “Ne vefalı adam.”"
     },
     "C": {
      "text": "“Sırf sizi görmek için geri geldim, reis!”",
      "result": "“Geçen sefer söyledim — pohpoh yok,” diye sırıtır Tatsugoro."
     }
    }
   },
   "SR2": {
    "title": "Sahil Çocuklarının Ricası",
    "product": {
     "name": "Mürekkepbalığı Uçurtmaları",
     "blurb": "Deniz melteminde yükseklere uçan uçurtmalar"
    },
    "dialogue": "Yine sen! Sahildeki çocuklar dönersen seninle uçurtma yapmak istediklerini söyledi.",
    "choices": {
     "A": {
      "text": "“Tamam, birlikte herkese bir tane yapalım.”",
      "result": "Uçurtmalar sahilin gökyüzünü doldurur, Minami gülümser: “Sözünü tuttun.”"
     },
     "B": {
      "text": "“İpi kopan uçurtma özgürdür — tıpkı benim gibi!”",
      "result": "Minami kahkahayı basar, çocuklar uçurtma almak için anne babalarını sürükleyip getirir."
     },
     "C": {
      "text": "“Bu uçurtma ta yandaki adaya kadar uçar!”",
      "result": "Bir çocuk ipi gerçekten keser ve ağlamaya başlar; sahil birbirine girer."
     }
    }
   },
   "SR3": {
    "title": "Limanda Veda Şöleni",
    "product": {
     "name": "Kutlama Sake Kadehleri",
     "blurb": "Yeni başlangıçlara kadeh kaldırmak için ahşap kadehler"
    },
    "dialogue": "İki kez geldin, liman tayfası sana veda şöleni veriyor. Son bir nutuk, ha?",
    "choices": {
     "A": {
      "text": "“Bu kadehten içenin bir sonraki bol avı garantidir!”",
      "result": "Balıkçılar gür bir koroyla kadeh kaldırır, liman bayram yerine döner."
     },
     "B": {
      "text": "“İki kez geldim çünkü buranın insanlarını seviyorum.”",
      "result": "Tatsugoro sessizce bir kadeh alır ve sadece “Yine gel” der."
     },
     "C": {
      "text": "“Şölenden sonra ben toplarım. Siz içmeye devam edin.”",
      "result": "Toplama bitince balıkçılar son kadehe kadar hepsini alır."
     }
    }
   },
   "YR1": {
    "title": "Genç Efendiyle Yeniden",
    "product": {
     "name": "Kaplıca Tuzları",
     "blurb": "Evde kaplıca keyfi"
    },
    "dialogue": "Vay, nutukçu gelmiş! Sen gidince misafirler senden bahsetti. Bu sefer biraz kalıyor musun?",
    "choices": {
     "A": {
      "text": "“Hanınızın şöhreti beni geri getirdi.”",
      "result": "Seikichi gülümser ve tuzları han hediyeliği olarak rafa koyar."
     },
     "B": {
      "text": "“Fazla kalırsam tuzlardan önce ben eririm.”",
      "result": "Seikichi gülerek el çırpar ve misafirleri tezgâha getirir."
     },
     "C": {
      "text": "“Bunlar sadece kurutulmuş kaplıca mineralleri. Etkisi kişiden kişiye değişir.”",
      "result": "“Ne sıkıcı,” der Seikichi omuz silkerek — ama kaplıca misafirleri etkilenip satın alır."
     }
    }
   },
   "YR2": {
    "title": "Shigezo'nun Beli",
    "product": {
     "name": "Bel Isıtan Minderler",
     "blurb": "Kaplıca tatilinin yoldaşı"
    },
    "dialogue": "Aa, sensin. Konuşmamızdan beri belim daha iyi... ya da kaplıcadandır.",
    "choices": {
     "A": {
      "text": "“Kaplıcadandır. Ama bu minderle sıcak tutmak da önemli.”",
      "result": "“Dürüst adam,” der Shigezo başını sallayarak ve iki tane alır."
     },
     "B": {
      "text": "“Han merdiveninde bana tutunun. Eşyalarınızı ben taşırım.”",
      "result": "Handa Shigezo onu kaplıca arkadaşlarıyla tanıştırır: “İyi adamdır.”"
     },
     "C": {
      "text": "“Bunun üstünde uyuyan yarın koşar!”",
      "result": "“Yaşlı adamla dalga geçme,” diye azarlar Shigezo."
     }
    }
   },
   "YR3": {
    "title": "Buharda Büyük Final",
    "product": {
     "name": "Buhar Fişekleri",
     "blurb": "Kaplıca kasabasının gece göğü için"
    },
    "dialogue": "Seyirciler: “İkinci gelişin, ha? Bu gece bütün kaplıca kasabası seni uğurluyor. Gümbür gümbür git!”",
    "choices": {
     "A": {
      "text": "“Buharın ardında havai fişek — başınız dönmeden görün!”",
      "result": "Bornozlu misafirler peş peşe fişek alır, gece göğü ışıl ışıl olur."
     },
     "B": {
      "text": "“Bu kadar sıcak bir kasaba — sıcaklık sudan değil, insanlardan.”",
      "result": "Kalabalık mahcup sırıtır ve hediyelik fişek alır."
     },
     "C": {
      "text": "“Efsanedeki kaplıca maymunu bile bunları seyretmeye gelir!”",
      "result": "Misafirler maymunu beklerken sabahlar, han sahipleri birliği çaresiz kalır."
     }
    }
   },
   "TR1": {
    "title": "Çayevinin Müdavimi",
    "product": {
     "name": "Bambu Kabuğu Azık Sargısı",
     "blurb": "Geçitte pirinç topları için"
    },
    "dialogue": "Aa, geçen seferki yolcu. Geçidi iki kez mi aştın? Tuhaf birisin.",
    "choices": {
     "A": {
      "text": "“Çayınızı unutamadım, teyze.”",
      "result": "Kızaran Oshin çay koyar ve dükkânı için sargı alır."
     },
     "B": {
      "text": "“Bugün size odun kırayım.”",
      "result": "Odun yığınını gören Oshin bütün sargıları alır: “Artık kışı çıkarırız.”"
     },
     "C": {
      "text": "“Geçidi iki kez aşan tenguyla arkadaş olur!”",
      "result": "“Tengu kapar seni,” diye dik dik bakar Oshin."
     }
    }
   },
   "TR2": {
    "title": "Kamyon Kasası Sözü",
    "product": {
     "name": "Şoför Kasketleri",
     "blurb": "Geçit kırlangıcı amblemli"
    },
    "dialogue": "Hey, yine karşılaştık! Bu sefer kasada gelmek ister misin? Yeter ki komik hikâyeler anlat!",
    "choices": {
     "A": {
      "text": "“Yol parası olarak her yokuşa bir komik hikâye!”",
      "result": "Genta yol boyu gülerek sürer ve kasketleri arkadaşlarına tavsiye eder."
     },
     "B": {
      "text": "“Bu kasketi takanın kamyonu geçitte asla stop etmez!”",
      "result": "“İşte bu işe yarar!” Genta bir parti alır."
     },
     "C": {
      "text": "“Direksiyonda siz olunca nerede olsa içim rahat!”",
      "result": "“Pohpohla bedava yolculuk yok,” diye güler Genta."
     }
    }
   },
   "TR3": {
    "title": "Geçitte Uğurlama",
    "product": {
     "name": "Yol Fenerleri",
     "blurb": "Geçidin gece yolunu aydınlatmak için"
    },
    "dialogue": "İkinci vedan, ha? Bütün çayevi seni geçidin tepesine kadar uğurlayacak.",
    "choices": {
     "A": {
      "text": "“Bu geçide geri döneceğim, söz. Bu fenerler sözümün nişanı.”",
      "result": "Oshin'in gözleri dolar, yolcular fener alır."
     },
     "B": {
      "text": "“Tepede ayrılırsan sonrası hep inişe. Hayat da öyle olsun!”",
      "result": "Çayevi misafirleri kahkahayı basar, fenerler kapış kapış gider."
     },
     "C": {
      "text": "“İnişin karanlık yerlerine fener bırakırım.”",
      "result": "“Sen gerçekten yufka yüreklisin,” diye güler Oshin."
     }
    }
   },
   "JR1": {
    "title": "Büyük Hatırlıyor",
    "product": {
     "name": "Rulo Mektup Kâğıdı",
     "blurb": "Mektup yazmak için ince kâğıt"
    },
    "dialogue": "Sen daha önce de geldin. Ben bir yüzü asla unutmam.",
    "choices": {
     "A": {
      "text": "“Sizin tarafınızdan hatırlanmak bir şeref, efendim.”",
      "result": "Memnun kalan büyük tanıdıklarına mektup yazmak için kâğıt alır."
     },
     "B": {
      "text": "“Geçen sefer sadece bir sapmaydı — affedin. Bugün adam gibi geldim.”",
      "result": "“Takdire şayan,” der büyük ve bir deste alır."
     },
     "C": {
      "text": "“Hafızanız bu rulodan bile uzun, efendim.”",
      "result": "“Hafiflik,” diye kaşlarını çatar büyük."
     }
    }
   },
   "JR2": {
    "title": "Yeni Dango",
    "product": {
     "name": "Dango Şişleri",
     "blurb": "Yontulmuş bambudan uzun şişler"
    },
    "dialogue": "Aa, sensin! O şişte-üç bonusu kasabada çok tuttu. Yeni bir şey düşündüm — görmek ister misin?",
    "choices": {
     "A": {
      "text": "“Şişi uzatalım, bütün kasabayı birbirine bağlayalım!”",
      "result": "Chiyo kahkahayı basar, uzun şiş dango neredeyse yöresel lezzet olur."
     },
     "B": {
      "text": "“Bedava tadımlıkları ben dağıtırım.”",
      "result": "Tadımlıklar göz açıp kapayıncaya kadar biter, Chiyo'nun dükkânında kuyruk oluşur."
     },
     "C": {
      "text": "“Bu şişten yiyen bey efendinin sofrasından yemiş gibi olur!”",
      "result": "“Yine mi yalan?” diye iç çeker Chiyo."
     }
    }
   },
   "JR3": {
    "title": "Kale Kasabasına Veda",
    "product": {
     "name": "Kale Kasabası Yelpazeleri",
     "blurb": "Kale resimli yelpazeler"
    },
    "dialogue": "Bu kasabaya iki kez gelmek — demek ki bir bağın var. Yakışır bir son nutuk duyalım.",
    "choices": {
     "A": {
      "text": "“Burada öğrendiğim adabı önümdeki her kasabada koruyacağım.”",
      "result": "Büyük bir yelpaze açar — “Uğurlar olsun” — kasaba halkı da yelpaze ister."
     },
     "B": {
      "text": "“Bu kasabanın vakarı bizzat sizsiniz, efendim.”",
      "result": "Pek memnun kalan büyük hediyelik bir parti yelpaze alır."
     },
     "C": {
      "text": "“Yelpazelenin, sonraki kasabaya kadar arkanızdan rüzgâr eser!”",
      "result": "“Sonuna kadar hafif,” diye iç çeker büyük — ama gençler güler."
     }
    }
   },
   "MR1": {
    "title": "Yine Çırak",
    "product": {
     "name": "Bambu Pervaneler",
     "blurb": "Köşkün bahçesinde harika uçar"
    },
    "dialogue": "Hey, sensin! Kâhya o kurmalı bebeği bulup elimden aldı...",
    "choices": {
     "A": {
      "text": "“O zaman bambu pervane dene. Gökyüzüne uçarsa kimse alamaz!”",
      "result": "Chinnen havalara uçar ve çırak arkadaşlarıyla pervane uçurur."
     },
     "B": {
      "text": "“Gel, kâhyadan birlikte özür dileyelim. Sonra oynarız.”",
      "result": "Kâhya güler geçer, Chinnen de bir pervane kapar."
     },
     "C": {
      "text": "“Çıraklığın epey ilerlemiş gibi, Chinnen!”",
      "result": "“Pohpohlasan da angaryam kısalmaz,” diye surat asar Chinnen."
     }
    }
   },
   "MR2": {
    "title": "Kâhyayla Çay",
    "product": {
     "name": "Köşk Kapısı Bancha Çayı",
     "blurb": "Mis kokulu kavrulmuş çay"
    },
    "dialogue": "Ah, yine geldin. Bağlar ne tuhaf şeydir. Otur da bir çay iç.",
    "choices": {
     "A": {
      "text": "“Çaydan önce büyük salonu sileyim.”",
      "result": "Etkilenen kâhya toptan çay alır ve ziyaretçilere ikram eder."
     },
     "B": {
      "text": "“Geçen sefer aceleydim. Bugün hikâyelerinizi dinlemek isterim.”",
      "result": "Kâhya uzun uzun anlatır ve çıkarken çayı tavsiye eder."
     },
     "C": {
      "text": "“Bu çayı içen bilgeliğe erer!”",
      "result": "“Bilgelik çaydan gelmez,” diye sessizce gülümser kâhya."
     }
    }
   },
   "MR3": {
    "title": "Panayır Gecesi Veda",
    "product": {
     "name": "Dilek Kartlı Rüzgâr Çanları",
     "blurb": "Bir dilek yaz ve as"
    },
    "dialogue": "Abi, gidiyor musun yoksa? O zaman bütün panayırın en büyük nutkunu at!",
    "choices": {
     "A": {
      "text": "“Bu çana bir dilek yazın, seneki panayıra geri geleyim!”",
      "result": "İlk dileği Chinnen yazar, panayır ziyaretçileri peş peşe çan alır."
     },
     "B": {
      "text": "“Çan her çınladığında nutkumu hatırlayıp gülün!”",
      "result": "Chinnen gözyaşları arasında gülerek el sallar, kasabada çanlar çınlar."
     },
     "C": {
      "text": "“Gitmeden panayırın toparlanmasına yardım edeyim.”",
      "result": "İş bitince kâhya ile Chinnen onu köşkün kapısında uğurlar."
     }
    }
   },
   "AR1": {
    "title": "Sınav Sonuçları",
    "product": {
     "name": "Gönyeler",
     "blurb": "Teknik resim dersinin olmazsa olmazı"
    },
    "dialogue": "Aa, sensin! O sınavı sonunda geçtim. Sana söylemek istedim!",
    "choices": {
     "A": {
      "text": "“Çünkü çok çalıştın. Tebrikler.”",
      "result": "Kızaran Manabu bir sonraki dersi için bir gönye alır."
     },
     "B": {
      "text": "“Kutlamaya bir gönye — hayatın hiç köşeli olmasın!”",
      "result": "“Baştan aşağı köşe bu!” diye güler Manabu ve arkadaşlarına da alır."
     },
     "C": {
      "text": "“Aobadai'nin en zeki öğrencisi!”",
      "result": "“Pohpohla cüzdanım açılmaz,” der Manabu, her zamanki gibi."
     }
    }
   },
   "AR2": {
    "title": "Müesseseden",
    "product": {
     "name": "Kahve Değirmenleri",
     "blurb": "Kollu çekirdek değirmenleri"
    },
    "dialogue": "Bak sen, dönmüşsün. Müdavimlerim nutkunun taklidini yapıyor. Kahve benden.",
    "choices": {
     "A": {
      "text": "“Sizin kahveniz için döndüm, patron.”",
      "result": "Keyfi yerine gelen patron dükkân için bir değirmen alır."
     },
     "B": {
      "text": "“Taklidimi yapıyorlarsa telif hakkımı kahveyle alırım.”",
      "result": "“Çok şık,” diye güler patron ve değirmenleri müdavimlerine tavsiye eder."
     },
     "C": {
      "text": "“Bununla öğütülen her çekirdek Blue Mountain olur!”",
      "result": "“Ne bayağı,” diye iç çeker patron."
     }
    }
   },
   "AR3": {
    "title": "Yokuşta Veda Eğlencesi",
    "product": {
     "name": "Folk Gitar Telleri",
     "blurb": "Öğrencilerin şarkıları için"
    },
    "dialogue": "Seyirciler (öğrenciler): “İki kez geldin, seni şarkıyla uğurluyoruz. Son bir nutuk?”",
    "choices": {
     "A": {
      "text": "“Beni şarkıyla uğurluyorsanız satışlarım da şarkı gibi yükselsin!”",
      "result": "Öğrenciler koro halinde söyler, teller peş peşe satılır."
     },
     "B": {
      "text": "“Parasız bile gülüyorsunuz — bana en çok enerjiyi siz verdiniz.”",
      "result": "Biraz utanan öğrenciler bozukluklarını birleştirip tel alır."
     },
     "C": {
      "text": "“Bunları takan yarın yıldız olur!”",
      "result": "Öğrenciler bütün gece şarkı söyler, pansiyonlardan şikâyet yağar."
     }
    }
   },
   "WR1": {
    "title": "Pazarda Tanıdık Yüz",
    "product": {
     "name": "Lake Yemek Çubukları",
     "blurb": "Kar diyarı ustalarının el işi"
    },
    "dialogue": "Aa, döndün mü! Bu soğukta? Tuhaf birisin. Bugün sana iyi bir yer ayırdım.",
    "choices": {
     "A": {
      "text": "“Yer için sağ ol. Bugün fiyatlar dürüst.”",
      "result": "“İşte bu,” diye güler Fumi ve çubukları öbür satıcılara tavsiye eder."
     },
     "B": {
      "text": "“Çubuklar çift olur — bugün sen ve ben, satıcı çifti!”",
      "result": "Fumi kahkahayı basar, atışmaları kalabalık toplar."
     },
     "C": {
      "text": "“Sırf sizi görmek için karlı yolları aştım, teyzeciğim!”",
      "result": "“Ağzın hâlâ sıcacık, görüyorum,” diye güler Fumi."
     }
    }
   },
   "WR2": {
    "title": "Fuyukichi'den Haber",
    "product": {
     "name": "Kar Tavşanı Biblolar",
     "blurb": "Küçük beyaz seramik tavşanlar"
    },
    "dialogue": "Hey! Geçen seferki hediyelere ailem bayıldı. Şimdi de kız kardeşimin doğum günü...",
    "choices": {
     "A": {
      "text": "“Neyi sevdiğini birlikte düşünelim.”",
      "result": "Fuyukichi bir kar tavşanı seçer ve eğilir: “Senin sayende.”"
     },
     "B": {
      "text": "“Böyle iyi kalpli bir abisi olan kardeş şanslıdır.”",
      "result": "Fuyukichi kıpkırmızı olur ve iki tavşan alır."
     },
     "C": {
      "text": "“Hiç erimeyen kar tavşanı!”",
      "result": "“Eh, seramik zaten...” diye başını yana eğer Fuyukichi."
     }
    }
   },
   "WR3": {
    "title": "Karlı Sabahta Veda",
    "product": {
     "name": "Pazar Atkıları",
     "blurb": "Pazarcı kadınların elinden"
    },
    "dialogue": "İki kez geldin, bugün bütün pazar seninle satıyor. Bir nutuk at bakalım!",
    "choices": {
     "A": {
      "text": "“Bu atkıyı saran, kar diyarının sıcaklığını boynundan hiç eksik etmez!”",
      "result": "Bütün pazar kahkahayla dolar, atkılar göz açıp kapayıncaya kadar tükenir."
     },
     "B": {
      "text": "“Bunları pazarın kadınları elde ördü. Sıcaklığına kefilim.”",
      "result": "Fumi ve diğerleri gururla kabarır, müşteriler almaya akın eder."
     },
     "C": {
      "text": "“Yukimi kadınları Japonya'nın en çalışkanlarıdır!”",
      "result": "“Sonuna kadar tatlı dil,” diye güler Fumi — satış ancak şöyle böyle."
     }
    }
   },
   "KR1": {
    "title": "Iwao'yla Bilek Güreşi",
    "product": {
     "name": "El Yayları",
     "blurb": "Gücünü göstermeyi seven madenciler için"
    },
    "dialogue": "Hey, yine sen, evlat! Bu sefer bilek güreşi. Kaybedersem hepsini alırım!",
    "choices": {
     "A": {
      "text": "“Kabul! Kolum dilimden bile güçlüdür!”",
      "result": "Göz açıp kapayıncaya kadar kaybeder ama Iwao güler ve hepsini alır: “O yüreğe öderim.”"
     },
     "B": {
      "text": "“Güreşmeden önce maden aletlerini taşımaya yardım edeyim.”",
      "result": "Onu ter içinde gören Iwao güler: “Maç bekleyebilir.”"
     },
     "C": {
      "text": "“Bilek güreşi sadece bir el sıkışmadır — yani zaten dostuz.”",
      "result": "“Düz konuş — anlamıyorum!” diye kaşlarını çatar Iwao."
     }
    }
   },
   "KR2": {
    "title": "Lojman Çocukları",
    "product": {
     "name": "Pastel Boyalar",
     "blurb": "Madenci lojmanının çocukları için"
    },
    "dialogue": "Döndün demek? Çocuklar başımın etini yiyor: “O abi geldi mi?”",
    "choices": {
     "A": {
      "text": "“Çocuklarla birlikte lojman duvarına resim yapalım.”",
      "result": "Resimlerle kaplı duvarı gören Tome'nin gözleri dolar: “Sen iyi çocuksun.”"
     },
     "B": {
      "text": "“Bu boyalar ucuz ama fiyatı her çocuğa bir kutu düşecek şekilde ayarlarım.”",
      "result": "“Anlıyorsun işi,” der Tome ve bütün lojmana yetecek kadar sipariş verir."
     },
     "C": {
      "text": "“Teyzeciğim, siz Japonya'nın en iyi annesisiniz!”",
      "result": "“Onu maaş günü erkeklere sakla,” diye güler geçer Tome."
     }
    }
   },
   "KR3": {
    "title": "Madenden Uğurlama",
    "product": {
     "name": "Emniyet Lambaları",
     "blurb": "Madencinin uğurluğu"
    },
    "dialogue": "İki kez geldin evlat, bütün maden seni uğurluyor. Bitirirken büyük bir nutuk!",
    "choices": {
     "A": {
      "text": "“Bu lambayı yakın, şans her birinizi yerin altında bile bulur!”",
      "result": "Madenciler gürler, son lamba da satılır."
     },
     "B": {
      "text": "“Lambaları aranızda paylaşın. Gönlünüzden ne koparsa verin.”",
      "result": "Iwao kolunu omzuna atar: “Artık bizdensin.”"
     },
     "C": {
      "text": "“Lamba olsa da lütfen kendinizi fazla zorlamayın.”",
      "result": "Iwao sessizce başını sallar ve bütün tayfası için lamba alır."
     }
    }
   },
   "NR1": {
    "title": "Ada Dedikoduları",
    "product": {
     "name": "Bağa El İşleri",
     "blurb": "Adalı ustaların uğurlukları"
    },
    "dialogue": "Aman, sensin! Hikâyen çoktan adanın dilinde.",
    "choices": {
     "A": {
      "text": "“Adanın dilindeysem, bugün de devamını satmaya geldim.”",
      "result": "Kame Nine kahkahayı basar ve adalıları toplar."
     },
     "B": {
      "text": "“Nine, bugün tarlanızda yardım edeyim.”",
      "result": "Tarladan dönünce Nine uğurlukları adalı arkadaşlarına dağıtır."
     },
     "C": {
      "text": "“Bu uğurluğu tutan kaplumbağa gibi yüz yıl yaşar!”",
      "result": "“Bu adada yalan söyle, yarın herkes bilir,” diye dik dik bakar Nine."
     }
    }
   },
   "NR2": {
    "title": "Kaptanın Ricası",
    "product": {
     "name": "Ada Kartpostalları",
     "blurb": "Anakaraya mektuplar için"
    },
    "dialogue": "Yine mi geçtin karşıya? Tam zamanında — anakaraya mektup göndermek isteyen çok yaşlı var. Bir el at.",
    "choices": {
     "A": {
      "text": "“Onların yerine ben yazarım. Herkesin hikâyesini dinleyeyim.”",
      "result": "“Sana borçluyum,” der Kaizo ve kartpostalları vapurun dükkânına koyar."
     },
     "B": {
      "text": "“Kartı on yen. Pullar benden.”",
      "result": "Adanın yaşlıları sıraya girer, kartpostallar peş peşe satılır."
     },
     "C": {
      "text": "“Bunlarla mektubunuz yarın anakarada olur!”",
      "result": "“Büyük laf — vapur haftada iki kez kalkıyor,” diye güler Kaizo."
     }
    }
   },
   "NR3": {
    "title": "Adanın Veda Türküsü",
    "product": {
     "name": "Deniz Borusu Kabukları",
     "blurb": "Ada şenliklerinde öttürülür"
    },
    "dialogue": "Karşıya iki kez geçen herkes adanın veda türküsüyle uğurlanır. Gitmeden sen de bir söz söyle.",
    "choices": {
     "A": {
      "text": "“Deniz borusunu öttürün, palavralar affolur! ...Sadece bugünlük.”",
      "result": "Nine gülmekten kırılır, bütün ada onu deniz boruları öttürerek uğurlar."
     },
     "B": {
      "text": "“Bu adadaki günlerimi asla unutmayacağım.”",
      "result": "Adalıların veda türküsü eşliğinde Makoto vapurdan derin bir selam verir."
     },
     "C": {
      "text": "“Bu borunun sesi anakaranın öbür ucuna kadar ulaşır!”",
      "result": "Bütün ada var gücüyle öttürür, anakaradaki belediye ne oluyor diye telefon açar."
     }
    }
   }
  }
 }
};
})(typeof globalThis !== "undefined" ? globalThis : window);
