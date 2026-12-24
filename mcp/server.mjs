import { McpServer } from '@modelcontextprotocol/server';
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import * as z from 'zod/v4';
import fs from 'node:fs';
const read=(p)=>fs.existsSync(p)?JSON.parse(fs.readFileSync(p,'utf8')):[];
serveStdio(()=>{
 const server=new McpServer({name:'bookstore-qa',version:'0.1.0'});
 server.registerTool('list_stories',{description:'Read locally approved Jira story snapshot',inputSchema:z.object({})},async()=>({content:[{type:'text',text:JSON.stringify(read('requirements/stories.json'))}]}));
 server.registerTool('draft_test_cases',{description:'Draft test cases from local acceptance criteria; read only',inputSchema:z.object({storyKey:z.string()})},async({storyKey})=>{
  const s=read('requirements/stories.json').find(x=>x.key===storyKey);
  return {content:[{type:'text',text:JSON.stringify(s? s.acceptanceCriteria.map((a,i)=>({id:`${storyKey}-TC-${i+1}`,step:`Verify ${a}`,expected:a,reviewRequired:true})): {error:'Story not found'})}]};
 });
 server.registerTool('triage_results',{description:'Read latest locally generated Playwright triage report',inputSchema:z.object({})},async()=>({content:[{type:'text',text:JSON.stringify(read('artifacts/triage.json'))}]}));
 return server;
});
