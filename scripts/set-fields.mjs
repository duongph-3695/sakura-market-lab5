// Gán Loại / Phụ trách (giả định) / Iteration / Status=Todo cho mọi item theo backlog.mjs.
import fs from 'node:fs';
import { backlog } from '../backlog/backlog.mjs';
import { loadProject, setField } from './project-lib.mjs';
const map = JSON.parse(fs.readFileSync(new URL('../backlog/issue-map.json', import.meta.url), 'utf8'));
const { field, itemByIssue } = loadProject();
const KIND = { epic: 'Epic', task: 'Issue', subtask: 'Sub-issue' };
for (const it of backlog) {
  const item = itemByIssue[map[it.key]];
  setField(item.id, field('Loại'), KIND[it.type]);
  setField(item.id, field('Phụ trách (giả định)'), it.role ?? 'PL');
  setField(item.id, field('Status'), 'Todo');
  if (it.type !== 'epic') setField(item.id, field('Iteration'), it.sprint);
  process.stdout.write('.');
}
console.log(' done');
