// swp-to-project: ghi SWP + giờ ước lượng từ swp-final.json lên GitHub Project, rồi đọc lại để kiểm.
import fs from 'node:fs';
import { loadProject, setField } from '../../scripts/project-lib.mjs';

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith('--'));
const dry = args.includes('--dry-run');
const hIdx = args.indexOf('--hours-per-swp');
const HPS = hIdx >= 0 ? Number(args[hIdx + 1]) : 3;
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

if (!['accepted', 'calibrated', 'skipped'].includes(data.calibrationStatus)) {
  console.error('STOP: calibrationStatus =', data.calibrationStatus); process.exit(2);
}
const byIssue = Object.fromEntries(data.rows.map((r) => [r.issue, r]));
const hours = (r) => r.kind === 'leaf' ? r.swp * HPS : r.children.reduce((a, c) => a + hours(byIssue[c]), 0);
for (const r of data.rows.filter((x) => x.kind === 'container')) {
  const sum = r.children.reduce((a, c) => a + byIssue[c].swp, 0);
  if (sum !== r.swp) { console.error(`STOP: #${r.issue} SWP ${r.swp} ≠ tổng con ${sum}`); process.exit(3); }
}
const plan = data.rows.map((r) => ({ issue: r.issue, kind: r.kind, swp: r.swp, hours: hours(r) }));
console.table(plan.slice(0, 5));
const leaf = plan.filter((p) => byIssue[p.issue].kind === 'leaf');
console.log(`items ${plan.length} | leaf SWP ${leaf.reduce((a, p) => a + p.swp, 0)} | leaf giờ ${leaf.reduce((a, p) => a + p.hours, 0)} | hours/SWP ${HPS}`);
if (dry) process.exit(0);

let { field, itemByIssue } = loadProject();
for (const p of plan) {
  const item = itemByIssue[p.issue];
  setField(item.id, field('SWP'), p.swp);
  setField(item.id, field('Giờ ước lượng'), p.hours);
}
({ itemByIssue } = loadProject());
// gh trả tên field đã viết thường làm key (vd "swp", "giờ ước lượng")
const val = (item, name) => item[Object.keys(item).find((k) => k.toLowerCase() === name.toLowerCase())];
const mismatch = plan.filter((p) => val(itemByIssue[p.issue], 'SWP') !== p.swp || val(itemByIssue[p.issue], 'Giờ ước lượng') !== p.hours);
console.log(`đã ghi ${plan.length} item | lệch sau khi đọc lại: ${mismatch.length}`, mismatch.map((m) => '#' + m.issue).join(' '));
