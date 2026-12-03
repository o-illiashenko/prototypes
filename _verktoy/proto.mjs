#!/usr/bin/env node
// Verktøy for prototypesiden. Krever bare Node 20+ (ingen pakker).
//
//   node _verktoy/proto.mjs init   --password <startside-passord>
//   node _verktoy/proto.mjs add    --slug <mappe> --name "<navn>" --desc "<beskrivelse>"
//                                  (--file <prototype.html> | --dir <mappe-med-index.html>)
//                                  [--password <passord for denne prototypen>] [--date ÅÅÅÅ-MM-DD]
//   node _verktoy/proto.mjs remove --slug <mappe>
//   node _verktoy/proto.mjs list   --password <startside-passord>
//   node _verktoy/proto.mjs passwd --password <gammelt> --new <nytt>
//
// «add» og «remove» trenger IKKE startside-passordet: nye oppføringer krypteres
// med den offentlige nøkkelen i data.json, og bare startside-passordet kan lese dem.

import { readFile, writeFile, mkdir, rm, cp } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const { subtle } = globalThis.crypto;
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = process.env.PROTO_ROOT ? path.resolve(process.env.PROTO_ROOT) : path.resolve(HERE, '..');
const DATA = path.join(ROOT, 'data.json');
const LOCK_TEMPLATE = path.join(HERE, 'laas.html');
const ITER = 600000;
const CURVE = { name: 'ECDH', namedCurve: 'P-256' };
const INFO = 'prototypes-entry-v1';

const enc = new TextEncoder();
const dec = new TextDecoder();
const b64 = (buf) => Buffer.from(buf).toString('base64');
const unb64 = (s) => new Uint8Array(Buffer.from(s, 'base64'));
const rand = (n) => globalThis.crypto.getRandomValues(new Uint8Array(n));

function fail(msg) { console.error('Feil: ' + msg); process.exit(1); }

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) fail(`Ukjent argument: ${a}`);
    const key = a.slice(2);
    const val = argv[i + 1];
    if (val === undefined || val.startsWith('--')) fail(`Mangler verdi for --${key}`);
    out[key] = val; i++;
  }
  return out;
}

async function passwordKey(password, salt, iter, usages) {
  const base = await subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey']);
  return subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: iter },
    base, { name: 'AES-GCM', length: 256 }, false, usages);
}

async function entryKey(privateKey, publicKey, usages) {
  const shared = await subtle.deriveBits({ name: 'ECDH', public: publicKey }, privateKey, 256);
  const hk = await subtle.importKey('raw', shared, 'HKDF', false, ['deriveKey']);
  return subtle.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(0), info: enc.encode(INFO) },
    hk, { name: 'AES-GCM', length: 256 }, false, usages);
}

// Krypterer én oppføring til startsidens offentlige nøkkel (trenger ikke passord).
async function seal(pubRaw, obj) {
  const pub = await subtle.importKey('raw', pubRaw, CURVE, false, []);
  const eph = await subtle.generateKey(CURVE, true, ['deriveBits']);
  const key = await entryKey(eph.privateKey, pub, ['encrypt']);
  const iv = rand(12);
  const ct = await subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(JSON.stringify(obj)));
  return { eph: b64(await subtle.exportKey('raw', eph.publicKey)), iv: b64(iv), ct: b64(ct) };
}

async function unsealAll(data, password) {
  const k = await passwordKey(password, unb64(data.kdf.salt), data.kdf.iter, ['decrypt']);
  let pkcs8;
  try {
    pkcs8 = await subtle.decrypt({ name: 'AES-GCM', iv: unb64(data.priv.iv) }, k, unb64(data.priv.ct));
  } catch { fail('Feil startside-passord.'); }
  const priv = await subtle.importKey('pkcs8', pkcs8, CURVE, false, ['deriveBits']);
  const out = [];
  for (const it of data.items) {
    const eph = await subtle.importKey('raw', unb64(it.eph), CURVE, false, []);
    const key = await entryKey(priv, eph, ['decrypt']);
    const pt = await subtle.decrypt({ name: 'AES-GCM', iv: unb64(it.iv) }, key, unb64(it.ct));
    out.push({ slug: it.slug, ...JSON.parse(dec.decode(pt)) });
  }
  return { pkcs8, items: out };
}

async function loadData() {
  if (!existsSync(DATA)) fail('data.json finnes ikke. Kjør «init» først.');
  return JSON.parse(await readFile(DATA, 'utf8'));
}
const saveData = (data) => writeFile(DATA, JSON.stringify(data, null, 1) + '\n');

