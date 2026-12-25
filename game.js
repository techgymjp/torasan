/*
 * 画面制御（DOM・保存・演出）
 * ゲームの計算はすべて logic.js に任せ、ここでは表示と入力だけを扱う。
 * データの文章は textContent で表示し、HTML として解釈しない。
 */
(function () {
  "use strict";

  const D = window.TankaData;
  const L = window.TankaLogic;
  const Portrait = window.TankaPortrait;
  const Sound = window.TankaAudio;
  const Ads = window.TankaAds;
  const I18n = window.TankaI18n;
  const t = I18n.t;

  // Android アプリ（Capacitor）で動いているか
  const NATIVE = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  const plugin = function (name) {
    return NATIVE && window.Capacitor.Plugins ? window.Capacitor.Plugins[name] || null : null;
  };

  const RECORDS_KEY = "tankabai.records.v1";
  const PREFS_KEY = "tankabai.prefs.v1";
  const RECENT_KEY = "tankabai.recent.v1";
  const REGULARS_KEY = "tankabai.regulars.v1";
  const STOCK_KEY = "tankabai.stock.v1";
  const JOURNEY_KEY = "tankabai.journey.v1"; // 旅の途中経過（町を終えるたびに保存し、続きから再開できる）
  const RECENT_MAX = 10; // 最近のプレイで出たイベントを、これだけ覚えて出にくくする
  const FX_DURATION = 1200;
  const SHARE_URL = "https://techgymjp.github.io/torasan/"; // Web 版（GitHub Pages）
  const SHARE_TAG = "techgym";                              // どの言語の共有文にも付けるハッシュタグ

  const $ = function (id) { return document.getElementById(id); };

  let state = L.createInitialState();
  let fxTimer = null;
  let storageOk = true;
  let mode = "day";         // "day"（1日の商売）/ "journey"（10 の町を順に回る旅）
  let journey = null;       // { results: [{ town, revenue, humanity, ending, warp }], carry, pick: 商売する町, unlocked: 広告で鍵を開けた町, unlockUsed }
  let beforeChoice = null;  // 口上を選ぶ直前の状態（リワード広告で言い直すため）
  let redoUsed = false;     // 言い直しは 1 プレイ 1 回まで

  // ---------- 保存（失敗してもゲームは続行） ----------

  function readJson(key) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      storageOk = false;
      return {};
    }
  }

  function writeJson(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      storageOk = false;
      return false;
    }
  }

  function loadRecords() {
    const r = readJson(RECORDS_KEY) || {};
    const known = D.endings.map(function (e) { return e.id; });
    return {
      bestRevenue: Number.isFinite(r.bestRevenue) ? r.bestRevenue : 0,
      endings: Array.isArray(r.endings) ? r.endings.filter(function (id) { return known.indexOf(id) !== -1; }) : [],
      playCount: Number.isFinite(r.playCount) ? r.playCount : 0,
      lastEnding: known.indexOf(r.lastEnding) !== -1 ? r.lastEnding : null,
      lastTitle: typeof r.lastTitle === "string" ? r.lastTitle : null,
      journeyBest: Number.isFinite(r.journeyBest) ? r.journeyBest : 0,
      lastJourneyEnding: D.journeyEndings.some(function (e) { return e.id === r.lastJourneyEnding; }) ? r.lastJourneyEnding : null,
      journeyEndings: Array.isArray(r.journeyEndings)
        ? r.journeyEndings.filter(function (id) { return D.journeyEndings.some(function (e) { return e.id === id; }); })
        : [],
      // 旅で商売したことのある町（全町制覇をめざす）と、町ごとの最高売上
      towns: Array.isArray(r.towns) ? r.towns.filter(function (id) { return D.towns.some(function (x) { return x.id === id; }); }) : [],
      townBest: r.townBest && typeof r.townBest === "object" ? r.townBest : {},
      // いまいる町：旅で最後に商売した町。「商売を始める」はこの町で開く
      currentTown: D.towns.some(function (x) { return x.id === r.currentTown; }) ? r.currentTown : D.journeyStart,
      lastEndingTown: D.towns.some(function (x) { return x.id === r.lastEndingTown; }) ? r.lastEndingTown : null
    };
  }

  function saveRecords(changes) {
    writeJson(RECORDS_KEY, Object.assign(loadRecords(), changes));
  }

  // ---------- 常連帳（相性◎・×が出た口上を覚えておく） ----------

  function loadRegulars() {
    const r = readJson(REGULARS_KEY) || {};
    const out = {};
    Object.keys(D.characters).forEach(function (id) {
      const e = r[id] || {};
      const ok = function (list) { return Array.isArray(list) ? list.filter(function (x) { return L.CHOICE_TYPES[x]; }) : []; };
      out[id] = { likes: ok(e.likes), dislikes: ok(e.dislikes) };
    });
    return out;
  }

  function rememberAffinity(charId, type, affinity) {
    if (affinity !== "like" && affinity !== "dislike") return false;
    const book = loadRegulars();
    const list = book[charId][affinity === "like" ? "likes" : "dislikes"];
    if (list.indexOf(type) !== -1) return false;
    list.push(type);
    writeJson(REGULARS_KEY, book);
    return true;
  }

  function typeList(types) {
    return types.map(function (x) { return t("type." + x); }).join(t("sep.list"));
  }

  function knownParts(charId) {
    const k = loadRegulars()[charId];
    const colon = t("sep.colon");
    const parts = [];
    if (k.likes.length) parts.push(t("records.likes") + colon + typeList(k.likes));
    if (k.dislikes.length) parts.push(t("records.dislikes") + colon + typeList(k.dislikes));
    return parts.join(t("sep.slash"));
  }

  function knownLine(charId) {
    const list = knownParts(charId);
    return list ? t("play.known", { list: list }) : "";
  }

  function loadRecent() {
    const r = readJson(RECENT_KEY) || {};
    return Array.isArray(r.events) ? r.events.filter(function (id) { return typeof id === "string"; }) : [];
  }

  function saveRecent(used) {
    const merged = used.concat(loadRecent().filter(function (id) { return used.indexOf(id) === -1; }));
    writeJson(RECENT_KEY, { events: merged.slice(0, RECENT_MAX) });
  }

  function loadPrefs() {
    const p = readJson(PREFS_KEY) || {};
    return {
      reduceMotion: p.reduceMotion === true,
      music: p.music !== false,
      sfx: p.sfx !== false
    };
  }

  function savePrefs() {
    writeJson(PREFS_KEY, {
      reduceMotion: $("opt-reduce-motion").checked,
      music: $("opt-music").checked,
      sfx: $("opt-sfx").checked
    });
  }

  // ---------- 共通 ----------

  function formatNumber(n) {
    return n.toLocaleString("en-US") /* 桁区切りはどの言語でも 1,234 */;
  }

  function money(n) {
    return t("money", { n: formatNumber(n) });
  }

  function sign(n) {
    return n > 0 ? "+" : n < 0 ? "−" : "±";
  }

  function actName(turn) {
    return turn >= 1 ? t("act." + turn) : "";
  }

  // ---------- 表示言語に合わせた人物・イベント・結末の文章 ----------

  function charText(id) {
    const c = D.characters[id];
    const en = I18n.data("characters", id);
    return {
      name: en.name || c.name,
      role: en.role || c.role,
      trait: en.trait || c.trait,
      hint: en.hint || c.hint || en.trait || c.trait,
      reactions: Object.assign({}, c.reactions, en.reactions)
    };
  }

  function eventText(event) {
    const en = I18n.data("events", event.id);
    const choices = en.choices || {};
    return {
      title: en.title || event.title,
      dialogue: en.dialogue || event.dialogue,
      echo: event.echo ? en.echo || event.echo.text : "",
      product: event.product ? Object.assign({}, event.product, en.product) : null,
      choices: event.choices.map(function (c) { return Object.assign({}, c, choices[c.id]); })
    };
  }

  function townText(id) {
    const tw = D.towns.find(function (x) { return x.id === id; });
    const en = I18n.data("towns", id);
    return { name: en.name || tw.name, blurb: en.blurb || tw.blurb };
  }

  function journeyEndingText(ending) {
    const en = I18n.data("journeyEndings", ending.id);
    return { name: en.name || ending.name, title: en.title || ending.title, text: en.text || ending.text };
  }

  function goodText(id) {
    const g = D.goods.find(function (x) { return x.id === id; });
    const en = I18n.data("goods", id);
    return { icon: g.icon, cost: g.cost, name: en.name || g.name, blurb: en.blurb || g.blurb };
  }

  // town を渡すと、その町に合わせた言い回し（D.townEndings）を使う
  function endingText(ending, town) {
    const local = (town && D.townEndings[town] && D.townEndings[town][ending.id]) || {};
    const en = Object.assign({}, I18n.data("endings", ending.id), (I18n.data("townEndings", town) || {})[ending.id]);
    return {
      name: en.name || local.name || ending.name,
      title: en.title || local.title || ending.title,
      text: en.text || local.text || ending.text
    };
  }

  function showScreen(name) {
    ["title", "map", "stock", "play", "result"].forEach(function (s) {
      $("screen-" + s).hidden = s !== name;
    });
    // バナー広告はすべての画面の下に出しっぱなしにする（商売中も）
    Ads.setBanner(true);
    window.scrollTo(0, 0);
  }

  function setReduceMotion(on) {
    document.body.classList.toggle("reduce-motion", on);
  }

  function announce(text) {
    $("live").textContent = text;
  }

  // ---------- HUD ----------

  function renderHud() {
    $("turn-label").textContent = actName(state.turn);
    $("stat-revenue").textContent = money(state.revenue);
    $("stat-customers").textContent = t("people", { n: state.customers });
    ["laughter", "humanity", "trouble"].forEach(function (k) {
      $("stat-" + k).textContent = state[k];
      $("fill-" + k).style.width = state[k] + "%";
      $("meter-" + k).setAttribute("aria-valuenow", state[k]);
    });
    $("hud-town").textContent = mode === "journey"
      ? (isDetour(state.town)
        ? t("journey.hudDetour", { town: townText(state.town).name })
        : t("journey.hud", { n: journeyRoute().length + 1, total: D.journeyLength, town: townText(state.town).name }))
      : townText(state.town).name;
    $("hud-goods").textContent = (state.goods || []).map(function (id) {
      const g = goodText(id);
      return g.icon + " " + g.name;
    }).join(t("sep.space"));
    const m = state.momentum || 0;
    const max = L.MOMENTUM.max;
    $("momentum-pips").textContent = "●".repeat(m) + "○".repeat(max - m);
    $("momentum").classList.toggle("momentum--full", m >= max);
    $("momentum").setAttribute("aria-label", t("hud.momentumAria", { n: m }));
    $("momentum-note").textContent = m >= max ? t("hud.momentumFull") : "";
    document.body.classList.toggle("is-danger", state.trouble >= 70);
    Sound.setTension(state.trouble >= 70);
  }

  // ---------- 商売画面 ----------

  function renderEvent() {
    playFx("", null); // 前の幕のスタンプが残らないように消す
    const event = L.getCurrentEvent(state);
    const character = D.characters[event.character];
    const text = eventText(event);
    const who = charText(event.character);

    $("event-id").textContent = event.requiresTies ? t("play.followUpTag") : event.id;
    $("event-id").classList.toggle("stage__id--tie", !!event.requiresTies);
    $("event-title").textContent = text.title;
    $("char-name").textContent = who.name;
    $("char-role").textContent = who.role;
    const known = knownLine(event.character);
    $("char-trait").textContent = t("play.trait", { t: who.hint }) + (known ? t("sep.space") + known : "");
    const book = loadRegulars()[event.character];
    $("dialogue").textContent = text.dialogue;

    const product = $("product");
    if (text.product) {
      product.hidden = false;
      $("product-icon").textContent = text.product.icon;
      $("product-name").textContent = text.product.name;
      $("product-blurb").textContent = text.product.blurb;
    } else {
      product.hidden = true;
    }

    Portrait.render($("portrait"), character, "normal");

    const box = $("choices");
    box.textContent = "";
    text.choices.forEach(function (choice, i) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice";
      btn.dataset.choiceId = choice.id;

      const key = document.createElement("span");
      key.className = "choice__key";
      key.textContent = String(i + 1);

      const tag = document.createElement("span");
      tag.className = "type type--" + choice.type;
      tag.textContent = t("type." + choice.type);

      const line = document.createElement("span");
      line.className = "choice__text";
      line.textContent = choice.text;

      btn.append(key, tag);
      // 常連帳で分かっている好み・苦手を印で示す
      const mark = book.likes.indexOf(choice.type) !== -1 ? "like" : book.dislikes.indexOf(choice.type) !== -1 ? "dislike" : null;
      if (mark) {
        const badge = document.createElement("span");
        badge.className = "known known--" + mark;
        badge.textContent = t(mark === "like" ? "choice.knownLike" : "choice.knownDislike");
        btn.append(badge);
      }
      btn.append(line);
      btn.addEventListener("click", function () { choose(choice.id); });
      box.appendChild(btn);
    });

    box.hidden = false;
    $("reaction").hidden = true;
    renderHud();
    $("stage").classList.remove("stage--enter");
    void $("stage").offsetWidth; // 紙芝居の差し替え演出を再生し直す
    $("stage").classList.add("stage--enter");
  }

  function choose(choiceId) {
    const result = L.applyChoice(state, choiceId);
    if (!result) return;
    beforeChoice = state;
    state = result.state;
    showReaction(result.outcome);
  }

  function deltaItem(label, value, shown, goodWhenUp) {
    const li = document.createElement("li");
    const cls = value === 0 ? "flat" : (value > 0) === goodWhenUp ? "up" : "down";
    li.className = "delta delta--" + cls;
    li.textContent = label + " " + sign(value) + shown;
    return li;
  }

  function showReaction(outcome) {
    const event = L.getEvent(outcome.eventId);
    const character = D.characters[event.character];
    const who = charText(event.character);
    const choice = eventText(event).choices.find(function (c) { return c.id === outcome.choiceId; });
    const voice = outcome.affinity === "neutral" ? "" : who.reactions[outcome.affinity];
    const stampText = outcome.stamp ? t("stamp." + outcome.stamp.id) : "";
    Portrait.render($("portrait"), character, outcome.expression);

    $("choices").hidden = true;

    $("reaction-stamp").textContent = stampText;
    $("reaction-stamp").className = "reaction__stamp" + (outcome.stamp ? " reaction__stamp--" + outcome.stamp.kind : "");
    $("reaction-text").textContent = choice.result;
    $("reaction-voice").textContent = voice ? t("play.voice", { name: who.name, text: voice }) : "";

    const notes = [];
    if (outcome.echoTie) notes.push(t("play.echo", { text: eventText(event).echo }));
    if (outcome.newTies.length) notes.push(t("play.tie"));
    if (outcome.goodsUsed.length) {
      notes.push(t("play.goods", { names: outcome.goodsUsed.map(function (id) { return goodText(id).name; }).join(t("sep.list")) }));
    }
    if (outcome.busted) notes.push(t("play.bust"));
    else if (outcome.cashOut > 0) notes.push(t("play.cashOut", { amount: money(outcome.cashOut) }));
    else {
      if (outcome.momentumBonus > 0) notes.push(t("play.momentumBonus", { amount: money(outcome.momentumBonus) }));
      if (outcome.momentumAfter > outcome.momentumBefore) notes.push(t("play.momentumUp", { n: outcome.momentumAfter }));
      else if (outcome.momentumBefore > 0 && outcome.momentumAfter === 0) notes.push(t("play.momentumLost"));
    }
    if (rememberAffinity(event.character, outcome.choiceType, outcome.affinity)) notes.push(t("play.learned", { name: who.name }));
    if (outcome.affinity === "like") notes.push(t("play.like", { name: who.name }));
    if (outcome.affinity === "dislike") notes.push(t("play.dislike", { name: who.name }));
    if (outcome.overheated) notes.push(t("play.overheat"));
    $("reaction-note").textContent = notes.join(t("sep.space"));

    const d = outcome.deltas;
    const list = $("reaction-deltas");
    list.textContent = "";
    list.append(
      deltaItem(t("stat.revenue"), d.revenue, money(Math.abs(d.revenue)), true),
      deltaItem(t("stat.laughter"), d.laughter, Math.abs(d.laughter), true),
      deltaItem(t("stat.humanity"), d.humanity, Math.abs(d.humanity), true),
      deltaItem(t("stat.trouble"), d.trouble, Math.abs(d.trouble), false)
    );
    if (d.customers > 0) {
      const li = document.createElement("li");
      li.className = "delta delta--up";
      li.textContent = t("play.customers", { n: d.customers });
      list.appendChild(li);
    }

    $("btn-next").textContent = t(outcome.isLastTurn ? "play.result" : "play.next");
    setupRedo(outcome);
    $("reaction").hidden = false;
    renderHud();
    playFx(stampText, outcome.stamp);
    if (outcome.stamp) Sound.sfx.stamp(outcome.stamp.kind);
    else Sound.sfx.select();
    if (d.revenue > 0) Sound.sfx.coin();
    announce((stampText ? stampText + " " : "") + choice.result);
    $("btn-next").focus({ preventScroll: true });
    $("reaction").scrollIntoView({ block: "nearest", behavior: document.body.classList.contains("reduce-motion") ? "auto" : "smooth" });
  }

  function playFx(text, stamp) {
    const fx = $("fx");
    const stage = $("stage");
    clearTimeout(fxTimer);
    fx.className = "fx";
    stage.classList.remove("shake");
    if (!stamp) return;
    void fx.offsetWidth;
    $("fx-stamp").textContent = text;
    fx.classList.add("fx--on", "fx--" + stamp.kind);
    if (stamp.kind === "bad") stage.classList.add("shake");
    fxTimer = setTimeout(function () {
      fx.className = "fx";
      stage.classList.remove("shake");
    }, FX_DURATION);
  }

  function next() {
    const advanced = L.advance(state);
    if (!advanced) return;
    state = advanced;
    if (state.status === "result") {
      finish();
    } else {
      Sound.sfx.next();
      renderEvent();
      $("event-title").focus({ preventScroll: true });
      announce(actName(state.turn) + " " + eventText(L.getCurrentEvent(state)).title);
    }
  }

  // ---------- 結果画面 ----------

  function finish() {
    const ending = D.endings.find(function (e) { return e.id === state.ending; });
    const records = loadRecords();
    const isNew = records.endings.indexOf(ending.id) === -1;
    const isBest = state.revenue > records.bestRevenue;

    saveRecent(state.usedEvents);
    if (mode === "journey") {
      finishTown();
      return;
    }
    saveRecords({
      bestRevenue: Math.max(records.bestRevenue, state.revenue),
      endings: isNew ? records.endings.concat(ending.id) : records.endings,
      playCount: records.playCount + 1,
      lastEnding: ending.id,
      lastEndingTown: state.town,
      lastJourneyEnding: null,
      lastTitle: ending.title
    });

    const text = endingText(ending, state.town);
    showEnding(t("result.ending", { name: text.name }), text.text, text.title);
    $("badge-new").hidden = !isNew;
    $("badge-best").hidden = !(isBest && state.revenue > 0);
    setupShare(t("share.text", { name: text.name, title: text.title, revenue: money(state.revenue) }));
    setResultButtons(false);
    fillResult();
    $("journey-log").hidden = true;
    closeResult(ending.id === "chaos");
  }

  function showEnding(name, text, title) {
    $("ending-name").textContent = name;
    $("ending-text").textContent = text;
    $("ending-title").textContent = title || "";
    $("ending-honor").hidden = !title;
  }

  // 旅の途中なら「次の町へ」、それ以外は「もう一度」
  function setResultButtons(midJourney) {
    $("btn-next-town").hidden = !midJourney;
    $("btn-retry").hidden = midJourney;
    $("btn-retry").textContent = t(mode === "journey" ? "journey.again" : "result.retry");
    document.querySelector(".share").hidden = midJourney;
  }

  // 旅：町ごとの結果。最後の町なら旅全体の結末
  function finishTown() {
    const town = state.town;
    // 鍵を開けて順番より先に行った町（寄り道）なら、商売のあとは元の町に戻る。その町は順番が来たらもう一度遊ぶ
    const warp = isDetour(town);
    if (warp) journey.unlocked = null;
    journey.results.push({ town: town, revenue: state.revenue, humanity: state.humanity, ending: state.ending, warp: warp });
    const route = journeyRoute();
    const home = route.length ? route[route.length - 1] : null;
    journey.carry = L.carryOver(state);
    journey.pick = null;
    const last = route.length >= D.journeyLength;
    // 町めぐり：商売した町と、町ごとの最高売上を記録する
    const before = loadRecords();
    const townBest = Object.assign({}, before.townBest);
    townBest[town] = Math.max(Number(townBest[town]) || 0, state.revenue);
    const towns = before.towns.indexOf(town) === -1 ? before.towns.concat(town) : before.towns;
    const change = { towns: towns, townBest: townBest };
    if (home) change.currentTown = home;
    saveRecords(change);
    if (last) clearJourney();
    else saveJourney();
    const log = $("journey-log");
    log.textContent = "";
    let n = 0;
    journey.results.forEach(function (r) {
      const li = document.createElement("li");
      const vars = { n: r.warp ? "" : ++n, town: townText(r.town).name, revenue: money(r.revenue), humanity: r.humanity };
      li.textContent = t(r.warp ? "journey.logDetour" : "journey.logLine", vars);
      log.appendChild(li);
    });
    // 旅の結末と合計は、順番どおりに回った町で決める（寄り道は含めない）
    const counted = journey.results.filter(function (r) { return !r.warp; });
    const summary = L.summarizeJourney(counted);
    if (counted.length > 1) {
      const li = document.createElement("li");
      li.className = "journey-log__total";
      li.textContent = t("journey.total", { revenue: money(summary.revenue) });
      log.appendChild(li);
    }
    log.hidden = false;

    if (!last) {
      showEnding(
        t("journey.townDone", { town: townText(town).name }),
        warp
          ? t("journey.townTextBack", { humanity: journey.carry.humanity, town: townText(home || D.journeyStart).name })
          : t("journey.townText", { humanity: journey.carry.humanity }),
        ""
      );
      $("badge-new").hidden = true;
      $("badge-best").hidden = true;
      setResultButtons(true);
      fillResult();
      closeResult(state.ending === "chaos");
      return;
    }

    const ending = L.judgeJourney(counted);
    const records = loadRecords();
    const isNew = records.journeyEndings.indexOf(ending.id) === -1;
    const isBest = summary.revenue > records.journeyBest;
    saveRecords({
      journeyBest: Math.max(records.journeyBest, summary.revenue),
      journeyEndings: isNew ? records.journeyEndings.concat(ending.id) : records.journeyEndings,
      playCount: records.playCount + 1,
      lastTitle: ending.title,
      lastEnding: null,
      lastJourneyEnding: ending.id
    });
    const text = journeyEndingText(ending);
    showEnding(t("journey.ending", { name: text.name }), text.text, text.title);
    $("badge-new").hidden = !isNew;
    // 自己ベストは旅の合計の行に付ける（売上の欄はこの町だけの売上なので）
    $("badge-best").hidden = true;
    const totalLine = log.querySelector(".journey-log__total");
    if (totalLine && isBest && summary.revenue > 0) totalLine.textContent += " " + t("journey.best");
    setupShare(t("share.journeyText", { name: text.name, title: text.title, revenue: money(summary.revenue) }));
    setResultButtons(false);
    fillResult();
    closeResult(ending.id === "j_chaos");
  }

  function fillResult() {
    $("res-revenue").textContent = money(state.revenue);
    $("res-customers").textContent = t("people", { n: state.customers });
    $("res-laughter").textContent = state.laughter;
    $("res-humanity").textContent = state.humanity;
    $("res-trouble").textContent = state.trouble;
    $("res-cost").textContent = money(L.stockCost(state.goods));

    const list = $("history");
    list.textContent = "";
    state.history.forEach(function (h) {
      const li = document.createElement("li");
      const head = document.createElement("strong");
      const ev = eventText(L.getEvent(h.eventId));
      head.textContent = t("result.logHead", { act: actName(h.turn), title: ev.title });
      const tag = document.createElement("span");
      tag.className = "type type--" + h.choiceType;
      tag.textContent = t("type." + h.choiceType);
      const line = document.createElement("span");
      line.className = "log__text";
      line.textContent = ev.choices.find(function (c) { return c.id === h.choiceId; }).text;
      li.append(head, tag, line);
      list.appendChild(li);
    });
  }

  function closeResult(bad) {
    document.body.classList.remove("is-danger");
    Sound.setTension(false);
    Sound.setMusic("ending");
    Sound.sfx.curtain(bad);
    showScreen("result");
    $("ending-name").focus({ preventScroll: true });
  }

  // ---------- シェア ----------

  let shareData = null;

  // ゲームのハッシュタグと #techgym（同じものは 1 回だけ）
  function shareTags() {
    const tags = [t("share.hashtag"), SHARE_TAG].filter(function (x) { return x; });
    return tags.filter(function (x, i) { return tags.indexOf(x) === i; });
  }

  function setupShare(text) {
    const enc = encodeURIComponent;
    const tags = shareTags();
    // X は hashtags パラメーターで付ける。LINE と端末の共有メニューは、本文の末尾に付ける
    const tagged = text + " " + tags.map(function (x) { return "#" + x; }).join(" ");
    $("share-x").href = "https://twitter.com/intent/tweet?text=" + enc(text) +
      "&url=" + enc(SHARE_URL) + "&hashtags=" + enc(tags.join(","));
    $("share-facebook").href = "https://www.facebook.com/sharer/sharer.php?u=" + enc(SHARE_URL);
    $("share-line").href = "https://social-plugins.line.me/lineit/share?url=" + enc(SHARE_URL) +
      "&text=" + enc(tagged);
    $("share-native").hidden = !plugin("Share") && typeof navigator.share !== "function";
    $("share-status").textContent = "";
    shareData = { title: t("share.title"), text: tagged, url: SHARE_URL };
  }

  function shareNative() {
    if (!shareData) return;
    // アプリでは Android の共有メニューを出す
    const nativeShare = plugin("Share");
    if (nativeShare) {
      nativeShare.share(Object.assign({ dialogTitle: t("share.dialog") }, shareData)).catch(function () { /* キャンセル */ });
      return;
    }
    if (typeof navigator.share !== "function") return;
    navigator.share(shareData).catch(function () { /* キャンセル時は何もしない */ });
  }

  function copyShareUrl() {
    const done = function (ok) {
      $("share-status").textContent = ok ? t("share.copied") : t("share.copyFail", { url: SHARE_URL });
    };
    const fallback = function () {
      const area = document.createElement("textarea");
      area.value = SHARE_URL;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(area);
      done(ok);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(SHARE_URL).then(function () { done(true); }, fallback);
    } else {
      fallback();
    }
  }

  // ---------- 広告（Android アプリのみ） ----------

  // 「大失敗！」などが出た直後だけ、言い直しのボタンを出す（1 プレイ 1 回）
  function setupRedo(outcome) {
    const btn = $("btn-redo");
    btn.hidden = !(Ads.available && !redoUsed && outcome.stamp && outcome.stamp.kind === "bad");
    btn.disabled = false;
    btn.textContent = t("redo.button");
    $("redo-note").textContent = "";
  }

  // リワード広告を最後まで見たら、いまの幕の口上を選び直せる
  async function redo() {
    const btn = $("btn-redo");
    if (btn.disabled || !beforeChoice || redoUsed) return;
    btn.disabled = true;
    btn.textContent = t("redo.loading");
    const result = await Ads.showRewarded();
    if (state.status !== "playing" || state.phase !== "reacting") return;
    if (result !== "rewarded") {
      btn.disabled = false;
      btn.textContent = t("redo.button");
      $("redo-note").textContent = t(result === "unavailable" ? "redo.unavailable" : "redo.skipped");
      return;
    }
    redoUsed = true;
    state = beforeChoice;
    beforeChoice = null;
    renderEvent();
    announce(t("redo.done"));
    $("event-title").focus({ preventScroll: true });
  }

  // ---------- 仕入れ ----------

  let stockPick = L.validStock((readJson(STOCK_KEY) || {}).goods || ["candy", "opener", "whistle"]);

  function renderStock() {
    const spent = L.stockCost(stockPick);
    $("stock-budget").textContent = t("stock.budget", {
      left: money(D.stockBudget - spent), budget: money(D.stockBudget), n: stockPick.length, max: D.stockMax
    });
    const list = $("stock-list");
    list.textContent = "";
    D.goods.forEach(function (g) {
      const picked = stockPick.indexOf(g.id) !== -1;
      const fits = picked || (stockPick.length < D.stockMax && spent + g.cost <= D.stockBudget);
      const text = goodText(g.id);
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "good" + (picked ? " good--on" : "");
      btn.setAttribute("aria-pressed", String(picked));
      btn.disabled = !fits;
      const icon = document.createElement("span");
      icon.className = "good__icon";
      icon.textContent = text.icon;
      const name = document.createElement("strong");
      name.className = "good__name";
      name.textContent = text.name;
      const cost = document.createElement("span");
      cost.className = "good__cost";
      cost.textContent = money(g.cost);
      const blurb = document.createElement("span");
      blurb.className = "good__blurb";
      blurb.textContent = text.blurb;
      btn.append(icon, name, cost, blurb);
      btn.addEventListener("click", function () {
        stockPick = picked ? stockPick.filter(function (id) { return id !== g.id; }) : L.validStock(stockPick.concat(g.id));
        writeJson(STOCK_KEY, { goods: stockPick });
        renderStock();
      });
      li.appendChild(btn);
      list.appendChild(li);
    });
    $("btn-open").disabled = stockPick.length === 0;
  }

  function goStock() {
    Sound.unlock();
    const id = mode === "journey" ? journey.pick : loadRecords().currentTown;
    const town = D.towns.find(function (x) { return x.id === id; });
    $("stock-heading").textContent = mode === "journey"
      ? (isDetour(town.id)
        ? t("journey.stockHeadingDetour", { town: townText(town.id).name })
        : t("journey.stockHeading", { n: journeyRoute().length + 1, town: townText(town.id).name }))
      : t("stock.headingTown", { town: townText(town.id).name });
    $("btn-stock-back").textContent = t(mode === "journey" ? "map.back" : "result.toTitle");
    $("stock-town").textContent = townText(town.id).blurb;
    renderStock();
    showScreen("stock");
    $("stock-heading").focus({ preventScroll: true });
  }

  function townCard(town, status, cls) {
    const text = townText(town.id);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "good town-card" + (cls ? " " + cls : "");
    const icon = document.createElement("span");
    icon.className = "good__icon";
    icon.textContent = town.icon;
    const name = document.createElement("strong");
    name.className = "good__name";
    name.textContent = text.name;
    const blurb = document.createElement("span");
    blurb.className = "good__blurb";
    blurb.textContent = text.blurb;
    const line = document.createElement("span");
    line.className = "good__cost";
    line.textContent = status;
    btn.append(icon, name, blurb, line);
    return btn;
  }

  // 旅の町一覧：済んだ町・次の町・鍵のかかった町を順番に並べる。
  // 町は順番に回る。まだ順番が来ていない町は、リワード広告で旅に 1 回だけ鍵を開けて先に行ける
  function showMap() {
    mode = "journey";
    journey.pick = null;
    $("map-note").textContent = "";
    const route = journeyRoute();
    const open = L.openTowns(route);
    if (journey.unlocked && route.indexOf(journey.unlocked) === -1 && open.indexOf(journey.unlocked) === -1) open.push(journey.unlocked);
    $("map-step").textContent = open.length
      ? t("map.step", { town: townText(open[0]).name })
      : "";
    $("map-progress").textContent = t("map.progress", { n: route.length, total: D.journeyLength });
    const list = $("map-list");
    list.textContent = "";
    D.towns.forEach(function (town, i) {
      const done = journey.results.find(function (r) { return r.town === town.id && !r.warp; });
      const detour = journey.results.find(function (r) { return r.town === town.id && r.warp; });
      const canGo = open.indexOf(town.id) !== -1;
      const status = done ? t("map.done", { revenue: money(done.revenue) })
        : canGo ? t("map.go")
        : detour ? t("map.detourDone", { revenue: money(detour.revenue) })
        : t("map.locked");
      const btn = townCard(town, status, done ? "town-card--done" : canGo ? "town-card--now" : "");
      btn.disabled = !canGo;
      const num = document.createElement("span");
      num.className = "town-card__num";
      num.textContent = t("map.num", { n: i + 1 });
      btn.querySelector(".good__name").prepend(num);
      if (canGo) {
        btn.addEventListener("click", function () {
          journey.pick = town.id;
          goStock();
        });
      }
      const li = document.createElement("li");
      li.appendChild(btn);
      if (!done && !detour && !canGo && !journey.unlockUsed && Ads.available) {
        const unlock = document.createElement("button");
        unlock.type = "button";
        unlock.className = "btn town-unlock";
        unlock.textContent = t("map.unlock");
        unlock.addEventListener("click", function () { unlockTown(town.id, unlock); });
        li.appendChild(unlock);
      }
      list.appendChild(li);
    });
    showScreen("map");
    $("map-heading").focus({ preventScroll: true });
  }

  // 順番どおりに回った町（寄り道を除く）
  function journeyRoute() {
    return journey.results.filter(function (r) { return !r.warp; }).map(function (r) { return r.town; });
  }

  // 順番が来ていない町で商売する（＝広告で鍵を開けた寄り道）か
  function isDetour(id) {
    return L.openTowns(journeyRoute())[0] !== id;
  }

  function saveJourney() {
    writeJson(JOURNEY_KEY, {
      results: journey.results, carry: journey.carry,
      unlocked: journey.unlocked, unlockUsed: journey.unlockUsed
    });
  }

  function clearJourney() {
    writeJson(JOURNEY_KEY, {});
  }

  // 保存された旅の続き（壊れていたり終わっていたりしたら null）
  function loadJourney() {
    const j = readJson(JOURNEY_KEY) || {};
    const ids = D.towns.map(function (x) { return x.id; });
    if (!Array.isArray(j.results) || j.results.length === 0) return null;
    const results = j.results.filter(function (r) { return r && ids.indexOf(r.town) !== -1 && Number.isFinite(r.revenue); });
    const counted = results.filter(function (r) { return !r.warp; }).length;
    if (results.length === 0 || counted >= D.journeyLength) return null;
    return {
      results: results,
      carry: j.carry && typeof j.carry === "object" ? j.carry : null,
      pick: null,
      unlocked: ids.indexOf(j.unlocked) !== -1 ? j.unlocked : null,
      unlockUsed: j.unlockUsed === true
    };
  }

  let unlockBusy = false;

  // リワード広告を最後まで見たら、その町の鍵を開ける（旅に 1 回）
  async function unlockTown(id, btn) {
    if (unlockBusy || journey.unlockUsed) return;
    unlockBusy = true;
    btn.disabled = true;
    btn.textContent = t("redo.loading");
    $("map-note").textContent = "";
    const result = await Ads.showRewarded();
    unlockBusy = false;
    if ($("screen-map").hidden || !journey) return;
    if (result !== "rewarded") {
      btn.disabled = false;
      btn.textContent = t("map.unlock");
      $("map-note").textContent = t(result === "unavailable" ? "redo.unavailable" : "map.unlockSkipped");
      return;
    }
    journey.unlockUsed = true;
    journey.unlocked = id;
    saveJourney();
    showMap();
    $("map-note").textContent = t("map.unlocked");
  }

  // 旅の途中経過は保存してあるので、タイトルに戻っても次は続きから
  function leaveMap() {
    toTitle();
  }

  // 旅に出る：途中の旅があれば続きから、なければ日和町商店街から
  function beginJourney() {
    mode = "journey";
    journey = loadJourney() || { results: [], carry: null, pick: null, unlocked: null, unlockUsed: false };
    showMap();
  }

  let startBusy = false;

  // 開店（「商売を始める」「もう一度商売する」→仕入れ→開店）のたびに、全画面広告を出してから始める
  // （読み込めていないときは待たずにそのまま始める）
  async function startWithAd() {
    if (startBusy) return;
    if (Ads.available) {
      startBusy = true;
      await Ads.showInterstitial();
      startBusy = false;
    }
    start();
  }

  // ---------- 開始・記録 ----------

  function start() {
    Sound.unlock();
    Sound.setMusic("street");
    Sound.sfx.start();
    const options = { goods: stockPick };
    if (mode === "journey") {
      options.town = journey.pick;
      if (journey.carry) Object.assign(options, journey.carry);
      // 寄り道は 3 幕。寄り道した町に順番どおりに戻ってきたら、再訪の場面が出る
      if (isDetour(journey.pick)) options.maxTurns = L.DETOUR_TURNS;
      else if (journey.results.some(function (r) { return r.warp && r.town === journey.pick; })) options.revisit = true;
    } else {
      options.town = loadRecords().currentTown; // 1日の商売は、いまいる町で
    }
    state = L.startGame(undefined, loadRecent(), options);
    beforeChoice = null;
    redoUsed = false;
    showScreen("play");
    renderEvent();
    $("event-title").focus({ preventScroll: true });
  }

  function toTitle() {
    state = L.createInitialState();
    document.body.classList.remove("is-danger");
    Sound.setTension(false);
    Sound.setMusic("street");
    showScreen("title");
    syncKicker();
    $("title-heading").focus({ preventScroll: true });
  }

  // タイトルの「〇〇の巻」は、いまいる町
  function syncKicker() {
    $("title-kicker").textContent = t("title.kicker", { town: townText(loadRecords().currentTown).name });
  }


  // 商売の途中でやめたとき・結果画面の「タイトルへ」でタイトルに戻るときは、全画面広告を経由する
  async function quitToTitle() {
    if (startBusy) return;
    if (Ads.available) {
      startBusy = true;
      await Ads.showInterstitial();
      startBusy = false;
    }
    toTitle();
  }

  function openRecords() {
    const r = loadRecords();
    const last = D.endings.find(function (e) { return e.id === r.lastEnding; });
    $("rec-plays").textContent = t("times", { n: r.playCount });
    $("rec-best").textContent = money(r.bestRevenue);
    const lastJourney = D.journeyEndings.find(function (e) { return e.id === r.lastJourneyEnding; });
    $("rec-title").textContent = last ? endingText(last, r.lastEndingTown).title
      : lastJourney ? journeyEndingText(lastJourney).title : r.lastTitle || "—";
    $("rec-count").textContent = t("records.count", { n: r.endings.length, total: D.endings.length });
    const list = $("rec-endings");
    list.textContent = "";
    D.endings.forEach(function (e, i) {
      const li = document.createElement("li");
      const seen = r.endings.indexOf(e.id) !== -1;
      li.className = "zukan__item" + (seen ? " zukan__item--seen" : "");
      const num = document.createElement("span");
      num.className = "zukan__num";
      num.textContent = I18n.ordinal(i);
      const text = endingText(e);
      const name = document.createElement("strong");
      name.textContent = seen ? text.name : t("records.unknown");
      const title = document.createElement("small");
      title.textContent = seen ? t("records.honor", { t: text.title }) : t("records.unseen");
      li.append(num, name, title);
      list.appendChild(li);
    });
    const regulars = $("rec-regulars");
    regulars.textContent = "";
    const book = loadRegulars();
    Object.keys(D.characters).forEach(function (id) {
      const k = book[id];
      if (!k.likes.length && !k.dislikes.length) return;
      const li = document.createElement("li");
      const name = document.createElement("strong");
      name.textContent = charText(id).name;
      const line = document.createElement("span");
      line.textContent = knownParts(id);
      li.append(name, line);
      regulars.appendChild(li);
    });
    $("rec-regulars-empty").hidden = regulars.children.length > 0;
    $("rec-journey-count").textContent = t("records.count", { n: r.journeyEndings.length, total: D.journeyEndings.length });
    $("rec-journey-best").textContent = t("records.journeyBest", { revenue: money(r.journeyBest) });
    const jl = $("rec-journeys");
    jl.textContent = "";
    D.journeyEndings.forEach(function (e, i) {
      const seen = r.journeyEndings.indexOf(e.id) !== -1;
      const text = journeyEndingText(e);
      const li = document.createElement("li");
      li.className = "zukan__item" + (seen ? " zukan__item--seen" : "");
      const num = document.createElement("span");
      num.className = "zukan__num";
      num.textContent = I18n.ordinal(i);
      const name = document.createElement("strong");
      name.textContent = seen ? text.name : t("records.unknown");
      const title = document.createElement("small");
      title.textContent = seen ? t("records.honor", { t: text.title }) : t("records.unseen");
      li.append(num, name, title);
      jl.appendChild(li);
    });
    $("rec-towns-count").textContent = t("records.count", { n: r.towns.length, total: D.towns.length });
    const tl = $("rec-towns");
    tl.textContent = "";
    D.towns.forEach(function (town) {
      const seen = r.towns.indexOf(town.id) !== -1;
      const li = document.createElement("li");
      li.className = "zukan__item" + (seen ? " zukan__item--seen" : "");
      const num = document.createElement("span");
      num.className = "zukan__num";
      num.textContent = town.icon;
      const name = document.createElement("strong");
      name.textContent = seen ? townText(town.id).name : t("records.unknown");
      const best = document.createElement("small");
      best.textContent = seen ? t("records.townBest", { revenue: money(Number(r.townBest[town.id]) || 0) }) : t("records.townUnseen");
      li.append(num, name, best);
      tl.appendChild(li);
    });
    $("rec-warning").hidden = storageOk;
    openDialog($("dlg-records"));
  }

  function openDialog(dlg) {
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
  }

  // ---------- 入力 ----------

  function onKey(e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (document.querySelector("dialog[open]")) return;
    if (state.status !== "playing") return;
    if (state.phase === "choosing" && /^[1-3]$/.test(e.key)) {
      const btn = $("choices").querySelectorAll(".choice")[Number(e.key) - 1];
      if (btn) {
        e.preventDefault();
        btn.click();
      }
    }
  }

  function syncMuteButton() {
    const on = $("opt-music").checked || $("opt-sfx").checked;
    const btn = $("btn-mute");
    btn.setAttribute("aria-pressed", String(!on));
    btn.textContent = on ? "🔊" : "🔇";
    btn.setAttribute("aria-label", t(on ? "mute.off" : "mute.on"));
    btn.title = t(on ? "mute.off" : "mute.on");
  }

  // Android アプリ向けの設定（Web 版では、ビルド番号とプライバシーポリシーの表示以外は何もしない）
  function setupApp() {
    document.body.classList.toggle("is-app", NATIVE);

    // どのビルドが入っているか分かるよう、アプリ版はタイトル画面にバージョンを出す
    if (window.APP_VERSION && window.APP_VERSION !== "dev") $("build-info").textContent = window.APP_VERSION;

    // EU など同意が必要な地域では、タイトル画面から広告の同意内容を変更できるようにする
    Ads.initDone.then(function () {
      if (Ads.privacyOptionsRequired) $("ad-privacy").hidden = false;
    });
    $("ad-privacy-link").addEventListener("click", function (e) {
      e.preventDefault();
      Ads.showPrivacyOptions();
    });

    // Android の戻るボタン：ダイアログを閉じる／商売中はタイトルへ戻る／タイトル・結果画面ではアプリを終了
    const App = plugin("App");
    if (App) {
      App.addListener("backButton", function () {
        if (Ads.showing) return;
        const dlg = document.querySelector("dialog[open]");
        if (dlg) {
          dlg.close();
        } else if (state.status === "playing") {
          if (window.confirm(t("play.quit"))) quitToTitle();
        } else if (!$("screen-stock").hidden) {
          if (mode === "day") toTitle();
          else showMap();
        } else if (!$("screen-map").hidden) {
          leaveMap();
        } else {
          App.exitApp();
        }
      });
    }
  }

  function init() {
    I18n.apply();
    const langSelect = $("lang-select");
    I18n.fillMenu(langSelect);
    langSelect.addEventListener("change", function () { I18n.setLang(langSelect.value); });
    I18n.onChange(syncMuteButton);
    I18n.onChange(syncKicker);
    syncKicker();

    const prefs = loadPrefs();
    const toggle = $("opt-reduce-motion");
    toggle.checked = prefs.reduceMotion;
    setReduceMotion(prefs.reduceMotion);
    toggle.addEventListener("change", function () {
      setReduceMotion(toggle.checked);
      savePrefs();
    });

    // 音（最初のクリック／キー入力で鳴らし始める）
    if (!Sound.supported) {
      $("sound-options").hidden = true;
      $("btn-mute").hidden = true;
    }
    $("opt-music").checked = prefs.music;
    $("opt-sfx").checked = prefs.sfx;
    Sound.setEnabled("music", prefs.music);
    Sound.setEnabled("sfx", prefs.sfx);
    Sound.setMusic("street");
    syncMuteButton();
    ["music", "sfx"].forEach(function (kind) {
      $("opt-" + kind).addEventListener("change", function () {
        Sound.unlock();
        Sound.setEnabled(kind, $("opt-" + kind).checked);
        syncMuteButton();
        savePrefs();
      });
    });
    $("btn-mute").addEventListener("click", function () {
      const on = !($("opt-music").checked || $("opt-sfx").checked);
      ["music", "sfx"].forEach(function (kind) {
        $("opt-" + kind).checked = on;
        Sound.setEnabled(kind, on);
      });
      Sound.unlock();
      syncMuteButton();
      savePrefs();
    });
    const firstGesture = function () {
      Sound.unlock();
      document.removeEventListener("pointerdown", firstGesture);
      document.removeEventListener("keydown", firstGesture);
    };
    document.addEventListener("pointerdown", firstGesture);
    document.addEventListener("keydown", firstGesture);

    $("btn-start").addEventListener("click", function () {
      mode = "day";
      journey = null;
      goStock();
    });
    $("btn-journey").addEventListener("click", beginJourney);
    $("btn-next-town").addEventListener("click", function () {
      if (!journey) return;
      showMap();
    });
    $("btn-open").addEventListener("click", startWithAd);
    $("btn-stock-back").addEventListener("click", function () {
      if (mode === "day") toTitle();
      else showMap();
    });
    $("btn-map-back").addEventListener("click", leaveMap);
    $("btn-howto").addEventListener("click", function () { openDialog($("dlg-howto")); });
    // 遊び方・記録を閉じてタイトル画面に戻るときも全画面広告を出す（閉じるボタン・Esc・戻るボタンのどれでも）
    ["dlg-howto", "dlg-records"].forEach(function (id) {
      $(id).addEventListener("close", function () {
        if (Ads.available) Ads.showInterstitial();
      });
    });
    $("btn-records").addEventListener("click", openRecords);
    $("btn-next").addEventListener("click", next);
    $("btn-retry").addEventListener("click", function () {
      if (mode === "journey") beginJourney();
      else goStock();
    });
    $("btn-redo").addEventListener("click", redo);
    $("btn-to-title").addEventListener("click", quitToTitle);
    $("share-native").addEventListener("click", shareNative);
    $("share-copy").addEventListener("click", copyShareUrl);
    document.addEventListener("keydown", onKey);
    setupApp();

    showScreen("title");
  }

  init();
})();
