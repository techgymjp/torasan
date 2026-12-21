"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

require("../data/characters.js");
require("../data/events.js");
require("../data/endings.js");
require("../data/goods.js");
require("../data/towns.js");
const D = globalThis.TankaData;

// 言語ファイルを全部読み込む（lang/<言語>.js が globalThis.TankaLangs に登録される）
const LANGS = ["ja", "en", "es", "pt", "de", "fr", "it", "ko", "zh-TW", "id", "ru", "vi", "tr", "th", "ar"];
for (const code of LANGS) require(`../lang/${code}.js`);
const L = globalThis.TankaLangs;

// i18n.js はブラウザ用なので、最低限の window を用意して読み込む（端末の言語は英語）
Object.defineProperty(globalThis, "navigator", { value: { language: "en-US", languages: ["en-US"] }, configurable: true });
globalThis.localStorage = { getItem: () => null, setItem: () => {} };
require("../i18n.js");
const I18n = globalThis.TankaI18n;

const placeholders = (s) => (s.match(/\{\w+\}/g) || []).sort().join(",");
const tagsOf = (s) => (s.match(/<\/?[a-z]+[^>]*>/g) || []).map((x) => x.replace(/\s.*>/, ">")).join("");

test("15 言語の言語ファイルがそろい、名前と文字の向きがある", () => {
  assert.deepEqual(I18n.languages, LANGS);
  for (const code of LANGS) {
    assert.ok(L[code].name, `${code} の名前`);
    assert.equal(L[code].dir, code === "ar" ? "rtl" : "ltr", `${code} の向き`);
  }
});

test("画面の文言：すべての言語で日本語と同じキーがそろい、差し込み記号と HTML タグが同じ", () => {
  const keys = Object.keys(L.ja.ui).sort();
  for (const code of LANGS) {
    const ui = L[code].ui;
    assert.deepEqual(Object.keys(ui).sort(), keys, `${code} のキー`);
    for (const k of keys) {
      assert.ok(typeof ui[k] === "string" && ui[k].length > 0, `${code} の空の訳: ${k}`);
      assert.equal(placeholders(ui[k]), placeholders(L.en.ui[k]), `${code} ${k} の差し込み記号`);
      if (code !== "ja") assert.equal(tagsOf(ui[k]), tagsOf(L.en.ui[k]), `${code} ${k} の HTML タグ`); // 訳は英語版と同じタグ
    }
  }
});

test("訳：日本語以外のすべての言語に、人物・場面・選択肢・結末・品・町の訳がある", () => {
  for (const code of LANGS.filter((c) => c !== "ja")) {
    const X = L[code].data;
    for (const [id, c] of Object.entries(D.characters)) {
      const x = X.characters[id];
      assert.ok(x && x.name && x.role && x.trait, `${code} 人物 ${id}`);
      for (const kind of ["like", "dislike"]) {
        if (c.reactions[kind]) assert.ok(x.reactions && x.reactions[kind], `${code} 人物 ${id} の ${kind}`);
      }
    }
    for (const e of D.events) {
      const x = X.events[e.id];
      assert.ok(x && x.title && x.dialogue, `${code} 場面 ${e.id}`);
      if (e.product) assert.ok(x.product && x.product.name && x.product.blurb, `${code} 場面 ${e.id} の品`);
      if (e.echo) assert.ok(x.echo, `${code} 場面 ${e.id} の echo`);
      for (const c of e.choices) assert.ok(x.choices[c.id] && x.choices[c.id].text && x.choices[c.id].result, `${code} 場面 ${e.id}-${c.id}`);
    }
    for (const e of D.endings) assert.ok(X.endings[e.id] && X.endings[e.id].name && X.endings[e.id].title && X.endings[e.id].text, `${code} 結末 ${e.id}`);
    for (const g of D.goods) assert.ok(X.goods[g.id] && X.goods[g.id].name && X.goods[g.id].blurb, `${code} 品 ${g.id}`);
    for (const t of D.towns) assert.ok(X.towns[t.id] && X.towns[t.id].name && X.towns[t.id].blurb, `${code} 町 ${t.id}`);
    for (const j of D.journeyEndings) assert.ok(X.journeyEndings[j.id] && X.journeyEndings[j.id].title, `${code} 旅の結末 ${j.id}`);
    for (const t of D.towns) {
      if (t.id === "hiyori") continue;
      for (const e of D.endings) {
        const x = (X.townEndings[t.id] || {})[e.id];
        assert.ok(x && x.name && x.title && x.text, `${code} 町の結末 ${t.id} ${e.id}`);
      }
    }
  }
});

test("訳に日本語が残っていない（日本語・中国語以外）", () => {
  for (const code of LANGS.filter((c) => c !== "ja" && c !== "zh-TW")) {
    const text = JSON.stringify(L[code].data) + JSON.stringify(L[code].ui);
    assert.deepEqual(text.match(/[぀-ヿ]+/g) || [], [], `${code} にかなが残っている`);
  }
});

test("英語の訳に、宗教を連想させる語がない", () => {
  const text = JSON.stringify(L.en.data) + JSON.stringify(L.en.ui);
  const bad = text.match(/\b(temple|abbot|buddha|sutras?|praying|prayers?|shrine|worship\w*|gods?|holy|blessings?|monks?|novice|priests?|pilgrims?|enlightenment|heaven)\b/gi) || [];
  assert.deepEqual(bad, []);
});

test("端末が英語なら英語、文言の差し込みと番号ができる", () => {
  assert.equal(I18n.lang, "en");
  assert.equal(I18n.t("money", { n: "1,500" }), "¥1,500");
  assert.equal(I18n.ordinal(0), "No. 1");
  assert.equal(I18n.t("no.such.key"), "no.such.key");
});

test("端末の言語の当てはめ（pt-BR → pt、zh-Hant-TW → zh-TW、in-ID → id、未対応 → 英語）", () => {
  const src = fs.readFileSync(path.join(__dirname, "..", "i18n.js"), "utf8");
  const pick = (languages) => {
    const g = { TankaLangs: L, navigator: { languages }, localStorage: { getItem: () => null, setItem: () => {} } };
    new Function("globalThis", "window", src.replace(/typeof globalThis !== "undefined" \? globalThis : window/, "globalThis"))(g, g);
    return g.TankaI18n.lang;
  };
  assert.equal(pick(["pt-BR"]), "pt");
  assert.equal(pick(["zh-Hant-TW"]), "zh-TW");
  assert.equal(pick(["zh-CN"]), "zh-TW");
  assert.equal(pick(["in-ID"]), "id");
  assert.equal(pick(["ar-EG"]), "ar");
  assert.equal(pick(["ja-JP"]), "ja");
  assert.equal(pick(["pl-PL", "de-DE"]), "de");
  assert.equal(pick(["pl-PL"]), "en");
});

test("町ごとの結末の言い回しが、日和町以外のすべての町・すべての結末にある（日本語）", () => {
  for (const t of D.towns) {
    if (t.id === "hiyori") continue;
    for (const e of D.endings) {
      const ja = (D.townEndings[t.id] || {})[e.id];
      assert.ok(ja && ja.name && ja.title && ja.text, `${t.id} ${e.id}`);
    }
  }
});
