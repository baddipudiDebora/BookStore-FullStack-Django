import fs from 'node:fs';
const stories=JSON.parse(fs.readFileSync('requirements/stories.json','utf8'));
const rows=stories.flatMap(s=>s.acceptanceCriteria.map((criterion,i)=>({id:`${s.key}-TC-${String(i+1).padStart(2,'0')}`,story:s.key,title:s.title,preconditions:'Seeded BookStore data; application running',steps:[`Navigate to relevant ${s.title} page`,`Perform action: ${criterion}`],expected:criterion,status:'Draft - needs review'})));
fs.mkdirSync('generated',{recursive:true});
fs.writeFileSync('generated/test-cases.json',JSON.stringify(rows,null,2));
const escape=s=>'"'+String(s).replaceAll('"','""')+'"';
fs.writeFileSync('generated/test-cases.csv',[['Test ID','Story','Summary','Preconditions','Steps','Expected Result','Status'],...rows.map(r=>[r.id,r.story,r.title,r.preconditions,r.steps.join(' | '),r.expected,r.status])].map(r=>r.map(escape).join(',')).join('\n')+'\n');
console.log(`Generated ${rows.length} draft test cases; human review required before Xray import.`);
