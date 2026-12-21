// Android アプリに同梱する Web ファイルを www/ にコピーする
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const out = path.join(root, 'www');
const ITEMS = [
  'index.html', 'styles.css', 'icon.svg', 'i18n.js',
  'data', 'lang', 'logic.js', 'portrait.js', 'audio.js', 'ads.js', 'ads-config.js', 'build-info.js', 'game.js',
];
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
for (const item of ITEMS) {
  const src = path.join(root, item);
  if (fs.existsSync(src)) fs.cpSync(src, path.join(out, item), { recursive: true });
}

// Google Play / App Store 用のビルドでは本番の広告を使う（ADMOB_PLATFORM=ios なら iOS の ID を確かめる）
const mode = process.env.ADMOB_MODE === 'production' ? 'production' : 'test';
if (mode === 'production') {
  // 本番の広告 ID が未設定のまま、ストア用にビルドしないようにする
  const platform = process.env.ADMOB_PLATFORM === 'ios' ? 'ios' : 'android';
  const ads = fs.readFileSync(path.join(root, 'ads.js'), 'utf8');
  const block = ads.slice(ads.indexOf(`${platform}: {`));
  const prod = (block.match(/production:\s*\{([^}]*)\}/) || [])[1] || '';
  const unitsSet = ['interstitial', 'rewarded', 'banner'].every(k =>
    new RegExp(`${k}:\\s*["']ca-app-pub-\\d+/\\d{10}["']`).test(prod));
  const appIdFile = platform === 'ios' ? 'ios/App/App/Info.plist' : 'android/app/src/main/res/values/strings.xml';
  const appIdSet = !fs.readFileSync(path.join(root, appIdFile), 'utf8').includes('ca-app-pub-3940256099942544');
  if (!unitsSet || !appIdSet) {
    console.error(`本番の AdMob ID（${platform}）が未設定です。ads.js の UNITS.${platform}.production と ${appIdFile} のアプリ ID を設定してください。`);
    process.exit(1);
  }
}
// アプリ（Android / iOS）向けのビルドでは、Web 版だけのもの（他ストアへのリンクなど）を取り除く。
// 隠すのではなく、アプリに同梱するファイルから消す（App Store の Guideline 5.6 対策）。
// 印：HTML は <!-- web-only:start --> 〜 <!-- web-only:end -->。言語ファイル（lang/*.js）では "store." で始まる文言がそれにあたる
if (process.env.APP_BUILD === '1') {
  const blocks = /[ \t]*<!--\s*web-only:start[\s\S]*?<!--\s*web-only:end\s*-->[ \t]*\r?\n?/g;
  const indexPath = path.join(out, 'index.html');
  fs.writeFileSync(indexPath, fs.readFileSync(indexPath, 'utf8').replace(blocks, ''));
  for (const file of fs.readdirSync(path.join(out, 'lang'))) {
    const p = path.join(out, 'lang', file);
    fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/^[ \t]*"store\.[^"]+": .*,\r?\n/gm, ''));
  }
  // 取り残しがあればビルドを止める
  const leftovers = [];
  const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).forEach(e => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return walk(p);
    const text = fs.readFileSync(p, 'utf8');
    // 画面に出る文言は index.html と lang/*.js にある（ほかのファイルのコメントにある「Google Play」は対象外）
    const words = ['web-only', 'play.google.com', 'apps.apple.com', '"store.'];
    if (e.name === 'index.html' || path.basename(dir) === 'lang') words.push('Google Play', 'App Store');
    for (const word of words) {
      if (text.includes(word)) leftovers.push(`${path.relative(out, p)}: ${word}`);
    }
  });
  walk(out);
  if (leftovers.length) {
    console.error('アプリ向けのビルドに Web 版だけのものが残っています：\n  ' + leftovers.join('\n  '));
    process.exit(1);
  }
}

fs.writeFileSync(path.join(out, 'ads-config.js'), `// ビルド時に生成\nwindow.AD_MODE = '${mode}';\n`);

// タイトル画面に出すバージョン（CI では VERSION_NAME / VERSION_CODE を使う）
const version = process.env.VERSION_CODE
  ? `v${process.env.VERSION_NAME || require('../package.json').version} (build ${process.env.VERSION_CODE})`
  : 'dev';
fs.writeFileSync(path.join(out, 'build-info.js'), `// ビルド時に生成\nwindow.APP_VERSION = '${version}';\n`);
console.log(`built web assets into www/ (${process.env.APP_BUILD === '1' ? 'app' : 'web'}, ads: ${mode}, version: ${version})`);
