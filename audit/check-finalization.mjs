// Dias a Dois — diagnóstico somente, sem escrita ou rede.
import { readFileSync } from 'node:fs';
function check(work,main){
  const issues=[],batches={},pending=[],discrepancies=[];
  const validHash=h=>typeof h==="string"&&/^[a-f0-9]{64}$/i.test(h);
  const verifiedArchive=e=>["sha256_remote_verified","zip_remote_hash_and_local_member_hash_verified"].includes(e.archive_status)&&validHash(e.approved_html_sha256);
  const index=(r,label)=>{const map=new Map();if(!Array.isArray(r?.entries)){issues.push(label+": entries ausente");return map;}for(const e of r.entries){if(!e.id||map.has(e.id))issues.push(label+": ID ausente/duplicado "+String(e.id));map.set(e.id,e);}return map;};
  const wi=index(work,"trabalho"),mi=index(main,"main");
  for(const id of new Set([...wi.keys(),...mi.keys()])){
    const e=wi.get(id),p=mi.get(id);
    if(!e||!p){issues.push("ID não conciliado: "+id);continue;}
    if(Boolean(e.integrated)!==Boolean(p.integrated))discrepancies.push({id,title:e.title,workIntegrated:!!e.integrated,mainIntegrated:!!p.integrated});
    if(!e.batch)continue;
    const g=batches[e.batch]??={approved:0,integrated:0,prepared:0,blocked:0,inReview:0,items:[]};
    if(e.study_state==="in_review")g.inReview++;
    if(e.study_state==="approved")g.approved++;
    if(e.integrated)g.integrated++;
    const blockers=[];
    if(e.recovery_blocker)blockers.push("recuperação");
    if(String(e.integration_status??"").startsWith("blocked"))blockers.push(e.integration_status);
    if(e.study_state==="approved"&&!e.integrated){
      if(!e.approval_evidence)blockers.push("aprovação sem evidência");
      if(!verifiedArchive(e))blockers.push("arquivo/hash não confirmado no registro");
      if(String(e.integration_status??"").startsWith("port_prepared"))g.prepared++;
      pending.push({id,title:e.title,batch:e.batch,status:e.integration_status??"pending_port",blockers});
    }
    if(blockers.length)g.blocked++;
    g.items.push({id,title:e.title,state:e.study_state,integrated:!!e.integrated,blockers});
  }
  const size=work.policy?.batch_size;
  if(!Number.isInteger(size)||size<1)issues.push("batch_size inválido");
  for(const g of Object.values(batches)){g.due=g.approved>=size&&g.integrated<g.approved;g.requiresWork=g.approved>g.integrated;g.autoPublish=false;}
  return {issues,discrepancies,batches,pending,counts:{mainIntegrated:[...mi.values()].filter(e=>e.integrated).length,workIntegrated:[...wi.values()].filter(e=>e.integrated).length,pendingApproved:pending.length},publicationGate:"MANUAL_EVIDENCE_REQUIRED",note:"Diagnóstico somente. Nenhum status do registro substitui verificação de bytes, XML, código, implantação ou navegador."};
}
const [workPath,mainPath]=process.argv.slice(2);
if(!workPath||!mainPath){console.error('Uso: node audit/check-finalization.mjs <registro-trabalho.json> <registro-main.json>');process.exit(2);}
const out=check(JSON.parse(readFileSync(workPath,'utf8')),JSON.parse(readFileSync(mainPath,'utf8')));
console.log(JSON.stringify(out,null,2));
if(out.issues.length||out.discrepancies.length||out.pending.length)process.exitCode=1;
