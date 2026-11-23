// Chrome の場所。普段は null（Remotion が自動で用意する）。
// 用意済みのブラウザを使いたいときは環境変数 REMOTION_BROWSER で指定する。
// クラウド環境では /opt/pw-browsers の headless shell を自動で探す（版番号が変わっても動くように）
import fs from 'node:fs';
import path from 'node:path';

const found = [];
const root = '/opt/pw-browsers';
if (fs.existsSync(root)) {
  for (const dir of fs.readdirSync(root).filter((d) => d.startsWith('chromium_headless_shell-')).sort().reverse()) {
    for (const rel of ['chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-linux/headless_shell']) {
      found.push(path.join(root, dir, rel));
    }
  }
}
const candidates = [process.env.REMOTION_BROWSER, ...found];
export const browserExecutable = candidates.find((p) => p && fs.existsSync(p)) ?? null;
