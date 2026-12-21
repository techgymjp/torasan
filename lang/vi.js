/* 表示言語：Tiếng Việt（vi）。画面の文言（ui）と、人物・場面・結末などの訳（data）。日本語の原文は data/*.js */
(function (root) {
  "use strict";
  (root.TankaLangs = root.TankaLangs || {})["vi"] = {
 "name": "Tiếng Việt",
 "dir": "ltr",
 "ui": {
  "product.label": "Hàng hôm nay",
  "doc.title": "Tankabai! Phố chợ Showa",
  "doc.desc": "Bán hàng, chọc cười, lỡ lời, rồi lấy lòng khách bằng cả tấm chân tình. Game hài hước theo lựa chọn về một anh bán rong, chơi ngay trên trình duyệt.",
  "title.kicker": "Hài kịch thời Showa — {town}",
  "title.main": "Tankabai!",
  "title.sub": "Phố chợ Showa",
  "title.copy": "Bán hàng, chọc cười, lỡ lời — rồi lấy lòng khách bằng chân tình.",
  "title.shop1": "Kẹo",
  "title.shop2": "Dango",
  "title.shop3": "Đồ nghề",
  "title.shop4": "Rau củ",
  "title.menu": "Menu chính",
  "title.start": "Mở hàng",
  "title.howto": "Cách chơi",
  "title.records": "Thành tích",
  "title.note": "* Tác phẩm gốc lấy cảm hứng từ các sạp hàng rong và những vở hài kịch ấm áp thời Showa. Mọi nhân vật và lời thoại đều là hư cấu.",
  "opt.music": "Nhạc",
  "opt.sfx": "Hiệu ứng âm",
  "opt.motion": "Giảm hiệu ứng",
  "legal.privacy": "Chính sách bảo mật",
  "store.playSmall": "Có cả bản ứng dụng",
  "store.play": "Tải trên Google Play",
  "store.howto": "Trên điện thoại, bạn cũng có thể chơi bản ứng dụng: ",
  "store.howtoLink": "Android (Google Play)",
  "legal.adSettings": "Cài đặt quảng cáo",
  "url.privacy": "https://techgym.jp/privacy-policy-en/",
  "act.1": "Màn 1",
  "act.2": "Màn 2",
  "act.3": "Màn 3",
  "act.4": "Màn 4",
  "act.5": "Màn 5",
  "hud.of": " / 5 màn",
  "hud.params": "Chỉ số",
  "hud.sep": "·",
  "hud.momentum": "Khí thế",
  "hud.momentumFull": "Đầy rồi! Chém gió thêm là náo loạn",
  "hud.momentumAria": "Khí thế {n} / 3",
  "stat.revenue": "Doanh thu",
  "stat.customers": "Khách",
  "stat.customersLong": "Lượt khách",
  "stat.laughter": "Tiếng cười",
  "stat.humanity": "Tình người",
  "stat.trouble": "Rắc rối",
  "money": "¥{n}",
  "people": "{n}",
  "times": "{n}",
  "mute.off": "Tắt tiếng",
  "mute.on": "Bật tiếng",
  "type.bluff": "Chém gió",
  "type.wit": "Lanh trí",
  "type.honest": "Thật thà",
  "type.flatter": "Nịnh khéo",
  "type.help": "Giúp đỡ",
  "play.trait": "Ghi chú: {t}",
  "play.known": "Sổ khách quen — {list}",
  "play.learned": "Bạn đã ghi khẩu vị của {name} vào sổ khách quen.",
  "choice.knownLike": "◎ Thích",
  "choice.knownDislike": "× Ghét",
  "records.regulars": "Sổ khách quen",
  "records.regularsEmpty": "Bạn chưa biết khẩu vị của ai cả. Khi chào hàng trúng ý hoặc trật ý, sổ sẽ ghi lại.",
  "records.likes": "Thích",
  "stock.heading": "Nhập hàng trước giờ mở sạp",
  "stock.headingTown": "Nhập hàng ở {town}",
  "title.journey": "Lên đường",
  "journey.stockHeading": "Phố {n}: {town}",
  "journey.hud": "Hành trình {n}/{total}: {town}",
  "journey.hudDetour": "Ghé tạt: {town}",
  "journey.stockHeadingDetour": "Ghé tạt: {town}",
  "journey.logDetour": "Ghé tạt {town} — Doanh thu {revenue} · Tình người {humanity} (không tính)",
  "journey.townDone": "Đã bán xong ở {town}",
  "journey.townText": "Mang theo tiếng tăm (Tình người {humanity}) và những mối duyên, bạn lên đường tới phố kế tiếp.",
  "journey.townTextBack": "Mang theo tiếng tăm (Tình người {humanity}) và những mối duyên, bạn quay lại {town}. Khi tới lượt, bạn có thể quay lại phố này.",
  "journey.nextTown": "Phố tiếp theo ▶",
  "map.heading": "Các phố trên hành trình",
  "map.lead": "Hành trình đi qua 10 phố theo thứ tự — đi hết sẽ tới đại kết. Nếu về màn hình chính giữa chừng, lần sau bạn sẽ đi tiếp từ chỗ cũ.",
  "map.step": "Phố tiếp theo: {town}",
  "map.progress": "Tiến độ hành trình {n} / {total}",
  "map.num": "{n}.",
  "map.go": "Bán ở đây ▶",
  "map.back": "Về danh sách phố",
  "map.done": "Xong · Doanh thu {revenue}",
  "map.locked": "🔒 Mở khi tới lượt",
  "map.detourDone": "Đã ghé tạt · Doanh thu {revenue} (chơi lại khi tới lượt)",
  "map.unlock": "📺 Xem quảng cáo để mở (1 lần mỗi hành trình)",
  "map.unlocked": "Đã mở! Giờ bạn có thể tới phố đó.",
  "map.unlockSkipped": "Xem hết quảng cáo để mở khóa nhé.",
  "journey.again": "Lên đường lần nữa",
  "journey.logLine": "{n}. {town} — Doanh thu {revenue} · Tình người {humanity}",
  "journey.total": "Tổng doanh thu hành trình: {revenue}",
  "journey.best": "(Kỷ lục hành trình mới!)",
  "journey.ending": "Kết thúc hành trình: “{name}”",
  "records.journeys": "Kết thúc hành trình",
  "records.journeyBest": "Doanh thu hành trình cao nhất: {revenue}",
  "records.towns": "Các phố đã ghé",
  "records.townBest": "Doanh thu cao nhất {revenue}",
  "records.townUnseen": "Chưa ghé",
  "share.journeyText": "Mình đã rong ruổi trong Tankabai! Phố chợ Showa và đạt kết thúc “{name}” — danh hiệu: “{title}”, doanh thu hành trình: {revenue}.",
  "howto.journey": "<strong>Lên đường</strong>: Ghé đủ 10 phố theo thứ tự — đi hết sẽ tới đại kết. Ở mỗi phố bạn nhập hàng mới, mang theo một nửa Tình người (tiếng tăm) và các mối duyên sang phố sau. Dừng giữa chừng thì lần sau đi tiếp từ chỗ cũ. Trong bản ứng dụng, mỗi hành trình bạn được xem quảng cáo một lần để ghé tạt 3 màn tới một phố chưa đến lượt (xong sẽ quay lại chỗ cũ; khi tới lượt phố đó, những người còn nhớ bạn sẽ chờ bạn với cảnh mới). \"Mở hàng\" là bày sạp một ngày ở phố bạn đang đứng (trong hành trình là phố bán gần nhất).",
  "stock.lead": "Chọn tối đa 3 món trong ngân sách. Mỗi món hợp với kiểu chào hàng hoặc vị khách khác nhau.",
  "stock.budget": "Ngân sách {budget} · Còn {left} ({n} / {max} món)",
  "stock.open": "Mở sạp với hàng này ▶",
  "stock.cost": "Tiền nhập",
  "play.goods": "{names} phát huy tác dụng rồi!",
  "records.dislikes": "Ghét",
  "play.choices": "Chọn cách chào hàng (phím 1–3 cũng được)",
  "play.deltas": "Thay đổi lượt này",
  "play.voice": "{name}: {text}",
  "play.like": "Trúng ý — {name} mê kiểu chào hàng này!",
  "play.dislike": "Trật ý — {name} ghét kiểu chào hàng này...",
  "play.overheat": "Chém gió liên tục — bạn bị cuốn theo rồi! Thêm rắc rối.",
  "play.echo": "Cuộc gặp lúc trước giờ đơm hoa! {text}",
  "play.tie": "Cuộc gặp này có thể quay lại ở màn sau...",
  "play.followUpTag": "Duyên",
  "play.momentumUp": "Đang vào guồng! (Khí thế {n})",
  "play.momentumBonus": "Khí thế tăng doanh thu +{amount}",
  "play.cashOut": "Bạn đã đổi khí thế thành tiền! +{amount}",
  "play.momentumLost": "Khí thế xẹp mất rồi...",
  "play.bust": "Hăng quá hóa náo loạn! Rắc rối tăng vọt, khí thế tan biến.",
  "stamp.bust": "Náo loạn tưng bừng!",
  "howto.stock": "<strong>Nhập hàng</strong>: Trước khi mở sạp, chọn tối đa 3 món với ngân sách ¥3.000. Mỗi món hợp với kiểu chào hàng hoặc vị khách khác nhau.",
  "howto.momentum": "<strong>Khí thế</strong>: Tăng khi bạn gây cười (tối đa 3) và giúp Chém gió bán chạy hơn. Chém gió lúc khí thế đầy sẽ thành náo loạn. Chuyển sang Thật thà hoặc Giúp đỡ để đổi khí thế thành doanh thu.",
  "play.customers": "Khách +{n}",
  "play.next": "Màn tiếp ▶",
  "play.result": "Xem kết quả hôm nay ▶",
  "play.quit": "Dọn sạp và về màn hình chính?",
  "stamp.overheat": "Hăng quá đà!",
  "stamp.flop": "Hỏng bét!",
  "stamp.hit": "Cười nghiêng ngả!",
  "stamp.uproar": "Náo loạn!",
  "stamp.ninjo": "Ấm lòng quá!",
  "stamp.sale": "Cảm ơn nhé!",
  "result.kicker": "Và thế là màn buôn bán hôm nay khép lại",
  "result.new": "Mở khóa kết thúc mới!",
  "result.ending": "“{name}”",
  "result.honor": "Danh hiệu: ",
  "result.best": "Kỷ lục mới!",
  "result.log": "Nhìn lại các lần chào hàng hôm nay",
  "result.logHead": "{act}: {title}",
  "result.retry": "Bán tiếp",
  "result.toTitle": "Về màn hình chính",
  "redo.button": "📺 Xem quảng cáo để chọn lại",
  "redo.done": "Hãy chọn lại cách chào hàng.",
  "redo.loading": "Đang tải quảng cáo…",
  "redo.unavailable": "Không tải được quảng cáo. Vui lòng thử lại sau giây lát.",
  "redo.skipped": "Xem hết quảng cáo để chọn lại nhé.",
  "share.heading": "Chia sẻ kết quả",
  "share.native": "📤 Chia sẻ",
  "share.x": "𝕏 Đăng",
  "share.copy": "🔗 Sao chép URL",
  "share.copied": "Đã sao chép URL!",
  "share.copyFail": "Không sao chép được. URL: {url}",
  "share.title": "Tankabai! Phố chợ Showa",
  "share.text": "Mình đã đạt kết thúc “{name}” trong Tankabai! Phố chợ Showa — danh hiệu: “{title}”, doanh thu: {revenue}.",
  "share.hashtag": "Tankabai",
  "share.dialog": "Chia sẻ kết quả",
  "howto.heading": "Cách chơi",
  "howto.1": "Bạn là <strong>Makoto Kazama</strong>, một người bán rong. Hãy bày sạp ở Phố chợ Hiyori-cho trong <strong>năm màn</strong>. (<em>Tankabai</em> là lối rao hàng nhanh nhảu, dẻo miệng của những người bán rong Nhật Bản ngày xưa.)",
  "howto.2": "Mỗi màn sẽ có một vị khách hoặc một vụ lùm xùm. Hãy chọn một trong <strong>ba cách chào hàng</strong><span class=\"kbd-only\"> (hoặc bấm phím 1–3)</span>.",
  "howto.3": "Mỗi cách chào hàng thuộc một kiểu:",
  "howto.bluff": "Cười to, bán đắt, nhưng rắc rối nhiều.",
  "howto.wit": "Cân bằng giữa doanh thu và tiếng cười.",
  "howto.honest": "Tăng tình người. Bán vừa phải.",
  "howto.flatter": "Lấy được lòng khách — trừ khi bị bắt bài.",
  "howto.help": "Tăng tình người rất nhiều, nhưng có thể mất doanh thu.",
  "howto.4": "Mỗi vị khách có <strong>kiểu chào hàng họ mê và ghét</strong>. Ban đầu bạn chưa biết, nhưng khi trúng ý hay trật ý, điều đó sẽ được ghi vào <strong>sổ khách quen</strong> và lần sau lựa chọn sẽ được đánh dấu.",
  "howto.5": "<strong>Chém gió liên tục sẽ khiến bạn “hăng quá đà”</strong> và thêm rắc rối.",
  "howto.6": "Cuối cùng, sự cân bằng giữa doanh thu, tiếng cười, tình người và rắc rối sẽ quyết định <strong>kết thúc</strong>. Hãy sưu tầm đủ 5 kết thúc!",
  "howto.ok": "Hiểu rồi!",
  "records.heading": "Sổ cái (Thành tích)",
  "records.plays": "Số lần chơi",
  "records.best": "Doanh thu cao nhất",
  "records.lastTitle": "Danh hiệu gần nhất",
  "records.zukan": "Kết thúc",
  "records.count": "({n} / {total})",
  "records.num": "Số {n}",
  "records.unknown": "???",
  "records.unseen": "Chưa thấy",
  "records.honor": "Danh hiệu: {t}",
  "records.warning": "* Trình duyệt này không lưu được thành tích. Bạn vẫn có thể chơi bình thường.",
  "records.close": "Đóng",
  "sep.list": ", ",
  "sep.colon": ": ",
  "sep.slash": " / ",
  "sep.space": " "
 },
 "data": {
  "characters": {
   "makoto": {
    "name": "Makoto Kazama",
    "role": "Người bán rong (bạn)",
    "trait": "Miệng lưỡi dẻo quẹo nhưng mềm lòng, thấy ai gặp khó là không nỡ làm ngơ."
   },
   "toki": {
    "name": "Toki Hanamura",
    "role": "Trưởng ban phố chợ",
    "hint": "Điều hành hội buôn phố chợ. Ghét mọi chuyện mờ ám.",
    "trait": "Khắt khe chuyện làm ăn, nhưng mềm lòng với người ngay thẳng.",
    "reactions": {
     "like": "\"Hừm. Lần này cậu nói được câu ra hồn đấy.\"",
     "dislike": "\"Chỉ giỏi cái miệng, chẳng có phép tắc gì!\""
    }
   },
   "genzo": {
    "name": "Genzo Ono",
    "role": "Thợ đồng hồ cứng đầu",
    "hint": "Người thợ sống bằng tay nghề. Không tin bọn dẻo miệng.",
    "trait": "Ghét chém gió và nịnh nọt. Quý sự thật thà và tay nghề thật.",
    "reactions": {
     "like": "\"Hừ. Cậu trai này cũng biết điều đấy.\"",
     "dislike": "\"Đừng có coi thường thợ thủ công!\""
    }
   },
   "koharu": {
    "name": "Koharu",
    "role": "Cô khách tò mò",
    "hint": "Cô khách thấy cái gì cũng vui.",
    "trait": "Mê mọi thứ vui vẻ — và còn mê đi kể cho cả phố nghe hơn.",
    "reactions": {
     "like": "\"Ha ha! Phải kể cho mọi người nghe mới được!\""
    }
   },
   "matsuko": {
    "name": "Matsuko",
    "role": "Vua mặc cả",
    "hint": "Bậc thầy trả giá. Chẳng bao giờ mở ví vô cớ.",
    "trait": "Trả giá giỏi nhất xóm. Yếu lòng trước món hời khéo và lời khen.",
    "reactions": {
     "like": "\"Ôi chà, cậu nói đúng ý tôi rồi đấy!\"",
     "dislike": "\"Đừng hòng dùng lời ngọt mà lấp liếm!\""
    }
   },
   "ginji": {
    "name": "Ginji",
    "role": "Chủ sạp đối thủ",
    "hint": "Chủ sạp đối thủ ngay bên cạnh.",
    "trait": "Là đối thủ, nhưng chẳng bao giờ từ chối một màn so tài khéo léo.",
    "reactions": {
     "like": "\"Hề. Khá lắm, ông bạn.\"",
     "dislike": "\"À, vậy hả? Thế thì tôi cũng chẳng nương tay!\""
    }
   },
   "kenta": {
    "name": "Kenta",
    "role": "Cậu bé trong xóm",
    "hint": "Cậu bé trong xóm, rất thính mũi với mấy lời bào chữa của người lớn.",
    "trait": "Hỏi vặn sắc lẹm, nhìn thấu mánh khóe. Thích câu trả lời thẳng thắn.",
    "reactions": {
     "like": "\"Hì hì, chú là người tốt!\"",
     "dislike": "\"Thế là ăn gian!\""
    }
   },
   "sayori": {
    "name": "Sayori",
    "role": "Cô lữ khách lạc đường",
    "hint": "Một cô lữ khách ít nói bị lạc đường.",
    "trait": "Ít nói và chân thành. Không bao giờ quên ơn người giúp lúc khó.",
    "reactions": {
     "like": "\"Anh tốt quá... thật lòng cảm ơn anh.\"",
     "dislike": "\"Ừm... thế thì hơi quá rồi.\""
    }
   },
   "crowd": {
    "name": "Đám đông xem",
    "role": "Người qua lại phố chợ",
    "hint": "Những người đứng xem trên phố.",
    "trait": "Vỗ tay cho câu nói khéo, la ó kẻ quá trớn.",
    "reactions": {
     "like": "\"Hay lắm!\" \"Cố lên anh bạn!\""
    }
   },
   "tamura": {
    "name": "Cảnh sát Tamura",
    "role": "Cảnh sát khu vực",
    "hint": "Viên cảnh sát khu vực. Rất nghiêm về luật lệ.",
    "trait": "Không bỏ qua trò lươn lẹo, nhưng mềm lòng trước câu trả lời thẳng thắn hay việc tốt.",
    "reactions": {
     "like": "\"Hừm. Thái độ đáng khen.\"",
     "dislike": "\"Cậu định giỡn mặt cảnh sát đấy à?\""
    }
   },
   "ume": {
    "name": "Bà Ume",
    "role": "Cuốn sử sống của phố",
    "hint": "Bà cụ nói chuyện không dứt.",
    "trait": "Quý ai chịu ngồi nghe bà kể, và mê câu đùa hay. Nhìn thấu lời nịnh.",
    "reactions": {
     "like": "\"Hô hô, cháu cũng được lắm đấy.\"",
     "dislike": "\"Nịnh bà già này chẳng được gì đâu.\""
    }
   },
   "shinji": {
    "name": "Shinji",
    "role": "Anh nhân viên văn phòng đi ngắm hàng",
    "hint": "Chẳng bao giờ biết vị khách này có định mua thật không.",
    "trait": "Hùa theo màn chém gió sôi nổi hay câu nói lanh trí, nhưng chán ngấy khi quá thật thà.",
    "reactions": {
     "like": "\"Ha, anh vui tính thật. Lấy một cái.\"",
     "dislike": "\"Hả. Chán thế.\""
    }
   },
   "tatsu": {
    "name": "Tatsugoro",
    "role": "Ông trùm ngư dân",
    "hint": "Thủ lĩnh cánh ngư dân cảng Shiomi.",
    "trait": "Mê chuyện to tát, vui vẻ và người chịu đổ mồ hôi. Ghét nịnh bợ.",
    "reactions": {
     "like": "\"Ha! Tao ưng mày rồi!\"",
     "dislike": "\"Đứa dẻo miệng thì quăng xuống biển.\""
    }
   },
   "minami": {
    "name": "Minami",
    "role": "Thợ lặn ở cảng",
    "hint": "Cô thợ lặn được bọn trẻ bãi biển quý mến.",
    "trait": "Thương lũ trẻ. Thích nói thẳng và đùa vui, ghét phóng đại.",
    "reactions": {
     "like": "\"Hề. Anh được đấy.\"",
     "dislike": "\"Bọn nhỏ tin mấy chuyện đó đấy. Thôi đi.\""
    }
   },
   "seikichi": {
    "name": "Seikichi",
    "role": "Cậu chủ nhà trọ trẻ",
    "hint": "Cậu chủ trẻ của một nhà trọ lâu đời ở Yunosawa.",
    "trait": "Yếu lòng trước lời khen, mê câu rao khéo. Thật thà quá làm cậu cụt hứng.",
    "reactions": {
     "like": "\"Ồ, tôi thích thế.\"",
     "dislike": "\"Chà, cụt hứng quá.\""
    }
   },
   "shige": {
    "name": "Shigezo",
    "role": "Cụ khách tắm suối",
    "hint": "Cụ ông đến ngâm suối chữa cái lưng đau.",
    "trait": "Mềm lòng trước sự thật thà và tử tế. Không tin mấy lời quảng cáo thần kỳ.",
    "reactions": {
     "like": "\"Hừm. Cậu thì tôi tin được.\"",
     "dislike": "\"Đừng trêu ông già này.\""
    }
   },
   "oshin": {
    "name": "Oshin",
    "role": "Bà chủ quán trà",
    "hint": "Một mình trông quán trà trên núi.",
    "trait": "Quý người tử tế với lữ khách và buôn bán thật thà. Ghét chém gió.",
    "reactions": {
     "like": "\"Lữ khách mà chu đáo thế, hiếm đấy.\"",
     "dislike": "\"Chém gió trên đèo này là bị tengu bắt đi đấy.\""
    }
   },
   "genta": {
    "name": "Genta",
    "role": "Tài xế xe tải",
    "hint": "Bác tài to mồm ngày nào cũng chạy đường đèo.",
    "trait": "Mê chuyện to tát và câu đùa sắc. Ghét bợ đỡ.",
    "reactions": {
     "like": "\"Ha! Ưng cậu rồi — lên xe!\"",
     "dislike": "\"Nịnh thì đừng mong đi nhờ xe.\""
    }
   },
   "mido": {
    "name": "Cụ Mido",
    "role": "Cụ già dòng dõi võ sĩ đã về hưu",
    "hint": "Cụ già kiêu hãnh sống trong dinh thự cổ dưới chân thành.",
    "trait": "Quý lời khen lễ độ và sự chân thành. Coi lời đùa cợt là thô tục.",
    "reactions": {
     "like": "\"Hừm. Cậu biết lễ phép đấy.\"",
     "dislike": "\"Giữ cái miệng bộp chộp lại.\""
    }
   },
   "chiyo": {
    "name": "Chiyo",
    "role": "Con gái tiệm bánh kẹo",
    "hint": "Gương mặt tươi tắn của tiệm bánh lâu đời ở thành trấn.",
    "trait": "Thích người nói khéo và hay giúp đỡ. Nghe chém gió là biết ngay.",
    "reactions": {
     "like": "\"Hì, anh vui tính ghê.\"",
     "dislike": "\"Xạo đúng không?\""
    }
   },
   "fumi": {
    "name": "Fumi",
    "role": "Bà bán hàng chợ sáng",
    "hint": "Bà bán hàng gan lì, có mặt ở chợ từ trước khi trời sáng.",
    "trait": "Thích buôn bán thật thà và câu đùa hay. Chẳng bao giờ tin kẻ nịnh.",
    "reactions": {
     "like": "\"Thế mới phải chứ!\"",
     "dislike": "\"Trời lạnh cóng mà cái miệng cậu ấm sực nhỉ.\""
    }
   },
   "fuyukichi": {
    "name": "Fuyukichi",
    "role": "Chàng trai đi làm thành phố về",
    "hint": "Chàng trai hiền lành vừa đi làm trên thành phố về quê.",
    "trait": "Được khen là tan chảy, ai nhờ giúp cũng không nỡ từ chối. Đã ngán chém gió lắm rồi.",
    "reactions": {
     "like": "\"Hề, làm tôi ngượng quá.\"",
     "dislike": "\"Trên thành phố tôi bị lừa bởi mấy lời y như thế...\""
    }
   },
   "chinnen": {
    "name": "Chinnen",
    "role": "Cậu học việc của bác quản hội quán",
    "hint": "Cậu học việc tinh nghịch ở hội quán cổ.",
    "trait": "Mê chuyện vui và chuyện to tát. Bảo nịnh nọt chỉ làm cản trở việc rèn luyện.",
    "reactions": {
     "like": "\"Oa, đỉnh quá! Đừng mách bác quản nhé.\"",
     "dislike": "\"Nịnh thì việc vặt của em cũng chẳng bớt đi đâu.\""
    }
   },
   "kakunen": {
    "name": "Bác quản Kakunen",
    "role": "Người quản hội quán Komyo",
    "hint": "Người quản hiền hậu trông nom phố hội quán.",
    "trait": "Vui trước lời chân thành và bàn tay giúp đỡ. Lặng lẽ nhíu mày trước chuyện chém gió.",
    "reactions": {
     "like": "\"Tấm lòng tốt lắm. Ắt sẽ gặp may.\"",
     "dislike": "\"Lời nói dối tiện miệng, kéo dài quá thì vẫn là dối.\""
    }
   },
   "iwao": {
    "name": "Iwao",
    "role": "Thợ mỏ than",
    "hint": "Anh thợ mỏ tự hào về sức khỏe.",
    "trait": "Thích lời lẽ mạnh bạo và người chịu đổ mồ hôi. Ghét chơi chữ màu mè.",
    "reactions": {
     "like": "\"Ha! Ưng chú em rồi!\"",
     "dislike": "\"Nói thẳng ra — chữ nghĩa màu mè tao không hiểu!\""
    }
   },
   "tome": {
    "name": "Tome",
    "role": "Bà mẹ của khu nhà thợ mỏ",
    "hint": "Bà mẹ rộng lòng chăm lo cho khu nhà thợ mỏ.",
    "trait": "Thích người thật thà, tử tế với trẻ nhỏ và người già. Ngán lời đường mật.",
    "reactions": {
     "like": "\"Cậu là đứa tốt.\"",
     "dislike": "\"Để dành mấy lời đó cho cánh đàn ông ngày lĩnh lương đi.\""
    }
   },
   "manabu": {
    "name": "Manabu",
    "role": "Cậu sinh viên chật vật",
    "hint": "Cậu sinh viên mê lý lẽ, sống bằng chút tiền trợ cấp còm.",
    "trait": "Thích lập luận chặt chẽ và sự lanh trí. Miễn nhiễm với lời nịnh.",
    "reactions": {
     "like": "\"Ra vậy — hợp lý đấy.\"",
     "dislike": "\"Nịnh cũng không mở được ví tôi đâu. Đằng nào nó cũng rỗng.\""
    }
   },
   "poem": {
    "name": "Chủ quán Poem",
    "role": "Chủ quán cà phê",
    "hint": "Chủ quán Cà phê Poem ở phố sinh viên.",
    "trait": "Mê lời lẽ bóng bẩy và lời khen. Thấy chém gió thật kém sang.",
    "reactions": {
     "like": "\"Sành điệu lắm. Ly cà phê này tôi mời.\"",
     "dislike": "\"Quê mùa quá.\""
    }
   },
   "kaizo": {
    "name": "Kaizo",
    "role": "Thuyền trưởng phà",
    "hint": "Thuyền trưởng chiếc phà nối đảo với đất liền.",
    "trait": "Thích nói thẳng và chuyện to tát vui vẻ. Quăng lời nịnh xuống biển.",
    "reactions": {
     "like": "\"Được, tôi ưng cậu. Vé về tôi bớt cho.\"",
     "dislike": "\"Để sóng cuốn lời nịnh của cậu đi.\""
    }
   },
   "kame": {
    "name": "Bà Kame",
    "role": "Bà cụ biết tuốt trên đảo",
    "hint": "Bà cụ biết mọi chuyện trên đảo.",
    "trait": "Thích người tử tế và câu đùa hay. Chuyện chém gió nào cũng loan khắp đảo.",
    "reactions": {
     "like": "\"Ôi chao, cháu vui tính ghê.\"",
     "dislike": "\"Nói dối trên đảo này là mai cả đảo biết.\""
    }
   }
  },
  "towns": {
   "hiyori": {
    "name": "Phố chợ Hiyori-cho",
    "blurb": "Phố chợ kiểu xưa, toàn những gương mặt thân quen."
   },
   "shiomi": {
    "name": "Cảng Shiomi",
    "blurb": "Phố cảng của ngư dân và thợ lặn. Chuyện to tát rất được lòng."
   },
   "yunosawa": {
    "name": "Suối nóng Yunosawa",
    "blurb": "Phố suối nước nóng mờ hơi nước. Khách trọ dễ mở hầu bao."
   },
   "touge": {
    "name": "Trạm trà đèo Toge",
    "blurb": "Thị trấn trạm trên đèo núi, nơi lữ khách dừng chân uống trà. Khách vội, quán chậm."
   },
   "joka": {
    "name": "Thành trấn Tsurumi",
    "blurb": "Thị trấn dưới chân thành, nổi tiếng bánh kẹo. Nhiều người khó tính về truyền thống."
   },
   "yukimi": {
    "name": "Chợ sáng Yukimi",
    "blurb": "Thị trấn phương bắc phủ tuyết. Chợ sáng họp từ trước bình minh."
   },
   "monzen": {
    "name": "Phố hội quán Komyo",
    "blurb": "Thị trấn quanh một hội quán cổ, tấp nập khách tham quan và hội chợ."
   },
   "kuroiwa": {
    "name": "Phố mỏ Kuroiwa",
    "blurb": "Thị trấn mỏ than. Ngày lĩnh lương, cả phố bừng lên."
   },
   "aoba": {
    "name": "Phố sinh viên Aobadai",
    "blurb": "Phố đại học trên đồi. Không tiền, nhưng tranh luận và tiếng cười thì bất tận."
   },
   "nagi": {
    "name": "Đảo Nagi",
    "blurb": "Hòn đảo nhỏ đi phà mới tới, nơi ai cũng biết mặt nhau."
   }
  },
  "goods": {
   "candy": {
    "name": "Kẹo bạc hà cầu vồng",
    "blurb": "Chém gió: doanh thu +20%"
   },
   "opener": {
    "name": "Cái mở-gì-cũng-được",
    "blurb": "Lanh trí: doanh thu +25%"
   },
   "cat": {
    "name": "Mèo vẫy may mắn",
    "blurb": "Thật thà / Giúp đỡ: Tình người +4"
   },
   "driver": {
    "name": "Tua vít vạn năng",
    "blurb": "Doanh thu +40% với ông thợ hoặc cảnh sát"
   },
   "fan": {
    "name": "Quạt giấy washi",
    "blurb": "Doanh thu +30% ở màn cuối (buổi tối)"
   },
   "whistle": {
    "name": "Còi đồ chơi",
    "blurb": "Với Kenta hoặc Koharu: Tiếng cười +6, Tình người +2"
   }
  },
  "endings": {
   "chaos": {
    "name": "Náo loạn phố chợ",
    "title": "Huyền thoại chém gió",
    "text": "Màn rao hàng hút khách đến mức người đứng tràn phố, hội chủ tiệm phải đưa vào chương trình họp. Makoto thu dọn trước khi trời sáng và lặng lẽ chuồn khỏi thị trấn."
   },
   "humanity": {
    "name": "Kẻ lang bạt tốt bụng",
    "title": "Lúc nào cũng được chào đón",
    "text": "Bán chẳng được bao nhiêu, nhưng lúc ra về, ông hàng rau dúi cho mớ rau, tiệm dango gói cho phần bánh. \"Lúc nào cũng cứ ghé nhé\" — câu nói ấy mới là món lời lớn nhất."
   },
   "prosperity": {
    "name": "Sạp hàng đắt khách",
    "title": "Tay rao hàng số một Hiyori-cho",
    "text": "Bán sạch hàng, ví căng phồng... ấy vậy mà trên đường về gặp hai mẹ con đang khốn khó, chẳng hiểu sao nửa số tiền cả ngày đã sang tay họ."
   },
   "laughter": {
    "name": "Vua gây cười",
    "title": "Người làm vui đám đông",
    "text": "Doanh thu tàm tạm. Nhưng \"Muốn nghe anh ta rao nữa!\" — sáng hôm sau, đám đông đã đứng chờ sẵn."
   },
   "wander": {
    "name": "Ngày mai, một bầu trời khác",
    "title": "Kẻ bán rong vô tư",
    "text": "Không lời to, cũng chẳng rắc rối lớn. Dưới ánh hoàng hôn, Makoto khoác gánh hàng lên vai, hướng về phố kế tiếp. \"Nào, mai bày sạp ở đâu đây?\""
   }
  },
  "journeyEndings": {
   "j_grand": {
    "name": "Đại kết viên mãn",
    "title": "Người bán rong lừng danh",
    "text": "Mười phố, đầy ắp tiền lời, tiếng cười và những mối duyên mới. Khi Makoto dọn sạp cuối cùng trên bãi biển Nagi, một xấp thư từ khắp các phố đã chờ sẵn trên chuyến phà."
   },
   "j_chaos": {
    "name": "Con chim rắc rối",
    "title": "Kẻ gây chuyện khét tiếng",
    "text": "Rắc rối bám theo Makoto từ phố này sang phố khác — có hôm suýt bị đuổi thẳng cổ. Chưa tới hòn đảo cuối, lời đồn đã lan: \"Gã rao hàng đó sắp tới!\" Dẫu vậy, Makoto vẫn bước đi nhẹ tênh."
   },
   "j_kind": {
    "name": "Con đường tử tế",
    "title": "Đi đâu cũng được chào đón",
    "text": "Tiền lời chẳng bao nhiêu. Nhưng ở cả mười phố, giờ đều có người bảo: \"Lúc nào cũng cứ ghé nhé.\" Đó mới là gia tài lớn nhất."
   },
   "j_rich": {
    "name": "Người bán rong nổi tiếng",
    "title": "Lữ khách kiếm đậm nhất",
    "text": "Mười phố, bán rồi lại bán. Ôm chiếc ví nặng trĩu, Makoto trải tấm bản đồ cho chuyến đi tiếp theo."
   },
   "j_onward": {
    "name": "Tới hành trình kế tiếp",
    "title": "Kẻ lãng du theo gió",
    "text": "Mười phố chẳng giàu to, cũng chẳng rắc rối lớn — nhưng mỗi nơi để lại một kỷ niệm nhỏ. Hôm nay, Makoto lại lên đường cho hành trình mới."
   }
  },
  "townEndings": {
   "shiomi": {
    "chaos": {
     "name": "Náo loạn cảng Shiomi",
     "title": "Huyền thoại chém gió",
     "text": "Bị màn rao hàng làm cho hừng hực, cánh ngư dân mở tiệc linh đình trên bến, và Makoto bị hợp tác xã nghề cá gọi lên. Anh lẻn đi theo chiếc thuyền đầu tiên ra khơi lúc rạng sáng."
    },
    "humanity": {
     "name": "Tình người trong gió biển",
     "title": "Lúc nào cũng được chào đón",
     "text": "Bán chẳng được bao nhiêu, nhưng lúc anh ra về, cánh ngư dân dúi cho cá khô, các cô thợ lặn tặng chuỗi vỏ sò. \"Nhớ quay lại đấy nhé!\" — câu nói theo gió biển ấy mới là món lời lớn nhất."
    },
    "prosperity": {
     "name": "Bến cảng đắt hàng",
     "title": "Tay rao hàng số một Shiomi",
     "text": "Bán sạch hàng, ví căng phồng... tưởng vậy, cho tới khi gặp một ngư dân trẻ mất lưới ở bến, và anh thấy mình đã trao đi nửa số tiền kiếm được."
    },
    "laughter": {
     "name": "Danh hài bến cảng",
     "title": "Vua gây cười",
     "text": "Doanh thu tàm tạm. Nhưng cánh ngư dân cứ cười mãi về màn rao hàng bên chén rượu — và sáng hôm sau lại cười tiếp trên thuyền."
    },
    "wander": {
     "name": "Ngày mai, mùi biển mặn",
     "title": "Kẻ bán rong vô tư",
     "text": "Không lời to, cũng chẳng rắc rối lớn. Khoác gánh hàng bên bến cảng hoàng hôn, Makoto lên đường, gió biển khẽ đẩy sau lưng. \"Nào, mai bày sạp ở đâu đây?\""
    }
   },
   "yunosawa": {
    "chaos": {
     "name": "Náo loạn suối nóng Yunosawa",
     "title": "Huyền thoại chém gió",
     "text": "Khách tắm suối, nóng người vì màn rao hàng, quẩy suốt đêm, và anh thành đề tài trong cuộc họp các chủ nhà trọ. Makoto lẻn đi dưới màn hơi nước."
    },
    "humanity": {
     "name": "Tình người trong làn hơi",
     "title": "Lúc nào cũng được chào đón",
     "text": "Bán chẳng được bao nhiêu, nhưng lúc anh ra về, cô hầu phòng tặng bánh bao suối nóng, một vị khách tặng chiếc khăn tắm. \"Lại ghé nhé\" — đó mới là món lời lớn nhất."
    },
    "prosperity": {
     "name": "Phố suối nóng đắt hàng",
     "title": "Tay rao hàng số một Yunosawa",
     "text": "Bán sạch hàng, ví căng phồng... cho tới khi gặp đôi vợ chồng già không đủ tiền trả nhà trọ, và anh thấy mình đã trao đi nửa số tiền kiếm được."
    },
    "laughter": {
     "name": "Danh hài làn hơi",
     "title": "Vua gây cười",
     "text": "Doanh thu tàm tạm. Nhưng khách bảo \"đang ngâm bồn nhớ lại màn rao mà bật cười\", rồi hôm sau lại mặc nguyên áo yukata kéo tới."
    },
    "wander": {
     "name": "Ngày mai, phía bên kia làn hơi",
     "title": "Kẻ bán rong vô tư",
     "text": "Không lời to, cũng chẳng rắc rối lớn. Ngâm suối xong, Makoto khoác gánh hàng, bước vào làn hơi nước. \"Nào, mai bày sạp ở đâu đây?\""
    }
   },
   "touge": {
    "chaos": {
     "name": "Náo loạn trên đèo",
     "title": "Huyền thoại chém gió",
     "text": "Lữ khách tin sái cổ màn rao hàng, gây náo loạn cả đường đèo, và anh bị gọi lên trạm quản lý. Makoto lẻn xuống núi trong sương mù."
    },
    "humanity": {
     "name": "Tình người trên đèo",
     "title": "Lúc nào cũng được chào đón",
     "text": "Bán chẳng được bao nhiêu, nhưng lúc anh ra về, bà chủ quán trà gói cho nắm cơm, bác tài giữ cho chỗ ngồi trên xe tải. \"Lúc nào lại qua đèo nhé\" — đó mới là món lời lớn nhất."
    },
    "prosperity": {
     "name": "Trạm trà đắt khách",
     "title": "Tay rao hàng số một trên đèo",
     "text": "Bán sạch hàng, ví căng phồng... cho tới khi gặp một bà cụ bán rong trẹo chân trên đèo, và anh thấy mình đã trao đi nửa số tiền kiếm được."
    },
    "laughter": {
     "name": "Danh hài trên đèo",
     "title": "Vua gây cười",
     "text": "Doanh thu tàm tạm. Nhưng lữ khách bảo họ \"cười suốt đường qua đèo\", và mang câu chuyện theo khắp nơi."
    },
    "wander": {
     "name": "Ngày mai, bên kia đèo",
     "title": "Kẻ bán rong vô tư",
     "text": "Không lời to, cũng chẳng rắc rối lớn. Uống xong chén trà, Makoto khoác gánh hàng, xuống con đèo nhuộm nắng chiều. \"Nào, mai bày sạp ở đâu đây?\""
    }
   },
   "joka": {
    "chaos": {
     "name": "Náo loạn thành trấn",
     "title": "Huyền thoại chém gió",
     "text": "Màn rao hàng thành chuyện bàn tán khắp thành trấn, quan lại trong thành phải xuống kiểm tra. Makoto thu dọn trước khi trời sáng và lặng lẽ rời đi."
    },
    "humanity": {
     "name": "Tình người thành trấn",
     "title": "Lúc nào cũng được chào đón",
     "text": "Bán chẳng được bao nhiêu, nhưng lúc anh ra về, cô gái tiệm bánh tặng xiên dango, cụ già tặng chiếc quạt làm quà chia tay. \"Nhớ ghé lại nhé\" — đó mới là món lời lớn nhất."
    },
    "prosperity": {
     "name": "Thành trấn đắt hàng",
     "title": "Tay rao hàng số một Tsurumi",
     "text": "Bán sạch hàng, ví căng phồng... cho tới khi gặp một ông thợ già sắp phải đóng cửa tiệm, và anh thấy mình đã trao đi nửa số tiền kiếm được."
    },
    "laughter": {
     "name": "Danh hài thành trấn",
     "title": "Vua gây cười",
     "text": "Doanh thu tàm tạm. Nhưng người ta bảo \"lần đầu có người cười kiểu đó ở cái phố nghiêm trang này\", và hôm sau đám đông lại kéo tới."
    },
    "wander": {
     "name": "Ngày mai, tòa thành sau lưng",
     "title": "Kẻ bán rong vô tư",
     "text": "Không lời to, cũng chẳng rắc rối lớn. Ngoảnh nhìn tòa thành trong nắng chiều, Makoto khoác gánh hàng lên vai. \"Nào, mai bày sạp ở đâu đây?\""
    }
   },
   "yukimi": {
    "chaos": {
     "name": "Náo loạn chợ sáng",
     "title": "Huyền thoại chém gió",
     "text": "Màn rao hàng làm cả chợ rối tung, và anh thành đề tài của ban xúc tuyết. Makoto thu dọn dưới ánh tuyết và lặng lẽ rời đi."
    },
    "humanity": {
     "name": "Tình người xứ tuyết",
     "title": "Lúc nào cũng được chào đón",
     "text": "Bán chẳng được bao nhiêu, nhưng lúc anh ra về, bà bán hàng tặng hũ dưa muối, Fuyukichi tặng chiếc mũ len tự đan. \"Tuyết rơi thì quay lại nhé\" — đó mới là món lời lớn nhất."
    },
    "prosperity": {
     "name": "Chợ sáng đắt hàng",
     "title": "Tay rao hàng số một Yukimi",
     "text": "Bán sạch hàng, ví căng phồng... cho tới khi gặp một gia đình bị tuyết đè sập mái nhà, và anh thấy mình đã trao đi nửa số tiền kiếm được."
    },
    "laughter": {
     "name": "Danh hài chợ sáng",
     "title": "Vua gây cười",
     "text": "Doanh thu tàm tạm. Nhưng người ta bảo \"nghe anh ta rao là quên cả rét\", và sáng hôm sau lại tụ tập từ trước bình minh."
    },
    "wander": {
     "name": "Ngày mai, con đường tuyết",
     "title": "Kẻ bán rong vô tư",
     "text": "Không lời to, cũng chẳng rắc rối lớn. Để lại dấu chân trên tuyết mới, Makoto khoác gánh hàng lên vai. \"Nào, mai bày sạp ở đâu đây?\""
    }
   },
   "monzen": {
    "chaos": {
     "name": "Náo loạn phố hội quán",
     "title": "Huyền thoại chém gió",
     "text": "Đám đông tràn qua cổng hội quán, và anh thành đề tài trong cuộc họp ban quản hội quán. Makoto lẻn đi trước khi tiếng chuông sớm điểm."
    },
    "humanity": {
     "name": "Tình người trước cổng hội quán",
     "title": "Lúc nào cũng được chào đón",
     "text": "Bán chẳng được bao nhiêu, nhưng lúc anh ra về, bác quản tặng một món đồ may mắn, còn cậu Chinnen lén dúi cho cái bánh bao. \"Lại ghé chơi nhé\" — đó mới là món lời lớn nhất."
    },
    "prosperity": {
     "name": "Phố hội quán đắt hàng",
     "title": "Tay rao hàng số một trước cổng",
     "text": "Bán sạch hàng, ví căng phồng... cho tới khi thấy hai mẹ con đi tham quan mà trong túi chẳng còn đồng nào, và anh thấy mình đã trao đi nửa số tiền kiếm được."
    },
    "laughter": {
     "name": "Danh hài phố hội quán",
     "title": "Vua gây cười",
     "text": "Doanh thu tàm tạm. Nhưng người ta tới \"vì màn rao hàng hơn là vì hội quán\" đông đến mức bác quản cũng phải cười trừ."
    },
    "wander": {
     "name": "Ngày mai, theo tiếng chuông chiều",
     "title": "Kẻ bán rong vô tư",
     "text": "Không lời to, cũng chẳng rắc rối lớn. Theo tiếng chuông chiều vang vọng, Makoto khoác gánh hàng lên vai. \"Nào, mai bày sạp ở đâu đây?\""
    }
   },
   "kuroiwa": {
    "chaos": {
     "name": "Náo loạn phố mỏ",
     "title": "Huyền thoại chém gió",
     "text": "Cánh thợ mỏ hăng máu đến mức vẫy phong bì lương khắp phố, và anh thành đề tài trong cuộc họp công đoàn. Makoto lẻn đi giữa dòng người ca đêm."
    },
    "humanity": {
     "name": "Tình người phố mỏ",
     "title": "Lúc nào cũng được chào đón",
     "text": "Bán chẳng được bao nhiêu, nhưng lúc anh ra về, bà Tome tặng hộp cơm, Iwao tặng cục than bóng loáng lấy may. \"Nhớ quay lại đấy nhé!\" — đó mới là món lời lớn nhất."
    },
    "prosperity": {
     "name": "Ngày lương đắt hàng",
     "title": "Tay rao hàng số một Kuroiwa",
     "text": "Bán sạch hàng, ví căng phồng... cho tới khi gặp gia đình một thợ mỏ bị thương lúc làm việc, và anh thấy mình đã trao đi nửa số tiền kiếm được."
    },
    "laughter": {
     "name": "Danh hài phố mỏ",
     "title": "Vua gây cười",
     "text": "Doanh thu tàm tạm. Nhưng cánh thợ mỏ bảo họ \"xuống tận hầm vẫn còn cười\", và hôm sau tan ca lại tụ tập."
    },
    "wander": {
     "name": "Ngày mai, qua đồi xỉ than",
     "title": "Kẻ bán rong vô tư",
     "text": "Không lời to, cũng chẳng rắc rối lớn. Ngắm đồi xỉ than rực đỏ trong hoàng hôn, Makoto khoác gánh hàng lên vai. \"Nào, mai bày sạp ở đâu đây?\""
    }
   },
   "aoba": {
    "chaos": {
     "name": "Náo loạn phố sinh viên",
     "title": "Huyền thoại chém gió",
     "text": "Sinh viên tranh luận về màn rao hàng suốt đêm, và anh bị phòng công tác sinh viên gọi lên. Makoto thu dọn trước khi trời sáng và lặng lẽ xuống đồi."
    },
    "humanity": {
     "name": "Tình người phố sinh viên",
     "title": "Lúc nào cũng được chào đón",
     "text": "Bán chẳng được bao nhiêu, nhưng lúc anh ra về, Manabu tặng bài thơ cảm ơn viết trên mẩu giấy vở, ông chủ quán tặng túi hạt cà phê. \"Lại ghé nhé\" — đó mới là món lời lớn nhất."
    },
    "prosperity": {
     "name": "Đắt hàng trên đồi",
     "title": "Tay rao hàng số một Aobadai",
     "text": "Bán sạch hàng, ví căng phồng... cho tới khi gặp một cậu sinh viên bị cắt trợ cấp, không đóng nổi học phí, và anh thấy mình đã trao đi nửa số tiền kiếm được."
    },
    "laughter": {
     "name": "Danh hài phố sinh viên",
     "title": "Vua gây cười",
     "text": "Doanh thu tàm tạm. Nhưng sinh viên bảo \"vui hơn đi học\", và hôm sau trốn tiết kéo nhau tới."
    },
    "wander": {
     "name": "Ngày mai, phía bên kia đồi",
     "title": "Kẻ bán rong vô tư",
     "text": "Không lời to, cũng chẳng rắc rối lớn. Tiếng hát sinh viên vọng sau lưng, Makoto khoác gánh hàng xuống đồi. \"Nào, mai bày sạp ở đâu đây?\""
    }
   },
   "nagi": {
    "chaos": {
     "name": "Náo loạn đảo Nagi",
     "title": "Huyền thoại chém gió",
     "text": "Chỉ sau một đêm, chuyện màn rao hàng lan khắp đảo, và anh thành đề tài trong cuộc họp của đảo. Makoto nhảy lên chuyến phà đầu tiên và lặng lẽ rời đi."
    },
    "humanity": {
     "name": "Tình người trên đảo",
     "title": "Lúc nào cũng được chào đón",
     "text": "Bán chẳng được bao nhiêu, nhưng lúc anh ra về, bà Kame tặng đường đen, thuyền trưởng Kaizo giữ cho chỗ ngồi đẹp nhất trên phà. \"Lại sang chơi nhé\" — đó mới là món lời lớn nhất."
    },
    "prosperity": {
     "name": "Hòn đảo đắt hàng",
     "title": "Tay rao hàng số một Nagi",
     "text": "Bán sạch hàng, ví căng phồng... cho tới khi gặp một ngư dân trên đảo bị bão đánh vỡ thuyền, và anh thấy mình đã trao đi nửa số tiền kiếm được."
    },
    "laughter": {
     "name": "Danh hài trên đảo",
     "title": "Vua gây cười",
     "text": "Doanh thu tàm tạm. Nhưng người ta bảo \"cả đảo đang nhại màn rao đó\", và hôm sau lại tụ tập ở bến."
    },
    "wander": {
     "name": "Ngày mai, biển lặng",
     "title": "Kẻ bán rong vô tư",
     "text": "Không lời to, cũng chẳng rắc rối lớn. Ngắm biển chiều lặng sóng, Makoto khoác gánh hàng và bước lên phà. \"Nào, mai bày sạp ở đâu đây?\""
    }
   }
  },
  "events": {
   "E01": {
    "title": "Bà vua mặc cả",
    "product": {
     "name": "Kẹo bạc hà cầu vồng",
     "blurb": "Ngậm tới đâu đổi màu tới đó — đặc sản Hiyori-cho"
    },
    "dialogue": "Chà, kẹo gì mà đắt thế. Bớt nửa giá đi rồi tôi lấy ba túi.",
    "choices": {
     "A": {
      "text": "\"Nửa giá ư? Kẹo cầu vồng đấy chị! Bớt một nửa thì chỉ còn ba màu rưỡi thôi!\"",
      "result": "Đám đông cười ồ, bà khách vừa cười vừa mở ví: \"Ba màu rưỡi thì không chịu đâu!\""
     },
     "B": {
      "text": "\"Nửa giá thì chịu. Nhưng chị lấy ba túi, tôi tặng thêm túi thứ tư!\"",
      "result": "\"Ồ, cậu khéo buôn đấy,\" bà nói, rồi mua luôn cả bốn túi."
     },
     "C": {
      "text": "\"Gặp con mắt tinh như chị thì tôi thua rồi. Bớt hai mươi phần trăm, riêng cho chị thôi.\"",
      "result": "\"Mắt tinh à? Ô hô hô!\" Bà khách vui ra mặt."
     }
    }
   },
   "E02": {
    "title": "Làm thử xem nào!",
    "product": {
     "name": "Cái mở-gì-cũng-được",
     "blurb": "Nắp hũ, hộp lon và hơn thế nữa — chỉ một dụng cụ"
    },
    "dialogue": "Này này, cái đó mở được hết thật à? Làm thử ngay cho tôi xem nào!",
    "choices": {
     "A": {
      "text": "\"Dễ ợt! Nắp hũ, cửa kho, đến cả trái tim khóa chặt của thiếu nữ — bụp, mở tuốt!\"",
      "result": "\"Cả trái tim á?!\" Tiếng hét của Koharu kéo người xem từ khắp phố tới."
     },
     "B": {
      "text": "\"Trăm nghe không bằng một thấy. Cô ơi, cho tôi mượn chai soda khó mở kia.\"",
      "result": "Nắp bật ra kêu xèo một tiếng, một tràng vỗ tay nho nhỏ vang lên."
     },
     "C": {
      "text": "\"Nói thật nhé? Nó chỉ mở được hũ với lon thôi...\"",
      "result": "\"Ơ, có thế thôi à?\" cô nói — rồi vẫn mua một cái."
     }
    }
   },
   "E03": {
    "title": "Gãy rồi!",
    "product": {
     "name": "Ô gấp bảy khúc",
     "blurb": "Phát minh mới, gấp gọn bằng lòng bàn tay"
    },
    "dialogue": "Đang làm mẫu thì RẮC một tiếng. \"Ê, gãy rồi kìa! Anh bán đồ dỏm thế à?\"",
    "choices": {
     "A": {
      "text": "\"Xấu hổ quá! Cái mẫu bị gãy. Ai lo thì cứ lấy một cái miễn phí.\"",
      "result": "Lời xin lỗi thẳng thắn đến mức vài người vẫn mua."
     },
     "B": {
      "text": "\"Xin mời chiêm ngưỡng: 'Cong mà không gãy tinh thần!' ...Thôi được, gãy thật. Chỗ này là để cười đấy ạ!\"",
      "result": "Im lặng một nhịp — rồi cả đám đông cười phá lên."
     },
     "C": {
      "text": "\"Không phải gãy, mà là biến hình! Xin giới thiệu — hình dạng thứ hai!\"",
      "result": "\"Hình dạng thứ hai!\" Lời đồn lan ra tới mức đám đông chắn kín cả phố."
     }
    }
   },
   "E04": {
    "title": "Đối thủ",
    "product": {
     "name": "Búa đấm vai Bụp-Bụp",
     "blurb": "Càng đấm càng nhẹ vai"
    },
    "dialogue": "Hề hề. Xin lỗi nhé ông bạn. Hôm nay khách nào cũng sang sạp tôi hết.",
    "choices": {
     "A": {
      "text": "\"Mời bà con lại đây! Hàng bên đó gõ vai, hàng bên này gõ cửa vận may!\"",
      "result": "Đám đông quay lại phía bạn, Ginji khoanh tay, mặt nhăn như khỉ ăn ớt."
     },
     "B": {
      "text": "\"Ginji, thế này nhé? Hai ta diễn chung một màn tấu hài đi.\"",
      "result": "Màn ứng biến thành công rực rỡ. Cả hai sạp đều đông khách."
     },
     "C": {
      "text": "\"Thôi giành khách đi. Ai hợp sạp nào thì tôi chỉ sang sạp đó.\"",
      "result": "Ginji chớp mắt, rồi cười ngượng: \"Ông đúng là người lạ.\""
     }
    }
   },
   "E05": {
    "title": "Câu hỏi của thằng bé",
    "product": {
     "name": "Mèo vẫy may mắn",
     "blurb": "Đem lại may mắn... chắc thế"
    },
    "dialogue": "Chú ơi, con mèo này mang may mắn thật à? Ông mua năm ngoái bốc thăm vẫn trượt đấy.",
    "choices": {
     "A": {
      "text": "\"Ông ấy đặt ngược mèo rồi! Giơ tay phải gọi tiền, tay trái gọi bạn, giơ cả hai tay... là đầu hàng!\"",
      "result": "Đám đông cười lăn, nhưng Kenta bĩu môi: \"Thế là ăn gian.\""
     },
     "B": {
      "text": "\"May mắn không đến từ con mèo — tự cháu mang nó tới. Bé mèo này chỉ cổ vũ thôi.\"",
      "result": "\"Thế thì nó cổ vũ cháu nhé,\" Kenta nói, rồi lấy tiền tiêu vặt mua một con."
     },
     "C": {
      "text": "\"Thằng bé sắc sảo đấy! Hôm nay cầm về thử đi. May mắn tới thì trả tiền chú.\"",
      "result": "Kenta sướng rơn. Tối hôm đó, mẹ cậu bé đàng hoàng ghé qua trả tiền."
     }
    }
   },
   "E06": {
    "title": "Ông thợ cứng đầu",
    "product": {
     "name": "Tua vít qua mặt thợ cả",
     "blurb": "Đầu vít dự phòng vừa mọi con ốc, to nhỏ đều được"
    },
    "dialogue": "Khỏi rao. Để xem có phải hàng thật không — thử trên cái đồng hồ treo tường cũ này.",
    "choices": {
     "A": {
      "text": "\"Đánh giá bằng tay là chuẩn nhất. Bác cứ thử thoải mái.\"",
      "result": "Genzo lặng lẽ vặn mấy con ốc của chiếc đồng hồ, rồi chỉ nói đúng một câu: \"...Được đấy.\""
     },
     "B": {
      "text": "\"Cầm cái này, tay mơ cũng thành thợ cả sau một đêm!\"",
      "result": "\"Đừng có coi thường thợ cả!\" Tiếng quát như sấm của Genzo vang khắp phố."
     },
     "C": {
      "text": "\"Với đôi tay như bác, dụng cụ nào cũng thành kiệt tác.\"",
      "result": "Genzo khịt mũi. \"Đã bảo tôi không cần nịnh.\""
     }
    }
   },
   "E07": {
    "title": "Bị mắng",
    "dialogue": "Makoto! Ồn ào cái gì thế? Phố chợ này không phải sân khấu riêng của cậu!",
    "choices": {
     "A": {
      "text": "\"Xin lỗi, tôi hăng quá. Để tôi phụ dọn dẹp.\"",
      "result": "Toki lườm một lúc, rồi hất cằm về góc phố: \"...Chổi ở đằng kia.\""
     },
     "B": {
      "text": "\"Ha! Bị bà mắng là một trong những cảnh nổi tiếng của phố này đấy!\"",
      "result": "Đám đông cười, nhưng nếp nhăn trên trán Toki chỉ càng hằn sâu."
     },
     "C": {
      "text": "\"Để chuộc lỗi, xin trích một phần doanh thu hôm nay cho lễ hội mùa hè.\"",
      "result": "\"...Chỉ riêng điểm đó ở cậu là tôi không giận nổi.\""
     }
    }
   },
   "E08": {
    "title": "Cô lữ khách lạc đường",
    "product": {
     "name": "Túi may mắn thượng lộ",
     "blurb": "Túi khâu tay, chúc bạn thượng lộ bình an"
    },
    "dialogue": "Xin lỗi, tôi đang tìm đường tới hội quán cổ bên sông, mà lạc mất rồi...",
    "choices": {
     "A": {
      "text": "\"Tôi đóng sạp một lát, đưa cô tới tận nơi.\"",
      "result": "Sayori cúi đầu thật sâu trước cổng hội quán, còn Makoto chẳng hiểu sao trở về mà miệng ngân nga."
     },
     "B": {
      "text": "\"Đi thăm hội quán thì túi may mắn này hợp nhất. Tôi viết đường đi ra mặt sau cho.\"",
      "result": "Sayori khúc khích cười và mua một chiếc túi."
     },
     "C": {
      "text": "\"Cứ đi thẳng đường này! Ngậm thêm viên kẹo Thượng Lộ của tôi — hết viên là tới nơi!\"",
      "result": "Sayori mua kẹo ngay tại chỗ... nhưng đi thẳng đường đó là ngõ cụt."
     }
    }
   },
   "E09": {
    "title": "Mưa rào bất chợt",
    "echo": "Genzo gọi to: \"Vào hiên nhà tôi mà trú,\" rồi cho mượn mái hiên xưởng. Hàng hóa và khách đều khô ráo.",
    "product": {
     "name": "Quạt giấy washi",
     "blurb": "Quạt in tay, hợp nhất cho lễ hội mùa hè"
    },
    "dialogue": "Mưa rào ập xuống làm ướt sũng mấy chiếc quạt giấy. Người xem kêu: \"Ối, mưa to quá! Chẳng ai mang ô cả!\"",
    "choices": {
     "A": {
      "text": "\"Kệ hàng đi! Mọi người vào dưới mái che sạp tôi!\"",
      "result": "Chen chúc trú mưa cùng nhau, ai nấy bỗng thấy như bạn cũ."
     },
     "B": {
      "text": "\"Xin lỗi, hàng ướt là tôi sạt nghiệp. Để tôi cất hàng trước đã!\"",
      "result": "Hàng an toàn, mưa tạnh thì bán hết — nhưng cảnh người ta ướt sũng chạy đi vẫn khiến lòng hơi nhói."
     },
     "C": {
      "text": "\"Giơ quạt che đầu mà chạy ra ga! Một trăm yên một cái!\"",
      "result": "Một hàng người giơ quạt lên đầu chạy đi, vừa chạy vừa cười trong mưa."
     }
    }
   },
   "E10": {
    "title": "Vị khách cuối ngày",
    "echo": "Kenta dẫn mẹ tới: \"Chú này tốt lắm!\" Bà tiện tay mua thêm một con.",
    "product": {
     "name": "Con mèo may mắn cuối cùng",
     "blurb": "Hôm nay chỉ còn một con"
    },
    "dialogue": "Lúc chạng vạng, Kenta và một quý ông ăn mặc chỉnh tề cùng lúc với tay lấy con mèo may mắn cuối cùng. \"Ơ...\"",
    "choices": {
     "A": {
      "text": "\"Của cháu đấy. Tiền tiêu vặt được bao nhiêu thì trả bấy nhiêu.\"",
      "result": "Kenta ôm con mèo chạy đi, quý ông ngả mũ: \"Chơi đẹp đấy.\""
     },
     "B": {
      "text": "\"Thế thì đấu giá đi! Con mèo cuối cùng về tay ai trả cao nhất!\"",
      "result": "Quý ông thắng với một xấp tiền dày cộp, còn Kenta khóc mếu đi về."
     },
     "C": {
      "text": "\"Thưa ông, mai tôi giao tận nơi một con y hệt. Hôm nay nhường thằng bé nhé!\"",
      "result": "Cả hai vị khách đều vui vẻ ra về. Makoto lấy mực ghi việc giao hàng lên lòng bàn tay cho khỏi quên."
     }
    }
   },
   "E11": {
    "title": "Những vị khách biết ơn",
    "product": {
     "name": "Túi may mắn thượng lộ",
     "blurb": "Túi khâu tay, chúc bạn thượng lộ bình an"
    },
    "dialogue": "Cảm ơn anh lúc nãy. Tôi kể về anh cho mọi người ở hội quán, ai cũng muốn ghé qua...",
    "choices": {
     "A": {
      "text": "\"Ôi chao. Tôi chỉ chỉ đường thôi mà — thế này thì quý hóa quá.\"",
      "result": "Khách tham quan lần lượt mua túi may mắn, chẳng mấy chốc sạp đã trống trơn."
     },
     "B": {
      "text": "\"Mời bà con lại đây! Mang túi này theo là may mắn nhân mười!\"",
      "result": "Hàng bán chạy, nhưng Makoto không bỏ sót nét buồn thoáng qua trên mặt Sayori."
     },
     "C": {
      "text": "\"Mọi người đã cất công tới đây — mỗi người một cái, tôi biếu.\"",
      "result": "\"Anh tốt với chúng tôi quá,\" đoàn khách nói, cúi chào mãi rồi mới đi."
     }
    }
   },
   "E12": {
    "title": "Lời phàn nàn về ngõ cụt",
    "dialogue": "Makoto, cô lữ khách trẻ lúc nãy bị kẹt ở ngõ cụt đấy! Rốt cuộc cậu đã chỉ cô ấy đi đâu?",
    "choices": {
     "A": {
      "text": "\"Chết thật! Tôi đi tìm cô ấy ngay, tự đưa tới hội quán.\"",
      "result": "Thở hồng hộc, Makoto đuổi kịp, xin lỗi rối rít và đưa cô tới nơi. Trên đường về, nét mặt Toki dịu đi đôi chút."
     },
     "B": {
      "text": "\"Tôi xấu hổ quá. Chỉ vì muốn bán được hàng mà ăn nói bừa bãi.\"",
      "result": "\"Biết thế là được. Đừng bao giờ làm thế nữa.\""
     },
     "C": {
      "text": "\"Thì, ngõ cụt cũng chỉ là một khúc quanh nhỏ của cuộc đời...\"",
      "result": "Người xem cười, nhưng Toki quát: \"Chuyện này không phải để cười!\""
     }
    }
   },
   "E13": {
    "title": "Ginji ra tay giúp",
    "product": {
     "name": "Búa đấm vai Bụp-Bụp",
     "blurb": "Càng đấm càng nhẹ vai"
    },
    "dialogue": "Ê ông bạn, tôi bán hết hàng rồi. Tôi đẩy khách sang bên ông — diễn lại màn tấu hài đôi lần nữa nhé?",
    "choices": {
     "A": {
      "text": "\"Chờ mãi câu này! Màn tấu hài đôi lừng danh Hiyori-cho, lần hai!\"",
      "result": "Màn diễn ăn ý từng nhịp kéo đám đông tới, buôn bán đắt hàng đến tận giờ đóng sạp."
     },
     "B": {
      "text": "\"Đa tạ. Tôi sẽ nói với mọi người là Ginji giới thiệu.\"",
      "result": "Khách qua lại giữa hai sạp, Ginji cười: \"Mình đỡ đần nhau mà.\""
     },
     "C": {
      "text": "\"Khách nào ông gửi sang giờ là của tôi hết!\"",
      "result": "Doanh thu tăng, nhưng Ginji quay lưng: \"Ăn cháo đá bát hả.\""
     }
    }
   },
   "E14": {
    "title": "Ginji báo thù",
    "product": {
     "name": "Kẹo bạc hà cầu vồng",
     "blurb": "Ngậm tới đâu đổi màu tới đó — đặc sản Hiyori-cho"
    },
    "dialogue": "Hề, lúc nãy ông chơi tôi một vố đau. Giờ tôi bán đúng loại kẹo đó, nửa giá!",
    "choices": {
     "A": {
      "text": "\"Kẹo nửa giá thì nửa số màu! Cầu vồng xịn chỉ có ở đây thôi!\"",
      "result": "Cuộc chiến giá thành màn đối đáp hỗn loạn, cả phố chật kín người hiếu kỳ."
     },
     "B": {
      "text": "\"Xin lỗi chuyện lúc nãy. Hay mình thôi giành khách nhé?\"",
      "result": "Ginji gãi mũi. \"...Biết vậy là được,\" rồi gắn lại tấm bảng giá cũ."
     },
     "C": {
      "text": "\"Tôi mua kẹo nửa giá của ông, thêm vài câu rao, bán gấp đôi. Chịu không?\"",
      "result": "Ginji ngớ người rồi bật cười, và chẳng hiểu sao màn báo thù thành vụ bán chung."
     }
    }
   },
   "E15": {
    "title": "Cảnh sát đi tuần",
    "product": {
     "name": "Giấy phép bày sạp",
     "blurb": "Đã nộp đầy đủ... nghe bảo thế"
    },
    "dialogue": "Chào buổi tối. Tôi đi tuần thôi. Sạp này đăng ký đàng hoàng chứ?",
    "choices": {
     "A": {
      "text": "\"Dạ, đây ạ. Thiếu gì tôi bổ sung ngay.\"",
      "result": "Viên cảnh sát xem giấy phép, gật đầu — \"Tốt lắm\" — rồi mua một gói kẹo."
     },
     "B": {
      "text": "\"Đâu ra đấy cả. Mà món này cũng 'xử lý' đâu ra đấy cái vai mỏi của anh đấy.\"",
      "result": "Viên cảnh sát hắng giọng, nhưng khóe miệng khẽ giật giật."
     },
     "C": {
      "text": "\"Đăng ký à? Cái miệng tôi chính là giấy phép!\"",
      "result": "\"Xuất trình giấy phép!\" Viên cảnh sát quát lên, người xem tản sạch."
     }
    }
   },
   "E16": {
    "title": "Xem thôi mà",
    "product": {
     "name": "Cái mở-gì-cũng-được",
     "blurb": "Nắp hũ, hộp lon và hơn thế nữa — chỉ một dụng cụ"
    },
    "dialogue": "Ồ, trông hay đấy. Nhưng tôi chỉ xem thôi.",
    "choices": {
     "A": {
      "text": "\"Xem thì miễn phí! Nhưng xem rồi là tay tự mở ví đấy nhé!\"",
      "result": "\"Tự mở á!\" Shinji bật cười — và mở ví thật."
     },
     "B": {
      "text": "\"Xem thì miễn phí, nhưng cầm mới biết. Anh cầm thử đi.\"",
      "result": "Vừa cầm lên tay, Shinji đã lẩm bẩm: \"Ồ, được đấy.\""
     },
     "C": {
      "text": "\"Cứ xem thoải mái. Không thích thì đừng mua.\"",
      "result": "\"Ừ, thế không mua,\" Shinji nói, rồi đi thẳng chẳng mua gì."
     }
    }
   },
   "E17": {
    "title": "Chuyện xưa của bà Ume",
    "product": {
     "name": "Quạt giấy washi",
     "blurb": "Quạt in tay, hợp nhất cho lễ hội mùa hè"
    },
    "dialogue": "Cháu biết không, phố này ngày xưa toàn sạp hàng đêm. Hồi đó lắm tay rao hàng như cháu lắm...",
    "choices": {
     "A": {
      "text": "\"Thật ạ? Rồi sao nữa bà? Bà cứ thong thả, cháu nghe đây.\"",
      "result": "Sau một hồi trò chuyện, bà Ume mua ba cái quạt: \"Coi như tiền cháu ngồi nghe bà.\""
     },
     "B": {
      "text": "\"So với mấy tay rao hàng thời bà, cháu chỉ là tiết mục mở màn thôi.\"",
      "result": "\"Ừ đấy, mấy tay rao hồi đó...\" Câu chuyện càng lúc càng hăng, người ta kéo tới nghe."
     },
     "C": {
      "text": "\"Bà ơi, cháu cá hồi đó bà là hoa khôi cả phố.\"",
      "result": "\"Nịnh thì chẳng được gì đâu,\" bà nói — nhưng trông chẳng có vẻ gì phật ý."
     }
    }
   },
   "E18": {
    "title": "Bản tin khu phố",
    "product": {
     "name": "Mèo vẫy may mắn",
     "blurb": "Đem lại may mắn... chắc thế"
    },
    "dialogue": "Này, muốn tôi viết về sạp cậu trên bản tin khu phố không? Viết gì đây?",
    "choices": {
     "A": {
      "text": "\"Cứ viết: 'Vận đỏ đã ghé Hiyori-cho. Mèo này bảo đảm trúng xổ số!'\"",
      "result": "Sáng hôm sau, độc giả kéo tới vây kín sạp: \"Thế bao giờ mới trúng?\""
     },
     "B": {
      "text": "\"Thế này nhé: 'Cần người giúp một tay? Xin lỗi, mèo may mắn của chúng tôi không cho mượn tay.'\"",
      "result": "Độc giả tủm tỉm với câu đó, khá nhiều người ghé qua."
     },
     "C": {
      "text": "\"Chỉ cần: 'Một sạp hàng nhỏ. Rảnh thì ghé chơi.' Thế là đủ.\"",
      "result": "Lời giới thiệu khiêm tốn được lòng, hàng xóm lục tục kéo tới."
     }
    }
   },
   "E19": {
    "title": "Cầu vồng thiếu màu",
    "product": {
     "name": "Kẹo bạc hà cầu vồng",
     "blurb": "Ngậm tới đâu đổi màu tới đó — đặc sản Hiyori-cho"
    },
    "dialogue": "Này cậu kia! Kẹo tôi mua chỉ đổi có ba màu thôi!",
    "choices": {
     "A": {
      "text": "\"Xin lỗi chị — chắc bị ẩm nên nhạt màu. Tôi đổi cho chị gói mới.\"",
      "result": "\"Chà, nhanh gọn đấy,\" Matsuko vui hẳn lên — và mua thêm một túi."
     },
     "B": {
      "text": "\"Bốn màu còn lại, nụ cười của chị bù vào rồi đấy ạ.\"",
      "result": "\"Dẻo miệng thật,\" Matsuko cười, tiện tay mua luôn hai túi."
     },
     "C": {
      "text": "\"Không thấy đủ bảy màu thì chắc lòng chị đang u ám!\"",
      "result": "\"Lòng ai u ám hả?!\" Giọng Matsuko vang khắp phố."
     }
    }
   },
   "E20": {
    "title": "Hàng dài lũ trẻ",
    "product": {
     "name": "Kẹo bạc hà cầu vồng",
     "blurb": "Ngậm tới đâu đổi màu tới đó — đặc sản Hiyori-cho"
    },
    "dialogue": "Chú ơi, cháu dẫn bạn tới này! Cho tụi cháu nếm mỗi đứa một viên đi!",
    "choices": {
     "A": {
      "text": "\"Được, mỗi đứa một viên — ăn đi!\"",
      "result": "Nghe tiếng reo của lũ trẻ, bố mẹ chúng lần lượt mua kẹo."
     },
     "B": {
      "text": "\"Kẹo nếm thử dành cho ai giải được câu đố! Kẹo gì ngậm vào là đổi màu?\"",
      "result": "\"Kẹo bạc hà cầu vồng!\" lũ trẻ đồng thanh, đến người lớn đi ngang cũng dừng lại xem."
     },
     "C": {
      "text": "\"Ngậm một viên là mai thi được điểm mười, bảo đảm!\"",
      "result": "Lũ trẻ hớn hở mua, nhưng Makoto có linh cảm lát nữa phụ huynh sẽ tới phàn nàn."
     }
    }
   },
   "E21": {
    "title": "Đưa nhầm hàng",
    "product": {
     "name": "Búa đấm vai Bụp-Bụp",
     "blurb": "Càng đấm càng nhẹ vai"
    },
    "dialogue": "Một người xem gọi to: \"Ê ông bạn, ông đưa cho khách cái gãi lưng chứ đâu phải búa đấm vai!\"",
    "choices": {
     "A": {
      "text": "\"Chết rồi! Tôi chạy theo đổi ngay!\"",
      "result": "Makoto đuổi kịp ở cuối phố và đổi lại. \"Làm phiền anh quá,\" vị khách cười."
     },
     "B": {
      "text": "\"Lấy cái gãi lưng đấm vai thì nó là búa đấm vai; lấy búa đấm vai gãi lưng thì nó là cái gãi lưng. Đúng cả!\"",
      "result": "Người xem cười rộ trước cái lý lẽ chẳng ăn nhập gì."
     },
     "C": {
      "text": "\"Thành thật xin lỗi. Lần tới vị khách đó ghé, tôi tặng cả hai.\"",
      "result": "\"Thế mới là dân buôn thứ thiệt!\" có người trong đám đông hô lên."
     }
    }
   },
   "E22": {
    "title": "Lời nhờ của Genzo",
    "product": {
     "name": "Tua vít qua mặt thợ cả",
     "blurb": "Đầu vít dự phòng vừa mọi con ốc, to nhỏ đều được"
    },
    "dialogue": "...Tôi muốn tặng quà sinh nhật cho đứa cháu. Có gì xứng với cháu của một người thợ không?",
    "choices": {
     "A": {
      "text": "\"Nói thật, cháu không biết hàng của cháu có đạt chuẩn của bác không. Mình cùng chọn nhé.\"",
      "result": "Hai người xem xét từng món, rồi Genzo cầm lên một chiếc tua vít nhỏ: \"Cái này.\""
     },
     "B": {
      "text": "\"Bác bảo cháu là món này tên 'Đệ tử số 1 của ông nội' nhé.\"",
      "result": "Genzo bật cười — \"Hay đấy\" — rồi mua hai cái."
     },
     "C": {
      "text": "\"Cháu bác thì cầm dụng cụ gì cũng thành thợ cả.\"",
      "result": "\"Khỏi nịnh.\" Genzo cau mày bỏ đi, chẳng mua gì."
     }
    }
   },
   "E23": {
    "title": "Chuẩn bị lễ hội",
    "dialogue": "Makoto, ngại quá, nhưng bên tôi thiếu người dựng tháp lễ hội. Sạp của cậu thì sao?",
    "choices": {
     "A": {
      "text": "\"Tôi đóng sạp phụ một tay! Việc nặng cứ để tôi.\"",
      "result": "Sau một buổi chiều đổ mồ hôi, Toki đưa cho chai soda mát lạnh."
     },
     "B": {
      "text": "\"Tôi phụ — tiện thể rao hàng từ trên đỉnh tháp luôn!\"",
      "result": "Màn rao từ trên tháp rất ăn khách, dù việc dựng tháp hơi chậm lại."
     },
     "C": {
      "text": "\"Có bà chỉ huy thì cần gì thêm người!\"",
      "result": "\"Lại chỉ giỏi nói.\" Toki thở dài, đi tìm người khác."
     }
    }
   },
   "E24": {
    "title": "Đơn hàng lớn",
    "product": {
     "name": "Quạt giấy washi",
     "blurb": "Quạt in tay, hợp nhất cho lễ hội mùa hè"
    },
    "dialogue": "Hội khu phố muốn đặt một trăm cái quạt cho buổi múa mùa hè. Mua sỉ thì cậu bớt giá chứ hả?",
    "choices": {
     "A": {
      "text": "\"Một trăm cái thì tôi in tên hội lên từng chiếc quạt.\"",
      "result": "\"Chu đáo thế!\" Matsuko vui vẻ đặt cọc."
     },
     "B": {
      "text": "\"Con mắt tinh nhất xóm thì tôi đâu dám từ chối. Bớt ba mươi phần trăm!\"",
      "result": "\"Biết điều đấy,\" Matsuko nói, hớn hở đóng dấu vào phiếu đặt hàng."
     },
     "C": {
      "text": "\"Sao dừng ở một trăm? Mua hai trăm là đủ dùng sang năm — thế mới sang!\"",
      "result": "\"Đừng có được đằng chân lân đằng đầu,\" Matsuko hừ mũi, rồi giảm đơn xuống tám mươi."
     }
    }
   },
   "E25": {
    "title": "Đứa trẻ lạc",
    "dialogue": "Chạng vạng, một bé gái đứng khóc trước sạp. Người xem bảo: \"Hình như con bé bị lạc. Có ai biết nó không?\"",
    "choices": {
     "A": {
      "text": "\"Kệ sạp đi — mọi người cùng tìm bố mẹ bé nào! Không sao rồi, bé con.\"",
      "result": "Cả phố cùng gọi, và mẹ bé hớt hải chạy tới, cúi đầu cảm ơn mãi."
     },
     "B": {
      "text": "\"Này, ngậm viên kẹo này đi. Đổi màu ba lần là mẹ cháu tới.\"",
      "result": "Trong lúc bé mải ngắm kẹo đổi màu, mẹ bé tới thật."
     },
     "C": {
      "text": "\"Phụ huynh bé gái đi lạc ơi — xin mời lại đây! Tiện thể mua quà lưu niệm luôn nhé!\"",
      "result": "Tiếng rao tìm được bố mẹ bé, nhưng có người la ó: \"Đừng lấy đứa trẻ lạc ra để câu khách!\""
     }
    }
   },
   "E26": {
    "title": "Cuộc thi rao hàng",
    "product": {
     "name": "Kẹo bạc hà cầu vồng",
     "blurb": "Ngậm tới đâu đổi màu tới đó — đặc sản Hiyori-cho"
    },
    "dialogue": "Tối nay phố chợ có cuộc thi rao hàng. Lữ khách cũng được tham gia. Cậu thi không?",
    "choices": {
     "A": {
      "text": "\"Thi chứ! Xin mời chiêm ngưỡng màn rao hàng vĩ đại nhất Nhật Bản!\"",
      "result": "Màn rao quá trớn khiến cả khán giả đứng bật dậy. Không có cúp, nhưng kẹo bán như tôm tươi."
     },
     "B": {
      "text": "\"Một kẻ bán rong lang bạt, xin tặng Hiyori-cho một màn rao!\"",
      "result": "Màn rao lồng ghép đặc sản địa phương làm cả hội trường cười nghiêng ngả — và đoạt giải đặc biệt."
     },
     "C": {
      "text": "\"Tối nay tôi ngồi dưới xem, học hỏi màn rao của mọi người.\"",
      "result": "\"Khiêm tốn ghê,\" Toki cười, và các thí sinh đặt mua kẹo ở sạp."
     }
    }
   },
   "S01": {
    "title": "Mừng mẻ cá lớn",
    "product": {
     "name": "Mèo vẫy may mắn",
     "blurb": "Đem lại may mắn... chắc thế"
    },
    "dialogue": "Hôm nay trúng mẻ to! Nào, ông bạn, rao một bài cho xứng buổi ăn mừng đi!",
    "choices": {
     "A": {
      "text": "\"Mèo may mắn vẫy gọi luồng cá! Mai lưới các anh căng vỡ vì cá!\"",
      "result": "Cánh ngư dân cười rộ, mỗi thuyền mua một con mèo may mắn."
     },
     "B": {
      "text": "\"Đúng là ông trùm của chúng ta — đấng nam nhi của biển cả!\"",
      "result": "\"Thôi đi. Lời nói như con cá — quan trọng là độ tươi,\" ông trùm cười gạt đi."
     },
     "C": {
      "text": "\"Để tôi phụ vá lưới. Rao hàng tính sau.\"",
      "result": "Vá lưới xong, cánh ngư dân dúi cho cá khô — \"Cảm ơn nhé\" — và mua thêm vài món."
     }
    }
   },
   "S02": {
    "title": "Lời nhờ của cô thợ lặn",
    "product": {
     "name": "Quạt giấy washi",
     "blurb": "Quạt in tay, hợp nhất cho lễ hội mùa hè"
    },
    "dialogue": "Có món gì làm kỷ niệm mùa hè đẹp cho lũ trẻ ở bãi biển này không anh?",
    "choices": {
     "A": {
      "text": "\"Chẳng có gì cầu kỳ, nhưng mấy cái quạt này vừa xinh với bàn tay nhỏ.\"",
      "result": "Minami mua cho mỗi đứa một cái, bãi biển nở rộ những chiếc quạt."
     },
     "B": {
      "text": "\"Thả viên kẹo này xuống biển là hóa cá cầu vồng... à không, không hóa đâu. Nhưng trẻ con mê lắm.\"",
      "result": "\"Không hóa á?\" Minami bật cười và mua một túi to."
     },
     "C": {
      "text": "\"Thổi cái còi này là cá heo bơi tới!\"",
      "result": "Lũ trẻ thổi còi suốt cả ngày, bãi biển loạn cả lên."
     }
    }
   },
   "S03": {
    "title": "Cảnh báo bão",
    "dialogue": "Này, chiều nay bão tới! Phải chằng buộc hàng hóa ở bến ngay!",
    "choices": {
     "A": {
      "text": "\"Tôi đóng sạp phụ một tay!\"",
      "result": "Vừa chuyển xong thùng hàng cuối cùng thì mưa đổ xuống. Cánh ngư dân giờ nhìn Makoto bằng con mắt khác."
     },
     "B": {
      "text": "\"Trước khi bão tới — đại hạ giá, giá không nổi sóng!\"",
      "result": "Khách mua vội vét sạch hàng, nhưng Makoto bỏ lỡ việc dọn dẹp."
     },
     "C": {
      "text": "\"Xin lỗi, tôi phải giữ hàng của mình trước đã.\"",
      "result": "Hàng an toàn, nhưng Makoto mãi chẳng hòa được vào hội ngư dân."
     }
    }
   },
   "S04": {
    "title": "Pháo hoa trên bãi biển",
    "product": {
     "name": "Kẹo bạc hà cầu vồng",
     "blurb": "Ngậm tới đâu đổi màu tới đó — đặc sản Hiyori-cho"
    },
    "dialogue": "Tối nay có bắn pháo hoa nhỏ trên bãi biển. Anh có bày sạp không?",
    "choices": {
     "A": {
      "text": "\"Mỗi quả pháo bay lên, tôi bắn theo một câu rao!\"",
      "result": "Pháo hoa và lời rao thay nhau nổ, cả bãi biển reo hò, hàng bán sạch không còn món nào."
     },
     "B": {
      "text": "\"Thay vì bán, mình phát pháo que cho lũ trẻ đi.\"",
      "result": "Makoto sẽ chẳng bao giờ quên những gương mặt trẻ thơ bừng sáng dưới đốm lửa nhỏ."
     },
     "C": {
      "text": "\"Quả pháo to nhất cảng này ư? Chính là màn rao của tôi!\"",
      "result": "Náo nhiệt tới mức thuyền xem kéo tới chật bờ, cánh ngư dân quát tháo om sòm."
     }
    }
   },
   "Y01": {
    "title": "Cậu chủ nhà trọ trẻ",
    "product": {
     "name": "Kẹo bạc hà cầu vồng",
     "blurb": "Ngậm tới đâu đổi màu tới đó — đặc sản Hiyori-cho"
    },
    "dialogue": "Anh có quà lưu niệm gì vui cho khách trọ nhà tôi không? Bán chạy thì tôi bày ở quầy lễ tân.",
    "choices": {
     "A": {
      "text": "\"Được cậu chủ nhà trọ sang nhất Yunosawa chọn ư? Vinh dự quá.\"",
      "result": "Cậu chủ trẻ ưỡn ngực tự hào, bày hàng kín quầy lễ tân."
     },
     "B": {
      "text": "\"Kẹo cầu vồng phiên bản giới hạn Yunosawa, đổi màu xuyên làn hơi nước thì sao?\"",
      "result": "Chữ \"giới hạn\" phát huy tác dụng, khách trọ tranh nhau mua."
     },
     "C": {
      "text": "\"Nói thật, chẳng gì bằng bánh bao hấp địa phương ở đây.\"",
      "result": "\"Chà, thế thì chẳng giúp được gì,\" cậu chủ trẻ xìu mặt."
     }
    }
   },
   "Y02": {
    "title": "Câu hỏi của cụ khách",
    "product": {
     "name": "Búa đấm vai Bụp-Bụp",
     "blurb": "Càng đấm càng nhẹ vai"
    },
    "dialogue": "Lưng tôi dạo này đau quá. Cậu có món gì đỡ được chút nào không?",
    "choices": {
     "A": {
      "text": "\"Chữa khỏi thì không có đâu ạ. Nhưng búa đấm vai này có thể đỡ được chút.\"",
      "result": "\"Tôi quý cái thật thà của cậu,\" Shigezo mỉm cười và mua hai cái."
     },
     "B": {
      "text": "\"Có búa này, lưng cụ trẻ lại tuổi hai mươi trong nháy mắt!\"",
      "result": "Shigezo cau mày. \"Hơn cả suối nước nóng à? Nói to quá,\" cụ lắc đầu."
     },
     "C": {
      "text": "\"Để cháu xách đồ về nhà trọ giúp cụ.\"",
      "result": "Tới nhà trọ, Shigezo mua ba món quà: \"Coi như công cậu xách đồ.\""
     }
    }
   },
   "Y03": {
    "title": "Rao hàng từ bể ngâm chân",
    "product": {
     "name": "Cái mở-gì-cũng-được",
     "blurb": "Nắp hũ, hộp lon và hơn thế nữa — chỉ một dụng cụ"
    },
    "dialogue": "Người xem hô: \"Ê ông bạn, vừa ngâm chân vừa rao một bài đi!\"",
    "choices": {
     "A": {
      "text": "\"Nước vừa độ, màn rao cũng vừa độ!\"",
      "result": "Đám ngâm chân cười rộ, cứ mỗi lần bước ra lại mua một món."
     },
     "B": {
      "text": "\"Ngâm chân ở bể này là hàng của tôi mang may mắn gấp đôi!\"",
      "result": "Người ta đổ xô vào bể ngâm chân, nhà trọ phàn nàn vì quá đông."
     },
     "C": {
      "text": "\"Bể ngâm chân là để ngâm. Buôn bán để sau — hôm nay tôi tận hưởng nước nóng.\"",
      "result": "Vừa ngâm vừa tán chuyện, khách bắt đầu tự tìm tới."
     }
    }
   },
   "Y04": {
    "title": "Tiết mục trong tiệc",
    "dialogue": "Tôi muốn mời anh diễn ở bữa tiệc tối nay. Một màn rao thôi — tôi trả hậu hĩnh.",
    "choices": {
     "A": {
      "text": "\"Với màn rao hay nhất thiên hạ, tôi sẽ làm sảnh tiệc này lộn tùng phèo!\"",
      "result": "Cả sảnh phát cuồng. Một mâm cơm bị lật úp, nhưng chẳng ai bận tâm."
     },
     "B": {
      "text": "\"Được mời tới tiệc nhà trọ của cậu — kẻ bán rong như tôi còn mong gì hơn.\"",
      "result": "Cậu chủ trẻ hứng khởi, boa rất hậu."
     },
     "C": {
      "text": "\"Không cần trả công. Coi như lời cảm ơn mọi người ở nhà trọ.\"",
      "result": "Nhân viên cảm động trước màn diễn miễn phí đến mức sáng hôm sau xếp hàng tiễn Makoto."
     }
    }
   },
   "S05": {
    "title": "Giành chỗ ở chợ sáng",
    "product": {
     "name": "Kẹo bạc hà cầu vồng",
     "blurb": "Ngậm tới đâu đổi màu tới đó — đặc sản Hiyori-cho"
    },
    "dialogue": "Người xem hô: \"Chợ sáng họp rồi đấy! Ông bạn bày sạp ở đâu?\"",
    "choices": {
     "A": {
      "text": "\"Ngay cạnh hàng cá — giá rẻ tới mức cá cũng phải tròn mắt!\"",
      "result": "Đến ông hàng cá cũng bật cười, khách qua lại giữa hai sạp."
     },
     "B": {
      "text": "\"Góc cuối chợ là được. Tôi bày chỗ nào không cản đường ai.\"",
      "result": "Lựa chọn khiêm tốn gây thiện cảm, người trong chợ ghé qua ngó hàng."
     },
     "C": {
      "text": "\"Chỗ đẹp nhất, ngay giữa chợ, là của tôi!\"",
      "result": "Một trận cãi nhau giành chỗ nổ ra, ban quản lý chợ gọi Makoto lên."
     }
    }
   },
   "Y05": {
    "title": "Quà sau khi tắm suối",
    "product": {
     "name": "Quạt giấy washi",
     "blurb": "Quạt in tay, hợp nhất cho lễ hội mùa hè"
    },
    "dialogue": "Người xem hô: \"Tắm xong khoan khoái quá. Cho xem trò gì vui đi!\"",
    "choices": {
     "A": {
      "text": "\"Vừa tắm xong ư? Thử kẹo này đi — ấm người như ngâm thêm một lượt!\"",
      "result": "Khách mặc yukata vừa mua kẹo vừa cười vang."
     },
     "B": {
      "text": "\"Quạt cho khỏi cảm lạnh... ơ khoan, quạt thì càng lạnh chứ!\"",
      "result": "Màn hài độc diễn làm khách tắm suối cười nghiêng ngả, quạt bán đắt."
     },
     "C": {
      "text": "\"Cẩn thận bước chân. Để tôi cầm đèn lồng đưa mọi người về nhà trọ.\"",
      "result": "Được Makoto soi đường về, sáng hôm sau cả đoàn khách đều ghé sạp."
     }
    }
   },
   "T01": {
    "title": "Nghỉ chân trên đèo",
    "product": {
     "name": "Kẹo bạc hà núi",
     "blurb": "Ngậm một viên, dốc cao cũng thấy mát"
    },
    "dialogue": "Ai qua đèo cũng mệt rã rời. Cậu có món gì cho họ đỡ mệt không?",
    "choices": {
     "A": {
      "text": "\"Để cháu phụ bưng trà trước đã bác. Kẹo tính sau.\"",
      "result": "Trà dọn xong, lữ khách hỏi mua \"kẹo của cậu trai kia\"."
     },
     "B": {
      "text": "\"Kẹo bạc hà. Cháu không dám bảo hết mệt, nhưng mát miệng lắm.\"",
      "result": "\"Thật thà ghê,\" Oshin cười, rồi bày kẹo lên kệ quán trà."
     },
     "C": {
      "text": "\"Ngậm một viên là bay qua đèo luôn!\"",
      "result": "Một lữ khách bay không nổi quay lại phàn nàn, quán trà náo loạn."
     }
    }
   },
   "T02": {
    "title": "Trên thùng xe tải",
    "product": {
     "name": "Radio quay tay",
     "blurb": "Không cần pin — trên đèo vẫn chạy"
    },
    "dialogue": "Ê, đường đèo chán phát ngán. Bán cho tôi món gì sôi động đi!",
    "choices": {
     "A": {
      "text": "\"Lên đỉnh đèo, radio này bắt được cả đài nước ngoài!\"",
      "result": "Genta hớn hở mua một cái, mở hết cỡ trên thùng xe rồi phóng đi."
     },
     "B": {
      "text": "\"Có radio, đường núi buồn tẻ cũng thành rạp hài.\"",
      "result": "\"Rạp hài à? Hay đấy!\" Genta mua thêm cho mấy ông bạn."
     },
     "C": {
      "text": "\"Vua đường đèo! Nhìn tay lái kìa!\"",
      "result": "\"Nịnh thì đừng mong đi nhờ xe,\" Genta nhún vai."
     }
    }
   },
   "T03": {
    "title": "Trú mưa",
    "product": {
     "name": "Ô giấy dầu",
     "blurb": "Đáng tin khi mưa rào bất chợt"
    },
    "dialogue": "Ôi trời, tự dưng mưa như trút! Lữ khách ướt hết mất!",
    "choices": {
     "A": {
      "text": "\"Tiền ô trả sau. Mọi người vào dưới hiên đi!\"",
      "result": "Mưa tạnh, lữ khách lần lượt cảm ơn, Oshin mời anh chén trà."
     },
     "B": {
      "text": "\"Ô giấy trên đèo mưa — đẹp như tranh vẽ.\"",
      "result": "Nghe bảo đẹp như tranh, lữ khách tranh nhau mua ô."
     },
     "C": {
      "text": "\"Ô này che được cả sét!\"",
      "result": "Đúng lúc đó sấm nổ đùng thật, lữ khách quăng ô chạy tán loạn."
     }
    }
   },
   "T04": {
    "title": "Bác tài đường đèo",
    "product": {
     "name": "La bàn bỏ túi",
     "blurb": "Lạc trên đèo vẫn tìm được hướng bắc"
    },
    "dialogue": "Ông bạn, tối nay tôi chở hàng qua đèo. Chốt một vụ to cuối cùng nhé?",
    "choices": {
     "A": {
      "text": "\"Có la bàn này, chạy đèo ban đêm như giữa ban trưa!\"",
      "result": "Genta gọi hội tài xế tới, mua nguyên một thùng."
     },
     "B": {
      "text": "\"Lạc thì quay về hướng bắc. Đời người với đường núi cũng thế.\"",
      "result": "\"Nói hay lắm!\" Genta vỗ đùi, đi loan tin khắp nơi."
     },
     "C": {
      "text": "\"Đèo ban đêm nguy hiểm lắm. Chờ sáng còn hơn tin la bàn.\"",
      "result": "Genta miễn cưỡng hoãn lại, sáng hôm sau mua hai chiếc la bàn để cảm ơn."
     }
    }
   },
   "T05": {
    "title": "Người xem ở quán trà",
    "product": {
     "name": "Chuông gió",
     "blurb": "Ngân vang trong gió núi"
    },
    "dialogue": "Người xem hô: \"Trên này gió lạnh quá. Chọc cười tụi tôi đi, ông bạn!\"",
    "choices": {
     "A": {
      "text": "\"Chuông ngân trong gió đèo — mang về là mát suốt mùa hè!\"",
      "result": "Đám đông cười ồ, chuông gió bán chạy làm quà."
     },
     "B": {
      "text": "\"Mọi người vượt đèo cả rồi à? Chân cẳng khỏe quá!\"",
      "result": "Được khen, lữ khách cười ngượng, tiện đường mua chuông."
     },
     "C": {
      "text": "\"Chuông này ngân là tengu hiện ra!\"",
      "result": "Lũ trẻ òa khóc, bà chủ quán trà mắng cho một trận."
     }
    }
   },
   "J01": {
    "title": "Cụ già dạo phố",
    "product": {
     "name": "Bút lông thượng hạng",
     "blurb": "Bút tốt, viết trơn tru"
    },
    "dialogue": "Cậu kia. Đã buôn bán ở phố này thì chắc có lời rao tử tế chứ?",
    "choices": {
     "A": {
      "text": "\"Thưa cụ, đây là cây bút cháu muốn trình một bậc sành sỏi như cụ.\"",
      "result": "Cụ già gật gù hài lòng, mua ba cây bút."
     },
     "B": {
      "text": "\"Tốt, nhưng không đặc biệt. Còn nét viết thì cháu xin bảo đảm.\"",
      "result": "\"Thật thà. Tốt,\" cụ nói, viết thử rồi mua một cây."
     },
     "C": {
      "text": "\"Viết bằng bút này là chữ tự đẹp lên... à, không hẳn.\"",
      "result": "\"Bộp chộp,\" cụ cau mày, chỉ có người xem khúc khích."
     }
    }
   },
   "J02": {
    "title": "Cô gái tiệm bánh",
    "product": {
     "name": "Khuôn làm dango",
     "blurb": "Tự làm dango thành trấn tại nhà"
    },
    "dialogue": "Dạo này dango nhà em bán ế quá. Anh có ý gì hay không?",
    "choices": {
     "A": {
      "text": "\"Mỗi xiên ba viên. Đi nhóm ba người thì tặng một xiên nhé?\"",
      "result": "Chiyo vỗ tay sung sướng, treo ngay biển mới. Cô mua một cái khuôn để cảm ơn."
     },
     "B": {
      "text": "\"Hôm nay bán dango nhà em ở sạp anh luôn nhé.\"",
      "result": "Sạp hàng và tiệm bánh đứng cạnh nhau, cả hai đều đắt hàng."
     },
     "C": {
      "text": "\"Dango làm từ khuôn này chính lãnh chúa đã ăn đấy!\"",
      "result": "\"Xạo đúng không?\" Chiyo nhìn thấu ngay, lời đồn lan khắp phố."
     }
    }
   },
   "J03": {
    "title": "Tiệc trà trong thành",
    "product": {
     "name": "Chổi đánh trà",
     "blurb": "Để tập trà đạo"
    },
    "dialogue": "Tối nay trong thành có tiệc trà. Thử xem hàng của cậu có lọt mắt trà sư không nhé?",
    "choices": {
     "A": {
      "text": "\"Cháu không dám chắc có lọt mắt không. Nhưng từng cái đều làm bằng tay.\"",
      "result": "Cụ kể lại chuyện đó ở tiệc trà, các trà sư tìm tới hỏi mua chổi."
     },
     "B": {
      "text": "\"Đã lọt mắt cụ thì ai cũng phải gật đầu.\"",
      "result": "Hài lòng, cụ mua cả lô làm quà cho buổi tiệc."
     },
     "C": {
      "text": "\"Đánh trà sủi bọt là câu chuyện cũng sủi theo!\"",
      "result": "\"Đừng coi thường trà đạo!\" cụ quát như sấm."
     }
    }
   },
   "J04": {
    "title": "Hội đêm thành trấn",
    "product": {
     "name": "Đèn lồng giấy",
     "blurb": "Đèn lồng làm tay cho hội đêm"
    },
    "dialogue": "Tối nay là hội đêm thành trấn. Mình hợp sức làm một cú chót nhé?",
    "choices": {
     "A": {
      "text": "\"Tay này dango, tay kia đèn lồng... thì phải ăn bằng miệng thôi!\"",
      "result": "Chiyo bật cười, màn song tấu của hai người hút cả đám đông lễ hội."
     },
     "B": {
      "text": "\"Soi sáng đường tối. Người già lấy đèn lồng miễn phí.\"",
      "result": "Trên con đường sáng đèn, Chiyo mỉm cười: \"Anh là người tốt.\""
     },
     "C": {
      "text": "\"Chiếc đèn này từng treo trong lầu chính của thành!\"",
      "result": "Một viên quan trong thành xuống kiểm tra, lễ hội rối loạn một phen."
     }
    }
   },
   "J05": {
    "title": "Người xem ở thành trấn",
    "product": {
     "name": "Búp bê kokeshi",
     "blurb": "Búp bê gỗ mộc mạc do thợ địa phương đẽo"
    },
    "dialogue": "Người xem bảo: \"Dân thành trấn mắt tinh lắm. Nào, anh định bán thế nào?\"",
    "choices": {
     "A": {
      "text": "\"Mỗi con kokeshi đều đẽo tay. Không có hai gương mặt nào giống nhau.\"",
      "result": "Đám đông so mặt từng con, ai nấy mua con mình ưng nhất."
     },
     "B": {
      "text": "\"Búp bê này giống y mọi người — mặt ai cũng sành sỏi!\"",
      "result": "Tiếng cười bùng lên — \"Con kia giống bà tôi!\" — hàng bán vèo vèo."
     },
     "C": {
      "text": "\"Khách thành trấn sành điệu quá!\"",
      "result": "\"Biết điều đấy,\" đám đông hài lòng và mua."
     }
    }
   },
   "W01": {
    "title": "Chợ trước bình minh",
    "product": {
     "name": "Găng tay len",
     "blurb": "Xua cái rét chợ sáng"
    },
    "dialogue": "Sáng rét cắt da mà bày sạp à? Gan đấy. Bán gì thế?",
    "choices": {
     "A": {
      "text": "\"Găng tay len. Đường đan hơi thô, nhưng ấm thật.\"",
      "result": "Fumi đeo thử — \"Ấm thật\" — rồi giới thiệu cho mấy hàng bên cạnh."
     },
     "B": {
      "text": "\"Đeo vào là cái rét chẳng đụng nổi một ngón tay!\"",
      "result": "\"Hay đấy!\" Fumi cười, đi loan tin khắp chợ."
     },
     "C": {
      "text": "\"Bác ơi, trời rét thế mà nụ cười bác vẫn tươi!\"",
      "result": "\"Trời lạnh cóng mà cái miệng cậu ấm sực nhỉ,\" Fumi khịt mũi."
     }
    }
   },
   "W02": {
    "title": "Quà về quê",
    "product": {
     "name": "Túi quà nhỏ",
     "blurb": "Quà cho người nhà đang chờ ở quê"
    },
    "dialogue": "Lâu lắm rồi tôi mới về làng. Muốn mua quà cho gia đình...",
    "choices": {
     "A": {
      "text": "\"Kể tôi nghe về nhà anh đi. Mình chọn cho từng người.\"",
      "result": "Fuyukichi chọn quà, nghĩ tới từng gương mặt, rồi vui vẻ ra về."
     },
     "B": {
      "text": "\"Quà của đứa con vất vả làm ăn trên phố về ư? Cái gì cả nhà cũng quý.\"",
      "result": "Đỏ mặt, Fuyukichi nhét đầy các túi quà."
     },
     "C": {
      "text": "\"Trên phố đang mốt cái này lắm! Về quê tha hồ khoe!\"",
      "result": "\"Trên thành phố tôi bị lừa bởi mấy lời y như thế...\" Fuyukichi thở dài."
     }
    }
   },
   "W03": {
    "title": "Sáng bão tuyết",
    "product": {
     "name": "Khăn quàng len",
     "blurb": "Không thể thiếu vào sáng tuyết"
    },
    "dialogue": "Chết rồi, bão tuyết sắp tới! Hàng ngoài chợ bị vùi hết mất!",
    "choices": {
     "A": {
      "text": "\"Kệ khăn đi! Mình chuyển hàng của mọi người vào hiên!\"",
      "result": "Bão tuyết qua, cả chợ tới cảm ơn, khăn quàng cũng bán được."
     },
     "B": {
      "text": "\"Ngày bão tuyết là ngày quàng khăn! Giữ ấm cổ, giữ cả mối làm ăn!\"",
      "result": "\"Dẻo miệng thật,\" Fumi cười, khách lạnh cóng hỏi mua khăn."
     },
     "C": {
      "text": "\"Bão tuyết thế này thì buôn bán gì. Hôm nay tôi nghỉ.\"",
      "result": "\"Khôn đấy,\" Fumi gật đầu — nhưng doanh thu gần như bằng không."
     }
    }
   },
   "W04": {
    "title": "Tiệc ngắm tuyết",
    "product": {
     "name": "Nến ngắm tuyết",
     "blurb": "Nến to soi sáng đêm tuyết"
    },
    "dialogue": "Tối nay làng có tiệc ngắm tuyết. Anh đi bán hàng cùng tôi nhé?",
    "choices": {
     "A": {
      "text": "\"Tiệc này mừng anh về quê mà. Nhân vật chính giới thiệu thì ai cũng mua.\"",
      "result": "Đỏ mặt, Fuyukichi giới thiệu nến, nhà nào trong làng cũng bừng sáng."
     },
     "B": {
      "text": "\"Để tôi phụ dựng tiệc. Bán hàng tính sau.\"",
      "result": "Chuẩn bị xong, dân làng mua hết số nến để cảm ơn."
     },
     "C": {
      "text": "\"Cây nến này gọi mùa xuân về chỉ trong một đêm!\"",
      "result": "Xuân chẳng thấy đâu — chỉ thấy sáp chảy. Fuyukichi buồn thiu."
     }
    }
   },
   "W05": {
    "title": "Người xem ở chợ sáng",
    "product": {
     "name": "Giấy gói khoai nướng",
     "blurb": "Ấm hơn giấy báo"
    },
    "dialogue": "Người xem hô: \"Rét quá ví đóng băng rồi. Làm tan giùm đi!\"",
    "choices": {
     "A": {
      "text": "\"Ví đóng băng ư? Hâm nóng bằng khoai lang nướng nào!\"",
      "result": "Hơi khoai bốc lên kéo đám đông tới, ví bắt đầu rộng mở."
     },
     "B": {
      "text": "\"Gói bằng giấy này thì tuyết cũng hóa khoai lang!\"",
      "result": "Lũ trẻ gói tuyết xong òa khóc, cả chợ náo loạn."
     },
     "C": {
      "text": "\"Chỉ là giấy gói thôi, nhưng hai lớp nên đồ ăn giữ ấm lâu.\"",
      "result": "Các bà trong chợ khen \"Tiện thật\" rồi mua cả xấp."
     }
    }
   },
   "M01": {
    "title": "Việc vặt của cậu học việc",
    "product": {
     "name": "Búp bê lên dây cót",
     "blurb": "Búp bê nhỏ chạy bằng lò xo"
    },
    "dialogue": "Em đang đi việc cho bác quản, nhưng... cho em xem con búp bê kia một tí được không?",
    "choices": {
     "A": {
      "text": "\"Búp bê này nghe đọc bài là đứng im. Chưa rèn luyện đủ ấy mà.\"",
      "result": "Chinnen cười lăn, lấy tiền tiêu vặt mua búp bê cho đám bạn."
     },
     "B": {
      "text": "\"Đêm xuống, búp bê này tự đi khắp sảnh chính!\"",
      "result": "Chinnen khoái chí mua một con — rồi bị mắng vì nửa đêm lên dây cót trong sảnh."
     },
     "C": {
      "text": "\"Cậu học việc chăm chỉ quá!\"",
      "result": "\"Nịnh thì việc vặt của em cũng chẳng bớt đi đâu,\" Chinnen phụng phịu."
     }
    }
   },
   "M02": {
    "title": "Lời dặn của bác quản",
    "product": {
     "name": "Vòng hạt gỗ",
     "blurb": "Hạt mộc mạc, cầm rất êm tay"
    },
    "dialogue": "Đã buôn bán trước cổng hội quán thì nhớ đừng làm phật lòng khách tham quan.",
    "choices": {
     "A": {
      "text": "\"Cháu hiểu ạ. Cháu sẽ niêm yết giá rõ ràng.\"",
      "result": "Bác quản mỉm cười, giới thiệu sạp cho khách tham quan."
     },
     "B": {
      "text": "\"Để cháu phụ quét sân hội quán.\"",
      "result": "Quét xong, bác quản mua mười chiếc vòng cho quầy lưu niệm của hội quán."
     },
     "C": {
      "text": "\"Đeo vòng này là ước gì được nấy!\"",
      "result": "\"Lời nói dối tiện miệng, kéo dài quá thì vẫn là dối,\" bác quản nhẹ nhàng nhắc."
     }
    }
   },
   "M03": {
    "title": "Lạc ở hội chợ",
    "product": {
     "name": "Bóng giấy",
     "blurb": "Đồ chơi thổi phồng kiểu xưa"
    },
    "dialogue": "Chết rồi! Có đứa bé lạc ở hội chợ! Nó khóc mãi, không chịu nhúc nhích!",
    "choices": {
     "A": {
      "text": "\"Cho bé quả bóng để dỗ đã. Mình cùng đi tìm bố mẹ bé.\"",
      "result": "Bố mẹ bé tìm tới, Chinnen cười toe: \"Chú ngầu quá!\""
     },
     "B": {
      "text": "\"Đi theo quả bóng — bóng bay tới đâu, bố mẹ ở đó! ...Chắc thế.\"",
      "result": "Đứa bé bật cười, bố mẹ nghe tiếng chạy tới, người xem mua bóng."
     },
     "C": {
      "text": "\"Cầm quả bóng này là không bao giờ lạc!\"",
      "result": "Lũ trẻ ở hội chợ xúm lại tranh bóng, thế là trẻ lạc mới mọc lên khắp nơi."
     }
    }
   },
   "M04": {
    "title": "Đêm đại hội chợ",
    "product": {
     "name": "Chuông nhỏ",
     "blurb": "Chuông kêu trong trẻo, làm vật lấy may"
    },
    "dialogue": "Tối nay là đại hội chợ của hội quán Komyo. Hãy khép lại buổi buôn bán cho trọn vẹn.",
    "choices": {
     "A": {
      "text": "\"Chỉ là chuông thôi ạ. Nhưng mỗi lần nó reo, bác sẽ nhớ về hôm nay.\"",
      "result": "\"Nói hay lắm,\" bác quản bảo, và khách tham quan xếp hàng mua chuông."
     },
     "B": {
      "text": "\"Cháu xin góp một phần doanh thu tối nay để tu sửa hội quán.\"",
      "result": "Bác quản cúi đầu thật sâu, người trong phố khen anh là dân buôn đáng nể."
     },
     "C": {
      "text": "\"Rung chuông ba lần là vận may ngoái lại nhìn... nghe đồn thế — cứ hỏi bác quản!\"",
      "result": "Đến bác quản cũng phải cười trừ, khắp sân rộn tiếng cười."
     }
    }
   },
   "M05": {
    "title": "Khách trước cổng hội quán",
    "product": {
     "name": "Bánh gạo xua xui",
     "blurb": "Bánh giòn tan trên đường từ hội quán về"
    },
    "dialogue": "Người xem hỏi: \"Tụi tôi vừa tham quan xong. Có món gì lấy may không?\"",
    "choices": {
     "A": {
      "text": "\"May thì không dám hứa, nhưng bánh mới nướng, ngon lắm.\"",
      "result": "Khách tham quan cười — \"Anh này thật thà!\" — rồi mua bánh làm quà."
     },
     "B": {
      "text": "\"Ăn một cái là xui xẻo tránh xa cả năm!\"",
      "result": "Một người làm ở hội quán nghe thấy, đám khách tham quan cãi nhau ỏm tỏi."
     },
     "C": {
      "text": "\"Bánh gãy đôi là bằng chứng vận xui cũng gãy theo!\"",
      "result": "Khách cố tình bẻ đôi bánh, cười rồi mua thêm cái nữa."
     }
    }
   },
   "K01": {
    "title": "Thợ mỏ ngày lĩnh lương",
    "product": {
     "name": "Bình rượu nhỏ",
     "blurb": "Làm một ngụm sau giờ làm"
    },
    "dialogue": "Hôm nay lĩnh lương! Chú em, đem món gì sôi động ra đây!",
    "choices": {
     "A": {
      "text": "\"Uống bằng bình này rượu ngon gấp đôi!\"",
      "result": "Iwao cười lớn, mua một bình rồi dẫn cả hội anh em quay lại."
     },
     "B": {
      "text": "\"Để em xách mấy bao nặng về nhà giúp anh.\"",
      "result": "Xong việc, Iwao bảo \"Tao ưng mày\" rồi mua ba bình."
     },
     "C": {
      "text": "\"Bình rượu cổ hẹp. Phong bì lương cũng nên thắt hẹp miệng.\"",
      "result": "\"Nói thẳng ra — chữ nghĩa màu mè tao không hiểu!\" Iwao cau mày."
     }
    }
   },
   "K02": {
    "title": "Bên giếng khu nhà thợ",
    "product": {
     "name": "Giỏ tre",
     "blurb": "Đựng đồ giặt hay đi chợ đều tiện"
    },
    "dialogue": "Bán hàng ở khu nhà thợ mỏ thì nhớ để ý tới trẻ con với người già.",
    "choices": {
     "A": {
      "text": "\"Giỏ này chắc lắm. Cháu cũng để giá rẻ cho cả khu.\"",
      "result": "\"Hiểu chuyện đấy,\" Tome gật đầu, giới thiệu anh cho các bà bên giếng."
     },
     "B": {
      "text": "\"Cháu mang một cái tới tận nhà bà cụ kia.\"",
      "result": "Anh quay lại, Tome bảo \"Cậu là đứa tốt\" rồi mua hai cái giỏ."
     },
     "C": {
      "text": "\"Bác ơi, bác đẹp nhất cả khu này đấy!\"",
      "result": "\"Để dành mấy lời đó cho cánh đàn ông ngày lĩnh lương đi,\" Tome cười gạt đi."
     }
    }
   },
   "K03": {
    "title": "Còi báo động mỏ",
    "product": {
     "name": "Đèn pin",
     "blurb": "Yên tâm trong hầm tối"
    },
    "dialogue": "Chuông mỏ reo rồi! Mất điện — anh em trong hầm không ra được!",
    "choices": {
     "A": {
      "text": "\"Lấy hết đèn pin đi! Không lấy tiền!\"",
      "result": "Thợ mỏ ra an toàn, Iwao quàng tay qua vai anh: \"Tao nợ mày.\""
     },
     "B": {
      "text": "\"Đèn pin này soi sáng tới tận bên kia núi!\"",
      "result": "Thợ mỏ quát tháo vì lời chém gió, cửa hầm náo loạn."
     },
     "C": {
      "text": "\"Tôi chỉ có chừng này. Còn thiếu thì mình bù bằng nến.\"",
      "result": "\"Đỡ lắm rồi,\" Iwao gật đầu, mua đèn rồi phát cho mọi người."
     }
    }
   },
   "K04": {
    "title": "Đêm múa vòng phố mỏ",
    "product": {
     "name": "Khăn tay",
     "blurb": "Lau mồ hôi khi múa vòng"
    },
    "dialogue": "Tối nay phố mỏ có đêm múa vòng mùa hè. Làm cả phố vui để khép lại nhé.",
    "choices": {
     "A": {
      "text": "\"Cháu phụ dựng đài múa!\"",
      "result": "Dựng xong, Tome mua hết số khăn: \"Giờ cậu cũng nhảy đi.\""
     },
     "B": {
      "text": "\"Cháu mang khăn này cho mồ hôi của anh em thợ mỏ chăm chỉ.\"",
      "result": "Cảm động, Tome đi loan tin, khăn phất phới trong vòng múa."
     },
     "C": {
      "text": "\"Vẫy khăn này là múa đẹp hơn!\"",
      "result": "Có người vẫy hăng quá văng khỏi vòng, cả buổi múa loạn xạ."
     }
    }
   },
   "K05": {
    "title": "Người xem ở phố mỏ",
    "product": {
     "name": "Kendama",
     "blurb": "Món khoái khẩu của lũ con thợ mỏ"
    },
    "dialogue": "Người xem hô: \"Hết ca rồi mệt rã người. Có gì vui không?\"",
    "choices": {
     "A": {
      "text": "\"Thạo kendama là một nhát chẻ đôi đá mỏ!\"",
      "result": "Cánh thợ mỏ thử thật lòng, kendama bán hết veo."
     },
     "B": {
      "text": "\"Kendama là bóng với chén gắn bó — chơi khéo là vợ chồng hòa thuận!\"",
      "result": "Các bà vợ khúc khích, bắt chồng mua một bộ."
     },
     "C": {
      "text": "\"Để tôi dạy lũ trẻ cách chơi.\"",
      "result": "Lũ trẻ mê tít, bố mẹ chúng mua kendama để cảm ơn."
     }
    }
   },
   "A01": {
    "title": "Cậu sinh viên trả giá",
    "product": {
     "name": "Bó bút chì",
     "blurb": "Không thể thiếu trước kỳ thi"
    },
    "dialogue": "Xét về logic, anh không thấy giá này quá cao cho mấy cây bút chì à?",
    "choices": {
     "A": {
      "text": "\"Về logic, câu nào viết bằng bút này cũng đúng... chưa chắc.\"",
      "result": "Manabu bật cười — \"Ra vậy\" — rồi mua cho cả đám bạn trước kỳ thi."
     },
     "B": {
      "text": "\"Không rẻ đâu. Nhưng ruột chì thật sự khó gãy.\"",
      "result": "Manabu thử một cây — \"Hợp lý đấy\" — rồi mua cả bó."
     },
     "C": {
      "text": "\"Sinh viên đại học! Thông minh quá!\"",
      "result": "\"Nịnh cũng không mở được ví tôi đâu. Đằng nào nó cũng rỗng,\" Manabu nhún vai."
     }
    }
   },
   "A02": {
    "title": "Cà phê Poem",
    "product": {
     "name": "Tách cà phê",
     "blurb": "Tách dày như ở quán cà phê"
    },
    "dialogue": "Bán ngay trước quán tôi à? Được thôi — nếu lời rao của cậu có phong cách.",
    "choices": {
     "A": {
      "text": "\"Uống cà phê đen bằng tách này, thấy vị của cả cuộc đời.\"",
      "result": "\"Sành điệu lắm,\" ông chủ cười, mua tách cho quán."
     },
     "B": {
      "text": "\"Thật vinh dự được bán trước quán sành điệu nhất phố.\"",
      "result": "Chẳng phật ý chút nào, ông chủ giới thiệu tách cho khách quen."
     },
     "C": {
      "text": "\"Tách này được dùng ở một quán cà phê nổi tiếng ở Paris đấy!\"",
      "result": "\"Quê mùa quá,\" ông chủ cau mày, còn đám sinh viên bắt đầu tranh luận thật hư."
     }
    }
   },
   "A03": {
    "title": "Đêm trước kỳ thi",
    "product": {
     "name": "Vở sinh viên",
     "blurb": "Kẻ dòng, dễ viết"
    },
    "dialogue": "Mai thi rồi mà tôi mất hết vở ghi... Giờ làm sao đây?",
    "choices": {
     "A": {
      "text": "\"Mượn vở bạn cùng lớp đi. Tôi đi hỏi cùng cậu.\"",
      "result": "Bạn cùng lớp cho mượn vở, Manabu rưng rưng cảm ơn."
     },
     "B": {
      "text": "\"Có vở mới là được mắc lỗi mới tinh!\"",
      "result": "Manabu bật cười, lấy lại tinh thần và mua một quyển vở."
     },
     "C": {
      "text": "\"Tôi bán được vở, chứ không bán được chữ trong vở. Tối nay thức mà học đi.\"",
      "result": "\"Chí lý,\" Manabu gật đầu, mua năm quyển vở."
     }
    }
   },
   "A04": {
    "title": "Đêm lễ hội trường",
    "product": {
     "name": "Kèn harmonica",
     "blurb": "Đệm cho tiếng hát sinh viên"
    },
    "dialogue": "Tối nay là lễ hội trường, tôi tổ chức hòa nhạc ở quán. Làm một màn rao sành điệu cuối cùng nhé?",
    "choices": {
     "A": {
      "text": "\"Harmonica thổi ra hay hít vào đều thành nhạc. Mong đời người cũng vậy!\"",
      "result": "\"Câu đáng làm phương châm sống,\" ông chủ vỗ tay, khách nghe nhạc mua harmonica."
     },
     "B": {
      "text": "\"Có ông chủ đứng ra tổ chức, sinh viên cả phố sẽ tới.\"",
      "result": "Hứng khởi, ông chủ quảng bá cho sạp, harmonica bán đắt."
     },
     "C": {
      "text": "\"Thổi kèn này là ai cũng thành ca sĩ!\"",
      "result": "Sinh viên đồng loạt thổi, lễ hội chìm trong tiếng ồn."
     }
    }
   },
   "A05": {
    "title": "Sinh viên trên đồi",
    "product": {
     "name": "Bộ bài tây",
     "blurb": "Cho những đêm ở ký túc"
    },
    "dialogue": "Người xem (sinh viên) hô: \"Tụi tôi không tiền nhưng thừa thời gian. Làm tụi tôi cười là mua!\"",
    "choices": {
     "A": {
      "text": "\"Không tiền, thừa thời gian — bộ bài biến thời gian thành kho báu!\"",
      "result": "Sinh viên vỗ tay — \"Hay!\" — mỗi phòng ký túc mua một bộ."
     },
     "B": {
      "text": "\"Rẻ thôi, nhưng một bộ đủ cho cả ký túc vui mấy năm.\"",
      "result": "\"Thế thì quý hóa quá,\" đám sinh viên nói, góp từng đồng xu lại mua."
     },
     "C": {
      "text": "\"Thắng bài bằng bộ này là thi đỗ chắc!\"",
      "result": "Đám sinh viên chơi bài thâu đêm, thi trượt, rồi kéo tới phàn nàn."
     }
    }
   },
   "N01": {
    "title": "Thuyền trưởng phà",
    "product": {
     "name": "Mỏ neo đồng lấy may",
     "blurb": "Vật lấy may của dân đi biển"
    },
    "dialogue": "Bán hàng trên đảo à? Hiếm đấy. Dân ở đây không cắn câu mấy món hời ngọt xớt đâu.",
    "choices": {
     "A": {
      "text": "\"Không hời ngọt gì cả. Nhưng mỏ neo này bằng đồng, không gỉ.\"",
      "result": "\"Ăn nói thẳng thắn,\" Kaizo cười, mua một cái treo trên thuyền."
     },
     "B": {
      "text": "\"Treo mỏ neo này lên là bão nào cũng chẳng đánh chìm được thuyền!\"",
      "result": "\"Nói to đấy!\" Kaizo cười vang, giới thiệu cho cả đám thủy thủ."
     },
     "C": {
      "text": "\"Thuyền trưởng giỏi nhất đảo — phong thái quá!\"",
      "result": "\"Để sóng cuốn lời nịnh của cậu đi,\" Kaizo phẩy tay đuổi."
     }
    }
   },
   "N02": {
    "title": "Bà cụ biết tuốt",
    "product": {
     "name": "Vòng cổ vỏ sò",
     "blurb": "Làm từ vỏ sò nhặt trên bãi biển của đảo"
    },
    "dialogue": "Ôi, người đất liền à? Muốn biết chuyện đảo thì hỏi bà trước.",
    "choices": {
     "A": {
      "text": "\"Bà ơi, để cháu xách đồ về nhà giúp bà.\"",
      "result": "Về tới nhà, bà kể với cả đảo là \"có người tốt tới\"."
     },
     "B": {
      "text": "\"Hỏi bà biết tuốt của đảo là biết ngay vỏ sò này nhặt ở đâu.\"",
      "result": "Bà cười — \"Vỏ này ở bãi đằng kia đấy\" — rồi mua một chiếc vòng."
     },
     "C": {
      "text": "\"Chiếc vòng này do nàng tiên cá làm đấy!\"",
      "result": "\"Nói dối trên đảo này là mai cả đảo biết,\" bà lườm."
     }
    }
   },
   "N03": {
    "title": "Phà nghỉ chạy",
    "product": {
     "name": "Dây câu",
     "blurb": "Không thể thiếu với dân câu trên đảo"
    },
    "dialogue": "Tin xấu — bão sắp tới, phà mai nghỉ. Người ta còn việc trên đất liền...",
    "choices": {
     "A": {
      "text": "\"Tôi ghi lại việc của mọi người. Phà chạy lại là tôi lo hết.\"",
      "result": "Dân đảo lần lượt tới cảm ơn, Kaizo cúi đầu: \"Tôi nợ cậu.\""
     },
     "B": {
      "text": "\"Không có phà? Trời đẹp để câu! Có dây này là trúng mẻ to!\"",
      "result": "\"Nói to đấy,\" Kaizo cười, dân câu trên đảo mua dây tích trữ."
     },
     "C": {
      "text": "\"Bão thì buôn bán gì. Tôi cũng chờ phà.\"",
      "result": "\"Khôn đấy,\" Kaizo gật đầu — nhưng doanh thu gần như bằng không."
     }
    }
   },
   "N04": {
    "title": "Lễ hội mùa hè trên đảo",
    "product": {
     "name": "Pháo que",
     "blurb": "Những bông hoa lửa nhỏ trong đêm đảo"
    },
    "dialogue": "Tối nay là lễ hội mùa hè của đảo. Người đất liền bày sạp ư? Mấy chục năm nay mới có.",
    "choices": {
     "A": {
      "text": "\"Cháu nghe trên đảo này: tia lửa cuối càng to, điều ước càng thành.\"",
      "result": "\"Câu đó bà vừa bịa ra đấy,\" bà cười, và cả đảo mua pháo que."
     },
     "B": {
      "text": "\"Cháu tặng mỗi đứa trẻ trên đảo một que pháo.\"",
      "result": "Nhìn nụ cười lũ trẻ, bà rơm rớm nước mắt: \"Nhớ quay lại nhé cháu.\""
     },
     "C": {
      "text": "\"Pháo này dùng chung thuốc với màn pháo hoa lớn trên đất liền!\"",
      "result": "Sáng ra, cả đảo đã biết anh là \"gã buôn nói dối\"."
     }
    }
   },
   "N05": {
    "title": "Người xem ở bến phà",
    "product": {
     "name": "Soda Ramune",
     "blurb": "Chai sủi tăm cho cái nóng trên đảo"
    },
    "dialogue": "Người xem hô: \"Chờ phà chán quá. Làm trò gì vui đi!\"",
    "choices": {
     "A": {
      "text": "\"Lấy được viên bi ra khỏi chai ramune là cao thủ của đảo. Ai dám thử nào!\"",
      "result": "Khách chờ phà mê tít, ramune bán hết chai này tới chai khác."
     },
     "B": {
      "text": "\"Ramune mát lạnh đây. Trên phà nóng lắm, cầm theo một chai.\"",
      "result": "\"Chu đáo thật,\" hành khách nói, mua chai mang lên phà."
     },
     "C": {
      "text": "\"Uống ramune này là không say sóng!\"",
      "result": "Hành khách say sóng quay lại từ phà, bến náo loạn."
     }
    }
   },
   "SR1": {
    "title": "Lại là gã đó",
    "product": {
     "name": "Khăn cờ mẻ cá lớn",
     "blurb": "Cho mồ hôi của trai bến cảng"
    },
    "dialogue": "Ê, mày là thằng ghé qua hôm trước! Lần này ở lại đàng hoàng chứ hả?",
    "choices": {
     "A": {
      "text": "\"Lần này tôi phủ kín bến cảng từ đầu tới cuối bằng tiếng rao!\"",
      "result": "\"Nói to đấy!\" Tatsugoro gầm lên, rồi dẫn cả đội quay lại."
     },
     "B": {
      "text": "\"Để cảm ơn lần trước, tôi phụ dỡ cá sáng nay.\"",
      "result": "Dỡ xong, cánh ngư dân mua khăn: \"Thằng này biết điều thật.\""
     },
     "C": {
      "text": "\"Tôi quay lại chỉ để gặp ông trùm thôi!\"",
      "result": "\"Lần trước bảo rồi — cấm nịnh,\" Tatsugoro nhếch mép."
     }
    }
   },
   "SR2": {
    "title": "Lời nhờ của lũ trẻ bãi biển",
    "product": {
     "name": "Diều mực",
     "blurb": "Diều bay cao trong gió biển"
    },
    "dialogue": "Lại là anh! Lũ trẻ bãi biển bảo nếu anh quay lại thì làm diều với tụi nó.",
    "choices": {
     "A": {
      "text": "\"Được, mình cùng làm mỗi đứa một con.\"",
      "result": "Diều phủ kín trời bãi biển, Minami mỉm cười: \"Anh giữ lời đấy.\""
     },
     "B": {
      "text": "\"Diều đứt dây thì tự do — giống y như tôi!\"",
      "result": "Minami bật cười, lũ trẻ kéo bố mẹ tới mua diều."
     },
     "C": {
      "text": "\"Con diều này bay tới tận đảo bên kia!\"",
      "result": "Một đứa cắt dây thật rồi òa khóc; bãi biển náo loạn."
     }
    }
   },
   "SR3": {
    "title": "Tiệc chia tay ở bến cảng",
    "product": {
     "name": "Chén rượu mừng",
     "blurb": "Chén gỗ nâng ly cho khởi đầu mới"
    },
    "dialogue": "Mày tới hai lần rồi, nên dân cảng mở tiệc tiễn mày. Rao một bài cuối nhé?",
    "choices": {
     "A": {
      "text": "\"Uống bằng chén này là mẻ cá lớn tới coi như đã hẹn!\"",
      "result": "Cánh ngư dân nâng chén hô vang, bến cảng như mở hội."
     },
     "B": {
      "text": "\"Tôi tới hai lần vì quý người ở đây.\"",
      "result": "Tatsugoro lặng lẽ mua một chén, chỉ nói: \"Quay lại đấy.\""
     },
     "C": {
      "text": "\"Tiệc xong để tôi dọn. Mọi người cứ uống tiếp đi.\"",
      "result": "Dọn xong, cánh ngư dân mua sạch không còn chén nào."
     }
    }
   },
   "YR1": {
    "title": "Gặp lại cậu chủ trẻ",
    "product": {
     "name": "Muối khoáng suối nóng",
     "blurb": "Cảm giác suối nóng ngay tại nhà"
    },
    "dialogue": "Ô, anh rao hàng đây rồi! Anh đi rồi khách vẫn nhắc mãi. Lần này ở lâu chứ?",
    "choices": {
     "A": {
      "text": "\"Danh tiếng nhà trọ của cậu khiến tôi muốn quay lại.\"",
      "result": "Seikichi rạng rỡ, nhập muối về làm quà lưu niệm của nhà trọ."
     },
     "B": {
      "text": "\"Ở lâu quá thì tôi mềm nhũn trước cả muối mất.\"",
      "result": "Seikichi vỗ tay cười, dẫn khách tới sạp."
     },
     "C": {
      "text": "\"Chỉ là khoáng chất suối phơi khô thôi. Hiệu quả tùy người.\"",
      "result": "\"Chán thế,\" Seikichi nhún vai — nhưng khách tắm suối lại phục và mua."
     }
    }
   },
   "YR2": {
    "title": "Cái lưng của cụ Shigezo",
    "product": {
     "name": "Đệm sưởi lưng",
     "blurb": "Bạn đồng hành những ngày nghỉ suối"
    },
    "dialogue": "Ồ, cậu đấy à. Từ hôm nói chuyện, lưng tôi đỡ hơn... hay là nhờ suối nhỉ.",
    "choices": {
     "A": {
      "text": "\"Nhờ suối đấy ạ. Nhưng giữ ấm bằng đệm này cũng quan trọng.\"",
      "result": "\"Cậu thật thà,\" Shigezo gật đầu, mua hai cái."
     },
     "B": {
      "text": "\"Lên cầu thang nhà trọ cụ cứ vịn cháu. Đồ đạc để cháu xách.\"",
      "result": "Tới nhà trọ, Shigezo giới thiệu anh với hội bạn tắm suối: \"Người tốt đấy.\""
     },
     "C": {
      "text": "\"Nằm đệm này là mai cụ chạy bon bon!\"",
      "result": "\"Đừng trêu ông già này,\" Shigezo nhắc."
     }
    }
   },
   "YR3": {
    "title": "Màn kết trong làn hơi",
    "product": {
     "name": "Pháo hoa làn hơi",
     "blurb": "Cho bầu trời đêm phố suối nóng"
    },
    "dialogue": "Người xem hô: \"Lần thứ hai rồi nhỉ? Tối nay cả phố suối nóng tiễn anh. Kết cho hoành tráng vào!\"",
    "choices": {
     "A": {
      "text": "\"Pháo hoa bên kia làn hơi — xem cho kịp trước khi say hơi nóng!\"",
      "result": "Khách mặc yukata lần lượt mua pháo, bầu trời đêm bừng sáng."
     },
     "B": {
      "text": "\"Phố ấm áp thế này — là nhờ con người, chứ đâu phải nhờ nước.\"",
      "result": "Đám đông cười ngượng, mua pháo hoa làm quà."
     },
     "C": {
      "text": "\"Đến cả nàng suối trong truyền thuyết cũng hiện ra xem pháo này!\"",
      "result": "Khách thức trắng đêm chờ nàng suối, hội chủ nhà trọ thì tuyệt vọng."
     }
    }
   },
   "TR1": {
    "title": "Khách quen quán trà",
    "product": {
     "name": "Lá tre gói cơm",
     "blurb": "Gói cơm nắm mang lên đèo"
    },
    "dialogue": "Ô, cậu lữ khách hôm nọ. Qua đèo hai lần cơ à? Cậu đúng là lạ.",
    "choices": {
     "A": {
      "text": "\"Cháu không quên nổi chén trà của bác.\"",
      "result": "Đỏ mặt, Oshin rót trà và mua lá gói cho quán."
     },
     "B": {
      "text": "\"Hôm nay để cháu bổ củi cho bác.\"",
      "result": "Nhìn đống củi, Oshin mua hết lá gói: \"Thế này thì qua được mùa đông rồi.\""
     },
     "C": {
      "text": "\"Qua đèo hai lần là thành bạn của tengu!\"",
      "result": "\"Tengu bắt cậu đi bây giờ,\" Oshin lườm."
     }
    }
   },
   "TR2": {
    "title": "Lời hẹn trên thùng xe",
    "product": {
     "name": "Mũ tài xế",
     "blurb": "Có huy hiệu chim én đèo"
    },
    "dialogue": "Ê, lại gặp nhau rồi! Lần này ngồi thùng sau không? Với điều kiện kể chuyện vui!",
    "choices": {
     "A": {
      "text": "\"Đổi lấy chuyến đi nhờ, mỗi con dốc một chuyện cười!\"",
      "result": "Genta cười suốt dọc đường, giới thiệu mũ cho đám bạn."
     },
     "B": {
      "text": "\"Đội mũ này là xe không bao giờ chết máy trên đèo!\"",
      "result": "\"Thế thì có ích đấy!\" Genta mua cả lô."
     },
     "C": {
      "text": "\"Anh cầm lái thì đi đâu tôi cũng yên tâm!\"",
      "result": "\"Nịnh cũng không được đi nhờ miễn phí đâu,\" Genta cười."
     }
    }
   },
   "TR3": {
    "title": "Tiễn biệt trên đèo",
    "product": {
     "name": "Đèn lồng đi đường",
     "blurb": "Soi đường đèo ban đêm"
    },
    "dialogue": "Lần chia tay thứ hai rồi nhỉ? Cả quán trà sẽ tiễn cậu tới đỉnh đèo.",
    "choices": {
     "A": {
      "text": "\"Cháu hứa sẽ quay lại con đèo này. Mấy chiếc đèn lồng là lời hẹn.\"",
      "result": "Mắt Oshin rưng rưng, lữ khách mua đèn lồng."
     },
     "B": {
      "text": "\"Chia tay trên đỉnh thì sau đó toàn xuống dốc. Mong đời cũng nhẹ nhàng thế!\"",
      "result": "Khách trong quán trà bật cười, đèn lồng bán hết veo."
     },
     "C": {
      "text": "\"Cháu sẽ để đèn lồng dọc những quãng tối trên đường xuống.\"",
      "result": "\"Cậu đúng là mềm lòng,\" Oshin cười."
     }
    }
   },
   "JR1": {
    "title": "Cụ già còn nhớ",
    "product": {
     "name": "Giấy viết thư cuộn",
     "blurb": "Giấy đẹp để viết thư"
    },
    "dialogue": "Cậu từng tới đây rồi. Ta chẳng bao giờ quên một gương mặt.",
    "choices": {
     "A": {
      "text": "\"Được cụ nhớ tới là vinh dự cho cháu.\"",
      "result": "Hài lòng, cụ mua giấy để viết thư cho người quen."
     },
     "B": {
      "text": "\"Lần trước cháu chỉ ghé tạt — xin cụ lượng thứ. Hôm nay cháu tới đàng hoàng.\"",
      "result": "\"Đáng khen,\" cụ nói, rồi mua cả xấp."
     },
     "C": {
      "text": "\"Trí nhớ của cụ còn dài hơn cả cuộn giấy này.\"",
      "result": "\"Bộp chộp,\" cụ cau mày."
     }
    }
   },
   "JR2": {
    "title": "Dango kiểu mới",
    "product": {
     "name": "Que xiên dango",
     "blurb": "Que dài vót từ tre"
    },
    "dialogue": "Ô, anh đây rồi! Vụ ba viên tặng xiên đang hot khắp phố. Em nghĩ ra món mới — xem không?",
    "choices": {
     "A": {
      "text": "\"Làm xiên dài ra, xiên cả phố lại với nhau!\"",
      "result": "Chiyo cười vang, dango xiên dài suýt nữa thành đặc sản địa phương."
     },
     "B": {
      "text": "\"Để anh đi phát đồ ăn thử.\"",
      "result": "Đồ ăn thử hết veo, trước tiệm Chiyo xếp thành hàng dài."
     },
     "C": {
      "text": "\"Ăn bằng xiên này là ngon như bữa của lãnh chúa!\"",
      "result": "\"Lại xạo à?\" Chiyo thở dài."
     }
    }
   },
   "JR3": {
    "title": "Từ biệt thành trấn",
    "product": {
     "name": "Quạt thành trấn",
     "blurb": "Quạt vẽ hình tòa thành"
    },
    "dialogue": "Ghé phố này hai lần — ắt có duyên. Nghe thử một màn rao cuối cho xứng nào.",
    "choices": {
     "A": {
      "text": "\"Phép tắc học được ở đây, cháu sẽ giữ ở mọi phố phía trước.\"",
      "result": "Cụ mở quạt — \"Thượng lộ bình an\" — người trong phố hỏi mua quạt."
     },
     "B": {
      "text": "\"Khí chất của phố này chính là cụ đấy ạ.\"",
      "result": "Vui lòng, cụ mua cả lô quạt làm quà."
     },
     "C": {
      "text": "\"Quạt một cái là có gió xuôi tới phố sau!\"",
      "result": "\"Bộp chộp tới phút chót,\" cụ thở dài — nhưng đám trẻ thì cười."
     }
    }
   },
   "MR1": {
    "title": "Lại cậu học việc",
    "product": {
     "name": "Chong chóng tre",
     "blurb": "Bay cực đã trên sân hội quán"
    },
    "dialogue": "Ơ, chú đây rồi! Bác quản phát hiện con búp bê lên dây cót, tịch thu mất rồi...",
    "choices": {
     "A": {
      "text": "\"Thế thử chong chóng tre đi. Bay lên trời rồi thì ai tịch thu được!\"",
      "result": "Chinnen sướng rơn, rủ bạn bè ở hội quán đi thả chong chóng."
     },
     "B": {
      "text": "\"Mình cùng đi xin lỗi bác quản. Xong rồi chơi.\"",
      "result": "Bác quản cười xòa, Chinnen được một chiếc chong chóng."
     },
     "C": {
      "text": "\"Trông Chinnen rèn luyện tiến bộ quá!\"",
      "result": "\"Nịnh thì việc vặt cũng chẳng bớt đâu,\" Chinnen phụng phịu."
     }
    }
   },
   "MR2": {
    "title": "Chén trà với bác quản",
    "product": {
     "name": "Trà bancha cổng hội quán",
     "blurb": "Trà rang thơm lừng"
    },
    "dialogue": "À, cậu lại tới. Duyên thật là thứ kỳ lạ. Ở lại uống chén trà đã.",
    "choices": {
     "A": {
      "text": "\"Trước khi uống trà, để cháu lau sảnh chính.\"",
      "result": "Cảm kích, bác quản mua trà số lượng lớn, mời khách tham quan."
     },
     "B": {
      "text": "\"Lần trước cháu vội quá. Hôm nay cháu muốn nghe bác kể chuyện.\"",
      "result": "Bác quản kể một hồi lâu, lúc tiễn còn giới thiệu trà cho khách."
     },
     "C": {
      "text": "\"Uống trà này là ngộ ra chân lý ở đời!\"",
      "result": "\"Sự sáng suốt không đến từ chén trà đâu,\" bác quản lặng lẽ mỉm cười."
     }
    }
   },
   "MR3": {
    "title": "Từ biệt đêm hội chợ",
    "product": {
     "name": "Chuông gió thẻ ước",
     "blurb": "Viết điều ước rồi treo lên"
    },
    "dialogue": "Chú đi rồi à? Thế thì rao một màn hoành tráng nhất cả hội chợ đi!",
    "choices": {
     "A": {
      "text": "\"Viết điều ước lên chuông này, hội chợ năm sau chú sẽ quay lại!\"",
      "result": "Chinnen viết điều ước đầu tiên, khách hội chợ lần lượt mua chuông."
     },
     "B": {
      "text": "\"Mỗi lần chuông reo, nhớ tới màn rao của chú mà cười nhé!\"",
      "result": "Chinnen vẫy tay, vừa cười vừa khóc, tiếng chuông ngân khắp phố."
     },
     "C": {
      "text": "\"Trước khi đi, chú phụ dọn hội chợ.\"",
      "result": "Dọn xong, bác quản và Chinnen tiễn anh tới cổng hội quán."
     }
    }
   },
   "AR1": {
    "title": "Kết quả thi",
    "product": {
     "name": "Thước ê-ke",
     "blurb": "Không thể thiếu trong giờ vẽ kỹ thuật"
    },
    "dialogue": "Ô, anh đây rồi! Rốt cuộc tôi thi đỗ rồi. Muốn báo anh mãi!",
    "choices": {
     "A": {
      "text": "\"Là vì cậu chăm chỉ đấy. Chúc mừng nhé.\"",
      "result": "Đỏ mặt, Manabu mua một cây thước cho giờ học tới."
     },
     "B": {
      "text": "\"Ê-ke mừng đỗ — chúc đời cậu chẳng có góc cạnh nào!\"",
      "result": "\"Nó toàn là góc mà!\" Manabu cười, mua thêm cho bạn bè."
     },
     "C": {
      "text": "\"Sinh viên thông minh nhất Aobadai!\"",
      "result": "\"Nịnh cũng không mở được ví tôi đâu,\" Manabu nói, như mọi khi."
     }
    }
   },
   "AR2": {
    "title": "Quán mời",
    "product": {
     "name": "Cối xay cà phê",
     "blurb": "Cối xay hạt quay tay"
    },
    "dialogue": "Chà, cậu quay lại rồi. Khách quen của tôi cứ nhại lời rao của cậu. Ly cà phê này tôi mời.",
    "choices": {
     "A": {
      "text": "\"Tôi quay lại vì cà phê của ông đấy.\"",
      "result": "Hứng khởi, ông chủ mua một chiếc cối xay cho quán."
     },
     "B": {
      "text": "\"Nhại tôi thì tôi xin nhận tiền bản quyền bằng cà phê.\"",
      "result": "\"Sành điệu lắm,\" ông chủ cười, giới thiệu cối xay cho khách quen."
     },
     "C": {
      "text": "\"Xay bằng cối này thì hạt nào cũng thành Blue Mountain!\"",
      "result": "\"Quê mùa quá,\" ông chủ thở dài."
     }
    }
   },
   "AR3": {
    "title": "Tiệc chia tay trên đồi",
    "product": {
     "name": "Dây đàn guitar",
     "blurb": "Cho những bài hát của sinh viên"
    },
    "dialogue": "Người xem (sinh viên) hô: \"Anh tới hai lần, tụi tôi tiễn anh bằng một bài hát. Rao bài cuối nhé?\"",
    "choices": {
     "A": {
      "text": "\"Đã hát tiễn tôi thì mong doanh thu cũng vút cao như tiếng hát!\"",
      "result": "Sinh viên đồng ca, dây đàn bán hết bộ này tới bộ khác."
     },
     "B": {
      "text": "\"Các cậu không tiền mà vẫn cười — chính các cậu tiếp sức cho tôi nhiều nhất.\"",
      "result": "Đám sinh viên hơi ngượng, góp từng đồng xu mua dây đàn."
     },
     "C": {
      "text": "\"Lên dây này là mai thành ngôi sao!\"",
      "result": "Sinh viên hát thâu đêm, các ký túc xá phàn nàn tới tấp."
     }
    }
   },
   "WR1": {
    "title": "Gương mặt quen ở chợ",
    "product": {
     "name": "Đũa sơn mài",
     "blurb": "Thợ xứ tuyết làm thủ công"
    },
    "dialogue": "Ô, cậu quay lại à! Lạnh thế này cơ à? Cậu đúng là lạ. Hôm nay tôi giữ cho cậu chỗ đẹp đấy.",
    "choices": {
     "A": {
      "text": "\"Cảm ơn bác giữ chỗ. Hôm nay giá thật thà nhé.\"",
      "result": "\"Thế mới phải,\" Fumi cười, giới thiệu đũa cho các hàng khác."
     },
     "B": {
      "text": "\"Đũa đi theo đôi — hôm nay bác với cháu là một đôi bán hàng!\"",
      "result": "Fumi bật cười, màn đối đáp của hai người kéo đám đông tới."
     },
     "C": {
      "text": "\"Cháu vượt đường tuyết chỉ để gặp bác đấy!\"",
      "result": "\"Cái miệng cậu vẫn ấm sực nhỉ,\" Fumi cười."
     }
    }
   },
   "WR2": {
    "title": "Tin vui của Fuyukichi",
    "product": {
     "name": "Thỏ tuyết bằng sứ",
     "blurb": "Những chú thỏ sứ trắng nhỏ xinh"
    },
    "dialogue": "Ê! Nhà tôi thích quà lần trước lắm. Giờ tới sinh nhật em gái tôi...",
    "choices": {
     "A": {
      "text": "\"Mình cùng nghĩ xem em ấy thích gì nhé.\"",
      "result": "Fuyukichi chọn một chú thỏ tuyết rồi cúi đầu: \"Nhờ anh cả đấy.\""
     },
     "B": {
      "text": "\"Có ông anh tốt thế này, em gái anh sướng thật.\"",
      "result": "Fuyukichi đỏ bừng mặt, mua hai chú thỏ."
     },
     "C": {
      "text": "\"Thỏ tuyết không bao giờ tan!\"",
      "result": "\"Thì, nó bằng sứ mà...\" Fuyukichi nghiêng đầu."
     }
    }
   },
   "WR3": {
    "title": "Từ biệt sáng tuyết",
    "product": {
     "name": "Khăn quàng chợ sáng",
     "blurb": "Các bà trong chợ đan tay"
    },
    "dialogue": "Cậu tới hai lần, nên hôm nay cả chợ bán cùng cậu. Rao một bài đi!",
    "choices": {
     "A": {
      "text": "\"Quàng khăn này vào là tình người xứ tuyết chẳng bao giờ rời cổ!\"",
      "result": "Cả chợ rộn tiếng cười, khăn bán hết sạch trong chớp mắt."
     },
     "B": {
      "text": "\"Khăn do các bà trong chợ đan tay. Độ ấm thì cháu bảo đảm.\"",
      "result": "Fumi và mọi người ưỡn ngực tự hào, khách ùn ùn tới mua."
     },
     "C": {
      "text": "\"Phụ nữ Yukimi là những người chăm chỉ nhất Nhật Bản!\"",
      "result": "\"Ngọt miệng tới phút chót,\" Fumi cười — hàng bán chỉ tàm tạm."
     }
    }
   },
   "KR1": {
    "title": "Trận vật tay của Iwao",
    "product": {
     "name": "Kìm tập tay",
     "blurb": "Cho thợ mỏ thích khoe sức"
    },
    "dialogue": "Ê, lại là chú em! Lần này vật tay. Tao mà thua là mua hết!",
    "choices": {
     "A": {
      "text": "\"Chơi luôn! Cánh tay em còn khỏe hơn cái miệng!\"",
      "result": "Thua trong nháy mắt, nhưng Iwao cười và mua hết: \"Trả cho cái gan đó.\""
     },
     "B": {
      "text": "\"Trước khi vật, để em phụ khuân đồ nghề mỏ.\"",
      "result": "Thấy anh ướt đẫm mồ hôi, Iwao cười: \"Trận đấu để sau.\""
     },
     "C": {
      "text": "\"Vật tay cũng chỉ là bắt tay — vậy là mình thành bạn rồi.\"",
      "result": "\"Nói thẳng ra — tao không hiểu!\" Iwao cau mày."
     }
    }
   },
   "KR2": {
    "title": "Lũ trẻ khu nhà thợ",
    "product": {
     "name": "Bút sáp màu",
     "blurb": "Cho lũ trẻ khu nhà thợ mỏ"
    },
    "dialogue": "Cậu quay lại hả? Lũ trẻ cứ nhao nhao hỏi tôi: \"Chú ấy tới chưa?\"",
    "choices": {
     "A": {
      "text": "\"Mình cùng lũ trẻ vẽ lên tường khu nhà nhé.\"",
      "result": "Thấy bức tường phủ kín tranh, Tome rưng rưng: \"Cậu là đứa tốt.\""
     },
     "B": {
      "text": "\"Bút sáp rẻ thôi, nhưng cháu để giá sao cho đứa nào cũng có một hộp.\"",
      "result": "\"Hiểu chuyện đấy,\" Tome nói, đặt đủ cho cả khu."
     },
     "C": {
      "text": "\"Bác là người mẹ tuyệt nhất Nhật Bản!\"",
      "result": "\"Để dành mấy lời đó cho cánh đàn ông ngày lĩnh lương đi,\" Tome cười gạt đi."
     }
    }
   },
   "KR3": {
    "title": "Tiễn biệt từ phố mỏ",
    "product": {
     "name": "Đèn an toàn",
     "blurb": "Vật lấy may của thợ mỏ"
    },
    "dialogue": "Chú em tới hai lần, nên cả mỏ tiễn chú. Rao một bài thật to để kết nhé!",
    "choices": {
     "A": {
      "text": "\"Thắp đèn này là vận may cả ngọn núi che chở cho từng anh em!\"",
      "result": "Cánh thợ mỏ hò reo, đèn bán sạch không còn chiếc nào."
     },
     "B": {
      "text": "\"Mọi người chia nhau đèn đi. Muốn trả bao nhiêu thì trả.\"",
      "result": "Iwao quàng tay qua vai anh: \"Giờ mày là người nhà rồi.\""
     },
     "C": {
      "text": "\"Có đèn rồi cũng đừng làm quá sức nhé.\"",
      "result": "Iwao lặng lẽ gật đầu, mua đèn cho cả đội."
     }
    }
   },
   "NR1": {
    "title": "Lời đồn trên đảo",
    "product": {
     "name": "Đồ đồi mồi mỹ nghệ",
     "blurb": "Vật lấy may do thợ trên đảo làm"
    },
    "dialogue": "Ôi chao, cháu đấy à! Chuyện của cháu thành đề tài khắp đảo rồi.",
    "choices": {
     "A": {
      "text": "\"Cháu đã thành đề tài thì hôm nay cháu tới bán phần tiếp theo.\"",
      "result": "Bà Kame cười vang, gọi cả đảo tới."
     },
     "B": {
      "text": "\"Bà ơi, hôm nay để cháu phụ bà làm ruộng.\"",
      "result": "Làm đồng về, bà đem vật lấy may chia cho bạn bè trên đảo."
     },
     "C": {
      "text": "\"Giữ món này là sống trăm tuổi như rùa!\"",
      "result": "\"Nói dối trên đảo này là mai cả đảo biết,\" bà lườm."
     }
    }
   },
   "NR2": {
    "title": "Lời nhờ của thuyền trưởng",
    "product": {
     "name": "Bưu thiếp đảo",
     "blurb": "Gửi thư vào đất liền"
    },
    "dialogue": "Lại sang à? Đúng lúc đấy — nhiều cụ muốn gửi thư vào đất liền. Phụ một tay đi.",
    "choices": {
     "A": {
      "text": "\"Tôi viết giúp các cụ. Để tôi nghe chuyện từng người.\"",
      "result": "\"Tôi nợ cậu,\" Kaizo nói, rồi nhập bưu thiếp về bán ở quầy trên phà."
     },
     "B": {
      "text": "\"Mười yên một tấm. Tem tôi bao.\"",
      "result": "Các cụ trên đảo xếp hàng, bưu thiếp bán hết tấm này tới tấm khác."
     },
     "C": {
      "text": "\"Có bưu thiếp này, thư mai là tới đất liền!\"",
      "result": "\"Nói to đấy — phà một tuần chạy hai chuyến,\" Kaizo cười."
     }
    }
   },
   "NR3": {
    "title": "Khúc hát tiễn biệt của đảo",
    "product": {
     "name": "Tù và ốc biển",
     "blurb": "Thổi trong các lễ hội trên đảo"
    },
    "dialogue": "Ai sang đảo hai lần đều được tiễn bằng khúc hát chia tay. Trước khi đi, cháu cũng nói đôi lời nhé.",
    "choices": {
     "A": {
      "text": "\"Thổi tù và là chém gió được tha thứ! ...Chỉ hôm nay thôi nhé.\"",
      "result": "Bà cười đau cả bụng, cả đảo thổi tù và tiễn anh."
     },
     "B": {
      "text": "\"Cháu sẽ không bao giờ quên những ngày trên đảo này.\"",
      "result": "Trong khúc hát tiễn biệt của dân đảo, Makoto cúi đầu thật sâu từ trên phà."
     },
     "C": {
      "text": "\"Tiếng tù và này vang tới tận cuối đất liền!\"",
      "result": "Cả đảo dốc sức thổi, ủy ban thị trấn trên đất liền gọi điện hỏi có chuyện gì."
     }
    }
   }
  }
 }
};
})(typeof globalThis !== "undefined" ? globalThis : window);
