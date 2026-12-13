// Locks weights in data.json with the page's public key. Needs no passphrase.
//   node tools/private.mjs setup '<the "Health Hub privacy key: {...}" text>'   one time: add the key, lock all weights
//   node tools/private.mjs add-weight 2026-12-14 122.4                          lock and add a weigh-in
//   node tools/private.mjs count                                                how many locked entries there are
import { readFileSync, writeFileSync } from 'node:fs';
const { subtle } = globalThis.crypto;
const FILE = new URL('../data.json', import.meta.url);
const data = JSON.parse(readFileSync(FILE, 'utf8'));
const save = () => writeFileSync(FILE, JSON.stringify(data, null, 2) + '\n');
const b64 = buf => Buffer.from(buf).toString('base64');
const RSA = { name: 'RSA-OAEP', hash: 'SHA-256' };
async function lock(obj) {
  const pub = await subtle.importKey('jwk', data.privacy.publicKey, RSA, false, ['encrypt']);
  return b64(await subtle.encrypt({ name: 'RSA-OAEP' }, pub, new TextEncoder().encode(JSON.stringify(obj))));
}
const [cmd, ...args] = process.argv.slice(2);
if (cmd === 'setup') {
  const info = JSON.parse(args.join(' ').replace(/^[^{]*/, ''));
  if (!info.publicKey?.n || !info.privateKeyEnc?.data) throw new Error('That doesn’t look like a Health Hub privacy key.');
  if (data.privacy) throw new Error('data.json already has a privacy key.');
  data.privacy = info;
  data.private = data.private || [];
  for (const w of data.weights || []) data.private.push(await lock({ weight: { date: w.date, kg: w.kg } }));
  const p = data.profile || {}, prof = {};
  for (const k of ['startWeightKg', 'goalWeightKg']) if (p[k] != null) { prof[k] = p[k]; delete p[k]; }
  if (Object.keys(prof).length) data.private.push(await lock({ profile: prof }));
  const n = (data.weights || []).length; delete data.weights;
  save(); console.log(`Locked ${n} weigh-ins${Object.keys(prof).length ? ' and the start/goal weight' : ''}.`);
} else if (cmd === 'add-weight') {
  const [date, kg] = args;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !(+kg > 0)) throw new Error('Usage: add-weight YYYY-MM-DD KG');
  if (!data.privacy) throw new Error('No privacy key yet: add the weight to "weights" as normal.');
  (data.private = data.private || []).push(await lock({ weight: { date, kg: Math.round(+kg * 10) / 10 } }));
  save(); console.log(`Added a locked weigh-in for ${date}.`);
} else if (cmd === 'count') {
  console.log((data.private || []).length, 'locked entries');
} else console.log('Commands: setup, add-weight, count');
