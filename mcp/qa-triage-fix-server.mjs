import { McpServer } from '@modelcontextprotocol/server';
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import * as z from 'zod/v4';
import fs from 'node:fs';
import path from 'node:path';

const skillRoot = process.argv[2] || process.env.QA_SKILL_ROOT;
const skills = {
  'triage-failure': 'skills/triage-failure/SKILL.md',
  'fix-automation-script': 'skills/fix-automation-script/SKILL.md',
};

function readSkill(skillName) {
  if (!skillRoot) {
    throw new Error('QA_SKILL_ROOT is not configured.');
  }

  const relativePath = skills[skillName];
  if (!relativePath) {
    throw new Error(`Unknown QA skill: ${skillName}`);
  }

  const skillPath = path.resolve(skillRoot, relativePath);
  if (!fs.existsSync(skillPath)) {
    throw new Error(`QA skill not found: ${skillPath}`);
  }

  return fs.readFileSync(skillPath, 'utf8');
}

if (process.argv.includes('--test')) {
  if (!skillRoot) {
    console.error('QA_SKILL_ROOT is not configured.');
    process.exit(1);
  }

  for (const skillName of Object.keys(skills)) {
    console.log(`${skillName}: ${readSkill(skillName).length} characters`);
  }
  process.exit(0);
}

serveStdio(() => {
  const server = new McpServer({
    name: 'qa-triage-fix',
    version: '0.1.0',
  });

  server.registerTool(
    'list_qa_skills',
    {
      description: 'List the local QA triage and automation-fix skills.',
      inputSchema: z.object({}),
    },
    async () => ({
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            skillRoot,
            skills: Object.keys(skills),
          }),
        },
      ],
    }),
  );

  server.registerTool(
    'read_qa_skill',
    {
      description: 'Read a local QA Markdown skill and its guardrails.',
      inputSchema: z.object({
        skill: z.enum(['triage-failure', 'fix-automation-script']),
      }),
    },
    async ({ skill }) => ({
      content: [
        {
          type: 'text',
          text: readSkill(skill),
        },
      ],
    }),
  );

  server.registerTool(
    'prepare_failure_triage',
    {
      description: 'Prepare a read-only failure-triage prompt from the triage-failure skill.',
      inputSchema: z.object({
        failureSummary: z.string(),
        testId: z.string().optional(),
        evidence: z.string().optional(),
      }),
    },
    async ({ failureSummary, testId, evidence }) => ({
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            skill: 'triage-failure',
            instructions: readSkill('triage-failure'),
            input: {
              failureSummary,
              testId: testId || null,
              evidence: evidence || null,
            },
            outwardActionsAllowed: false,
            writeActionsAllowed: false,
          }),
        },
      ],
    }),
  );

  server.registerTool(
    'prepare_script_fix',
    {
      description: 'Prepare an approval-gated automation script-fix request from the fix-automation-script skill.',
      inputSchema: z.object({
        ticketKey: z.string().optional(),
        failureSummary: z.string(),
        testId: z.string().optional(),
        evidence: z.string().optional(),
      }),
    },
    async ({ ticketKey, failureSummary, testId, evidence }) => ({
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            skill: 'fix-automation-script',
            instructions: readSkill('fix-automation-script'),
            input: {
              ticketKey: ticketKey || null,
              failureSummary,
              testId: testId || null,
              evidence: evidence || null,
            },
            outwardActionsAllowed: false,
            writeActionsAllowed: false,
            approvalRequiredFor: [
              'commits',
              'pushes',
              'pull-request or merge-request changes',
              'Jira comments',
              'ticket title changes',
              'ticket status changes',
            ],
          }),
        },
      ],
    }),
  );

  return server;
});