function checkSlug(slug) {
  if (!slug) fail('Mangler --slug');
  if (!/^[a-z0-9][a-z0-9-]{0,60}$/.test(slug)) fail('Slug kan bare ha små bokstaver (a–z), tall og bindestrek.');
}

async function wrapPrivate(pkcs8, password) {
  const salt = rand(16), iv = rand(12);
  const k = await passwordKey(password, salt, ITER, ['encrypt']);
  const ct = await subtle.encrypt({ name: 'AES-GCM', iv }, k, pkcs8);
  return { kdf: { iter: ITER, salt: b64(salt) }, priv: { iv: b64(iv), ct: b64(ct) } };
}

// Lager passordsiden for én prototype: hele HTML-filen krypteres med AES-256-GCM.
async function lockHtml(html, password) {
  const salt = rand(16), iv = rand(12);
  const k = await passwordKey(password, salt, ITER, ['encrypt']);
  const ct = await subtle.encrypt({ name: 'AES-GCM', iv }, k, enc.encode(html));
  const tpl = await readFile(LOCK_TEMPLATE, 'utf8');
  return tpl
    .replace('{{PARAMS}}', () => JSON.stringify({ salt: b64(salt), iv: b64(iv), iter: ITER }))
    .replace('{{DATA}}', () => b64(ct));
}

const commands = {
  async init(a) {
    if (!a.password) fail('Mangler --password');
    if (existsSync(DATA)) fail('data.json finnes allerede. Bruk «passwd» for å bytte passord.');
    const pair = await subtle.generateKey(CURVE, true, ['deriveBits']);
    const pkcs8 = await subtle.exportKey('pkcs8', pair.privateKey);
    const wrapped = await wrapPrivate(pkcs8, a.password);
    await saveData({ v: 1, ...wrapped, pub: b64(await subtle.exportKey('raw', pair.publicKey)), items: [] });
    console.log('Opprettet data.json');
  },

  async add(a) {
    checkSlug(a.slug);
    if (!a.name) fail('Mangler --name');
    if (!a.file === !a.dir) fail('Oppgi enten --file eller --dir');
    const data = await loadData();
    const target = path.join(ROOT, a.slug);
    if (a.dir) {
      if (!existsSync(path.join(a.dir, 'index.html'))) fail('--dir må inneholde index.html');
      await rm(target, { recursive: true, force: true });
      await cp(a.dir, target, { recursive: true });
    } else {
      await mkdir(target, { recursive: true });
      await cp(a.file, path.join(target, 'index.html'));
    }
    if (a.password) {
      const file = path.join(target, 'index.html');
      await writeFile(file, await lockHtml(await readFile(file, 'utf8'), a.password));
    }
    const entry = {
      name: a.name, desc: a.desc || '', locked: Boolean(a.password),
      added: a.date || new Date().toISOString().slice(0, 10),
    };
    if (a.password) entry.pw = a.password;   // vises på startsiden (bare lesbart med startside-passordet)
    const sealed = { slug: a.slug, ...(await seal(unb64(data.pub), entry)) };
    const i = data.items.findIndex((it) => it.slug === a.slug);
    if (i >= 0) data.items[i] = sealed; else data.items.push(sealed);
    await saveData(data);
    console.log(`${i >= 0 ? 'Oppdaterte' : 'La til'} ${a.slug}/ ${a.password ? '(passordbeskyttet)' : '(åpen)'}`);
  },

  async remove(a) {
    checkSlug(a.slug);
    const data = await loadData();
    data.items = data.items.filter((it) => it.slug !== a.slug);
    await rm(path.join(ROOT, a.slug), { recursive: true, force: true });
    await saveData(data);
    console.log(`Fjernet ${a.slug}/`);
  },

  async list(a) {
    if (!a.password) fail('Mangler --password');
    const { items } = await unsealAll(await loadData(), a.password);
    for (const it of items) console.log(`${it.added}  ${it.locked ? '🔒' : '  '} ${it.slug}/  ${it.name} — ${it.desc}`);
    if (!items.length) console.log('(ingen prototyper)');
  },

  async passwd(a) {
    if (!a.password || !a.new) fail('Bruk: passwd --password <gammelt> --new <nytt>');
    const data = await loadData();
    const { pkcs8 } = await unsealAll(data, a.password);
    Object.assign(data, await wrapPrivate(pkcs8, a.new));
    await saveData(data);
    console.log('Byttet startside-passord.');
  },
};

const [cmd, ...rest] = process.argv.slice(2);
if (!commands[cmd]) fail('Bruk: proto.mjs <init|add|remove|list|passwd> …  (se toppen av filen)');
await commands[cmd](parseArgs(rest));
