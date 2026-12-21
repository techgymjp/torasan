/* 表示言語：Bahasa Indonesia（id）。画面の文言（ui）と、人物・場面・結末などの訳（data）。日本語の原文は data/*.js */
(function (root) {
  "use strict";
  (root.TankaLangs = root.TankaLangs || {})["id"] = {
 "name": "Bahasa Indonesia",
 "dir": "ltr",
 "ui": {
  "product.label": "Barang hari ini",
  "doc.title": "Tankabai! Pertokoan Era Showa",
  "doc.desc": "Jualan, bikin ketawa, bikin kacau, lalu taklukkan hati mereka. Game komedi pilihan tentang pedagang keliling, bisa dimainkan di browser.",
  "title.kicker": "Komedi Era Showa — {town}",
  "title.main": "Tankabai!",
  "title.sub": "Pertokoan Era Showa",
  "title.copy": "Jualan, bikin ketawa, bikin kacau — lalu taklukkan hati mereka.",
  "title.shop1": "Permen",
  "title.shop2": "Dango",
  "title.shop3": "Perkakas",
  "title.shop4": "Sayur",
  "title.menu": "Menu judul",
  "title.start": "Buka Lapak",
  "title.howto": "Cara Main",
  "title.records": "Catatan",
  "title.note": "* Karya orisinal yang terinspirasi lapak kaki lima dan komedi mengharukan era Showa. Semua tokoh dan dialog adalah fiksi.",
  "opt.music": "Musik",
  "opt.sfx": "Efek suara",
  "opt.motion": "Kurangi efek",
  "legal.privacy": "Kebijakan Privasi",
  "store.playSmall": "Tersedia juga versi aplikasi",
  "store.play": "Dapatkan di Google Play",
  "store.howto": "Di ponsel, kamu juga bisa main versi aplikasinya: ",
  "store.howtoLink": "Android (Google Play)",
  "legal.adSettings": "Pengaturan iklan",
  "url.privacy": "https://techgym.jp/privacy-policy-en/",
  "act.1": "Babak I",
  "act.2": "Babak II",
  "act.3": "Babak III",
  "act.4": "Babak IV",
  "act.5": "Babak V",
  "hud.of": " / 5 Babak",
  "hud.params": "Status",
  "hud.sep": "·",
  "hud.momentum": "Momentum",
  "hud.momentumFull": "Penuh! Satu bualan lagi, pasti ricuh",
  "hud.momentumAria": "Momentum {n} / 3",
  "stat.revenue": "Omzet",
  "stat.customers": "Pembeli",
  "stat.customersLong": "Pembeli",
  "stat.laughter": "Tawa",
  "stat.humanity": "Hati",
  "stat.trouble": "Onar",
  "money": "¥{n}",
  "people": "{n}",
  "times": "{n}",
  "mute.off": "Bisukan",
  "mute.on": "Bunyikan",
  "type.bluff": "Bualan",
  "type.wit": "Cerdik",
  "type.honest": "Jujur",
  "type.flatter": "Rayuan",
  "type.help": "Bantu",
  "play.trait": "Catatan: {t}",
  "play.known": "Buku Langganan — {list}",
  "play.learned": "Selera {name} kamu catat di Buku Langganan.",
  "choice.knownLike": "◎ Suka",
  "choice.knownDislike": "× Benci",
  "records.regulars": "Buku Langganan",
  "records.regularsEmpty": "Kamu belum tahu selera siapa pun. Selera tercatat saat rayuanmu sangat cocok atau sangat meleset.",
  "records.likes": "Suka",
  "stock.heading": "Belanja Stok Sebelum Buka",
  "stock.headingTown": "Belanja Stok di {town}",
  "title.journey": "Mulai Perjalanan",
  "journey.stockHeading": "Kota {n}: {town}",
  "journey.hud": "Perjalanan {n}/{total}: {town}",
  "journey.hudDetour": "Mampir: {town}",
  "journey.stockHeadingDetour": "Mampir: {town}",
  "journey.logDetour": "Mampir {town} — Omzet {revenue} · Hati {humanity} (tidak dihitung)",
  "journey.townDone": "Dagang di {town} selesai",
  "journey.townText": "Membawa nama baik (Hati {humanity}) dan ikatanmu, kamu menuju kota berikutnya.",
  "journey.townTextBack": "Membawa nama baik (Hati {humanity}) dan ikatanmu, kamu kembali ke {town}. Kamu bisa datang lagi ke sini saat gilirannya tiba.",
  "journey.nextTown": "Kota Berikutnya ▶",
  "map.heading": "Kota-Kota Perjalanan",
  "map.lead": "Perjalanan menyinggahi 10 kota secara berurutan — tuntaskan semuanya untuk babak puncak. Kalau kembali ke judul di tengah jalan, kamu bisa lanjut dari tempat terakhir.",
  "map.step": "Kota berikutnya: {town}",
  "map.progress": "Kemajuan perjalanan {n} / {total}",
  "map.num": "{n}.",
  "map.go": "Dagang di sini ▶",
  "map.back": "Kembali ke Peta",
  "map.done": "Selesai · Omzet {revenue}",
  "map.locked": "🔒 Terbuka saat gilirannya tiba",
  "map.detourDone": "Sudah mampir · Omzet {revenue} (main lagi saat gilirannya tiba)",
  "map.unlock": "📺 Tonton iklan untuk membuka (sekali per perjalanan)",
  "map.unlocked": "Terbuka! Sekarang kamu bisa pergi ke kota itu.",
  "map.unlockSkipped": "Tonton iklan sampai habis untuk membukanya.",
  "journey.again": "Mulai Perjalanan Baru",
  "journey.logLine": "{n}. {town} — Omzet {revenue} · Hati {humanity}",
  "journey.total": "Total omzet perjalanan: {revenue}",
  "journey.best": "(Rekor perjalanan baru!)",
  "journey.ending": "Akhir perjalanan: “{name}”",
  "records.journeys": "Akhir Perjalanan",
  "records.journeyBest": "Omzet perjalanan terbaik: {revenue}",
  "records.towns": "Kota Dikunjungi",
  "records.townBest": "Omzet terbaik {revenue}",
  "records.townUnseen": "Belum dikunjungi",
  "share.journeyText": "Aku berkelana di Tankabai! Pertokoan Era Showa dan meraih akhir “{name}” — gelar: “{title}”, omzet perjalanan: {revenue}.",
  "howto.journey": "<strong>Mulai perjalanan</strong>: Singgahi 10 kota secara berurutan — tuntaskan semuanya untuk babak puncak. Belanja stok di tiap kota, lalu bawa separuh Hati (nama baik) dan ikatanmu ke kota berikutnya. Kalau berhenti di tengah jalan, kamu bisa lanjut dari tempat terakhir. Di aplikasi, tonton iklan untuk mampir 3 babak ke kota yang belum tiba gilirannya, sekali per perjalanan (setelah itu kamu kembali ke posisi semula; saat giliran kota itu tiba, orang-orang yang mengingatmu menanti dengan adegan baru). \"Buka Lapak\" membuka lapak sehari di kota tempatmu berada sekarang (kota terakhir tempatmu berdagang dalam perjalanan).",
  "stock.lead": "Pilih maksimal 3 barang sesuai modal. Tiap barang membantu rayuan atau pembeli yang berbeda.",
  "stock.budget": "Modal {budget} · Sisa {left} ({n} / {max} barang)",
  "stock.open": "Buka dengan Barang Ini ▶",
  "stock.cost": "Harga stok",
  "play.goods": "{names} kamu ampuh juga!",
  "records.dislikes": "Benci",
  "play.choices": "Pilih rayuanmu (tombol 1–3 juga bisa)",
  "play.deltas": "Perubahan giliran ini",
  "play.voice": "{name}: {text}",
  "play.like": "Pas banget — {name} suka rayuan macam ini!",
  "play.dislike": "Meleset — {name} tidak tahan rayuan macam ini...",
  "play.overheat": "Kebanyakan membual berturut-turut — kamu kebablasan! Onar bertambah.",
  "play.echo": "Pertemuan sebelumnya berbuah! {text}",
  "play.tie": "Pertemuan ini mungkin berlanjut di babak nanti...",
  "play.followUpTag": "Ikatan",
  "play.momentumUp": "Lagi di atas angin! (Momentum {n})",
  "play.momentumBonus": "Momentum menambah omzet +{amount}",
  "play.cashOut": "Momentum kamu cairkan! +{amount}",
  "play.momentumLost": "Momentummu padam...",
  "play.bust": "Terbawa momentum — ricuh! Onar melonjak dan momentum hilang.",
  "stamp.bust": "Ricuh Total!",
  "howto.stock": "<strong>Belanja stok</strong>: Sebelum buka, pilih maksimal 3 barang dengan modal ¥3.000. Tiap barang membantu rayuan atau pembeli yang berbeda.",
  "howto.momentum": "<strong>Momentum</strong>: Bertambah saat kamu bikin orang tertawa (maks. 3) dan menaikkan omzet Bualan. Membual saat momentum penuh malah bikin ricuh. Pakai Jujur atau Bantu untuk mencairkan momentum jadi omzet.",
  "play.customers": "Pembeli +{n}",
  "play.next": "Babak Berikutnya ▶",
  "play.result": "Lihat Hasil Hari Ini ▶",
  "play.quit": "Tutup lapak dan kembali ke layar judul?",
  "stamp.overheat": "Kebablasan!",
  "stamp.flop": "Gagal Total!",
  "stamp.hit": "Pecah Tawa!",
  "stamp.uproar": "Ricuh!",
  "stamp.ninjo": "Mengharukan!",
  "stamp.sale": "Terima Kasih!",
  "result.kicker": "Dan tirai dagang hari ini pun turun",
  "result.new": "Akhir cerita baru ditemukan!",
  "result.ending": "“{name}”",
  "result.honor": "Gelar: ",
  "result.best": "Rekor baru!",
  "result.log": "Kilas balik rayuan hari ini",
  "result.logHead": "{act}: {title}",
  "result.retry": "Dagang Lagi",
  "result.toTitle": "Ke Layar Judul",
  "redo.button": "📺 Tonton iklan untuk ulang rayuan",
  "redo.done": "Pilih rayuanmu lagi.",
  "redo.loading": "Memuat iklan…",
  "redo.unavailable": "Iklan gagal dimuat. Coba lagi sebentar lagi.",
  "redo.skipped": "Tonton iklan sampai habis untuk mengulang.",
  "share.heading": "Bagikan Hasilmu",
  "share.native": "📤 Bagikan",
  "share.x": "𝕏 Posting",
  "share.copy": "🔗 Salin URL",
  "share.copied": "URL disalin!",
  "share.copyFail": "Gagal menyalin. URL: {url}",
  "share.title": "Tankabai! Pertokoan Era Showa",
  "share.text": "Aku meraih akhir “{name}” di Tankabai! Pertokoan Era Showa — gelar: “{title}”, omzet: {revenue}.",
  "share.hashtag": "Tankabai",
  "share.dialog": "Bagikan hasilmu",
  "howto.heading": "Cara Main",
  "howto.1": "Kamu adalah <strong>Makoto Kazama</strong>, pedagang keliling. Buka lapak kaki lima di Pertokoan Hiyori-cho selama <strong>lima babak</strong>. (<em>Tankabai</em> adalah gaya obral cepat ala pedagang kaki lima Jepang zaman dulu.)",
  "howto.2": "Tiap babak datang seorang pembeli atau sebuah keributan. Pilih satu dari <strong>tiga rayuan</strong><span class=\"kbd-only\"> (atau tekan tombol 1–3)</span>.",
  "howto.3": "Tiap rayuan punya jenis:",
  "howto.bluff": "Tawa dan omzet besar, tapi onar juga naik.",
  "howto.wit": "Omzet dan tawa seimbang.",
  "howto.honest": "Menaikkan hati. Omzet sedang.",
  "howto.flatter": "Memikat orang — kecuali ketahuan.",
  "howto.help": "Menaikkan hati banyak, tapi omzet bisa berkurang.",
  "howto.4": "Tiap pembeli punya <strong>rayuan yang disukai dan dibenci</strong>. Awalnya kamu tidak tahu, tapi yang sangat cocok atau meleset akan tercatat di <strong>Buku Langganan</strong>, dan pilihannya ditandai di lain waktu.",
  "howto.5": "<strong>Membual berturut-turut bikin kamu “kebablasan”</strong> dan menambah onar.",
  "howto.6": "Pada akhirnya, keseimbangan omzet, tawa, hati, dan onar menentukan <strong>akhir cerita</strong>. Kumpulkan kelima akhirnya!",
  "howto.ok": "Paham!",
  "records.heading": "Buku Kas (Catatan)",
  "records.plays": "Jumlah main",
  "records.best": "Omzet terbaik",
  "records.lastTitle": "Gelar terakhir",
  "records.zukan": "Akhir Cerita",
  "records.count": "({n} / {total})",
  "records.num": "No. {n}",
  "records.unknown": "???",
  "records.unseen": "Belum terlihat",
  "records.honor": "Gelar: {t}",
  "records.warning": "* Catatan tidak bisa disimpan di browser ini. Kamu tetap bisa bermain.",
  "records.close": "Tutup",
  "sep.list": ", ",
  "sep.colon": ": ",
  "sep.slash": " / ",
  "sep.space": " "
 },
 "data": {
  "characters": {
   "makoto": {
    "name": "Makoto Kazama",
    "role": "Pedagang keliling (kamu)",
    "trait": "Pandai bicara tapi berhati lembut, tak tega melewati orang yang sedang susah."
   },
   "toki": {
    "name": "Toki Hanamura",
    "role": "Ketua pertokoan",
    "hint": "Mengurus perkumpulan pedagang. Benci apa pun yang curang.",
    "trait": "Galak soal dagang, tapi luluh pada siapa saja yang jujur.",
    "reactions": {
     "like": "\"Hmph. Tumben omonganmu masuk akal.\"",
     "dislike": "\"Mulut besar, sopan santun nol!\""
    }
   },
   "genzo": {
    "name": "Genzo Ono",
    "role": "Tukang jam keras kepala",
    "hint": "Perajin yang hidup dari keahliannya. Tak percaya pada tukang obral omongan.",
    "trait": "Benci bualan dan rayuan. Menghargai kejujuran dan keahlian sejati.",
    "reactions": {
     "like": "\"Hm. Anak muda ini tahu juga.\"",
     "dislike": "\"Jangan meremehkan perajin!\""
    }
   },
   "koharu": {
    "name": "Koharu",
    "role": "Pembeli serba ingin tahu",
    "hint": "Pembeli yang menganggap semuanya seru.",
    "trait": "Suka apa pun yang seru — dan lebih suka lagi menyebarkannya.",
    "reactions": {
     "like": "\"Ahaha! Ini harus kuceritakan ke semua orang!\""
    }
   },
   "matsuko": {
    "name": "Matsuko",
    "role": "Jagoan tawar-menawar",
    "hint": "Ratu tawar-menawar. Dompetnya tak pernah terbuka cuma-cuma.",
    "trait": "Penawar paling ulung sekampung. Lemah pada tawaran cerdik dan pujian.",
    "reactions": {
     "like": "\"Wah, nah ini baru bahasaku!\"",
     "dislike": "\"Jangan coba-coba merayuku, ya!\""
    }
   },
   "ginji": {
    "name": "Ginji",
    "role": "Pemilik lapak saingan",
    "hint": "Pemilik lapak saingan di sebelah.",
    "trait": "Saingan, tapi tak pernah menolak adu akal yang seru.",
    "reactions": {
     "like": "\"Heh. Boleh juga, Bung.\"",
     "dislike": "\"Oh, begitu? Kalau gitu aku juga nggak akan mengalah!\""
    }
   },
   "kenta": {
    "name": "Kenta",
    "role": "Bocah kampung",
    "hint": "Bocah kampung yang jeli mencium alasan orang dewasa.",
    "trait": "Membongkar tipu daya dengan pertanyaan tajam. Suka jawaban terus terang.",
    "reactions": {
     "like": "\"Hehe, Om orangnya baik!\"",
     "dislike": "\"Itu curang!\""
    }
   },
   "sayori": {
    "name": "Sayori",
    "role": "Pelancong tersesat",
    "hint": "Pelancong pendiam yang tersesat.",
    "trait": "Pendiam dan tulus. Tak pernah melupakan kebaikan saat susah.",
    "reactions": {
     "like": "\"Baik sekali... terima kasih, sungguh.\"",
     "dislike": "\"Eh... itu agak berlebihan.\""
    }
   },
   "crowd": {
    "name": "Para Penonton",
    "role": "Kerumunan pertokoan",
    "hint": "Orang-orang yang menonton dari jalan.",
    "trait": "Bersorak untuk celetukan cerdik, mencemooh yang kelewatan.",
    "reactions": {
     "like": "\"Mantap!\" \"Terus, Bung!\""
    }
   },
   "tamura": {
    "name": "Opsir Tamura",
    "role": "Polisi patroli setempat",
    "hint": "Polisi patroli setempat. Ketat soal aturan.",
    "trait": "Tak pernah membiarkan orang berkelit, tapi luluh pada jawaban jujur atau perbuatan baik.",
    "reactions": {
     "like": "\"Hm. Sikap yang terpuji.\"",
     "dislike": "\"Kamu mau mempermainkan petugas?\""
    }
   },
   "ume": {
    "name": "Nenek Ume",
    "role": "Ingatan hidup pertokoan",
    "hint": "Nenek yang doyan mengobrol.",
    "trait": "Sayang pada siapa saja yang mau mendengar ceritanya, dan pada lelucon bagus. Rayuan langsung ketahuan.",
    "reactions": {
     "like": "\"Ho ho, kamu boleh juga, Nak.\"",
     "dislike": "\"Merayu nenek tua nggak ada untungnya.\""
    }
   },
   "shinji": {
    "name": "Shinji",
    "role": "Pegawai kantoran tukang lihat-lihat",
    "hint": "Tak pernah jelas apakah pembeli ini benar-benar mau beli.",
    "trait": "Ikut terbawa bualan seru atau akal cerdik, tapi bosan dengan kejujuran berlebihan.",
    "reactions": {
     "like": "\"Ha, kamu lucu juga. Aku beli satu.\"",
     "dislike": "\"Hah. Membosankan.\""
    }
   },
   "tatsu": {
    "name": "Tatsugoro",
    "role": "Juragan nelayan",
    "hint": "Pemimpin para nelayan Pelabuhan Shiomi.",
    "trait": "Suka omongan besar yang ceria dan orang yang mau berkeringat. Benci rayuan.",
    "reactions": {
     "like": "\"Ha! Aku suka kamu!\"",
     "dislike": "\"Tukang rayu kulempar ke laut.\""
    }
   },
   "minami": {
    "name": "Minami",
    "role": "Penyelam pelabuhan",
    "hint": "Penyelam yang disayangi anak-anak pantai.",
    "trait": "Peduli pada anak-anak. Suka omongan lurus dan lelucon bagus, tak suka yang dilebih-lebihkan.",
    "reactions": {
     "like": "\"Heh. Kamu orang baik.\"",
     "dislike": "\"Anak-anak percaya omongan begitu. Hentikan.\""
    }
   },
   "seikichi": {
    "name": "Seikichi",
    "role": "Juragan muda penginapan",
    "hint": "Juragan muda sebuah penginapan tua di Yunosawa.",
    "trait": "Lemah pada pujian dan suka kalimat jualan yang cerdik. Kejujuran berlebihan merusak suasana hatinya.",
    "reactions": {
     "like": "\"Oh, aku suka itu.\"",
     "dislike": "\"Wah, bikin nggak semangat.\""
    }
   },
   "shige": {
    "name": "Shigezo",
    "role": "Tamu tua pemandian",
    "hint": "Bapak tua yang datang berendam demi punggungnya yang encok.",
    "trait": "Luluh pada kejujuran dan kebaikan. Tak percaya klaim ajaib.",
    "reactions": {
     "like": "\"Hm. Kamu bisa dipercaya.\"",
     "dislike": "\"Jangan menggoda orang tua.\""
    }
   },
   "oshin": {
    "name": "Oshin",
    "role": "Nyonya kedai teh",
    "hint": "Mengurus kedai teh gunung seorang diri.",
    "trait": "Suka kebaikan pada pelancong dan dagang yang jujur. Benci bualan.",
    "reactions": {
     "like": "\"Untuk ukuran pelancong, kamu perhatian juga.\"",
     "dislike": "\"Membual di celah ini, nanti diculik tengu.\""
    }
   },
   "genta": {
    "name": "Genta",
    "role": "Sopir truk",
    "hint": "Sopir bersuara keras yang tiap hari melintasi jalan celah.",
    "trait": "Suka omongan besar dan lelucon tajam. Benci penjilat.",
    "reactions": {
     "like": "\"Ha! Aku suka kamu — naik sini!\"",
     "dislike": "\"Rayuan nggak bikin kamu dapat tumpangan.\""
    }
   },
   "mido": {
    "name": "Tuan Tua Mido",
    "role": "Sesepuh keluarga samurai",
    "hint": "Sesepuh angkuh yang tinggal di rumah tua di bawah kastel.",
    "trait": "Menghargai pujian sopan dan ketulusan. Menganggap celetukan itu kasar.",
    "reactions": {
     "like": "\"Hm. Kamu tahu tata krama.\"",
     "dislike": "\"Jaga lidahmu yang lancang itu.\""
    }
   },
   "chiyo": {
    "name": "Chiyo",
    "role": "Putri toko manisan",
    "hint": "Wajah ceria toko manisan tua di kota kastel.",
    "trait": "Suka omongan cerdik dan membantu. Langsung tahu kalau dibohongi.",
    "reactions": {
     "like": "\"Heh, kamu lucu juga.\"",
     "dislike": "\"Bohong, kan?\""
    }
   },
   "fumi": {
    "name": "Fumi",
    "role": "Pedagang pasar pagi",
    "hint": "Pedagang tangguh yang sudah di pasar sebelum subuh.",
    "trait": "Suka dagang jujur dan lelucon bagus. Tak pernah percaya tukang rayu.",
    "reactions": {
     "like": "\"Nah, begitu dong!\"",
     "dislike": "\"Udaranya beku, tapi mulutmu hangat terus.\""
    }
   },
   "fuyukichi": {
    "name": "Fuyukichi",
    "role": "Pemuda pulang merantau",
    "hint": "Pemuda baik hati yang baru pulang kerja dari kota.",
    "trait": "Meleleh kalau dipuji dan tak bisa menolak membantu. Sudah kapok dengan bualan.",
    "reactions": {
     "like": "\"Heh, aku jadi malu.\"",
     "dislike": "\"Di kota aku pernah tertipu omongan begitu...\""
    }
   },
   "chinnen": {
    "name": "Chinnen",
    "role": "Murid Penjaga Balai",
    "hint": "Murid muda yang jahil di balai tua.",
    "trait": "Suka cerita lucu dan bualan besar. Katanya rayuan mengganggu latihan.",
    "reactions": {
     "like": "\"Wah, hebat! Jangan bilang Pak Penjaga, ya.\"",
     "dislike": "\"Dirayu pun, tugas bersih-bersihku nggak jadi berkurang.\""
    }
   },
   "kakunen": {
    "name": "Pak Kakunen",
    "role": "Penjaga Balai Komyo",
    "hint": "Penjaga balai yang lembut, mengawasi kota di sekitar balai tua.",
    "trait": "Senang pada kata-kata tulus dan uluran tangan. Diam-diam mengernyit pada bualan.",
    "reactions": {
     "like": "\"Semangat yang bagus. Kebaikan pasti berbalas.\"",
     "dislike": "\"Bohong kecil yang ditarik terlalu jauh tetaplah bohong.\""
    }
   },
   "iwao": {
    "name": "Iwao",
    "role": "Penambang batu bara",
    "hint": "Penambang yang bangga akan tenaganya.",
    "trait": "Suka omongan berani dan orang yang mau berkeringat. Benci permainan kata yang sok pintar.",
    "reactions": {
     "like": "\"Ha! Aku suka kamu, Nak!\"",
     "dislike": "\"Ngomong yang jelas — aku nggak ngerti kata-kata mewahmu!\""
    }
   },
   "tome": {
    "name": "Tome",
    "role": "Induk semang perumahan tambang",
    "hint": "Ibu berhati besar yang mengurus perumahan para penambang.",
    "trait": "Suka orang jujur yang baik pada anak-anak dan orang tua. Bosan dengan rayuan manis.",
    "reactions": {
     "like": "\"Kamu anak baik.\"",
     "dislike": "\"Simpan itu buat para lelaki pas hari gajian.\""
    }
   },
   "manabu": {
    "name": "Manabu",
    "role": "Mahasiswa kere",
    "hint": "Mahasiswa pencinta logika yang hidup dari uang saku pas-pasan.",
    "trait": "Suka argumen masuk akal dan akal cerdik. Kebal rayuan.",
    "reactions": {
     "like": "\"Begitu — itu logis.\"",
     "dislike": "\"Rayuan nggak akan membuka dompetku. Toh isinya kosong.\""
    }
   },
   "poem": {
    "name": "Bos Kafe Poem",
    "role": "Pemilik kedai kopi",
    "hint": "Pemilik Kafe Poem di kawasan mahasiswa.",
    "trait": "Lemah pada kata-kata bergaya dan pujian. Menganggap bualan itu norak.",
    "reactions": {
     "like": "\"Sangat bergaya. Kopinya aku traktir.\"",
     "dislike": "\"Norak sekali.\""
    }
   },
   "kaizo": {
    "name": "Kaizo",
    "role": "Nakhoda feri",
    "hint": "Nakhoda feri penghubung pulau dan daratan.",
    "trait": "Suka omongan lurus dan omongan besar yang ceria. Rayuan dibuangnya ke laut.",
    "reactions": {
     "like": "\"Baik, aku suka kamu. Ongkos pulangmu kukorting.\"",
     "dislike": "\"Biar ombak saja yang membawa rayuanmu.\""
    }
   },
   "kame": {
    "name": "Nenek Kame",
    "role": "Si serba tahu di pulau",
    "hint": "Nenek yang tahu segalanya tentang pulau.",
    "trait": "Suka orang baik dan lelucon bagus. Menyebarkan setiap bualan ke seluruh pulau.",
    "reactions": {
     "like": "\"Ya ampun, kamu lucu sekali.\"",
     "dislike": "\"Bohong di pulau ini, besok semua orang tahu.\""
    }
   }
  },
  "towns": {
   "hiyori": {
    "name": "Pertokoan Hiyori-cho",
    "blurb": "Pertokoan kuno yang penuh wajah-wajah akrab."
   },
   "shiomi": {
    "name": "Pelabuhan Shiomi",
    "blurb": "Kota pelabuhan para nelayan dan penyelam. Omongan besar laku di sini."
   },
   "yunosawa": {
    "name": "Air Panas Yunosawa",
    "blurb": "Kota pemandian air panas yang beruap. Tamu penginapan gampang membuka dompet."
   },
   "touge": {
    "name": "Penginapan Celah Toge",
    "blurb": "Kota singgah di celah gunung tempat pelancong mampir minum teh. Tamunya buru-buru, kedainya santai."
   },
   "joka": {
    "name": "Kota Kastel Tsurumi",
    "blurb": "Kota kastel yang terkenal dengan manisannya. Banyak orang yang rewel soal tradisi."
   },
   "yukimi": {
    "name": "Pasar Pagi Yukimi",
    "blurb": "Kota bersalju di utara. Pasar paginya buka sebelum subuh."
   },
   "monzen": {
    "name": "Kota Balai Komyo",
    "blurb": "Kota di sekitar balai tua di atas bukit, ramai oleh pengunjung dan pasar malam."
   },
   "kuroiwa": {
    "name": "Kota Tambang Kuroiwa",
    "blurb": "Kota tambang batu bara. Saat hari gajian, seluruh kota jadi hidup."
   },
   "aoba": {
    "name": "Kawasan Mahasiswa Aobadai",
    "blurb": "Kota kampus di perbukitan. Tak punya uang, tapi debat dan tawa tak ada habisnya."
   },
   "nagi": {
    "name": "Pulau Nagi",
    "blurb": "Pulau kecil yang dicapai dengan feri, tempat semua orang saling kenal."
   }
  },
  "goods": {
   "candy": {
    "name": "Permen Mint Pelangi",
    "blurb": "Omzet Bualan +20%"
   },
   "opener": {
    "name": "Si Pembuka Segala",
    "blurb": "Omzet Cerdik +25%"
   },
   "cat": {
    "name": "Pajangan Kucing Hoki",
    "blurb": "Jujur / Bantu: Hati +4"
   },
   "driver": {
    "name": "Obeng Serbaguna",
    "blurb": "Omzet +40% dengan si perajin atau pak polisi"
   },
   "fan": {
    "name": "Kipas Kertas Washi",
    "blurb": "Omzet +30% di babak terakhir (sore)"
   },
   "whistle": {
    "name": "Peluit Mainan",
    "blurb": "Dengan Kenta atau Koharu: Tawa +6, Hati +2"
   }
  },
  "endings": {
   "chaos": {
    "name": "Ricuh di Pertokoan",
    "title": "Legenda Tukang Bual",
    "text": "Obralannya begitu laris sampai kerumunan meluber, dan perkumpulan pedagang menjadikannya agenda rapat. Makoto berkemas sebelum subuh dan diam-diam menyelinap keluar kota."
   },
   "humanity": {
    "name": "Pengembara Berhati Baik",
    "title": "Selalu Disambut Pulang",
    "text": "Omzetnya pas-pasan, tapi saat pamit, tukang sayur memberinya sayuran dan toko dango membungkuskan kudapan. \"Mampir lagi kapan-kapan\" — kata-kata itulah untung terbesar."
   },
   "prosperity": {
    "name": "Lapak Laris Manis",
    "title": "Tukang Obral Terbaik Hiyori-cho",
    "text": "Ludes terjual, dompet menggembung... atau begitulah, sampai di jalan pulang ada ayah dan anak yang kesusahan, dan entah bagaimana separuh hasil hari itu berpindah tangan."
   },
   "laughter": {
    "name": "Raja Tawa",
    "title": "Penghibur Kerumunan",
    "text": "Omzetnya biasa saja. Tapi \"Aku mau dengar obralan orang itu lagi!\" — dan esok paginya, kerumunan sudah menunggu."
   },
   "wander": {
    "name": "Esok, Langit yang Lain",
    "title": "Pedagang Santai",
    "text": "Tak untung besar, tak rugi besar. Di bawah senja, Makoto memanggul bawaannya dan menuju kota berikutnya. \"Nah, besok buka lapak di mana, ya?\""
   }
  },
  "journeyEndings": {
   "j_grand": {
    "name": "Babak Puncak yang Megah",
    "title": "Pedagang Kondang",
    "text": "Sepuluh kota penuh untung, tawa, dan ikatan baru. Saat Makoto menutup lapak terakhir di pantai Nagi, setumpuk surat dari setiap kota menanti di feri."
   },
   "j_chaos": {
    "name": "Burung Pembawa Onar",
    "title": "Biang Onar Termasyhur",
    "text": "Onar mengikuti Makoto dari kota ke kota — ada hari yang berakhir dengan nyaris diusir. Bahkan sebelum tiba di pulau terakhir, kabar sudah menyebar: \"Tukang obral itu datang!\" Tetap saja, Makoto melangkah ringan."
   },
   "j_kind": {
    "name": "Jalan Kebaikan",
    "title": "Diterima di Mana Saja",
    "text": "Untungnya pas-pasan. Tapi di kesepuluh kota, kini ada yang berkata, \"Mampir lagi kapan-kapan.\" Itulah kekayaan yang paling besar."
   },
   "j_rich": {
    "name": "Pedagang Tersohor",
    "title": "Pelancong Paling Cuan",
    "text": "Sepuluh kota, laku dan laku lagi. Sambil memeluk dompet yang berat, Makoto membuka peta untuk perjalanan berikutnya."
   },
   "j_onward": {
    "name": "Lanjut ke Perjalanan Berikutnya",
    "title": "Pengembara Angin",
    "text": "Sepuluh kota tanpa untung besar atau onar besar — tapi masing-masing meninggalkan kenangan kecil. Hari ini pun, Makoto berangkat ke perjalanan berikutnya."
   }
  },
  "townEndings": {
   "shiomi": {
    "chaos": {
     "name": "Ricuh di Pelabuhan Shiomi",
     "title": "Tukang Bual Legendaris",
     "text": "Terbakar semangat oleh obralannya, para nelayan menggelar pesta besar di dermaga, dan Makoto dipanggil koperasi nelayan. Ia menyelinap pergi di belakang perahu pertama saat fajar."
    },
    "humanity": {
     "name": "Kebaikan di Angin Laut",
     "title": "Selalu Disambut Pulang",
     "text": "Omzetnya pas-pasan, tapi saat pamit, para nelayan memberinya ikan asin dan para penyelam kalung kerang. \"Balik lagi, ya!\" — terbawa angin laut, itulah untung terbesar."
    },
    "prosperity": {
     "name": "Pelabuhan Laris Manis",
     "title": "Tukang Obral Terbaik Shiomi",
     "text": "Ludes terjual, dompet menggembung... atau begitulah, sampai ia bertemu nelayan muda yang kehilangan jaringnya di dermaga, dan tahu-tahu separuh hasilnya sudah berpindah tangan."
    },
    "laughter": {
     "name": "Pelawak Pelabuhan",
     "title": "Raja Tawa",
     "text": "Omzetnya biasa saja. Tapi para nelayan terus menertawakan obralannya sambil minum — dan lagi di atas perahu esok paginya."
    },
    "wander": {
     "name": "Esok, Aroma Laut",
     "title": "Pedagang Santai",
     "text": "Tak untung besar, tak rugi besar. Memanggul bawaan di pelabuhan senja, Makoto berangkat, didorong angin laut. \"Nah, besok buka di mana, ya?\""
    }
   },
   "yunosawa": {
    "chaos": {
     "name": "Ricuh di Air Panas Yunosawa",
     "title": "Tukang Bual Legendaris",
     "text": "Para tamu pemandian yang kepanasan oleh obralannya berpesta semalaman, dan ia jadi bahan rapat para pemilik penginapan. Makoto menyelinap pergi di balik kepulan uap."
    },
    "humanity": {
     "name": "Kebaikan di Balik Uap",
     "title": "Selalu Disambut Pulang",
     "text": "Omzetnya pas-pasan, tapi saat pamit, pelayan penginapan memberinya bakpao air panas dan seorang tamu memberinya handuk. \"Datang lagi, ya\" — itulah untung terbesar."
    },
    "prosperity": {
     "name": "Kota Pemandian Laris Manis",
     "title": "Tukang Obral Terbaik Yunosawa",
     "text": "Ludes terjual, dompet menggembung... sampai ia bertemu pasangan tua yang tak sanggup membayar penginapan, dan tahu-tahu separuh hasilnya sudah berpindah tangan."
    },
    "laughter": {
     "name": "Pelawak di Balik Uap",
     "title": "Raja Tawa",
     "text": "Omzetnya biasa saja. Tapi para tamu bilang mereka \"tertawa terbahak-bahak di kolam gara-gara ingat obralan itu,\" dan esoknya datang lagi berbalut yukata."
    },
    "wander": {
     "name": "Esok, di Balik Uap",
     "title": "Pedagang Santai",
     "text": "Tak untung besar, tak rugi besar. Selesai berendam, Makoto memanggul bawaannya dan berjalan menembus uap. \"Nah, besok buka di mana, ya?\""
    }
   },
   "touge": {
    "chaos": {
     "name": "Ricuh di Celah Gunung",
     "title": "Tukang Bual Legendaris",
     "text": "Para pelancong yang menelan mentah-mentah obralannya bikin geger di jalan celah, dan ia dipanggil ke kantor kota singgah. Makoto menyelinap turun gunung di tengah kabut."
    },
    "humanity": {
     "name": "Kebaikan di Celah Gunung",
     "title": "Selalu Disambut Pulang",
     "text": "Omzetnya pas-pasan, tapi saat pamit, nyonya kedai teh membekalinya nasi kepal dan seorang sopir menyisakan kursi di truknya. \"Lewati celah ini lagi kapan-kapan\" — itulah untung terbesar."
    },
    "prosperity": {
     "name": "Penginapan Laris Manis",
     "title": "Tukang Obral Terbaik di Celah",
     "text": "Ludes terjual, dompet menggembung... sampai ia bertemu nenek pedagang yang keseleo di celah, dan tahu-tahu separuh hasilnya sudah berpindah tangan."
    },
    "laughter": {
     "name": "Pelawak Celah Gunung",
     "title": "Raja Tawa",
     "text": "Omzetnya biasa saja. Tapi para pelancong bilang mereka \"tertawa sepanjang jalan melintasi celah,\" lalu membawa ceritanya ke mana-mana."
    },
    "wander": {
     "name": "Esok, Melintasi Celah",
     "title": "Pedagang Santai",
     "text": "Tak untung besar, tak rugi besar. Selesai minum secangkir teh, Makoto memanggul bawaannya dan menuruni celah di bawah senja. \"Nah, besok buka di mana, ya?\""
    }
   },
   "joka": {
    "chaos": {
     "name": "Ricuh di Kota Kastel",
     "title": "Tukang Bual Legendaris",
     "text": "Obralannya jadi buah bibir di kota kastel, sampai pejabat kastel datang memeriksa. Makoto berkemas sebelum subuh dan diam-diam meninggalkan kota."
    },
    "humanity": {
     "name": "Kebaikan Kota Kastel",
     "title": "Selalu Disambut Pulang",
     "text": "Omzetnya pas-pasan, tapi saat pamit, gadis toko manisan memberinya kue dan tuan tua memberinya kipas perpisahan. \"Silakan datang lagi\" — itulah untung terbesar."
    },
    "prosperity": {
     "name": "Kota Kastel Laris Manis",
     "title": "Tukang Obral Terbaik Tsurumi",
     "text": "Ludes terjual, dompet menggembung... sampai ia bertemu perajin tua yang hendak menutup tokonya, dan tahu-tahu separuh hasilnya sudah berpindah tangan."
    },
    "laughter": {
     "name": "Pelawak Kota Kastel",
     "title": "Raja Tawa",
     "text": "Omzetnya biasa saja. Tapi orang bilang \"baru kali ini ada yang tertawa begitu di kota yang kaku ini,\" dan kerumunan datang lagi esok harinya."
    },
    "wander": {
     "name": "Esok, Kastel di Belakangku",
     "title": "Pedagang Santai",
     "text": "Tak untung besar, tak rugi besar. Sambil menoleh ke kastel di bawah senja, Makoto memanggul bawaannya. \"Nah, besok buka di mana, ya?\""
    }
   },
   "yukimi": {
    "chaos": {
     "name": "Ricuh di Pasar Pagi",
     "title": "Tukang Bual Legendaris",
     "text": "Obralannya bikin seisi pasar kacau balau, dan ia jadi bahan rapat panitia sekop salju. Makoto berkemas diterangi cahaya salju dan diam-diam pergi."
    },
    "humanity": {
     "name": "Kebaikan Negeri Salju",
     "title": "Selalu Disambut Pulang",
     "text": "Omzetnya pas-pasan, tapi saat pamit, ibu pedagang pasar memberinya acar dan Fuyukichi topi rajutan tangan. \"Balik lagi kalau turun salju\" — itulah untung terbesar."
    },
    "prosperity": {
     "name": "Pasar Pagi Laris Manis",
     "title": "Tukang Obral Terbaik Yukimi",
     "text": "Ludes terjual, dompet menggembung... sampai ia bertemu keluarga yang atapnya ambruk tertimpa salju, dan tahu-tahu separuh hasilnya sudah berpindah tangan."
    },
    "laughter": {
     "name": "Pelawak Pasar Pagi",
     "title": "Raja Tawa",
     "text": "Omzetnya biasa saja. Tapi orang bilang \"obralannya bikin lupa dingin,\" dan berkumpul lagi sebelum subuh esok paginya."
    },
    "wander": {
     "name": "Esok, Jalan Bersalju",
     "title": "Pedagang Santai",
     "text": "Tak untung besar, tak rugi besar. Meninggalkan jejak di salju segar, Makoto memanggul bawaannya. \"Nah, besok buka di mana, ya?\""
    }
   },
   "monzen": {
    "chaos": {
     "name": "Ricuh di Kota Balai",
     "title": "Tukang Bual Legendaris",
     "text": "Kerumunan meluber sampai ke gerbang balai, dan ia jadi bahan rapat pengurus balai. Makoto menyelinap pergi sebelum lonceng fajar berbunyi."
    },
    "humanity": {
     "name": "Kebaikan di Gerbang Balai",
     "title": "Selalu Disambut Pulang",
     "text": "Omzetnya pas-pasan, tapi saat pamit, Pak Kakunen memberinya gantungan pembawa hoki dan si kecil Chinnen diam-diam menyelipkan sebuah bakpao. \"Berkunjunglah lagi\" — itulah untung terbesar."
    },
    "prosperity": {
     "name": "Kota Balai Laris Manis",
     "title": "Tukang Obral Terbaik di Gerbang",
     "text": "Ludes terjual, dompet menggembung... sampai ia melihat ibu dan anak yang datang berkunjung tanpa sepeser pun, dan tahu-tahu separuh hasilnya sudah berpindah tangan."
    },
    "laughter": {
     "name": "Pelawak Kota Balai",
     "title": "Raja Tawa",
     "text": "Omzetnya biasa saja. Tapi banyak pengunjung yang datang \"lebih karena obralannya daripada karena balainya,\" sampai Pak Kakunen pun tersenyum kecut."
    },
    "wander": {
     "name": "Esok, Bersama Lonceng Balai",
     "title": "Pedagang Santai",
     "text": "Tak untung besar, tak rugi besar. Diiringi dentang lonceng senja, Makoto memanggul bawaannya. \"Nah, besok buka di mana, ya?\""
    }
   },
   "kuroiwa": {
    "chaos": {
     "name": "Ricuh di Kota Tambang",
     "title": "Tukang Bual Legendaris",
     "text": "Para penambang begitu bersemangat sampai mengibar-ngibarkan amplop gaji di jalan, dan ia jadi bahan rapat serikat. Makoto menyelinap pergi di tengah rombongan sif malam."
    },
    "humanity": {
     "name": "Kebaikan Kota Tambang",
     "title": "Selalu Disambut Pulang",
     "text": "Omzetnya pas-pasan, tapi saat pamit, Tome memberinya bekal makan siang dan Iwao sebongkah batu bara mengilap untuk hoki. \"Balik lagi, ya!\" — itulah untung terbesar."
    },
    "prosperity": {
     "name": "Laris di Hari Gajian",
     "title": "Tukang Obral Terbaik Kuroiwa",
     "text": "Ludes terjual, dompet menggembung... sampai ia bertemu keluarga penambang yang terluka saat bekerja, dan tahu-tahu separuh hasilnya sudah berpindah tangan."
    },
    "laughter": {
     "name": "Pelawak Kota Tambang",
     "title": "Raja Tawa",
     "text": "Omzetnya biasa saja. Tapi para penambang bilang mereka \"masih tertawa sampai di dalam terowongan,\" dan berkumpul lagi seusai sif esok harinya."
    },
    "wander": {
     "name": "Esok, Melewati Bukit Ampas",
     "title": "Pedagang Santai",
     "text": "Tak untung besar, tak rugi besar. Memandangi bukit ampas tambang yang berpendar di bawah senja, Makoto memanggul bawaannya. \"Nah, besok buka di mana, ya?\""
    }
   },
   "aoba": {
    "chaos": {
     "name": "Ricuh di Kawasan Mahasiswa",
     "title": "Tukang Bual Legendaris",
     "text": "Para mahasiswa memperdebatkan obralannya semalaman, dan ia dipanggil bagian kemahasiswaan kampus. Makoto berkemas sebelum subuh dan diam-diam menuruni bukit."
    },
    "humanity": {
     "name": "Kebaikan Kawasan Mahasiswa",
     "title": "Selalu Disambut Pulang",
     "text": "Omzetnya pas-pasan, tapi saat pamit, Manabu memberinya puisi terima kasih di sobekan buku catatan dan Bos Kafe sekantong biji kopi. \"Datang lagi, ya\" — itulah untung terbesar."
    },
    "prosperity": {
     "name": "Laris di Atas Bukit",
     "title": "Tukang Obral Terbaik Aobadai",
     "text": "Ludes terjual, dompet menggembung... sampai ia bertemu mahasiswa yang kiriman uangnya berhenti dan tak bisa bayar kuliah, dan tahu-tahu separuh hasilnya sudah berpindah tangan."
    },
    "laughter": {
     "name": "Pelawak Kawasan Mahasiswa",
     "title": "Raja Tawa",
     "text": "Omzetnya biasa saja. Tapi para mahasiswa menyebutnya \"lebih seru daripada belajar,\" dan bolos kuliah untuk berkumpul lagi esok harinya."
    },
    "wander": {
     "name": "Esok, di Balik Bukit",
     "title": "Pedagang Santai",
     "text": "Tak untung besar, tak rugi besar. Diiringi nyanyian para mahasiswa, Makoto memanggul bawaannya dan menuruni bukit. \"Nah, besok buka di mana, ya?\""
    }
   },
   "nagi": {
    "chaos": {
     "name": "Ricuh di Pulau Nagi",
     "title": "Tukang Bual Legendaris",
     "text": "Kabar obralannya menyebar ke seluruh pulau dalam semalam, dan ia jadi bahan rapat warga pulau. Makoto melompat ke feri pertama dan diam-diam pergi."
    },
    "humanity": {
     "name": "Kebaikan Pulau",
     "title": "Selalu Disambut Pulang",
     "text": "Omzetnya pas-pasan, tapi saat pamit, Nenek Kame memberinya gula merah dan Nakhoda Kaizo menyisakan kursi terbaik di feri. \"Menyeberang lagi, ya\" — itulah untung terbesar."
    },
    "prosperity": {
     "name": "Pulau Laris Manis",
     "title": "Tukang Obral Terbaik Nagi",
     "text": "Ludes terjual, dompet menggembung... sampai ia bertemu nelayan pulau yang perahunya hancur diterjang topan, dan tahu-tahu separuh hasilnya sudah berpindah tangan."
    },
    "laughter": {
     "name": "Pelawak Pulau",
     "title": "Raja Tawa",
     "text": "Omzetnya biasa saja. Tapi kata orang, \"seisi pulau menirukan obralan itu,\" dan mereka berkumpul lagi di dermaga esok harinya."
    },
    "wander": {
     "name": "Esok, Laut yang Tenang",
     "title": "Pedagang Santai",
     "text": "Tak untung besar, tak rugi besar. Memandangi laut senja yang tenang, Makoto memanggul bawaannya dan naik ke feri. \"Nah, besok buka di mana, ya?\""
    }
   }
  },
  "events": {
   "E01": {
    "title": "Si Jago Tawar",
    "product": {
     "name": "Permen Mint Pelangi",
     "blurb": "Berganti warna saat diisap — khas Hiyori-cho"
    },
    "dialogue": "Aduh, permennya mahal. Potong setengah harga, nanti kubeli tiga kantong.",
    "choices": {
     "A": {
      "text": "\"Setengah? Ini permen pelangi, Bu! Kalau harganya dipotong setengah, warnanya tinggal tiga setengah!\"",
      "result": "Penonton tergelak, dan si ibu membuka dompet sambil tertawa: \"Tiga setengah mana cukup!\""
     },
     "B": {
      "text": "\"Setengah nggak bisa. Tapi beli tiga kantong, saya kasih bonus satu!\"",
      "result": "\"Wah, pintar juga kamu,\" katanya, lalu memborong keempatnya."
     },
     "C": {
      "text": "\"Lawan mata setajam Ibu, saya nggak berkutik. Diskon dua puluh persen, khusus Ibu.\"",
      "result": "\"Mata tajam, katamu? Ohoho!\" Suasana hatinya langsung cerah."
     }
    }
   },
   "E02": {
    "title": "Coba Buktikan!",
    "product": {
     "name": "Si Pembuka Segala",
     "blurb": "Tutup stoples, kaleng, dan lainnya — cukup satu alat"
    },
    "dialogue": "Eh, eh, itu beneran bisa membuka apa saja? Buktikan sekarang!",
    "choices": {
     "A": {
      "text": "\"Gampang! Tutup stoples, pintu gudang, sampai hati gadis yang terkunci rapat — klik, semua terbuka!\"",
      "result": "\"Hati juga?!\" Teriakan Koharu menarik penonton dari ujung ke ujung jalan."
     },
     "B": {
      "text": "\"Lihat dulu baru percaya. Mbak, pinjam botol limun yang bandel itu.\"",
      "result": "Tutupnya lepas dengan bunyi cesss, dan tepuk tangan kecil pun pecah."
     },
     "C": {
      "text": "\"Jujur saja? Sebenarnya cuma bisa buka stoples dan kaleng...\"",
      "result": "\"Yah, cuma itu?\" katanya — tapi tetap membeli satu."
     }
    }
   },
   "E03": {
    "title": "Patah!",
    "product": {
     "name": "Payung Lipat Tujuh",
     "blurb": "Penemuan baru yang bisa dilipat sebesar telapak tangan"
    },
    "dialogue": "Di tengah peragaan, terdengar bunyi KRAK. \"Hei, patah tuh! Barang rongsokan begitu kamu jual?\"",
    "choices": {
     "A": {
      "text": "\"Aduh, malu saya! Contohnya rusak. Kalau ragu, ambil satu gratis.\"",
      "result": "Permintaan maafnya begitu tulus, beberapa orang tetap membeli."
     },
     "B": {
      "text": "\"Lihatlah: 'Boleh bengkok, asal semangat tak patah!' ...Oke, patah beneran. Di sini kalian ketawa!\"",
      "result": "Hening sejenak — lalu seluruh penonton meledak tertawa."
     },
     "C": {
      "text": "\"Ini bukan patah, ini berubah wujud! Saksikan — wujud keduanya!\"",
      "result": "\"Wujud kedua!\" Hebohnya menyebar sampai penonton menutup seluruh jalan."
     }
    }
   },
   "E04": {
    "title": "Sang Saingan",
    "product": {
     "name": "Pemukul Bahu Pon-Pon",
     "blurb": "Makin sering ditepuk, makin ringan bahumu"
    },
    "dialogue": "Heh heh. Maaf, Bung. Hari ini semua pembeli bakal datang ke lapakku.",
    "choices": {
     "A": {
      "text": "\"Mari, mari! Barang dia mengetuk bahu — barang saya mengetuk pintu nasib!\"",
      "result": "Kerumunan berbalik ke arahmu, dan Ginji melipat tangan dengan muka masam."
     },
     "B": {
      "text": "\"Ginji, gimana? Kita bikin lawakan duet saja.\"",
      "result": "Lawakan dadakan itu laris manis. Kedua lapak jadi ramai."
     },
     "C": {
      "text": "\"Sudah, jangan rebutan pembeli. Biar kuarahkan orang ke lapak yang cocok untuk mereka.\"",
      "result": "Ginji berkedip, lalu nyengir malu: \"Kamu orang aneh.\""
     }
    }
   },
   "E05": {
    "title": "Pertanyaan Si Bocah",
    "product": {
     "name": "Pajangan Kucing Hoki",
     "blurb": "Membawa untung... mungkin"
    },
    "dialogue": "Om, kucing ini beneran bawa hoki? Orang yang beli tahun lalu kalah undian, lho.",
    "choices": {
     "A": {
      "text": "\"Kucingnya dia pasang terbalik! Kaki kanan buat uang, kiri buat teman, dua-duanya terangkat... artinya menyerah!\"",
      "result": "Penonton terpingkal, tapi Kenta cemberut: \"Itu curang.\""
     },
     "B": {
      "text": "\"Hoki bukan datang dari kucing — kamu sendiri yang membawanya. Si kecil ini cuma menyemangati.\"",
      "result": "\"Kalau gitu, biar dia menyemangatiku,\" kata Kenta, membelinya dengan uang jajan."
     },
     "C": {
      "text": "\"Pintar kamu! Bawa saja hari ini, coba buktikan. Kalau hoki datang, baru bayar.\"",
      "result": "Kenta girang. Sorenya, ibunya datang dengan patuh untuk membayar."
     }
    }
   },
   "E06": {
    "title": "Perajin Keras Kepala",
    "product": {
     "name": "Obeng Lolos Uji Perajin",
     "blurb": "Mata cadangan untuk sekrup apa saja, besar atau kecil"
    },
    "dialogue": "Tak usah banyak omong. Coba lihat itu asli atau bukan — di jam dinding tua ini.",
    "choices": {
     "A": {
      "text": "\"Paling baik dinilai langsung dengan tangan. Silakan, coba sepuasnya.\"",
      "result": "Genzo diam-diam memutar sekrup jam itu, lalu berkata satu hal saja: \"...Lumayan.\""
     },
     "B": {
      "text": "\"Pegang ini, dan orang awam pun jadi ahli dalam semalam!\"",
      "result": "\"Jangan mengejek para ahli!\" Bentakan Genzo menggelegar sepanjang jalan."
     },
     "C": {
      "text": "\"Di tangan seperti tangan Bapak, alat apa pun jadi mahakarya.\"",
      "result": "Genzo mendengus. \"Sudah kubilang, aku tak butuh rayuan.\""
     }
    }
   },
   "E07": {
    "title": "Kena Omel",
    "dialogue": "Makoto! Ribut-ribut apa ini? Pertokoan ini bukan panggung pribadimu!",
    "choices": {
     "A": {
      "text": "\"Maaf, saya kebablasan. Biar saya bantu bersih-bersih.\"",
      "result": "Toki melotot sebentar, lalu mengangguk ke pojok: \"...Sapunya di sana.\""
     },
     "B": {
      "text": "\"Ha! Diomeli Ibu itu salah satu tontonan terkenal di jalan ini!\"",
      "result": "Penonton tertawa, tapi kerutan di dahi Toki makin dalam."
     },
     "C": {
      "text": "\"Sebagai gantinya, tolong sisihkan sebagian omzet hari ini untuk festival musim panas.\"",
      "result": "\"...Cuma bagian itu dari dirimu yang bikin aku nggak bisa marah lama-lama.\""
     }
    }
   },
   "E08": {
    "title": "Pelancong Tersesat",
    "product": {
     "name": "Kantong Selamat Jalan",
     "blurb": "Kantong jahitan tangan, kenang-kenangan agar selamat di jalan"
    },
    "dialogue": "Permisi, saya mau ke balai tua di tepi sungai, tapi saya benar-benar tersesat...",
    "choices": {
     "A": {
      "text": "\"Saya tutup lapak sebentar dan antar ke sana.\"",
      "result": "Sayori membungkuk dalam-dalam di gerbang balai, dan entah kenapa Makoto pulang sambil bersenandung."
     },
     "B": {
      "text": "\"Untuk ke balai tua, kantong ini pas sekali. Petunjuk jalannya saya tulis di baliknya.\"",
      "result": "Sayori terkikik dan membeli satu kantong."
     },
     "C": {
      "text": "\"Lurus saja ke sana! Coba juga Permen Selamat Jalan saya — habis satu permen, langsung sampai!\"",
      "result": "Sayori langsung membeli permennya... tapi lurus ke sana itu jalan buntu."
     }
    }
   },
   "E09": {
    "title": "Hujan Mendadak",
    "echo": "Genzo berseru, \"Pakai emperanku,\" dan meminjamkan atap bengkelnya. Barang dan pembeli tetap kering.",
    "product": {
     "name": "Kipas Kertas Washi",
     "blurb": "Kipas cetak tangan, pas untuk festival musim panas"
    },
    "dialogue": "Hujan deras mendadak membasahi kipas-kipas kertasmu. Penonton berteriak, \"Wah, deras! Nggak ada yang bawa payung!\"",
    "choices": {
     "A": {
      "text": "\"Lupakan barangnya! Semua, masuk ke bawah tenda lapak saya!\"",
      "result": "Berdesakan menghindari hujan, semua orang mulai merasa seperti kawan lama."
     },
     "B": {
      "text": "\"Maaf, kalau stok saya basah, tamat riwayat saya. Biar saya kemasi dulu!\"",
      "result": "Barang selamat dan sisanya laku setelah hujan reda — tapi bayangan orang-orang yang lari kebasahan masih sedikit menusuk hati."
     },
     "C": {
      "text": "\"Pakai kipas di atas kepala dan lari ke stasiun! Seratus yen saja!\"",
      "result": "Barisan orang berlari dengan kipas di atas kepala, tertawa menembus hujan."
     }
    }
   },
   "E10": {
    "title": "Pembeli Terakhir Hari Ini",
    "echo": "Kenta mengajak ibunya: \"Om ini baik banget!\" Ibunya pun sekalian membeli satu.",
    "product": {
     "name": "Kucing Hoki Terakhir",
     "blurb": "Hari ini tinggal satu"
    },
    "dialogue": "Senja itu, Kenta dan seorang tuan berpakaian rapi meraih kucing hoki terakhir bersamaan. \"Eh...\"",
    "choices": {
     "A": {
      "text": "\"Ini untukmu, Nak. Bayar saja semampu uang jajanmu.\"",
      "result": "Kenta lari sambil memeluk kucingnya, dan si tuan mengangkat topi: \"Langkah yang berkelas.\""
     },
     "B": {
      "text": "\"Kalau begitu, kita lelang! Kucing hoki terakhir untuk penawar tertinggi!\"",
      "result": "Si tuan menang dengan segepok uang, dan Kenta pulang sambil menangis."
     },
     "C": {
      "text": "\"Tuan, besok saya antarkan yang sama ke rumah Tuan. Hari ini giliran si bocah!\"",
      "result": "Keduanya pulang senang. Makoto menulis janji antaran itu di telapak tangan supaya tidak lupa."
     }
    }
   },
   "E11": {
    "title": "Pengunjung yang Berterima Kasih",
    "product": {
     "name": "Kantong Selamat Jalan",
     "blurb": "Kantong jahitan tangan, kenang-kenangan agar selamat di jalan"
    },
    "dialogue": "Terima kasih yang tadi. Saya cerita soal Anda ke semua orang di balai, dan mereka semua ingin mampir...",
    "choices": {
     "A": {
      "text": "\"Wah, wah. Saya cuma menunjukkan jalan — ini terlalu baik.\"",
      "result": "Para pengunjung membeli kantong satu demi satu, dan sebentar saja lapak pun kosong."
     },
     "B": {
      "text": "\"Mari, mari, semuanya! Bawa kantong ini, keberuntungan kalian berlipat sepuluh!\"",
      "result": "Laris, tapi Makoto tak luput melihat raut sedih kecil di wajah Sayori."
     },
     "C": {
      "text": "\"Karena sudah jauh-jauh datang — silakan, satu orang satu, gratis.\"",
      "result": "\"Anda sudah banyak membantu,\" kata para pengunjung, membungkuk berkali-kali saat pamit."
     }
    }
   },
   "E12": {
    "title": "Protes Jalan Buntu",
    "dialogue": "Makoto, pelancong muda tadi terjebak di jalan buntu! Kamu bilang apa sih ke dia?",
    "choices": {
     "A": {
      "text": "\"Gawat! Saya cari dia sekarang dan antar sendiri ke balai.\"",
      "result": "Terengah-engah, Makoto berhasil menyusul, minta maaf berkali-kali, dan mengantarnya. Saat kembali, wajah Toki sedikit melunak."
     },
     "B": {
      "text": "\"Saya malu. Saya cuma mengejar untung dan asal ngomong.\"",
      "result": "\"Bagus kalau sadar. Jangan pernah ulangi lagi.\""
     },
     "C": {
      "text": "\"Yah, jalan buntu itu cuma salah satu belokan kecil dalam hidup...\"",
      "result": "Penonton tertawa, tapi Toki berteriak, \"Ini bukan bahan lelucon!\""
     }
    }
   },
   "E13": {
    "title": "Ginji Turun Tangan",
    "product": {
     "name": "Pemukul Bahu Pon-Pon",
     "blurb": "Makin sering ditepuk, makin ringan bahumu"
    },
    "dialogue": "Hei Bung, daganganku sudah ludes. Pembeliku kuoper ke kamu — gimana kalau duet lawak lagi?",
    "choices": {
     "A": {
      "text": "\"Sudah kutunggu-tunggu! Duet lawak kondang Hiyori-cho, babak kedua!\"",
      "result": "Lawakan dengan waktu yang pas menarik kerumunan, dan dagangan laris sampai tutup."
     },
     "B": {
      "text": "\"Terima kasih banyak. Akan kubilang ke semua orang bahwa Ginji yang mengirim mereka.\"",
      "result": "Pembeli bolak-balik di antara dua lapak, dan Ginji tertawa: \"Kita saling jaga.\""
     },
     "C": {
      "text": "\"Semua pembeli kirimanmu sekarang milikku!\"",
      "result": "Omzet naik, tapi Ginji berbalik badan: \"Air susu dibalas air tuba, ya.\""
     }
    }
   },
   "E14": {
    "title": "Balas Dendam Ginji",
    "product": {
     "name": "Permen Mint Pelangi",
     "blurb": "Berganti warna saat diisap — khas Hiyori-cho"
    },
    "dialogue": "Heh, tadi kamu menang telak. Sekarang aku jual permen yang sama setengah harga!",
    "choices": {
     "A": {
      "text": "\"Permen setengah harga, warnanya juga setengah! Pelangi asli cuma ada di sini!\"",
      "result": "Perang harga berubah jadi adu ledek, dan jalanan penuh orang yang menonton."
     },
     "B": {
      "text": "\"Maaf soal tadi. Gimana kalau kita berhenti rebutan pembeli?\"",
      "result": "Ginji mengusap hidung. \"...Asal kamu paham,\" katanya, lalu memasang lagi label harga lamanya."
     },
     "C": {
      "text": "\"Permen setengah hargamu kuambil, kutambah obralanku, lalu kujual dua kali lipat. Setuju?\"",
      "result": "Ginji tertawa tak percaya, dan entah bagaimana balas dendam itu berubah jadi jualan bareng."
     }
    }
   },
   "E15": {
    "title": "Patroli Pak Polisi",
    "product": {
     "name": "Izin Lapak Kaki Lima",
     "blurb": "Sudah diurus dengan benar... katanya"
    },
    "dialogue": "Selamat sore. Sekadar patroli. Lapak ini terdaftar resmi?",
    "choices": {
     "A": {
      "text": "\"Ya, ini dia. Kalau ada yang kurang, segera saya lengkapi.\"",
      "result": "Pak polisi memeriksa izinnya, mengangguk — \"Bagus sekali\" — lalu membeli sebungkus permen."
     },
     "B": {
      "text": "\"Semua beres. Dan barang ini juga bikin bahu Bapak yang kaku jadi beres.\"",
      "result": "Pak polisi berdeham, tapi sudut bibirnya berkedut."
     },
     "C": {
      "text": "\"Terdaftar? Obralan saya inilah satu-satunya izin yang saya perlukan!\"",
      "result": "\"Tunjukkan izinmu!\" Mendengar bentakan pak polisi, penonton bubar."
     }
    }
   },
   "E16": {
    "title": "Cuma Lihat-Lihat",
    "product": {
     "name": "Si Pembuka Segala",
     "blurb": "Tutup stoples, kaleng, dan lainnya — cukup satu alat"
    },
    "dialogue": "Hm, kelihatannya menarik. Tapi aku cuma lihat-lihat, ya.",
    "choices": {
     "A": {
      "text": "\"Lihat-lihat gratis! Tapi sekali lihat, tangan Anda bakal membuka dompet sendiri!\"",
      "result": "\"Sendiri!\" Shinji tertawa — dan benar-benar membuka dompetnya."
     },
     "B": {
      "text": "\"Lihat gratis, tapi lebih paham kalau dipegang. Ayo, coba pegang.\"",
      "result": "Begitu ada di tangannya, Shinji bergumam, \"Wah, ini enak juga.\""
     },
     "C": {
      "text": "\"Silakan lihat-lihat. Kalau nggak suka, nggak usah beli.\"",
      "result": "\"Oke, nggak beli,\" kata Shinji, lalu pergi tanpa membeli apa pun."
     }
    }
   },
   "E17": {
    "title": "Cerita Lama Nenek Ume",
    "product": {
     "name": "Kipas Kertas Washi",
     "blurb": "Kipas cetak tangan, pas untuk festival musim panas"
    },
    "dialogue": "Tahu nggak, dulu jalan ini penuh lapak malam. Banyak tukang obral sepertimu waktu itu...",
    "choices": {
     "A": {
      "text": "\"Oh ya? Terus gimana? Pelan-pelan saja, Nek, saya dengarkan.\"",
      "result": "Setelah mengobrol lama, Nenek Ume membeli tiga kipas: \"Itu karena kamu mau mendengarkan.\""
     },
     "B": {
      "text": "\"Dibanding tukang obral zaman Nenek, saya ini cuma pembuka acara.\"",
      "result": "\"Oh iya, tukang obral zaman dulu itu...\" Ceritanya makin seru, dan orang-orang berkumpul ikut mendengarkan."
     },
     "C": {
      "text": "\"Nek, pasti dulu Nenek gadis paling cantik sekampung.\"",
      "result": "\"Rayuan nggak ada untungnya,\" katanya — meski wajahnya tak tampak kesal."
     }
    }
   },
   "E18": {
    "title": "Buletin Kampung",
    "product": {
     "name": "Pajangan Kucing Hoki",
     "blurb": "Membawa untung... mungkin"
    },
    "dialogue": "Hei, mau lapakmu kutulis di buletin kampung? Enaknya ditulis apa?",
    "choices": {
     "A": {
      "text": "\"Tulis: 'Si pembawa hoki telah tiba di Hiyori-cho. Kucing ini dijamin bikin menang lotre!'\"",
      "result": "Esok paginya, pembaca menyerbu lapak sambil menagih, \"Jadi kapan kami menang?\""
     },
     "B": {
      "text": "\"Gimana kalau: 'Butuh uluran kaki? Maaf, kucing hoki kami tidak disewakan.'\"",
      "result": "Pembaca terkekeh membaca kalimat itu, dan lumayan banyak yang mampir."
     },
     "C": {
      "text": "\"Cukup: 'Lapak kaki lima kecil. Mampirlah kalau sempat.' Itu sudah cukup.\"",
      "result": "Kalimat sederhana itu diterima baik, dan tetangga berdatangan satu per satu."
     }
    }
   },
   "E19": {
    "title": "Pelangi Setengah Jadi",
    "product": {
     "name": "Permen Mint Pelangi",
     "blurb": "Berganti warna saat diisap — khas Hiyori-cho"
    },
    "dialogue": "Hei, kamu! Permen yang kubeli cuma ganti tiga warna!",
    "choices": {
     "A": {
      "text": "\"Maaf, Bu — mungkin kena lembap jadi pudar. Saya tukar dengan yang baru.\"",
      "result": "\"Wah, gampang juga,\" kata Matsuko, ceria lagi — dan membeli satu kantong lagi."
     },
     "B": {
      "text": "\"Senyum Ibu yang akan melengkapi empat warna sisanya.\"",
      "result": "\"Pintar merayu,\" Matsuko tertawa, dan sekalian membeli dua kantong."
     },
     "C": {
      "text": "\"Kalau tujuh warna nggak kelihatan, pasti hati Ibu sedang mendung!\"",
      "result": "\"Hati siapa yang mendung?!\" Suara Matsuko menggema sepanjang jalan."
     }
    }
   },
   "E20": {
    "title": "Barisan Bocah",
    "product": {
     "name": "Permen Mint Pelangi",
     "blurb": "Berganti warna saat diisap — khas Hiyori-cho"
    },
    "dialogue": "Om, aku bawa teman-teman! Kasih kami cobain permennya dong!",
    "choices": {
     "A": {
      "text": "\"Baiklah, masing-masing satu — ayo!\"",
      "result": "Tertarik sorak anak-anak, para orang tua membeli permen satu demi satu."
     },
     "B": {
      "text": "\"Contoh gratis buat yang bisa jawab teka-teki! Permen apa yang berganti warna saat diisap?\"",
      "result": "\"Permen Mint Pelangi!\" seru anak-anak serempak, dan orang dewasa yang lewat pun berhenti melihat."
     },
     "C": {
      "text": "\"Isap satu, dijamin ulangan besok dapat seratus!\"",
      "result": "Anak-anak membeli dengan gembira, tapi Makoto punya firasat orang tua mereka bakal protes nanti."
     }
    }
   },
   "E21": {
    "title": "Salah Barang",
    "product": {
     "name": "Pemukul Bahu Pon-Pon",
     "blurb": "Makin sering ditepuk, makin ringan bahumu"
    },
    "dialogue": "Seorang penonton berseru: \"Hei Bung, yang kamu kasih ke pembeli tadi itu penggaruk punggung, bukan pemukul bahu!\"",
    "choices": {
     "A": {
      "text": "\"Gawat! Saya kejar dan tukar!\"",
      "result": "Makoto menyusul di ujung jalan dan menukarnya. \"Maaf merepotkan,\" kata si pembeli sambil tertawa."
     },
     "B": {
      "text": "\"Penggaruk dipakai menepuk bahu, jadilah pemukul; pemukul dipakai menggaruk punggung, jadilah penggaruk. Dua-duanya benar!\"",
      "result": "Penonton terbahak mendengar logika yang sama sekali tak masuk akal itu."
     },
     "C": {
      "text": "\"Mohon maaf. Kalau pembeli itu datang lagi, dia dapat dua-duanya.\"",
      "result": "\"Nah, itu baru pedagang sejati!\" seru seseorang dari kerumunan."
     }
    }
   },
   "E22": {
    "title": "Permintaan Genzo",
    "product": {
     "name": "Obeng Lolos Uji Perajin",
     "blurb": "Mata cadangan untuk sekrup apa saja, besar atau kecil"
    },
    "dialogue": "...Aku mau kasih hadiah ulang tahun untuk cucuku. Ada yang pantas untuk cucu seorang perajin?",
    "choices": {
     "A": {
      "text": "\"Jujur, saya nggak tahu barang saya memenuhi standar Bapak. Mari kita pilih bersama.\"",
      "result": "Mereka memeriksa semuanya bersama, dan Genzo mengambil obeng kecil: \"Yang ini.\""
     },
     "B": {
      "text": "\"Bilang ke cucu Bapak, alat ini namanya 'Murid Kakek Nomor Satu.'\"",
      "result": "Genzo tertawa lepas — \"Bagus itu\" — dan membeli dua."
     },
     "C": {
      "text": "\"Cucu Bapak pasti jadi ahli, apa pun alat yang Bapak berikan.\"",
      "result": "\"Tak usah merayu.\" Genzo merengut dan pergi tanpa membeli."
     }
    }
   },
   "E23": {
    "title": "Persiapan Festival",
    "dialogue": "Makoto, maaf merepotkan, tapi kami kurang orang untuk membangun menara festival. Lapakmu bagaimana?",
    "choices": {
     "A": {
      "text": "\"Saya tutup dan bantu! Urusan angkat-angkat serahkan ke saya.\"",
      "result": "Setelah sore penuh keringat, Toki menyodorkan sebotol limun dingin."
     },
     "B": {
      "text": "\"Saya bantu — sekalian obral dari atas menara!\"",
      "result": "Obralan dari menara laris, meski pekerjaannya agak molor."
     },
     "C": {
      "text": "\"Kalau Ibu yang memimpin, nggak perlu tambah orang!\"",
      "result": "\"Omong doang, seperti biasa.\" Toki menghela napas dan pergi mencari orang lain."
     }
    }
   },
   "E24": {
    "title": "Pesanan Besar",
    "product": {
     "name": "Kipas Kertas Washi",
     "blurb": "Kipas cetak tangan, pas untuk festival musim panas"
    },
    "dialogue": "Perkumpulan warga mau seratus kipas untuk tari musim panas. Pasti kamu kasih potongan grosir, kan?",
    "choices": {
     "A": {
      "text": "\"Untuk seratus, nama perkumpulan saya cetak di setiap kipas.\"",
      "result": "\"Nah, itu baru perhatian!\" Matsuko menaruh uang muka dengan senang."
     },
     "B": {
      "text": "\"Saya nggak bisa menolak mata paling tajam sekampung. Diskon tiga puluh persen!\"",
      "result": "\"Kamu paham,\" kata Matsuko, mengecap formulir pesanan dengan riang."
     },
     "C": {
      "text": "\"Kenapa cuma seratus? Beli dua ratus, tahun depan aman — itu baru gaya!\"",
      "result": "\"Jangan kebablasan,\" dengus Matsuko, lalu memangkas pesanan jadi delapan puluh."
     }
    }
   },
   "E25": {
    "title": "Anak Hilang",
    "dialogue": "Senja itu, seorang gadis kecil menangis di depan lapak. Penonton: \"Kayaknya dia tersesat. Ada yang kenal?\"",
    "choices": {
     "A": {
      "text": "\"Lupakan lapaknya — ayo kita cari orang tuanya! Sudah, nggak apa-apa, Nak.\"",
      "result": "Seisi jalan memanggil bersama-sama, dan ibunya bergegas datang sambil membungkuk berkali-kali."
     },
     "B": {
      "text": "\"Nih, isap permen ini. Sebelum warnanya ganti tiga kali, ibumu pasti sudah datang.\"",
      "result": "Selagi ia asyik melihat warnanya berganti, ibunya benar-benar datang."
     },
     "C": {
      "text": "\"Panggilan untuk orang tua anak hilang — silakan merapat! Sekalian beli oleh-oleh!\"",
      "result": "Obralan itu menemukan orang tuanya, tapi ada yang menyeletuk: \"Jangan pakai anak hilang buat cari pembeli!\""
     }
    }
   },
   "E26": {
    "title": "Lomba Obral",
    "product": {
     "name": "Permen Mint Pelangi",
     "blurb": "Berganti warna saat diisap — khas Hiyori-cho"
    },
    "dialogue": "Malam ini ada lomba obral di pertokoan. Pelancong juga boleh ikut. Mau daftar?",
    "choices": {
     "A": {
      "text": "\"Saya ikut! Saksikan obralan terhebat se-Jepang!\"",
      "result": "Obralan yang heboh bikin penonton berdiri. Tak dapat piala, tapi permennya laku keras."
     },
     "B": {
      "text": "\"Seorang pedagang kelana, menyuguhkan satu obralan untuk Hiyori-cho!\"",
      "result": "Obralan yang dirajut dengan produk khas setempat menuai tawa besar — dan hadiah khusus."
     },
     "C": {
      "text": "\"Malam ini saya duduk di bangku penonton dan belajar dari obralan semua orang.\"",
      "result": "\"Rendah hati sekali,\" Toki tertawa, dan para peserta memesan permen dari lapak."
     }
    }
   },
   "S01": {
    "title": "Merayakan Tangkapan Besar",
    "product": {
     "name": "Pajangan Kucing Hoki",
     "blurb": "Membawa untung... mungkin"
    },
    "dialogue": "Tangkapan besar hari ini! Ayo, Bung, kasih kami obralan yang pantas buat perayaan!",
    "choices": {
     "A": {
      "text": "\"Kucing hoki pemanggil ikan! Besok jaring kalian bakal jebol saking penuhnya!\"",
      "result": "Para nelayan tertawa terbahak dan membeli satu kucing hoki untuk tiap perahu."
     },
     "B": {
      "text": "\"Itulah juragan kita — lelaki paling jantan di lautan!\"",
      "result": "\"Sudahlah. Omongan itu kayak ikan — yang penting segar,\" si juragan tertawa menepisnya."
     },
     "C": {
      "text": "\"Biar saya bantu menambal jaring. Obralnya nanti saja.\"",
      "result": "Selesai menambal, para nelayan memberinya ikan asin — \"Tanda terima kasih\" — dan membeli beberapa barang juga."
     }
    }
   },
   "S02": {
    "title": "Permintaan Si Penyelam",
    "product": {
     "name": "Kipas Kertas Washi",
     "blurb": "Kipas cetak tangan, pas untuk festival musim panas"
    },
    "dialogue": "Ada sesuatu yang bisa jadi kenangan musim panas buat anak-anak di pantai ini?",
    "choices": {
     "A": {
      "text": "\"Bukan barang mewah, tapi kipas ini pas untuk tangan kecil.\"",
      "result": "Minami membeli satu kipas untuk tiap anak, dan pantai pun bermekaran kipas."
     },
     "B": {
      "text": "\"Lempar permen ini ke laut, jadilah ikan pelangi... ya nggak lah. Tapi anak-anak suka.\"",
      "result": "\"Nggak jadi?\" Minami tertawa lepas dan membeli sekantong besar."
     },
     "C": {
      "text": "\"Tiup peluit ini, lumba-lumba bakal datang!\"",
      "result": "Anak-anak meniup peluit seharian, dan pantai jadi hiruk-pikuk."
     }
    }
   },
   "S03": {
    "title": "Peringatan Badai",
    "dialogue": "Hei, badai datang sore ini! Muatan di dermaga harus diamankan!",
    "choices": {
     "A": {
      "text": "\"Saya tutup lapak dan bantu!\"",
      "result": "Tepat saat peti terakhir dipindahkan, hujan turun. Para nelayan kini memandang Makoto dengan cara berbeda."
     },
     "B": {
      "text": "\"Sebelum badai datang — obral tanpa harga badai!\"",
      "result": "Pembeli menit terakhir memborong stok, tapi Makoto melewatkan kerja bakti."
     },
     "C": {
      "text": "\"Maaf, saya harus mengamankan barang saya dulu.\"",
      "result": "Barangnya selamat, tapi Makoto tak pernah benar-benar masuk ke lingkaran para nelayan."
     }
    }
   },
   "S04": {
    "title": "Kembang Api di Pantai",
    "product": {
     "name": "Permen Mint Pelangi",
     "blurb": "Berganti warna saat diisap — khas Hiyori-cho"
    },
    "dialogue": "Malam ini ada kembang api kecil di pantai. Kamu mau buka lapak?",
    "choices": {
     "A": {
      "text": "\"Di sela tiap kembang api, saya luncurkan obralan saya sendiri!\"",
      "result": "Kembang api dan obralan bergantian, seisi pantai bersorak, dan barang ludes sampai habis."
     },
     "B": {
      "text": "\"Daripada jualan, mari bagikan kembang api tangan ke anak-anak.\"",
      "result": "Makoto tak akan pernah lupa wajah anak-anak yang diterangi percikan kecil itu."
     },
     "C": {
      "text": "\"Kembang api terbesar di pelabuhan ini? Obralan saya!\"",
      "result": "Begitu meriahnya sampai perahu-perahu penonton memadati pantai, dan para nelayan memarahi semua orang."
     }
    }
   },
   "Y01": {
    "title": "Juragan Muda Penginapan",
    "product": {
     "name": "Permen Mint Pelangi",
     "blurb": "Berganti warna saat diisap — khas Hiyori-cho"
    },
    "dialogue": "Ada oleh-oleh seru untuk tamu penginapanku? Kalau laku, kutaruh di meja depan.",
    "choices": {
     "A": {
      "text": "\"Dipilih oleh juragan muda penginapan terbaik di Yunosawa? Sungguh kehormatan.\"",
      "result": "Si juragan muda membusungkan dada dan memajang barang-barang itu di meja depan."
     },
     "B": {
      "text": "\"Bagaimana kalau permen pelangi edisi Yunosawa yang berganti warna kena uap?\"",
      "result": "Kata \"edisi khusus\" ampuh sekali, dan tamu penginapan memborongnya."
     },
     "C": {
      "text": "\"Jujur, nggak ada yang mengalahkan bakpao kukus khas sini.\"",
      "result": "\"Yah, itu nggak banyak membantu,\" kata si juragan muda, lesu."
     }
    }
   },
   "Y02": {
    "title": "Pertanyaan Tamu Pemandian",
    "product": {
     "name": "Pemukul Bahu Pon-Pon",
     "blurb": "Makin sering ditepuk, makin ringan bahumu"
    },
    "dialogue": "Punggungku lagi encok. Ada yang bisa meringankannya?",
    "choices": {
     "A": {
      "text": "\"Yang bisa menyembuhkan, nggak ada. Tapi pemukul bahu ini mungkin sedikit membantu.\"",
      "result": "\"Aku suka kejujuranmu,\" Shigezo tersenyum, dan membeli dua."
     },
     "B": {
      "text": "\"Dengan pemukul ini, punggung Bapak bakal terasa dua puluh tahun lagi dalam sekejap!\"",
      "result": "Shigezo mengernyit. \"Lebih manjur dari air panas? Omonganmu besar sekali,\" katanya sambil menggeleng."
     },
     "C": {
      "text": "\"Biar saya bawakan tas Bapak ke penginapan.\"",
      "result": "Sampai di penginapan, Shigezo membeli tiga oleh-oleh: \"Untuk jerih payahmu.\""
     }
    }
   },
   "Y03": {
    "title": "Obral dari Kolam Rendam Kaki",
    "product": {
     "name": "Si Pembuka Segala",
     "blurb": "Tutup stoples, kaleng, dan lainnya — cukup satu alat"
    },
    "dialogue": "Penonton: \"Hei Bung, obral dong sambil rendam kaki!\"",
    "choices": {
     "A": {
      "text": "\"Airnya pas, obralan saya juga pas!\"",
      "result": "Para perendam kaki tertawa dan membeli sesuatu setiap kali naik dari kolam."
     },
     "B": {
      "text": "\"Rendam kaki di kolam ini, khasiat barang saya jadi berlipat ganda!\"",
      "result": "Orang-orang membanjiri kolam rendam kaki, dan penginapan protes karena terlalu sesak."
     },
     "C": {
      "text": "\"Kolam rendam kaki itu buat berendam. Dagang bisa menunggu — hari ini saya menikmati airnya.\"",
      "result": "Sambil mengobrol di air hangat, pembeli mulai berdatangan sendiri."
     }
    }
   },
   "Y04": {
    "title": "Pentas di Jamuan",
    "dialogue": "Aku ingin kamu tampil di jamuan malam ini. Satu obralan saja — bayarannya lumayan.",
    "choices": {
     "A": {
      "text": "\"Dengan obralan terhebat di negeri ini, aula jamuan ini akan saya jungkir-balikkan!\"",
      "result": "Aula jadi heboh. Satu nampan terbalik, tapi tak ada yang peduli."
     },
     "B": {
      "text": "\"Diundang ke jamuan penginapan Anda — pedagang keliling tak bisa minta lebih.\"",
      "result": "Si juragan muda, dengan hati riang, memberi tip besar."
     },
     "C": {
      "text": "\"Tak perlu bayaran. Anggap saja terima kasih untuk semua orang di penginapan.\"",
      "result": "Para pegawai begitu terharu oleh pertunjukan gratis itu sampai berjajar mengantar Makoto esok paginya."
     }
    }
   },
   "S05": {
    "title": "Rebutan Tempat di Pasar Pagi",
    "product": {
     "name": "Permen Mint Pelangi",
     "blurb": "Berganti warna saat diisap — khas Hiyori-cho"
    },
    "dialogue": "Penonton: \"Pasar pagi sudah mulai! Kamu mau buka di mana, Bung?\"",
    "choices": {
     "A": {
      "text": "\"Pas di sebelah tukang ikan — harganya murah sampai ikannya pun kaget!\"",
      "result": "Tukang ikan pun tertawa, dan pembeli bolak-balik di antara kedua lapak."
     },
     "B": {
      "text": "\"Di ujung saja. Saya buka di tempat yang nggak mengganggu siapa-siapa.\"",
      "result": "Pilihan sederhana itu meninggalkan kesan baik, dan orang pasar mampir melihat-lihat."
     },
     "C": {
      "text": "\"Tempat terbaik, persis di tengah pasar, punya saya!\"",
      "result": "Pecah rebutan tempat, dan pengurus pasar memanggil Makoto."
     }
    }
   },
   "Y05": {
    "title": "Oleh-Oleh Selepas Mandi",
    "product": {
     "name": "Kipas Kertas Washi",
     "blurb": "Kipas cetak tangan, pas untuk festival musim panas"
    },
    "dialogue": "Penonton: \"Habis berendam, badan segar banget. Tunjukkan sesuatu yang seru!\"",
    "choices": {
     "A": {
      "text": "\"Baru selesai berendam? Coba permen ini — hangatnya kayak berendam sekali lagi!\"",
      "result": "Para tamu berbalut yukata membeli permen sambil tertawa lepas."
     },
     "B": {
      "text": "\"Kipasi badan sebelum masuk angin... eh, malah masuk angin dong!\"",
      "result": "Lawakan tunggal itu bikin tamu pemandian terpingkal, dan kipasnya laku."
     },
     "C": {
      "text": "\"Hati-hati langkahnya. Biar saya bawakan lentera sampai penginapan.\"",
      "result": "Setelah Makoto menerangi jalan pulang mereka, esok paginya semua tamu mampir ke lapak."
     }
    }
   },
   "T01": {
    "title": "Rehat di Celah",
    "product": {
     "name": "Permen Mint Gunung",
     "blurb": "Satu butir, tanjakan pun terasa sejuk"
    },
    "dialogue": "Semua yang melintasi celah ini kelelahan. Ada sesuatu yang bisa bikin mereka segar?",
    "choices": {
     "A": {
      "text": "\"Biar saya bantu antar tehnya dulu, Bu. Permennya nanti saja.\"",
      "result": "Setelah teh tersaji, para pelancong menanyakan \"permen anak muda itu.\""
     },
     "B": {
      "text": "\"Permen mint. Nggak bisa saya bilang menghilangkan lelah, tapi menyegarkan.\"",
      "result": "\"Jujur sekali,\" Oshin tertawa, lalu menaruh permennya di rak kedai teh."
     },
     "C": {
      "text": "\"Isap satu, kalian bakal terbang melintasi celah!\"",
      "result": "Pelancong yang gagal terbang kembali untuk protes, dan kedai teh pun geger."
     }
    }
   },
   "T02": {
    "title": "Di Bak Truk",
    "product": {
     "name": "Radio Engkol",
     "blurb": "Tanpa baterai — tetap bunyi di celah gunung"
    },
    "dialogue": "Hei, jalan celah ini membosankan setengah mati. Jual sesuatu yang meriah!",
    "choices": {
     "A": {
      "text": "\"Di puncak celah, radio ini bisa tangkap siaran luar negeri!\"",
      "result": "Genta dengan senang membeli satu dan melaju sambil memutarnya keras-keras dari bak truk."
     },
     "B": {
      "text": "\"Dengan radio, jalan gunung yang membosankan pun jadi gedung lawak.\"",
      "result": "\"Gedung lawak, ya? Suka!\" Genta membeli juga untuk kawan-kawannya."
     },
     "C": {
      "text": "\"Raja Celah Gunung! Lihat lihainya dia menyetir!\"",
      "result": "\"Rayuan nggak bikin kamu dapat tumpangan,\" Genta mengangkat bahu."
     }
    }
   },
   "T03": {
    "title": "Berteduh dari Hujan",
    "product": {
     "name": "Payung Kertas Minyak",
     "blurb": "Andalan saat hujan mendadak"
    },
    "dialogue": "Aduh, tiba-tiba hujan deras! Para pelancong bakal basah kuyup!",
    "choices": {
     "A": {
      "text": "\"Bayar payungnya nanti saja. Semua, masuk ke bawah emperan!\"",
      "result": "Saat hujan reda, para pelancong berterima kasih satu per satu, dan Oshin mentraktirnya teh."
     },
     "B": {
      "text": "\"Payung kertas di celah yang berhujan — indah seperti lukisan.\"",
      "result": "Dibilang bakal tampak seperti lukisan, para pelancong memborong payung satu demi satu."
     },
     "C": {
      "text": "\"Payung ini bahkan menangkal petir!\"",
      "result": "Saat itu juga petir sungguhan menyambar, dan para pelancong menjatuhkan payung lalu kabur."
     }
    }
   },
   "T04": {
    "title": "Sopir Angkutan Celah",
    "product": {
     "name": "Kompas Saku",
     "blurb": "Temukan utara meski tersesat di celah"
    },
    "dialogue": "Bung, malam ini aku angkut barang melintasi celah. Gimana kalau satu transaksi besar terakhir?",
    "choices": {
     "A": {
      "text": "\"Dengan kompas ini, nyetir di celah malam hari serasa siang bolong!\"",
      "result": "Genta mengumpulkan kawan-kawan sopirnya, dan mereka memborong satu kotak."
     },
     "B": {
      "text": "\"Kalau tersesat, hadaplah ke utara. Hidup dan jalan gunung itu mirip.\"",
      "result": "\"Kena banget!\" Genta menepuk lutut dan menyebarkan kabarnya."
     },
     "C": {
      "text": "\"Celah ini berbahaya di malam hari. Lebih baik tunggu pagi daripada mengandalkan kompas.\"",
      "result": "Dengan berat hati Genta menunda, dan esok paginya membeli dua kompas sebagai tanda terima kasih."
     }
    }
   },
   "T05": {
    "title": "Penonton di Kedai Teh",
    "product": {
     "name": "Lonceng Angin",
     "blurb": "Berdenting merdu diterpa angin gunung"
    },
    "dialogue": "Penonton: \"Anginnya dingin di atas sini. Bikin kami ketawa, Bung!\"",
    "choices": {
     "A": {
      "text": "\"Lonceng yang berdenting diterpa angin celah — bawa pulang, sejuk sepanjang musim panas!\"",
      "result": "Penonton tergelak, dan lonceng angin laku sebagai oleh-oleh."
     },
     "B": {
      "text": "\"Kalian semua melintasi celah? Kuat sekali kaki kalian!\"",
      "result": "Para pelancong yang dipuji nyengir malu dan membeli lonceng sambil lalu."
     },
     "C": {
      "text": "\"Kalau lonceng ini berdenting, tengu bakal muncul!\"",
      "result": "Anak-anak menangis, dan nyonya kedai teh memarahinya."
     }
    }
   },
   "J01": {
    "title": "Jalan-Jalan Sang Sesepuh",
    "product": {
     "name": "Kuas Halus",
     "blurb": "Kuas bermutu yang lancar dipakai menulis"
    },
    "dialogue": "Kau di sana. Kalau berjualan di kota ini, kuharap obralanmu pantas?",
    "choices": {
     "A": {
      "text": "\"Kuas yang ingin saya tunjukkan kepada penikmat seni seperti Tuan.\"",
      "result": "Sang sesepuh mengangguk puas dan membeli tiga kuas."
     },
     "B": {
      "text": "\"Bagus, tapi tidak istimewa. Tapi soal enaknya dipakai menulis, saya jamin.\"",
      "result": "\"Jujur. Bagus,\" kata sang sesepuh, mencobanya, lalu membeli satu."
     },
     "C": {
      "text": "\"Menulis pakai ini, tulisan Tuan bagus dengan sendirinya... ya, nggak juga sih.\"",
      "result": "\"Lancang,\" sang sesepuh mengernyit, dan hanya penonton yang terkikik."
     }
    }
   },
   "J02": {
    "title": "Gadis Toko Manisan",
    "product": {
     "name": "Cetakan Dango",
     "blurb": "Bikin dango kota kastel di rumah"
    },
    "dialogue": "Akhir-akhir ini dango kami kurang laku. Ada ide bagus?",
    "choices": {
     "A": {
      "text": "\"Tiga dango satu tusuk. Datang bertiga, gratis satu tusuk?\"",
      "result": "Chiyo bertepuk tangan gembira dan memasang papan baru. Ia membeli cetakan sebagai tanda terima kasih."
     },
     "B": {
      "text": "\"Hari ini dango kalian kita jual juga di lapak saya.\"",
      "result": "Dengan lapak dan toko manisan bersebelahan, keduanya laris."
     },
     "C": {
      "text": "\"Dango dari cetakan ini pernah disantap sang tuan kastel sendiri!\"",
      "result": "\"Bohong, kan?\" Chiyo langsung tahu, dan gosip menyebar ke seluruh kota."
     }
    }
   },
   "J03": {
    "title": "Upacara Minum Teh di Kastel",
    "product": {
     "name": "Pengocok Teh",
     "blurb": "Untuk berlatih upacara minum teh"
    },
    "dialogue": "Malam ini ada upacara minum teh di kastel. Mari kita lihat apakah barangmu lolos di mata ahli teh?",
    "choices": {
     "A": {
      "text": "\"Saya tak bisa menjamin lolos. Tapi setiap barang buatan tangan.\"",
      "result": "Sang sesepuh menceritakan hal itu di upacara, dan para ahli teh datang mencari pengocok."
     },
     "B": {
      "text": "\"Kalau lolos di mata Tuan, pasti lolos di mata siapa pun.\"",
      "result": "Senang, sang sesepuh membeli beberapa sebagai hadiah untuk upacara."
     },
     "C": {
      "text": "\"Kocok sampai berbusa, obrolan pun ikut berbunga!\"",
      "result": "\"Jangan meremehkan upacara minum teh!\" bentak sang sesepuh."
     }
    }
   },
   "J04": {
    "title": "Festival Malam Kota Kastel",
    "product": {
     "name": "Lampion Kertas",
     "blurb": "Lampion buatan tangan untuk festival malam"
    },
    "dialogue": "Malam ini festival malam kota kastel. Mau kerja sama untuk dorongan terakhir?",
    "choices": {
     "A": {
      "text": "\"Dango di satu tangan, lampion di tangan lain... makannya terpaksa pakai mulut saja!\"",
      "result": "Chiyo tertawa lepas, dan duet mereka menarik kerumunan festival."
     },
     "B": {
      "text": "\"Cahaya untuk jalan yang gelap. Lampion gratis untuk para lansia.\"",
      "result": "Di jalan yang kini terang, Chiyo tersenyum: \"Kamu orang baik.\""
     },
     "C": {
      "text": "\"Lampion ini dulu tergantung di menara utama kastel!\"",
      "result": "Seorang pejabat kastel datang memeriksa, dan festival sempat kacau."
     }
    }
   },
   "J05": {
    "title": "Penonton Kota Kastel",
    "product": {
     "name": "Boneka Kokeshi",
     "blurb": "Boneka kayu sederhana pahatan perajin setempat"
    },
    "dialogue": "Penonton: \"Orang kota kastel itu matanya jeli. Jadi, kamu mau jualan bagaimana?\"",
    "choices": {
     "A": {
      "text": "\"Setiap kokeshi dipahat dengan tangan. Tak ada dua wajah yang sama.\"",
      "result": "Penonton membanding-bandingkan wajahnya, dan masing-masing membeli yang paling disukai."
     },
     "B": {
      "text": "\"Boneka-boneka ini mirip sekali dengan kalian — wajah-wajah yang jeli!\"",
      "result": "Tawa meledak — \"Yang itu mirip nenekku!\" — dan bonekanya cepat laku."
     },
     "C": {
      "text": "\"Pembeli kota kastel seleranya tinggi sekali!\"",
      "result": "\"Kamu paham,\" kata penonton dengan senang, lalu membeli."
     }
    }
   },
   "W01": {
    "title": "Pasar Sebelum Subuh",
    "product": {
     "name": "Sarung Tangan Wol",
     "blurb": "Usir dinginnya pasar pagi"
    },
    "dialogue": "Buka lapak di pagi sebeku ini? Nyalimu besar juga. Jual apa?",
    "choices": {
     "A": {
      "text": "\"Sarung tangan wol. Rajutannya kasar, tapi hangatnya sungguhan.\"",
      "result": "Fumi memakainya — \"Benar juga\" — lalu merekomendasikannya ke pedagang lain."
     },
     "B": {
      "text": "\"Pakai ini, dingin pun nggak bisa menyentuh Ibu seujung jari!\"",
      "result": "\"Bagus itu!\" Fumi tertawa dan menyebarkan kabarnya ke seisi pasar."
     },
     "C": {
      "text": "\"Bu, senyum Ibu manis sekali meski di cuaca sedingin ini!\"",
      "result": "\"Udaranya beku, tapi mulutmu hangat terus,\" dengus Fumi."
     }
    }
   },
   "W02": {
    "title": "Oleh-Oleh untuk Kampung",
    "product": {
     "name": "Kantong Hadiah Kecil",
     "blurb": "Hadiah untuk keluarga yang menunggu di rumah"
    },
    "dialogue": "Aku mau pulang kampung setelah sekian lama. Aku ingin oleh-oleh untuk keluargaku...",
    "choices": {
     "A": {
      "text": "\"Ceritakan soal keluargamu. Kita pilihkan satu-satu untuk mereka.\"",
      "result": "Fuyukichi memilih sambil membayangkan wajah masing-masing, lalu pergi dengan gembira."
     },
     "B": {
      "text": "\"Oleh-oleh dari anak yang kerja keras di kota? Apa pun pasti mereka suka.\"",
      "result": "Tersipu, Fuyukichi mengisi penuh kantong-kantong hadiah."
     },
     "C": {
      "text": "\"Ini lagi ngetren di kota! Bisa kamu pamerkan di kampung!\"",
      "result": "\"Di kota aku pernah tertipu omongan begitu...\" Fuyukichi menghela napas."
     }
    }
   },
   "W03": {
    "title": "Pagi Badai Salju",
    "product": {
     "name": "Syal Wol",
     "blurb": "Wajib di pagi bersalju"
    },
    "dialogue": "Gawat, badai salju datang! Barang-barang pasar bakal terkubur!",
    "choices": {
     "A": {
      "text": "\"Lupakan syalnya! Ayo bawa barang semua orang ke bawah emperan!\"",
      "result": "Saat badai reda, seisi pasar datang berterima kasih, dan syalnya pun laku."
     },
     "B": {
      "text": "\"Hari badai salju itu harinya syal! Lindungi leher, lindungi dagangan!\"",
      "result": "\"Pintar ngomong,\" Fumi tertawa, sementara pembeli yang membeku meminta syal."
     },
     "C": {
      "text": "\"Nggak bisa dagang di tengah badai salju. Hari ini saya tutup.\"",
      "result": "\"Bijak,\" Fumi mengangguk — tapi omzetnya nyaris nol."
     }
    }
   },
   "W04": {
    "title": "Pesta Menikmati Salju",
    "product": {
     "name": "Lilin Malam Salju",
     "blurb": "Lilin tebal penerang malam bersalju"
    },
    "dialogue": "Malam ini pesta menikmati salju di desa. Mau ikut jualan bersamaku?",
    "choices": {
     "A": {
      "text": "\"Pesta ini untuk merayakan kepulanganmu. Kalau tamu kehormatan yang menyarankan, semua pasti beli.\"",
      "result": "Tersipu, Fuyukichi merekomendasikan lilinnya, dan setiap rumah di desa pun bercahaya."
     },
     "B": {
      "text": "\"Biar saya bantu menyiapkan pesta. Jualannya nanti saja.\"",
      "result": "Selesai persiapan, warga desa memborong semua lilin sebagai tanda terima kasih."
     },
     "C": {
      "text": "\"Lilin ini memanggil musim semi dalam satu malam!\"",
      "result": "Musim semi tak datang — yang ada cuma lelehan lilin. Fuyukichi tampak patah hati."
     }
    }
   },
   "W05": {
    "title": "Penonton Pasar Pagi",
    "product": {
     "name": "Pembungkus Ubi Bakar",
     "blurb": "Lebih hangat daripada koran"
    },
    "dialogue": "Penonton: \"Dinginnya sampai dompet kami membeku. Cairkan dong!\"",
    "choices": {
     "A": {
      "text": "\"Dompet membeku? Ayo kita hangatkan dengan ubi bakar!\"",
      "result": "Kepulan uapnya menarik kerumunan, dan dompet-dompet pun mencair."
     },
     "B": {
      "text": "\"Bungkus pakai ini, salju pun berubah jadi ubi!\"",
      "result": "Anak-anak yang membungkus salju menangis, dan pasar pun geger."
     },
     "C": {
      "text": "\"Cuma kertas pembungkus, tapi dobel supaya makanan tetap hangat.\"",
      "result": "Ibu-ibu pasar bilang \"Praktis sekali\" dan membeli banyak sekaligus."
     }
    }
   },
   "M01": {
    "title": "Tugas Si Murid",
    "product": {
     "name": "Boneka Putar",
     "blurb": "Boneka kecil yang berjalan dengan per"
    },
    "dialogue": "Aku lagi disuruh Pak Penjaga, tapi... boleh lihat boneka itu sebentar?",
    "choices": {
     "A": {
      "text": "\"Boneka ini berhenti kalau kamu mulai menghafal pelajaran. Kurang latihan, soalnya.\"",
      "result": "Chinnen tertawa terbahak-bahak dan menghabiskan uang sakunya untuk boneka bagi teman-temannya."
     },
     "B": {
      "text": "\"Tengah malam, boneka ini jalan-jalan keliling balai utama!\"",
      "result": "Chinnen membelinya dengan girang — lalu kena marah karena memutarnya di balai tengah malam."
     },
     "C": {
      "text": "\"Murid muda yang tekun sekali!\"",
      "result": "\"Dirayu pun, tugas bersih-bersihku nggak jadi berkurang,\" dengus Chinnen."
     }
    }
   },
   "M02": {
    "title": "Permintaan Pak Penjaga",
    "product": {
     "name": "Gelang Manik Kayu",
     "blurb": "Gelang manik sederhana yang nyaman di tangan"
    },
    "dialogue": "Kalau berdagang di depan gerbang kami, jangan sampai menyinggung para pengunjung.",
    "choices": {
     "A": {
      "text": "\"Baik. Saya juga akan pasang harga dengan jelas.\"",
      "result": "Pak Kakunen tersenyum dan merekomendasikan lapak itu kepada para pengunjung."
     },
     "B": {
      "text": "\"Biar saya bantu menyapu halaman balai.\"",
      "result": "Selesai menyapu, Pak Kakunen membeli sepuluh gelang untuk kios balai."
     },
     "C": {
      "text": "\"Pakai gelang ini, semua keinginan terkabul!\"",
      "result": "\"Bohong kecil yang ditarik terlalu jauh tetaplah bohong,\" tegur Pak Kakunen dengan lembut."
     }
    }
   },
   "M03": {
    "title": "Tersesat di Pasar Malam",
    "product": {
     "name": "Balon Kertas",
     "blurb": "Mainan tiup zaman dulu"
    },
    "dialogue": "Gawat! Ada anak kecil tersesat di pasar malam! Dia menangis dan nggak mau beranjak!",
    "choices": {
     "A": {
      "text": "\"Kasih balon biar tenang. Ayo kita cari orang tuanya bersama.\"",
      "result": "Saat orang tuanya muncul, Chinnen berseri-seri: \"Om, tadi keren banget!\""
     },
     "B": {
      "text": "\"Ikuti balonnya — orang tuamu ada di tempat balon itu melayang! ...Mungkin.\"",
      "result": "Si anak mulai tertawa, orang tuanya bergegas datang mendengar suaranya, dan penonton membeli balon."
     },
     "C": {
      "text": "\"Pegang balon ini, dijamin nggak bakal tersesat!\"",
      "result": "Anak-anak di pasar malam menyerbu balon, dan anak hilang baru bermunculan di mana-mana."
     }
    }
   },
   "M04": {
    "title": "Malam Festival Besar",
    "product": {
     "name": "Lonceng Kecil",
     "blurb": "Lonceng berdenting jernih untuk gantungan pembawa hoki"
    },
    "dialogue": "Malam ini festival besar Balai Komyo. Tutuplah daganganmu dengan cara yang pantas.",
    "choices": {
     "A": {
      "text": "\"Ini cuma lonceng. Tapi setiap kali berdenting, kalian akan ingat hari ini.\"",
      "result": "\"Kata-kata yang indah,\" ujar Pak Kakunen, dan para pengunjung antre membeli lonceng."
     },
     "B": {
      "text": "\"Sebagian omzet malam ini saya sumbangkan untuk perbaikan balai.\"",
      "result": "Pak Kakunen membungkuk dalam-dalam, dan warga menyebutnya pedagang teladan."
     },
     "C": {
      "text": "\"Bunyikan loncengnya, dan hoki pun menoleh ke arahmu... katanya, sih — tanya saja Pak Penjaga!\"",
      "result": "Pak Kakunen pun tak kuasa menahan senyum kecut, dan halaman balai dipenuhi tawa."
     }
    }
   },
   "M05": {
    "title": "Pengunjung di Gerbang Balai",
    "product": {
     "name": "Kerupuk Tolak Sial",
     "blurb": "Kerupuk renyah untuk perjalanan pulang dari balai"
    },
    "dialogue": "Penonton: \"Kami baru selesai berkunjung. Ada sesuatu yang bisa bawa hoki?\"",
    "choices": {
     "A": {
      "text": "\"Hoki nggak bisa saya janjikan, tapi kerupuknya baru dipanggang dan enak.\"",
      "result": "Para pengunjung tertawa — \"Orang jujur!\" — dan membeli kerupuk sebagai oleh-oleh."
     },
     "B": {
      "text": "\"Makan satu, sial menjauh setahun penuh!\"",
      "result": "Seorang petugas balai mendengarnya, dan pecah perdebatan di antara para pengunjung."
     },
     "C": {
      "text": "\"Kalau kerupuknya patah, itu bukti sialnya ikut patah!\"",
      "result": "Para pengunjung sengaja mematahkan kerupuk, tertawa, lalu membeli lagi."
     }
    }
   },
   "K01": {
    "title": "Penambang Hari Gajian",
    "product": {
     "name": "Botol Sake Mungil",
     "blurb": "Untuk minum selepas kerja"
    },
    "dialogue": "Hari gajian! Nak, keluarkan sesuatu yang meriah!",
    "choices": {
     "A": {
      "text": "\"Minum dari botol ini, sake terasa dua kali lebih nikmat!\"",
      "result": "Iwao tertawa, membeli sebotol, lalu kembali bersama kawan-kawannya."
     },
     "B": {
      "text": "\"Biar saya bawakan tas berat itu sampai rumah.\"",
      "result": "Selesai membantu, Iwao bilang \"Aku suka kamu\" dan membeli tiga botol."
     },
     "C": {
      "text": "\"Leher botol itu sempit. Kantong gaji juga harus diikat sempit.\"",
      "result": "\"Ngomong yang jelas — aku nggak ngerti kata-kata mewahmu!\" Iwao mengernyit."
     }
    }
   },
   "K02": {
    "title": "Di Sumur Perumahan",
    "product": {
     "name": "Keranjang Bambu",
     "blurb": "Untuk cucian maupun belanja"
    },
    "dialogue": "Kalau jualan di perumahan penambang, perhatikan anak-anak dan orang tua.",
    "choices": {
     "A": {
      "text": "\"Keranjang ini kuat. Untuk perumahan, harganya juga saya murahkan.\"",
      "result": "\"Kamu paham,\" Tome mengangguk, lalu merekomendasikannya ke ibu-ibu di sumur."
     },
     "B": {
      "text": "\"Satu saya antar ke rumah nenek itu.\"",
      "result": "Sepulangnya, Tome bilang \"Kamu anak baik\" dan membeli dua keranjang."
     },
     "C": {
      "text": "\"Bu, Ibu paling cantik di seluruh perumahan!\"",
      "result": "\"Simpan itu buat para lelaki pas hari gajian,\" Tome tertawa menepisnya."
     }
    }
   },
   "K03": {
    "title": "Alarm Tambang",
    "product": {
     "name": "Senter",
     "blurb": "Rasa aman di terowongan gelap"
    },
    "dialogue": "Lonceng tambang berbunyi! Listrik padam — orang-orang di terowongan nggak bisa keluar!",
    "choices": {
     "A": {
      "text": "\"Ambil semua senter! Gratis!\"",
      "result": "Saat para penambang keluar dengan selamat, Iwao merangkulnya: \"Aku berutang padamu.\""
     },
     "B": {
      "text": "\"Senter ini bisa menerangi sampai ke balik gunung!\"",
      "result": "Para penambang meneriaki bualan itu, dan mulut tambang jadi ricuh."
     },
     "C": {
      "text": "\"Cuma segini yang saya punya. Sisanya kita tambal pakai lilin.\"",
      "result": "\"Itu membantu,\" Iwao mengangguk, membeli senternya, lalu membagikannya."
     }
    }
   },
   "K04": {
    "title": "Tari Bon di Tambang",
    "product": {
     "name": "Handuk Kecil",
     "blurb": "Untuk menyeka keringat saat tari Bon"
    },
    "dialogue": "Malam ini tari Bon tambang. Bikin seisi kota senang sebagai penutup.",
    "choices": {
     "A": {
      "text": "\"Saya bantu bangun panggung tarinya!\"",
      "result": "Begitu berdiri, Tome memborong semua handuk: \"Sekarang kamu ikut menari.\""
     },
     "B": {
      "text": "\"Handuk ini saya bawa untuk keringat para penambang yang bekerja keras.\"",
      "result": "Terkesan, Tome menyebarkan kabarnya, dan handuk-handuk berkibar di lingkaran tari."
     },
     "C": {
      "text": "\"Kibarkan handuk ini, tarianmu jadi lebih jago!\"",
      "result": "Seseorang mengibas terlalu keras, terpental dari lingkaran, dan tarian jadi kacau."
     }
    }
   },
   "K05": {
    "title": "Penonton Kota Tambang",
    "product": {
     "name": "Kendama",
     "blurb": "Laris di kalangan anak penambang"
    },
    "dialogue": "Penonton: \"Kami capek habis sif. Ada yang seru?\"",
    "choices": {
     "A": {
      "text": "\"Kuasai kendama ini, batu tambang pun terbelah sekali pukul!\"",
      "result": "Para penambang menanggapi tantangan itu dengan serius, dan kendama ludes dari lapak."
     },
     "B": {
      "text": "\"Kendama menyatukan bola dan mangkuk — kalau pas, rumah tangga pun langgeng!\"",
      "result": "Para istri terkikik dan menyuruh suaminya membeli satu."
     },
     "C": {
      "text": "\"Biar saya ajari anak-anak cara mainnya.\"",
      "result": "Anak-anak ketagihan, dan orang tua mereka membeli kendama sebagai tanda terima kasih."
     }
    }
   },
   "A01": {
    "title": "Mahasiswa Tukang Tawar",
    "product": {
     "name": "Seikat Pensil",
     "blurb": "Wajib menjelang ujian"
    },
    "dialogue": "Secara logika, harga pensil ini kemahalan, kan?",
    "choices": {
     "A": {
      "text": "\"Secara logika, semua jawaban yang ditulis pakai ini benar... belum tentu.\"",
      "result": "Manabu tertawa — \"Begitu\" — dan membelikan teman-temannya menjelang ujian."
     },
     "B": {
      "text": "\"Memang nggak murah. Tapi isinya benar-benar nggak gampang patah.\"",
      "result": "Manabu mencoba satu — \"Itu logis\" — lalu membeli seikat."
     },
     "C": {
      "text": "\"Anak kuliahan! Pintar sekali!\"",
      "result": "\"Rayuan nggak akan membuka dompetku. Toh isinya kosong,\" Manabu mengangkat bahu."
     }
    }
   },
   "A02": {
    "title": "Kafe Poem",
    "product": {
     "name": "Cangkir Kopi",
     "blurb": "Cangkir tebal seperti di kedai kopi"
    },
    "dialogue": "Jualan tepat di depan kedaiku? Boleh — asal obralanmu bergaya.",
    "choices": {
     "A": {
      "text": "\"Minum kopi hitam dari cangkir ini, rasanya seperti hidup itu sendiri.\"",
      "result": "\"Sangat bergaya,\" Bos Kafe tertawa dan membeli cangkir untuk kedainya."
     },
     "B": {
      "text": "\"Suatu kehormatan berjualan di depan kedai paling bergaya di kota ini.\"",
      "result": "Tak tampak keberatan, Bos Kafe merekomendasikan cangkirnya ke para pelanggan."
     },
     "C": {
      "text": "\"Cangkir ini dipakai di kafe terkenal di Paris!\"",
      "result": "\"Norak sekali,\" Bos Kafe mengernyit, dan para mahasiswa mulai berdebat benar tidaknya."
     }
    }
   },
   "A03": {
    "title": "Malam Sebelum Ujian",
    "product": {
     "name": "Buku Tulis Kuliah",
     "blurb": "Bergaris, enak dipakai menulis"
    },
    "dialogue": "Besok ujian dan semua catatanku hilang... Aku harus bagaimana?",
    "choices": {
     "A": {
      "text": "\"Kita pinjam catatan teman sekelasmu. Saya temani memintanya.\"",
      "result": "Teman-temannya meminjamkan catatan, dan Manabu berterima kasih dengan mata berkaca-kaca."
     },
     "B": {
      "text": "\"Dengan buku baru, kamu bisa bikin kesalahan yang baru juga!\"",
      "result": "Manabu tertawa lepas, menguatkan diri, dan membeli sebuah buku."
     },
     "C": {
      "text": "\"Saya bisa jual bukunya, bukan isinya. Begadang dan belajarlah malam ini.\"",
      "result": "\"Tepat sekali,\" Manabu mengangguk, lalu membeli lima buku."
     }
    }
   },
   "A04": {
    "title": "Malam Festival Kampus",
    "product": {
     "name": "Harmonika",
     "blurb": "Pengiring nyanyian para mahasiswa"
    },
    "dialogue": "Malam ini festival kampus, dan aku menggelar konser di kedai. Gimana kalau satu obralan bergaya terakhir?",
    "choices": {
     "A": {
      "text": "\"Harmonika berbunyi saat ditiup maupun diisap. Semoga hidup pun begitu!\"",
      "result": "\"Kata-kata mutiara,\" Bos Kafe bertepuk tangan, dan penonton konser membeli harmonika."
     },
     "B": {
      "text": "\"Kalau Anda tuan rumahnya, semua mahasiswa di kota pasti datang.\"",
      "result": "Dengan hati riang, Bos Kafe mempromosikan lapak itu, dan harmonika laris."
     },
     "C": {
      "text": "\"Tiup harmonika ini, siapa pun jadi penyanyi!\"",
      "result": "Para mahasiswa meniup serentak, dan festival tenggelam dalam kebisingan."
     }
    }
   },
   "A05": {
    "title": "Mahasiswa di Bukit",
    "product": {
     "name": "Kartu Remi",
     "blurb": "Untuk malam-malam di kos"
    },
    "dialogue": "Penonton (mahasiswa): \"Uang nggak punya, waktu banyak. Bikin kami ketawa, nanti kami beli!\"",
    "choices": {
     "A": {
      "text": "\"Nggak punya uang, waktu banyak — kartu remi mengubah waktu jadi harta!\"",
      "result": "Para mahasiswa bertepuk — \"Mantap!\" — dan tiap rumah kos membeli satu set."
     },
     "B": {
      "text": "\"Murah, tapi satu set bikin satu rumah kos sibuk bertahun-tahun.\"",
      "result": "\"Untung banget,\" kata para mahasiswa, lalu patungan untuk membeli."
     },
     "C": {
      "text": "\"Menang main kartu ini, ujianmu pasti lulus!\"",
      "result": "Mahasiswa yang main kartu semalaman gagal ujian dan datang untuk protes."
     }
    }
   },
   "N01": {
    "title": "Nakhoda Feri",
    "product": {
     "name": "Gantungan Jangkar Kuningan",
     "blurb": "Pembawa hoki para pelaut"
    },
    "dialogue": "Jualan di pulau? Jarang sekali. Orang sini nggak gampang termakan tawaran manis.",
    "choices": {
     "A": {
      "text": "\"Tak ada tawaran manis. Tapi gantungan jangkar ini kuningan dan tak berkarat.\"",
      "result": "\"Orang lurus,\" Kaizo tertawa, dan membeli satu untuk kapalnya."
     },
     "B": {
      "text": "\"Gantung jangkar ini, badai mana pun tak akan menenggelamkan kapalmu!\"",
      "result": "\"Besar omongnya!\" Kaizo tertawa terbahak dan merekomendasikannya ke awak kapal."
     },
     "C": {
      "text": "\"Nakhoda terbaik di pulau — wibawanya luar biasa!\"",
      "result": "\"Biar ombak saja yang membawa rayuanmu,\" Kaizo mengibaskan tangan."
     }
    }
   },
   "N02": {
    "title": "Nenek Serba Tahu",
    "product": {
     "name": "Kalung Kerang",
     "blurb": "Dibuat dari kerang di pantai pulau"
    },
    "dialogue": "Wah, dari daratan? Mau tahu soal pulau? Tanya aku dulu.",
    "choices": {
     "A": {
      "text": "\"Nek, biar saya bawakan itu sampai rumah.\"",
      "result": "Sampai di rumah, Nenek bercerita ke seluruh pulau bahwa \"ada orang baik datang.\""
     },
     "B": {
      "text": "\"Tanya si serba tahu di pulau, pasti ketahuan kerang ini dari mana.\"",
      "result": "Nenek tertawa — \"Kerang itu dari pantai sebelah sana\" — dan membeli sebuah kalung."
     },
     "C": {
      "text": "\"Kalung ini buatan putri duyung!\"",
      "result": "\"Bohong di pulau ini, besok semua orang tahu,\" Nenek melotot."
     }
    }
   },
   "N03": {
    "title": "Feri Batal",
    "product": {
     "name": "Senar Pancing",
     "blurb": "Wajib bagi pemancing pulau"
    },
    "dialogue": "Kabar buruk — topan datang, feri besok batal. Padahal orang-orang ada urusan di daratan...",
    "choices": {
     "A": {
      "text": "\"Saya catat titipan semua orang. Begitu feri jalan, saya yang urus.\"",
      "result": "Warga pulau datang berterima kasih satu per satu, dan Kaizo membungkuk: \"Aku berutang padamu.\""
     },
     "B": {
      "text": "\"Feri libur? Cuaca pas buat mancing! Pakai senar ini, dijamin dapat banyak!\"",
      "result": "\"Besar omongnya,\" Kaizo tertawa, dan para pemancing pulau memborong senar."
     },
     "C": {
      "text": "\"Nggak bisa dagang saat topan. Saya juga tunggu feri.\"",
      "result": "\"Bijak,\" Kaizo mengangguk — tapi omzetnya nyaris nol."
     }
    }
   },
   "N04": {
    "title": "Festival Musim Panas Pulau",
    "product": {
     "name": "Kembang Api Tangan",
     "blurb": "Bunga api mungil di malam pulau"
    },
    "dialogue": "Malam ini festival musim panas pulau. Orang daratan buka lapak? Pertama kali dalam puluhan tahun.",
    "choices": {
     "A": {
      "text": "\"Kata orang di pulau ini: makin besar percikan terakhir, makin terkabul keinginanmu.\"",
      "result": "\"Itu baru saja kukarang sendiri,\" Nenek tertawa, dan seisi pulau membeli kembang api tangan."
     },
     "B": {
      "text": "\"Saya bagikan satu kembang api tangan untuk setiap anak di pulau.\"",
      "result": "Melihat senyum anak-anak, Nenek berkaca-kaca: \"Datang lagi, ya?\""
     },
     "C": {
      "text": "\"Bubuknya sama dengan pesta kembang api besar di daratan!\"",
      "result": "Paginya, seisi pulau mengenalnya sebagai \"pedagang tukang bohong.\""
     }
    }
   },
   "N05": {
    "title": "Penonton di Dermaga Feri",
    "product": {
     "name": "Limun Ramune",
     "blurb": "Botol berdesis penawar panas pulau"
    },
    "dialogue": "Penonton: \"Nunggu feri membosankan. Bikin sesuatu yang seru!\"",
    "choices": {
     "A": {
      "text": "\"Bisa keluarkan kelereng dari botol ramune, kamu jagoan pulau. Siapa berani?\"",
      "result": "Penumpang yang menunggu jadi ketagihan, dan ramune laku botol demi botol."
     },
     "B": {
      "text": "\"Ramune dingin. Di feri panas, bawa satu.\"",
      "result": "\"Perhatian sekali,\" kata para penumpang, membeli botol untuk dibawa naik."
     },
     "C": {
      "text": "\"Minum ramune ini, dijamin nggak mabuk laut!\"",
      "result": "Penumpang yang mabuk laut kembali dari feri, dan dermaga jadi ricuh."
     }
    }
   },
   "SR1": {
    "title": "Si Dia Lagi",
    "product": {
     "name": "Handuk Bendera Tangkapan Besar",
     "blurb": "Untuk keringat lelaki pelabuhan"
    },
    "dialogue": "Hei, kamu yang kemarin mampir itu! Kali ini kamu tinggal betulan, kan?",
    "choices": {
     "A": {
      "text": "\"Kali ini pelabuhan saya penuhi dari ujung ke ujung dengan obralan!\"",
      "result": "\"Besar omongnya!\" Tatsugoro tergelak, lalu kembali bersama seluruh anak buahnya."
     },
     "B": {
      "text": "\"Sebagai terima kasih yang kemarin, saya bantu bongkar tangkapan pagi.\"",
      "result": "Selesai bongkar muat, para nelayan membeli handuk: \"Orang yang tahu balas budi.\""
     },
     "C": {
      "text": "\"Saya balik ke sini cuma buat ketemu Juragan!\"",
      "result": "\"Sudah kubilang kemarin — jangan merayu,\" Tatsugoro menyeringai."
     }
    }
   },
   "SR2": {
    "title": "Permintaan Anak-Anak Pantai",
    "product": {
     "name": "Layangan Cumi",
     "blurb": "Layangan yang terbang tinggi diterpa angin laut"
    },
    "dialogue": "Kamu lagi! Anak-anak pantai bilang, kalau kamu balik, mereka mau bikin layangan bareng kamu.",
    "choices": {
     "A": {
      "text": "\"Baiklah, ayo bikin satu-satu, bareng-bareng.\"",
      "result": "Layangan memenuhi langit pantai, dan Minami tersenyum: \"Kamu menepati janji.\""
     },
     "B": {
      "text": "\"Layangan putus itu bebas — sama seperti saya!\"",
      "result": "Minami tertawa lepas, dan anak-anak menyeret orang tuanya untuk membeli layangan."
     },
     "C": {
      "text": "\"Layangan ini bakal terbang sampai ke pulau sebelah!\"",
      "result": "Seorang anak benar-benar memutus talinya lalu menangis; pantai jadi ricuh."
     }
    }
   },
   "SR3": {
    "title": "Pesta Perpisahan di Pelabuhan",
    "product": {
     "name": "Cawan Sake Perayaan",
     "blurb": "Cawan kayu untuk bersulang menyambut awal baru"
    },
    "dialogue": "Kamu datang dua kali, jadi orang pelabuhan bikin pesta perpisahan. Satu obralan terakhir, ya?",
    "choices": {
     "A": {
      "text": "\"Minum dari cawan ini, tangkapan besar berikutnya sudah pasti!\"",
      "result": "Para nelayan mengangkat cawan sambil bersorak, dan pelabuhan terasa seperti festival."
     },
     "B": {
      "text": "\"Saya datang dua kali karena saya suka orang-orang di sini.\"",
      "result": "Tatsugoro diam-diam membeli satu cawan dan hanya berkata, \"Balik lagi.\""
     },
     "C": {
      "text": "\"Saya yang beres-beres setelah pesta. Kalian lanjut minum saja.\"",
      "result": "Selesai beres-beres, para nelayan memborong cawan sampai habis."
     }
    }
   },
   "YR1": {
    "title": "Reuni dengan Juragan Muda",
    "product": {
     "name": "Garam Air Panas",
     "blurb": "Rasa berendam air panas di rumah"
    },
    "dialogue": "Wah, si tukang obral! Para tamu membicarakanmu setelah kamu pergi. Kali ini tinggal agak lama?",
    "choices": {
     "A": {
      "text": "\"Nama baik penginapan Anda yang bikin saya ingin kembali.\"",
      "result": "Seikichi berseri-seri dan menyetok garamnya sebagai oleh-oleh penginapan."
     },
     "B": {
      "text": "\"Kelamaan di sini, saya bisa lembek duluan sebelum garamnya larut.\"",
      "result": "Seikichi bertepuk sambil tertawa dan membawa tamu ke lapak."
     },
     "C": {
      "text": "\"Ini cuma mineral air panas yang dikeringkan. Khasiatnya beda-beda.\"",
      "result": "\"Membosankan,\" Seikichi mengangkat bahu — tapi para tamu pemandian terkesan dan membeli."
     }
    }
   },
   "YR2": {
    "title": "Punggung Shigezo",
    "product": {
     "name": "Bantal Penghangat Punggung",
     "blurb": "Teman setia saat menginap di pemandian"
    },
    "dialogue": "Oh, kamu. Punggungku membaik sejak obrolan kita... atau mungkin karena air panasnya.",
    "choices": {
     "A": {
      "text": "\"Itu karena air panasnya. Tapi menjaga hangat dengan bantal ini juga penting.\"",
      "result": "\"Orang jujur,\" Shigezo mengangguk, dan membeli dua."
     },
     "B": {
      "text": "\"Pegangan ke saya di tangga penginapan. Barang Bapak biar saya bawa.\"",
      "result": "Di penginapan, Shigezo mengenalkannya ke kawan-kawan berendamnya: \"Orang baik.\""
     },
     "C": {
      "text": "\"Tidur pakai ini, besok Bapak bisa lari!\"",
      "result": "\"Jangan menggoda orang tua,\" tegur Shigezo."
     }
    }
   },
   "YR3": {
    "title": "Penutup Meriah di Balik Uap",
    "product": {
     "name": "Kembang Api Uap",
     "blurb": "Untuk langit malam kota pemandian"
    },
    "dialogue": "Penonton: \"Kedua kalinya ke sini, ya? Seisi kota pemandian mengantarmu malam ini. Tutup dengan meriah!\"",
    "choices": {
     "A": {
      "text": "\"Kembang api di balik uap — tonton sebelum kalian pusing kepanasan!\"",
      "result": "Para tamu berbalut yukata membeli kembang api satu demi satu, dan langit malam pun menyala."
     },
     "B": {
      "text": "\"Kota sehangat ini — itu karena orangnya, bukan airnya.\"",
      "result": "Kerumunan nyengir malu dan membeli kembang api sebagai oleh-oleh."
     },
     "C": {
      "text": "\"Kata legenda, kera salju dari mata air pun bakal turun menonton ini!\"",
      "result": "Para tamu begadang semalaman menunggu si kera legendaris, dan serikat pemilik penginapan putus asa."
     }
    }
   },
   "TR1": {
    "title": "Langganan Kedai Teh",
    "product": {
     "name": "Pembungkus Bekal Pelepah Bambu",
     "blurb": "Untuk nasi kepal di celah gunung"
    },
    "dialogue": "Oh, pelancong yang waktu itu. Melintasi celah dua kali? Kamu orang aneh.",
    "choices": {
     "A": {
      "text": "\"Saya nggak bisa melupakan teh Ibu.\"",
      "result": "Tersipu, Oshin menyajikan teh dan membeli pembungkus untuk kedainya."
     },
     "B": {
      "text": "\"Hari ini saya belahkan kayu bakar untuk Ibu.\"",
      "result": "Melihat tumpukan kayu, Oshin memborong semua pembungkus: \"Sekarang kami bisa melewati musim dingin.\""
     },
     "C": {
      "text": "\"Lintasi celah dua kali, kamu jadi sahabat tengu!\"",
      "result": "\"Nanti diculik tengu,\" Oshin melotot."
     }
    }
   },
   "TR2": {
    "title": "Janji di Bak Truk",
    "product": {
     "name": "Topi Sopir",
     "blurb": "Berlambang walet celah gunung"
    },
    "dialogue": "Hei, ketemu lagi! Kali ini mau numpang di belakang? Asal kamu cerita yang lucu-lucu!",
    "choices": {
     "A": {
      "text": "\"Sebagai ongkos tumpangan, satu cerita lucu tiap tanjakan!\"",
      "result": "Genta menyetir sambil tertawa sepanjang jalan dan merekomendasikan topinya ke kawan-kawan."
     },
     "B": {
      "text": "\"Pakai topi ini, truknya nggak bakal mogok di celah!\"",
      "result": "\"Nah, itu berguna!\" Genta membeli banyak sekaligus."
     },
     "C": {
      "text": "\"Kalau Abang yang nyetir, saya merasa aman di mana saja!\"",
      "result": "\"Rayuan nggak bikin kamu dapat tumpangan gratis,\" Genta tertawa."
     }
    }
   },
   "TR3": {
    "title": "Pelepasan di Celah",
    "product": {
     "name": "Lentera Perjalanan",
     "blurb": "Penerang jalan celah di malam hari"
    },
    "dialogue": "Perpisahan keduamu, ya? Seisi kedai teh akan mengantarmu sampai puncak celah.",
    "choices": {
     "A": {
      "text": "\"Saya akan kembali ke celah ini, janji. Lentera ini tanda janji saya.\"",
      "result": "Mata Oshin berkaca-kaca, dan para pelancong membeli lentera."
     },
     "B": {
      "text": "\"Berpisah di puncak, sesudahnya tinggal turunan. Semoga hidup pun begitu!\"",
      "result": "Tamu kedai teh tertawa lepas, dan lentera ludes dari lapak."
     },
     "C": {
      "text": "\"Saya tinggalkan lentera di bagian turunan yang gelap.\"",
      "result": "\"Kamu memang gampang luluh,\" Oshin tertawa."
     }
    }
   },
   "JR1": {
    "title": "Sang Sesepuh Ingat",
    "product": {
     "name": "Gulungan Kertas Surat",
     "blurb": "Kertas halus untuk menulis surat"
    },
    "dialogue": "Kau pernah ke sini. Aku tak pernah lupa wajah orang.",
    "choices": {
     "A": {
      "text": "\"Suatu kehormatan diingat oleh Tuan.\"",
      "result": "Dengan puas, sang sesepuh membeli kertas untuk surat kepada kenalan-kenalannya."
     },
     "B": {
      "text": "\"Waktu itu saya cuma mampir — maafkan saya. Hari ini saya datang sungguhan.\"",
      "result": "\"Terpuji,\" kata sang sesepuh, lalu membeli seikat."
     },
     "C": {
      "text": "\"Ingatan Tuan bahkan lebih panjang dari gulungan ini.\"",
      "result": "\"Lancang,\" sang sesepuh mengernyit."
     }
    }
   },
   "JR2": {
    "title": "Dango Baru",
    "product": {
     "name": "Tusuk Dango",
     "blurb": "Tusuk panjang dari bambu serut"
    },
    "dialogue": "Oh, kamu! Bonus tiga-dango-setusuk itu laris di kota. Aku punya ide baru — mau lihat?",
    "choices": {
     "A": {
      "text": "\"Panjangkan tusuknya dan satukan seluruh kota!\"",
      "result": "Chiyo tertawa keras, dan dango tusuk panjang nyaris jadi makanan khas setempat."
     },
     "B": {
      "text": "\"Biar saya yang bagikan contoh gratisnya.\"",
      "result": "Contohnya ludes sekejap, dan antrean terbentuk di toko Chiyo."
     },
     "C": {
      "text": "\"Makan dari tusuk ini, rasanya seperti santapan sang tuan kastel!\"",
      "result": "\"Bohong lagi?\" Chiyo menghela napas."
     }
    }
   },
   "JR3": {
    "title": "Selamat Tinggal Kota Kastel",
    "product": {
     "name": "Kipas Kota Kastel",
     "blurb": "Kipas bergambar kastel"
    },
    "dialogue": "Mengunjungi kota ini dua kali — kau pasti berjodoh dengannya. Mari dengar obralan penutup yang pantas.",
    "choices": {
     "A": {
      "text": "\"Tata krama yang saya pelajari di sini akan saya bawa ke setiap kota.\"",
      "result": "Sang sesepuh membuka kipas — \"Selamat jalan\" — dan warga kota meminta kipas."
     },
     "B": {
      "text": "\"Martabat kota ini adalah Tuan sendiri.\"",
      "result": "Senang sekali, sang sesepuh membeli banyak kipas sebagai hadiah."
     },
     "C": {
      "text": "\"Kipasi diri, angin buritan bakal mengantarmu ke kota berikutnya!\"",
      "result": "\"Lancang sampai akhir,\" sang sesepuh menghela napas — tapi anak-anak muda tertawa."
     }
    }
   },
   "MR1": {
    "title": "Si Murid Lagi",
    "product": {
     "name": "Baling-Baling Bambu",
     "blurb": "Terbang jauh di halaman balai"
    },
    "dialogue": "Hei, kamu! Pak Penjaga menemukan boneka putar itu dan menyitanya...",
    "choices": {
     "A": {
      "text": "\"Kalau gitu coba baling-baling bambu. Kalau terbang ke langit, nggak ada yang bisa menyita!\"",
      "result": "Chinnen girang dan menerbangkan baling-baling bersama teman-temannya di balai."
     },
     "B": {
      "text": "\"Ayo kita minta maaf ke Pak Penjaga bersama. Habis itu baru main.\"",
      "result": "Pak Kakunen menanggapinya sambil tertawa, dan Chinnen dapat satu baling-baling."
     },
     "C": {
      "text": "\"Kelihatannya latihanmu makin maju, Chinnen!\"",
      "result": "\"Dirayu pun, tugas bersih-bersihku nggak berkurang,\" Chinnen cemberut."
     }
    }
   },
   "MR2": {
    "title": "Minum Teh dengan Pak Penjaga",
    "product": {
     "name": "Teh Bancha Gerbang Balai",
     "blurb": "Teh sangrai yang harum"
    },
    "dialogue": "Ah, kau datang lagi. Jodoh itu hal yang aneh. Duduklah dan minum teh.",
    "choices": {
     "A": {
      "text": "\"Sebelum minum teh, biar saya lap balai utama dulu.\"",
      "result": "Terkesan, Pak Kakunen memborong teh dan menyuguhkannya kepada para pengunjung."
     },
     "B": {
      "text": "\"Waktu itu saya terburu-buru. Hari ini saya ingin mendengar cerita Bapak.\"",
      "result": "Pak Kakunen bercerita panjang lebar dan merekomendasikan tehnya saat ia pamit."
     },
     "C": {
      "text": "\"Minum teh ini, Bapak langsung jadi bijak bestari!\"",
      "result": "\"Kebijaksanaan tidak datang dari teh,\" Pak Kakunen tersenyum tenang."
     }
    }
   },
   "MR3": {
    "title": "Perpisahan di Malam Pasar",
    "product": {
     "name": "Lonceng Angin Kartu Harapan",
     "blurb": "Tulis harapan lalu gantungkan"
    },
    "dialogue": "Om, sudah mau pergi? Kalau gitu, bikin obralan paling heboh se-pasar malam!",
    "choices": {
     "A": {
      "text": "\"Tulis harapan di lonceng ini, dan saya akan kembali di pasar malam tahun depan!\"",
      "result": "Chinnen menulis harapan pertama, dan pengunjung pasar membeli lonceng satu demi satu."
     },
     "B": {
      "text": "\"Setiap lonceng berdenting, ingat obralan saya dan tertawalah!\"",
      "result": "Chinnen melambai, tertawa sambil berlinang air mata, saat lonceng berdenting di seluruh kota."
     },
     "C": {
      "text": "\"Sebelum pergi, saya bantu bereskan pasar malamnya.\"",
      "result": "Setelah selesai, Pak Kakunen dan Chinnen mengantarnya sampai gerbang balai."
     }
    }
   },
   "AR1": {
    "title": "Hasil Ujian",
    "product": {
     "name": "Penggaris Segitiga",
     "blurb": "Wajib untuk kelas menggambar teknik"
    },
    "dialogue": "Oh, kamu! Aku lulus ujian itu. Aku ingin memberitahumu!",
    "choices": {
     "A": {
      "text": "\"Itu karena kamu kerja keras. Selamat.\"",
      "result": "Tersipu, Manabu membeli penggaris untuk kuliah berikutnya."
     },
     "B": {
      "text": "\"Penggaris segitiga untuk merayakan — semoga hidupmu tanpa sudut tajam!\"",
      "result": "\"Isinya sudut semua!\" Manabu tertawa, dan membelikan untuk teman-temannya."
     },
     "C": {
      "text": "\"Mahasiswa paling pintar se-Aobadai!\"",
      "result": "\"Rayuan nggak akan membuka dompetku,\" kata Manabu, seperti biasa."
     }
    }
   },
   "AR2": {
    "title": "Traktiran Kedai",
    "product": {
     "name": "Penggiling Kopi",
     "blurb": "Penggiling biji kopi engkol tangan"
    },
    "dialogue": "Wah, kamu kembali. Para pelangganku suka menirukan obralanmu. Kopinya aku traktir.",
    "choices": {
     "A": {
      "text": "\"Saya kembali demi kopi Bos.\"",
      "result": "Dengan hati riang, Bos Kafe membeli penggiling untuk kedainya."
     },
     "B": {
      "text": "\"Kalau mereka meniru saya, royaltinya saya terima dalam bentuk kopi.\"",
      "result": "\"Sangat bergaya,\" Bos Kafe tertawa, merekomendasikan penggiling ke para pelanggan."
     },
     "C": {
      "text": "\"Giling pakai ini, biji apa pun jadi Blue Mountain!\"",
      "result": "\"Norak sekali,\" Bos Kafe menghela napas."
     }
    }
   },
   "AR3": {
    "title": "Pesta Perpisahan di Bukit",
    "product": {
     "name": "Senar Gitar Folk",
     "blurb": "Untuk lagu-lagu para mahasiswa"
    },
    "dialogue": "Penonton (mahasiswa): \"Kamu datang dua kali, jadi kami lepas kamu dengan lagu. Satu obralan terakhir?\"",
    "choices": {
     "A": {
      "text": "\"Kalau kalian bernyanyi melepas saya, semoga omzet saya melambung setinggi nada!\"",
      "result": "Para mahasiswa bernyanyi serempak, dan senar laku satu demi satu."
     },
     "B": {
      "text": "\"Kalian tetap tertawa meski tak punya uang — kalianlah yang paling memberi saya semangat.\"",
      "result": "Para mahasiswa, agak malu, patungan untuk membeli senar."
     },
     "C": {
      "text": "\"Pasang senar ini, besok kalian jadi bintang!\"",
      "result": "Para mahasiswa bernyanyi semalaman, dan keluhan berdatangan dari rumah-rumah kos."
     }
    }
   },
   "WR1": {
    "title": "Wajah Akrab di Pasar",
    "product": {
     "name": "Sumpit Pernis",
     "blurb": "Buatan tangan perajin negeri salju"
    },
    "dialogue": "Wah, kamu kembali! Di cuaca sedingin ini? Kamu orang aneh. Hari ini kusisakan tempat bagus untukmu.",
    "choices": {
     "A": {
      "text": "\"Terima kasih tempatnya. Hari ini harga jujur.\"",
      "result": "\"Nah, begitu,\" Fumi tertawa, merekomendasikan sumpitnya ke pedagang lain."
     },
     "B": {
      "text": "\"Sumpit itu sepasang — Ibu dan saya, pasangan pedagang hari ini!\"",
      "result": "Fumi tertawa lepas, dan adu celetuk mereka menarik kerumunan."
     },
     "C": {
      "text": "\"Saya menembus jalan bersalju demi bertemu Ibu!\"",
      "result": "\"Mulutmu masih hangat terus, ya,\" Fumi tertawa."
     }
    }
   },
   "WR2": {
    "title": "Kabar dari Fuyukichi",
    "product": {
     "name": "Pajangan Kelinci Salju",
     "blurb": "Kelinci keramik putih mungil"
    },
    "dialogue": "Hei! Keluargaku suka sekali oleh-oleh yang kemarin. Sekarang adik perempuanku ulang tahun...",
    "choices": {
     "A": {
      "text": "\"Ayo kita pikirkan bersama apa yang dia suka.\"",
      "result": "Fuyukichi memilih kelinci salju dan membungkuk: \"Berkat kamu.\""
     },
     "B": {
      "text": "\"Punya kakak sebaik ini, adikmu beruntung.\"",
      "result": "Wajah Fuyukichi merah padam, dan ia membeli dua kelinci."
     },
     "C": {
      "text": "\"Kelinci salju yang tak pernah meleleh!\"",
      "result": "\"Ya, kan keramik...\" Fuyukichi memiringkan kepala."
     }
    }
   },
   "WR3": {
    "title": "Perpisahan di Pagi Bersalju",
    "product": {
     "name": "Syal Pasar",
     "blurb": "Rajutan tangan ibu-ibu pasar"
    },
    "dialogue": "Kamu datang dua kali, jadi hari ini seisi pasar ikut jualan bersamamu. Ayo, obral!",
    "choices": {
     "A": {
      "text": "\"Lilitkan syal ini, kehangatan negeri salju tak akan lepas dari lehermu!\"",
      "result": "Seisi pasar dipenuhi tawa, dan syal ludes dalam sekejap."
     },
     "B": {
      "text": "\"Ini rajutan tangan ibu-ibu pasar. Hangatnya saya jamin.\"",
      "result": "Fumi dan yang lain membusungkan dada, dan pembeli berbondong-bondong datang."
     },
     "C": {
      "text": "\"Ibu-ibu Yukimi itu pekerja paling keras se-Jepang!\"",
      "result": "\"Merayu sampai akhir,\" Fumi tertawa — omzetnya biasa saja."
     }
    }
   },
   "KR1": {
    "title": "Adu Panco Iwao",
    "product": {
     "name": "Alat Latih Genggaman",
     "blurb": "Untuk penambang yang suka pamer tenaga"
    },
    "dialogue": "Hei, kamu lagi, Nak! Kali ini adu panco. Kalau aku kalah, kuborong semuanya!",
    "choices": {
     "A": {
      "text": "\"Siapa takut! Lengan saya bahkan lebih kuat dari mulut saya!\"",
      "result": "Kalah dalam sekejap, tapi Iwao tertawa dan memborong semuanya: \"Kubayar nyalimu itu.\""
     },
     "B": {
      "text": "\"Sebelum adu panco, biar saya bantu angkut alat tambang.\"",
      "result": "Melihatnya basah kuyup oleh keringat, Iwao tertawa: \"Adunya nanti saja.\""
     },
     "C": {
      "text": "\"Adu panco itu cuma jabat tangan — jadi kita sudah berteman.\"",
      "result": "\"Ngomong yang jelas — aku nggak ngerti!\" Iwao mengernyit."
     }
    }
   },
   "KR2": {
    "title": "Anak-Anak Perumahan",
    "product": {
     "name": "Krayon",
     "blurb": "Untuk anak-anak perumahan penambang"
    },
    "dialogue": "Kamu kembali, ya? Anak-anak terus merengek: \"Om itu sudah datang belum?\"",
    "choices": {
     "A": {
      "text": "\"Ayo kita menggambar di dinding perumahan bersama anak-anak.\"",
      "result": "Melihat dinding penuh gambar, Tome berkaca-kaca: \"Kamu anak baik.\""
     },
     "B": {
      "text": "\"Krayon ini murah, tapi harganya saya atur supaya tiap anak dapat sekotak.\"",
      "result": "\"Kamu paham,\" kata Tome, memesan cukup untuk seluruh perumahan."
     },
     "C": {
      "text": "\"Bu, Ibu adalah ibu terbaik se-Jepang!\"",
      "result": "\"Simpan itu buat para lelaki pas hari gajian,\" Tome tertawa menepisnya."
     }
    }
   },
   "KR3": {
    "title": "Pelepasan dari Tambang",
    "product": {
     "name": "Lampu Tambang",
     "blurb": "Pembawa hoki para penambang"
    },
    "dialogue": "Kamu datang dua kali, Nak, jadi seisi tambang mengantarmu. Satu obralan besar sebagai penutup!",
    "choices": {
     "A": {
      "text": "\"Nyalakan lampu ini, hoki gunung bakal melindungi kalian semua!\"",
      "result": "Para penambang bersorak, dan lampu laku sampai habis."
     },
     "B": {
      "text": "\"Bagi-bagi lampunya di antara kalian. Bayar semampunya saja.\"",
      "result": "Iwao merangkulnya: \"Sekarang kamu salah satu dari kami.\""
     },
     "C": {
      "text": "\"Meski pakai lampu, tolong jangan terlalu memaksakan diri.\"",
      "result": "Iwao mengangguk diam dan membeli lampu untuk seluruh regunya."
     }
    }
   },
   "NR1": {
    "title": "Gosip Pulau",
    "product": {
     "name": "Kerajinan Sisik Penyu",
     "blurb": "Hiasan pembawa hoki buatan perajin pulau"
    },
    "dialogue": "Ya ampun, kamu! Ceritamu sudah jadi buah bibir di pulau.",
    "choices": {
     "A": {
      "text": "\"Kalau saya jadi buah bibir di pulau, hari ini saya datang menjual sekuelnya.\"",
      "result": "Nenek Kame tertawa terbahak dan mengumpulkan warga pulau."
     },
     "B": {
      "text": "\"Nek, hari ini biar saya bantu di ladang.\"",
      "result": "Pulang dari ladang, Nenek membagikan hiasan itu ke kawan-kawannya di pulau."
     },
     "C": {
      "text": "\"Pegang hiasan ini, umurmu panjang seratus tahun, seperti penyu!\"",
      "result": "\"Bohong di pulau ini, besok semua orang tahu,\" Nenek melotot."
     }
    }
   },
   "NR2": {
    "title": "Permintaan Sang Nakhoda",
    "product": {
     "name": "Kartu Pos Pulau",
     "blurb": "Untuk surat ke daratan"
    },
    "dialogue": "Menyeberang lagi? Pas sekali — banyak orang tua yang mau kirim surat ke daratan. Bantu, ya.",
    "choices": {
     "A": {
      "text": "\"Saya yang tuliskan. Biar saya dengar cerita masing-masing.\"",
      "result": "\"Aku berutang padamu,\" kata Kaizo, menyetok kartu posnya di kios feri."
     },
     "B": {
      "text": "\"Sepuluh yen satu kartu. Perangkonya saya tanggung.\"",
      "result": "Para sesepuh pulau antre, dan kartu pos laku satu demi satu."
     },
     "C": {
      "text": "\"Pakai ini, suratmu sampai di daratan besok!\"",
      "result": "\"Besar omongnya — ferinya cuma dua kali seminggu,\" Kaizo tertawa."
     }
    }
   },
   "NR3": {
    "title": "Lagu Perpisahan Pulau",
    "product": {
     "name": "Kerang Terompet",
     "blurb": "Ditiup saat festival pulau"
    },
    "dialogue": "Siapa pun yang menyeberang dua kali dilepas dengan lagu perpisahan pulau. Sampaikan sepatah kata juga sebelum pergi.",
    "choices": {
     "A": {
      "text": "\"Tiup kerang terompet, bualan pun dimaafkan! ...Khusus hari ini.\"",
      "result": "Nenek tertawa sampai perutnya sakit, dan seisi pulau melepasnya sambil meniup kerang."
     },
     "B": {
      "text": "\"Saya tak akan pernah melupakan hari-hari saya di pulau ini.\"",
      "result": "Diiringi lagu perpisahan warga pulau, Makoto membungkuk dalam-dalam dari atas feri."
     },
     "C": {
      "text": "\"Suara kerang ini terdengar sampai ujung daratan!\"",
      "result": "Seisi pulau meniup sekuat tenaga, dan balai kota di daratan menelepon menanyakan apa yang terjadi."
     }
    }
   }
  }
 }
};
})(typeof globalThis !== "undefined" ? globalThis : window);
