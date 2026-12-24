import fs from 'node:fs';
const file=process.argv[2]||'artifacts/results.json';
if(!fs.existsSync(file)){console.error(`Missing ${file}; run Playwright first.`);process.exit(2)}
const report=JSON.parse(fs.readFileSync(file,'utf8'));
const output=[];
function walk(suite,path=[]){
 for(const spec of suite.specs||[]) for(const test of spec.tests||[]){
  const results=test.results||[];
  const failures=results.filter(r=>r.status==='failed'||r.status==='timedOut');
  const final=results.at(-1)?.status||'unknown';
  const status=failures.length && final==='passed'?'flaky':failures.length?'failed':final;
  const errors=failures.flatMap(r=>[r.error?.message,...(r.errors||[]).map(e=>e.message)].filter(Boolean));
  const msg=errors.join(' ').toLowerCase();
  const category=/timeout|timed out/.test(msg)?'timeout / slow dependency':/locator|strict mode|not found|element/.test(msg)?'locator or UI change':/net::|econn|503|502/.test(msg)?'environment / network':'needs investigation';
  output.push({test:spec.title,story:(spec.title.match(/SCRUM-\d+/)||[])[0]||null,status,attempts:results.length,category,evidence:errors.slice(0,2).map(x=>x.slice(0,600)),recommendation:status==='flaky'?'Investigate retry trace and isolate state; do not increase timeout blindly':status==='failed'?'Reproduce and inspect trace, screenshot, logs':'No action'});
 }
 for(const child of suite.suites||[])walk(child,[...path,suite.title]);
}
for(const suite of report.suites||[])walk(suite);
fs.mkdirSync('artifacts',{recursive:true});
fs.writeFileSync('artifacts/triage.json',JSON.stringify(output,null,2));
console.log(JSON.stringify({total:output.length,flaky:output.filter(x=>x.status==='flaky').length,failed:output.filter(x=>x.status==='failed').length},null,2));
