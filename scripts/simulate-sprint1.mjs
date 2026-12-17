// Giả lập kết thúc Sprint 1 (2027-01-04 → 2027-01-15): đặt Status trên Project, comment sự kiện, đóng issue Done.
// Dữ liệu sự kiện cũng là nguồn cho progress/sprint1-events.json (burndown).
import fs from 'node:fs';
import { gh, REPO, loadProject, setField } from './project-lib.mjs';

export const events = [
  { issue: 35, status: 'Done', doneDay: 2, date: '2027-01-05', comment: '[Sprint 1 · giả lập] Khách trả lời 01-05: mở khóa 業務日 **chỉ cần 1 người (SETTLEMENT) + lý do**, không cần người thứ 2. Bắt buộc ghi audit và hiện cảnh báo. Spec giữ nguyên thiết kế LAB-4; PREMISE.md cập nhật mục "Hướng đã chốt".' },
  { issue: 51, status: 'Done', doneDay: 4, date: '2027-01-07', comment: '[Sprint 1 · giả lập] Xong. 10 lần chạy song song 2 phiên cho T02: không lần nào vượt 参加上限, không deadlock (thứ tự khóa lot → người mua).' },
  { issue: 52, status: 'Done', doneDay: 6, date: '2027-01-11', comment: '[Sprint 1 · giả lập] Xong. Backfill last_no từ số lớn nhất hiện có; 20 phiên đồng thời không lỗi unique; dãy A / S tách riêng.' },
  { issue: 39, status: 'Done', doneDay: 7, date: '2027-01-12', comment: '[Sprint 1 · giả lập] Xong. calc_incentive tách thành hàm thuần, 14 ca biên pass; kết quả kỳ 2026-10 không đổi so với prototype.' },
  { issue: 10, status: 'Done', doneDay: 8, date: '2027-01-13', comment: '[Sprint 1 · giả lập] Xong. Mọi route trả errors[]; 404 cho LOT_NOT_FOUND / NOT_FOUND.' },
  { issue: 11, status: 'Done', doneDay: 9, date: '2027-01-14', comment: '[Sprint 1 · giả lập] Xong. CI chạy 30 test quy tắc + tsc + build; PR thử bỏ check SAME_PERSON bị chặn. Trễ 2 ngày do image Postgres của Actions khác version (15 vs 17).' },
  { issue: 45, status: 'Done', doneDay: 10, date: '2027-01-15', comment: '[Sprint 1 · giả lập] PoC xong: iPad Safari giữ 50 lot offline 30 phút, đồng bộ lại đủ. Phát hiện Safari xóa IndexedDB sau 7 ngày không mở PWA → ghi vào rủi ro, T38 phải đồng bộ ngay khi có mạng.' },
  { issue: 29, status: 'In Review', comment: '[Sprint 1 · giả lập] Code xong 14 hàm, đang review. Reviewer yêu cầu thêm test before / after cho decide_correction và lock_business_day → chuyển sang Sprint 2 (còn ~1 ngày).' },
  { issue: 49, status: 'Blocked', comment: '[Sprint 1 · giả lập] **Blocked:** khách chưa duyệt chi phí gói Supabase Pro (hạ tầng định kỳ, ngoài baseline). Region Vercel hnd1 đã đặt xong. Chặn luôn #50 (diễn tập PITR).' },
  { issue: 36, status: 'Blocked', comment: '[Sprint 1 · giả lập] **Blocked:** đã gửi câu hỏi 01-06, khách hẹn trả lời sau họp ban quản lý 01-20. Ảnh hưởng #40 (lọc đối tượng) và #43 (golden vector) ở Sprint 2.' },
];
const containers = { 1: 'In Progress', 12: 'Blocked', 4: 'In Progress', 23: 'In Progress', 7: 'In Progress', 8: 'In Progress', 6: 'In Review', 9: 'In Progress' };

if (process.argv[1].endsWith('simulate-sprint1.mjs')) {
  const { field, itemByIssue } = loadProject();
  for (const e of events) {
    setField(itemByIssue[e.issue].id, field('Status'), e.status);
    gh(['issue', 'comment', String(e.issue), '--repo', REPO, '--body', e.comment]);
    if (e.status === 'Done') gh(['issue', 'close', String(e.issue), '--repo', REPO, '--reason', 'completed']);
  }
  for (const [n, s] of Object.entries(containers)) setField(itemByIssue[n].id, field('Status'), s);
  fs.mkdirSync(new URL('../progress/', import.meta.url), { recursive: true });
  fs.writeFileSync(new URL('../progress/sprint1-events.json', import.meta.url), JSON.stringify({ iteration: 'Sprint 1', from: '2027-01-04', to: '2027-01-15', workingDays: 10, events }, null, 1));
  console.log('ok');
}
