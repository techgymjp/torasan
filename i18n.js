/*
 * 表示言語（15 言語）。端末の言語から自動で選び、タイトル画面で切り替えもできる
 * 画面の文言と、人物・イベント・結末の訳は lang/<言語>.js にある（日本語の原文は data/*.js）。
 * lang/*.js は、このファイルより先に読み込む（root.TankaLangs に登録される）
 */
(function (root) {
  "use strict";

  // タイトル画面の言語メニューに並べる順
  const ORDER = ["ja", "en", "es", "pt", "de", "fr", "it", "ko", "zh-TW", "id", "ru", "vi", "tr", "th", "ar"];
  const langs = root.TankaLangs || {};
  const available = ORDER.filter(function (code) { return langs[code]; });

  const KANJI_NUM = "一二三四五六七八九十";
  const STORE_KEY = "tankabai.lang";
  let saved = null;
  try { saved = root.localStorage.getItem(STORE_KEY); } catch (e) { /* 保存不可 */ }

  // 端末の言語（ja-JP、pt-BR、zh-Hant-TW など）を、このゲームの言語に当てはめる。どれにも当たらなければ英語
  function fromDevice() {
    const list = (root.navigator.languages && root.navigator.languages.length ? root.navigator.languages : [root.navigator.language || "en"]);
    for (let i = 0; i < list.length; i++) {
      const tag = String(list[i] || "").toLowerCase();
      const base = tag.split(/[-_]/)[0];
      if (base === "zh") return langs["zh-TW"] ? "zh-TW" : "en"; // 中国語は繁体字だけ用意している
      if (base === "in") return langs.id ? "id" : "en";          // 古い Android はインドネシア語を "in" と返す
      if (langs[base]) return base;
    }
    return "en";
  }

  let lang = langs[saved] ? saved : fromDevice();
  if (!langs[lang]) lang = langs.en ? "en" : available[0];
  const listeners = [];

  function ui(code) { return (langs[code] && langs[code].ui) || {}; }

  // t("play.voice", { name: "小春", text: "…" }) → "小春：…"。その言語にない文言は英語、それもなければ日本語
  function t(key, vars) {
    let s = ui(lang)[key];
    if (s === undefined) s = ui("en")[key];
    if (s === undefined) s = ui("ja")[key];
    if (s === undefined) return key;
    return vars ? s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] !== undefined ? vars[k] : m; }) : s;
  }

  // 1 → "其の一"（日本語）/ "No. 1"（ほかの言語）
  function ordinal(i) {
    return t("records.num", { n: lang === "ja" ? KANJI_NUM[i] || String(i + 1) : String(i + 1) });
  }

  // 人物・イベント・結末の訳。日本語は原文（data/*.js）を使うので空。訳がなければ英語
  function data(kind, id) {
    if (lang === "ja") return {};
    const pick = function (code) { const d = langs[code] && langs[code].data; return d && d[kind] && d[kind][id]; };
    return pick(lang) || pick("en") || {};
  }

  // data-i18n（文字）/ data-i18n-html（タグを含む。辞書の固定文だけ）/ data-i18n-attr="属性:キー" を書き換える
  function apply() {
    const doc = root.document;
    doc.documentElement.lang = lang;
    doc.documentElement.dir = (langs[lang] && langs[lang].dir) || "ltr";
    doc.title = t("doc.title");
    const desc = doc.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t("doc.desc"));
    doc.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    doc.querySelectorAll("[data-i18n-html]").forEach(function (el) { el.innerHTML = t(el.dataset.i18nHtml); });
    doc.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.dataset.i18nAttr.split(";").forEach(function (pair) {
        const p = pair.split(":");
        el.setAttribute(p[0].trim(), t(p[1].trim()));
      });
    });
    const select = doc.getElementById("lang-select");
    if (select) select.value = lang;
  }

  // タイトル画面の言語メニュー（その言語の名前で並べる）
  function fillMenu(select) {
    select.textContent = "";
    available.forEach(function (code) {
      const opt = root.document.createElement("option");
      opt.value = code;
      opt.lang = code;
      opt.textContent = langs[code].name;
      select.appendChild(opt);
    });
    select.value = lang;
  }

  function setLang(l) {
    if (!langs[l] || l === lang) return;
    lang = l;
    try { root.localStorage.setItem(STORE_KEY, l); } catch (e) { /* 保存不可 */ }
    apply();
    listeners.forEach(function (f) { f(l); });
  }

  root.TankaI18n = {
    t: t,
    ordinal: ordinal,
    data: data,
    apply: apply,
    fillMenu: fillMenu,
    setLang: setLang,
    get lang() { return lang; },
    get languages() { return available.slice(); },
    onChange: function (f) { listeners.push(f); },
    langs: langs
  };
})(typeof globalThis !== "undefined" ? globalThis : window);
