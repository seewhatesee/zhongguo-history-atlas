import fs from 'node:fs';
import assert from 'node:assert/strict';
const events=JSON.parse(fs.readFileSync('src/data/events.json','utf8'));
const periods=JSON.parse(fs.readFileSync('src/data/periods.json','utf8'));
const seen=new Set();
for(const e of events){assert(e.status==='reviewed','Only reviewed records may enter public dataset');assert(!seen.has(e.id));seen.add(e.id);assert(periods.some(p=>p.id===e.period&&e.year>=p.start&&e.year<=p.end));assert(Number.isFinite(e.lat)&&Math.abs(e.lat)<=90&&Number.isFinite(e.lng)&&Math.abs(e.lng)<=180);assert(e.title&&e.summary&&e.critique);assert(e.sources.length&&e.sources.every(s=>s.url?.startsWith('https://')&&s.note));}
console.log('Public dataset passed:',events.length,'reviewed records;',periods.length,'periods');
if(fs.existsSync('dist')){const draftFile='src/data/drafts.local.json';if(fs.existsSync(draftFile)){const drafts=JSON.parse(fs.readFileSync(draftFile,'utf8'));for(const f of fs.readdirSync('dist/assets').filter(f=>f.endsWith('.js'))){const js=fs.readFileSync('dist/assets/'+f,'utf8');for(const d of drafts)assert(!js.includes(d.title),'Draft leaked: '+d.title)}}console.log('Public build draft exclusion passed')}
