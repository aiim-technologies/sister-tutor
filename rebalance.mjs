import fs from 'node:fs';
const p=new URL('./functions/_lib/year1-block2-stage17-data.js',import.meta.url);
let s=fs.readFileSync(p,'utf8');
const json=s.replace(/^\/\/[^\n]*\nexport default /,'').replace(/;\s*$/,'');
const b=JSON.parse(json); const m=b.learningModules.find(x=>x.courseId==='nursing-foundation-ii');
for (let si=0;si<m.sections.length;si++) for(let i=0;i<m.sections[si].questions.length;i++) {
 const q=m.sections[si].questions[i]; const shift=(i+si)%4;
 if(shift){q.options=[...q.options.slice(-shift),...q.options.slice(0,-shift)];q.answer=shift;}
}
fs.writeFileSync(p,`// Stage 19: Nursing Foundation II expansion. New items are unverified drafts.\nexport default ${JSON.stringify(b)};\n`);
