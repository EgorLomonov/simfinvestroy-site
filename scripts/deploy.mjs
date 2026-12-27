import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const raw = fs
  .readFileSync(path.join(root, 'deploy.local.json'), 'utf8')
  .replace(/^\uFEFF/, '');
const cfg = JSON.parse(raw);

const winscp = cfg.winscp || 'C:\\Users\\lomon\\AppData\\Local\\Programs\\WinSCP\\WinSCP.com';
const dist = path.join(root, 'dist');
const remote = cfg.remotePath || '/www/simf-invest-stroy.ru';

const commands = [
  `open ftp://${cfg.user}:${cfg.password}@${cfg.host}/ -passive=on`,
  `synchronize remote -mirror ${dist} ${remote}`,
  'exit',
];

console.log(`\n[DEPLOY] ${dist}\n         →  ${cfg.host}${remote}\n`);

try {
  execFileSync(winscp, ['/log=' + path.join(root, 'deploy.log'), '/command', ...commands], {
    stdio: 'inherit',
  });
  console.log('\n[DEPLOY] DONE — сайт обновлён.\n');
} catch {
  console.error('\n[DEPLOY] ERROR — смотри deploy.log\n');
  process.exit(1);
}
