import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const frontendRoot = path.resolve(scriptDir, '..');
const isLocal = process.argv.includes('--local');
const configuredUrl = process.env.LITTLEMIND_API_URL?.trim();
const apiBaseUrl = (configuredUrl || (isLocal ? 'http://localhost:8080' : '')).replace(/\/+$/, '');

if (apiBaseUrl && !/^https?:\/\//i.test(apiBaseUrl)) {
  throw new Error('LITTLEMIND_API_URL must be an absolute HTTP(S) URL.');
}
if (!isLocal && apiBaseUrl && !/^https:\/\//i.test(apiBaseUrl)) {
  throw new Error('Production LITTLEMIND_API_URL must use HTTPS.');
}

const assetsDir = path.join(frontendRoot, 'src', 'assets');
await mkdir(assetsDir, { recursive: true });
const config = `window.__LITTLEMIND_CONFIG__ = ${JSON.stringify({ apiBaseUrl })};\n`;
await writeFile(path.join(assetsDir, 'runtime-config.js'), config, 'utf8');
console.log(`LittleMind API base URL configured: ${apiBaseUrl || '(same-origin proxy)'}`);
