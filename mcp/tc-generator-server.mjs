import { McpServer } from '@modelcontextprotocol/server';
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import * as z from 'zod/v4';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const appRoot = process.argv[2] || process.env.TC_GENERATOR_ROOT;

function runPython(script) {
  if (!appRoot) {
    throw new Error('TC_GENERATOR_ROOT is not configured.');
  }

  const resolvedRoot = path.resolve(appRoot);
  if (!fs.existsSync(path.join(resolvedRoot, 'services.py'))) {
    throw new Error(`Test-case generator not found: ${resolvedRoot}`);
  }

  const python = process.platform === 'win32'
    ? path.join(resolvedRoot, '.venv', 'Scripts', 'python.exe')
    : path.join(resolvedRoot, '.venv', 'bin', 'python');
  if (!fs.existsSync(python)) {
    throw new Error(`Test-case generator virtual environment not found: ${python}`);
  }

  const result = spawnSync(
    python,
    ['-c', script],
    {
      cwd: resolvedRoot,
      encoding: 'utf8',
      env: process.env,
      windowsHide: true,
      timeout: 120000,
    },
  );

  if (result.error) {
    throw result.error;
  }
  if (result.status !== 0) {
    throw new Error((result.stderr || result.stdout || 'Python command failed').trim());
  }
  return (result.stdout || '').trim();
}

if (process.argv.includes('--test')) {
  if (!appRoot) {
    console.error('TC_GENERATOR_ROOT is not configured.');
    process.exit(1);
  }
  const resolvedRoot = path.resolve(appRoot);
  console.log(`tc-generator-app: ${fs.existsSync(path.join(resolvedRoot, 'services.py')) ? 'ready' : 'not found'} (${resolvedRoot})`);
  process.exit(0);
}

serveStdio(() => {
  const server = new McpServer({
    name: 'tc-generator',
    version: '0.1.0',
  });

  server.registerTool(
    'fetch_jira_story',
    {
      description: 'Read a Jira user story through the test-case generator integration.',
      inputSchema: z.object({
        jiraIssueId: z.string().min(1),
      }),
    },
    async ({ jiraIssueId }) => {
      const escapedIssue = JSON.stringify(jiraIssueId);
      const output = runPython(`
import json
from services import fetch_story_from_jira
print(json.dumps({"issue": ${escapedIssue}, "story": fetch_story_from_jira(${escapedIssue})}))
`);
      return {
        content: [{ type: 'text', text: output }],
      };
    },
  );

  server.registerTool(
    'generate_test_cases',
    {
      description: 'Generate test cases from pasted Jira text or acceptance criteria.',
      inputSchema: z.object({
        userStory: z.string().min(1),
        jiraIssueId: z.string().optional(),
      }),
    },
    async ({ userStory, jiraIssueId }) => {
      const escapedStory = JSON.stringify(userStory);
      const output = runPython(`
import json
from services import generate_test_cases_from_story
print(json.dumps(generate_test_cases_from_story(${escapedStory}), ensure_ascii=False))
`);
      return {
        content: [{
          type: 'text',
          text: JSON.stringify({
            jiraIssueId: jiraIssueId || null,
            generated: JSON.parse(output),
            outwardActionsAllowed: false,
            reviewRequired: true,
          }),
        }],
      };
    },
  );

  server.registerTool(
    'build_xray_suite',
    {
      description: 'Build an Xray-compatible suite from reviewed test cases without pushing it.',
      inputSchema: z.object({
        storyId: z.string().min(1),
        epicId: z.string().optional(),
        epicTitle: z.string().optional(),
        testCases: z.array(z.record(z.any())).min(1),
      }),
    },
    async ({ storyId, epicId, epicTitle, testCases }) => {
      const payload = JSON.stringify({ storyId, epicId: epicId || '', epicTitle: epicTitle || '', testCases });
      const escapedPayload = JSON.stringify(payload);
      const output = runPython(`
import json
from services import build_xray_suite_json
payload = json.loads(${escapedPayload})
print(json.dumps(build_xray_suite_json(
    payload["storyId"],
    payload["epicId"],
    payload["epicTitle"],
    payload["testCases"],
), ensure_ascii=False))
`);
      return {
        content: [{
          type: 'text',
          text: JSON.stringify({
            xraySuite: JSON.parse(output),
            pushAllowed: false,
            reviewRequired: true,
          }),
        }],
      };
    },
  );

  return server;
});
