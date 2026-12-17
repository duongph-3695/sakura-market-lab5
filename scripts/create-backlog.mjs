// Tạo issue trên GitHub từ backlog/backlog.mjs theo thứ tự epic → task → subtask,
// gắn quan hệ sub-issue native (REST /sub_issues) và ghi map key → số issue vào backlog/issue-map.json.
// Chạy lại an toàn: key đã có trong issue-map.json thì bỏ qua.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { backlog } from '../backlog/backlog.mjs';

const REPO = 'duongph-3695/sakura-market-lab5';
const SPEC = 'https://github.com/duongph-3695/sakura-fish-market/tree/main/specs';
const MAP = new URL('../backlog/issue-map.json', import.meta.url);
const map = fs.existsSync(MAP) ? JSON.parse(fs.readFileSync(MAP, 'utf8')) : {};
const gh = (args, input) => execFileSync('gh', args, { encoding: 'utf8', input, stdio: ['pipe', 'pipe', 'inherit'] }).trim();

const LABELS = {
  epic: ['5319e7', 'Epic (container)'], task: ['1d76db', 'Issue'], subtask: ['c5def5', 'Sub-issue'],
  fe: ['0e8a16', 'Frontend'], be: ['d93f0b', 'Backend / DB function'], db: ['fbca04', 'Schema / migration'],
  qa: ['bfd4f2', 'Test'], infra: ['5a5a5a', 'Hạ tầng / CI'], question: ['d876e3', 'Làm rõ với khách'],
  investigation: ['f9d0c4', 'PoC / điều tra'], documentation: ['0075ca', 'Tài liệu'],
  '完納奨励金': ['b60205', 'Ràng buộc đặc thù: thưởng thanh toán đúng hạn (tách riêng)'],
};
for (const [name, [color, desc]] of Object.entries(LABELS)) {
  gh(['label', 'create', name, '--repo', REPO, '--color', color, '--description', desc, '--force']);
}

const list = (a) => (a && a.length ? a.map((x) => `- ${x}`).join('\n') : '- (không)');
function body(it) {
  const parent = it.parent ? `**Parent:** #${map[it.parent]}\n\n` : '';
  const deps = it.dependsOn ? `\n**Phụ thuộc:** ${it.dependsOn.map((k) => `#${map[k]}`).join(', ')}\n` : '';
  const kind = it.type === 'epic' ? 'Epic' : it.type === 'subtask' ? 'Sub-issue' : 'Issue';
  let s = `${parent}**Loại:** ${kind} · **Phụ trách (giả định):** ${it.role ?? 'PL'} · **Iteration dự kiến:** ${it.sprint ?? '—'}\n\n`;
  s += `## Mục tiêu\n${it.goal}\n\n## Căn cứ spec LAB-4\n${list(it.spec?.map((x) => '`' + x + '`'))}\n\nBộ spec: ${SPEC}\n`;
  if (it.scope) s += `\n## Phạm vi (làm)\n${list(it.scope)}\n`;
  if (it.out) s += `\n## Không làm\n${list(it.out)}\n`;
  if (it.ac) s += `\n## Tiêu chí xong\n${list(it.ac)}\n- Review code đạt, CI xanh, test quy tắc 100%\n`;
  if (it.type !== 'subtask' && !it.scope && it.type !== 'epic') s += `\n## Chia nhỏ\nXem sub-issue bên dưới. Điểm SWP của issue này = tổng sub-issue.\n`;
  if (it.type === 'epic') s += `\n## Chia nhỏ\nXem sub-issue bên dưới. SWP của epic = tổng các issue con.\n`;
  if (it.note) s += `\n> ${it.note}\n`;
  return s + deps;
}

const order = [...backlog.filter((i) => i.type === 'epic'), ...backlog.filter((i) => i.type === 'task'), ...backlog.filter((i) => i.type === 'subtask')];
for (const it of order) {
  if (map[it.key]) continue;
  const labels = [...new Set([it.type, ...(it.labels || [])])].join(',');
  const url = gh(['issue', 'create', '--repo', REPO, '--title', it.title, '--label', labels, '--body-file', '-'], body(it));
  map[it.key] = Number(url.split('/').pop());
  fs.writeFileSync(MAP, JSON.stringify(map, null, 2));
  if (it.parent) {
    const id = gh(['api', `repos/${REPO}/issues/${map[it.key]}`, '--jq', '.id']);
    gh(['api', '-X', 'POST', `repos/${REPO}/issues/${map[it.parent]}/sub_issues`, '-F', `sub_issue_id=${id}`, '--silent']);
  }
  console.log(it.key, '→ #' + map[it.key]);
}

// Lượt 2: issue có phụ thuộc tới issue tạo sau nó → cập nhật lại body khi đã đủ số.
for (const it of order.filter((i) => i.dependsOn)) {
  gh(['issue', 'edit', String(map[it.key]), '--repo', REPO, '--body-file', '-'], body(it));
}
