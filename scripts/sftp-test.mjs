import fs from 'node:fs';
import SftpClient from 'ssh2-sftp-client';

const raw = fs.readFileSync(new URL('../deploy.local.json', import.meta.url), 'utf8').replace(/^\uFEFF/, '');
const cfg = JSON.parse(raw);
const sftp = new SftpClient();

try {
  await sftp.connect({
    host: cfg.host,
    port: 22,
    username: cfg.user,
    password: cfg.password,
    readyTimeout: 20000,
  });
  console.log('SFTP: подключено');
  const list = await sftp.list('.');
  for (const item of list) {
    console.log(`${item.type === 'd' ? '[dir]' : '     '} ${item.name}`);
  }
  await sftp.end();
} catch (e) {
  console.error('SFTP ERROR:', e?.message ?? e);
  process.exit(1);
}
