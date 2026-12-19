#!/usr/bin/env node
// Dias a Dois: consulta/valida cadeia de custódia. Somente leitura, sem rede.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifestPath = path.join(root, 'audit/studies/manifest.json');
const approvalsPath = path.join(root, 'audit/approval-register.json');
const argv = process.argv.slice(2);
const value = name => {
  const i = argv.indexOf(name);
  return i < 0 ? null : argv[i + 1] ?? null;
};
const fail = message => { console.error('ERRO: ' + message); process.exitCode = 1; };
const matchesHash = h => typeof h === 'string' && /^[0-9a-f]{64}$/.test(h);
let manifest, approvals;
try {
  manifest = JSON.parse(fs.readFileSync(manifestPath,'utf8'));
  approvals = JSON.parse(fs.readFileSync(approvalsPath,'utf8'));
} catch (e) { console.error('Não foi possível ler os registros: ' + e.message); process.exit(2); }
if (manifest.schema_version !== 1 || !Array.isArray(manifest.records) || !Array.isArray(approvals.entries)) {
  console.error('Estrutura incompatível do registro'); process.exit(2);
}
const byId = new Map(approvals.entries.map(e => [e.id,e]));
const keys = new Set();
for (const r of manifest.records) {
  const key = r.post_id + '/' + r.variant_id;
  if (!r.post_id || !r.variant_id || keys.has(key)) fail('ID ausente ou variante duplicada: ' + key);
  keys.add(key);
  if (!byId.has(r.post_id)) fail('Obra ausente do approval-register: ' + r.post_id);
  if (!r.variant_name || !r.state) fail('Variante sem nome ou estado: ' + key);
  if (!r.html || !matchesHash(r.html.sha256) || !Number.isInteger(r.html.bytes) || r.html.bytes < 1 || !r.html.file) fail('HTML sem identidade: ' + key);
  if (!Array.isArray(r.html?.archive)) fail('Arquivo sem bloco de arquivamento: ' + key);
  for (const a of r.html?.archive ?? []) {
    if (!['library','drive','local_offline'].includes(a.provider) || typeof a.readback_verified !== 'boolean' || (a.readback_verified && (!a.verified_on || a.verified_sha256!==r.html.sha256 || a.verified_bytes!==r.html.bytes))) fail('Evidência de leitura de volta insuficiente ou divergente: ' + key);
  }
  if (!r.media_reconciliation) fail('Estado de conciliação de mídias ausente: ' + key);
  if (!Array.isArray(r.media)) fail('Mídia não inventariada ou pendência não declarada: ' + key);
  for (const m of r.media ?? []) if (!m.file || !matchesHash(m.sha256) || !m.source || !m.association) fail('Mídia sem fonte/associação/hash: ' + key);
  if (r.approved && (r.state !== 'aesthetically_approved' && r.state !== 'integrated')) fail('Estado não corresponde à aprovação: ' + key);
  if (r.integrated && !r.approved) fail('Integração sem aprovação: ' + key);
}
const accepted = approvals.entries.filter(e=>e.study_state==='approved');
const missingHash = accepted.filter(e=>!matchesHash(e.approved_html_sha256));
console.log('ACERVO: ' + approvals.entries.length + ' publicações; ' + accepted.length + ' aprovações; ' + approvals.entries.filter(e=>e.integrated).length + ' integrações.');
console.log('APROVAÇÕES: ' + (accepted.length-missingHash.length) + ' com hash registrado; ' + missingHash.length + ' sem hash no campo específico (não equivale a arquivo perdido).');
console.log('VARIANTES REGISTRADAS NO MANIFESTO: ' + manifest.records.length + ' (não representa todos os estudos históricos).');
if (argv.includes('--list-pending')) for (const e of missingHash) console.log('PENDENTE_HASH ' + e.id + ' — ' + e.title);

const id = value('--id'), variant = value('--variant');
const gate = value('--gate');
const htmlFile = value('--verify-html');
const mediaFiles = []; for (let i=0; i<argv.length; i++) if (argv[i]==='--verify-media') mediaFiles.push(argv[i+1] ?? '');
if ((gate || htmlFile || mediaFiles.length) && (!id || !variant)) fail('Informe --id e --variant');
if (gate && !['review','integrate'].includes(gate)) fail('--gate aceita review ou integrate');
if (process.exitCode) process.exit();
if (gate || htmlFile || mediaFiles.length) {
  const r = manifest.records.find(r => r.post_id === id && r.variant_id === variant);
  if (!r) { fail('Variante não registrada: ' + id + '/' + variant); process.exit(); }
  const verified = (r.html.archive ?? []).filter(a=>a.readback_verified);
  if (gate) {
    if (!htmlFile) fail('Porta de decisão requer --verify-html com arquivo recuperado, não apenas metadados');
    if (r.media.length && mediaFiles.length!==r.media.length) fail('Porta de decisão requer prova de cada mídia na ordem do manifesto: use --verify-media para cada arquivo');
    if (!['source_verified','author_selection_verified'].includes(r.media_reconciliation)) fail('Mídias pendentes de conciliação visual/autoral: ' + variant);
    if (!r.text_integrity?.verified) fail('Texto autoral sem verificação: ' + variant);
    if (new Set(verified.map(a=>a.provider)).size < 2) fail('Estudo não preservado com redundância: são necessárias duas cópias independentes e relidas');
    for (const m of r.media) {
      const copies=(m.archive??[]).filter(a=>a.readback_verified && a.verified_sha256===m.sha256 && a.verified_bytes===m.bytes);
      if (new Set(copies.map(a=>a.provider)).size < 2) fail('Mídia sem duas cópias independentes verificadas: '+m.file);
    }
    if (r.media.some(m=>m.association!=='author_selected' && m.association!=='source_verified')) fail('Associação fotográfica não validada: ' + variant);
    if (gate==='integrate') {
      const e=byId.get(id);
      if (!r.approved || e.study_state!=='approved' || e.approved_version!==r.variant_name || e.approved_html_sha256!==r.html.sha256) fail('Aprovação explícita e hash da variante não correspondem ao registro canônico');
      if (r.functional_homologation!=='passed') fail('Integração bloqueada: homologação funcional não confirmada');
    }
  }
  function verify(file, spec, label) {
    if (!file) return;
    if (!fs.existsSync(file)) { fail(label+': arquivo não encontrado: '+file); return; }
    const data=fs.readFileSync(file);
    const hash=crypto.createHash('sha256').update(data).digest('hex');
    if (hash!==spec.sha256 || (spec.bytes && data.length!==spec.bytes)) fail(label+': hash/tamanho diferentes; esperado '+spec.sha256+' / '+(spec.bytes??'não informado')+', encontrado '+hash+' / '+data.length);
    else console.log(label+': SHA-256 e bytes conferidos ('+hash+').');
  }
  verify(htmlFile,r.html,'HTML');
  for (let i=0; i<mediaFiles.length; i++) {
    const name = mediaFiles[i];
    const spec = r.media[i];
    if (!spec) { fail('Mídia adicional não registrada: '+name); continue; }
    verify(name,spec,'MÍDIA '+spec.file);
  }
  if (gate && !process.exitCode) console.log('PORTA ' + gate.toUpperCase() + ': hashes locais e metadados consistentes. Atestar testes reais, autorizações e proveniência antes de qualquer ação. Nenhuma publicação automática.');
}
