# PREMISE — Backlog LAB-5 khác bản LAB-4 đã nộp ở đâu

Bản LAB-4 làm căn cứ: [`sakura-fish-market/specs`](https://github.com/duongph-3695/sakura-fish-market/tree/main/specs), commit `879f7fb`, nộp ngày 2026-12-11.

Các thay đổi dưới đây chỉ phát sinh khi break task và giả lập Sprint 1. Bộ spec LAB-4 **không nộp lại**. Chỗ cần sửa được ghi ở cột "Trước → sau" và theo dõi bằng issue.

## 1. Spec thêm / bỏ / sửa so với LAB-4

| # | Spec (mã / file LAB-4) | Thêm / Bỏ / Sửa | Trước → sau | Vì sao | Issue bị ảnh hưởng |
|---|---|---|---|---|---|
| S1 | `SAKURA_DESIGN.md §11 Q4`, `API-CLS-02` "Câu hỏi mở", `SK_DAILY_CLOSING §6` | Sửa | Mở khóa 業務日: "TBD, có thể cần người thứ 2 duyệt" → **chốt: 1 người SETTLEMENT + lý do bắt buộc + audit** | Câu trả lời của khách ở Sprint 1 (giả lập, comment trên #35) | #35 (đóng), #32 không phải thêm bước duyệt |
| S2 | `CALCULATE_INCENTIVE_TECH.md §5`, `SK_INCENTIVE_SPEC` | Sửa | Đối tượng thưởng: "mọi người có dữ liệu thu tiền (prototype), A03 nói chỉ 仲卸 / 売買参加者 — cần làm rõ" → **thiết kế lọc theo `kind` ∈ {intermediary, trading_participant}**, chờ khách xác nhận lại ở #36 | Khi break, thấy spec LAB-4 chỉ ghi "khác prototype" mà không chốt hành vi. Dev không có căn cứ để làm | #40, #43 |
| S3 | `SK_INCENTIVE_SPEC §4.3 A-4` | Sửa | Hiển thị version tỷ lệ áp dụng: lấy từ `API-RAT-01` rồi tự lọc ở client → **API-INC-01 trả luôn `appliedRateVersion`** do server chọn theo cuối kỳ | Khi break: để client tự chọn version là lặp lại quy tắc ADR-005 ở 2 nơi, dễ lệch | #38 |
| S4 | `API-COR-01_API.md` | Sửa | Request chưa có file bằng chứng → **thêm `attachments[]`** (tối đa 5 file, 10MB / file, ảnh / PDF) | Spec LAB-4 chỉ để "task LAB-5" ở Other Notes, chưa có hợp đồng | #27 |
| S5 | `ADR-007` (Proposed) | Sửa (bổ sung Hệ quả) | "PWA + IndexedDB queue" → **thêm điều kiện: đồng bộ ngay khi có mạng, không giữ hàng đợi quá 1 ngày** | Kết quả PoC #45: Safari xóa dữ liệu IndexedDB của PWA không mở trong 7 ngày | #47 |
| S6 | (chưa có) SCR-504 xử lý xung đột 要確認 | Thêm | Không có spec → **viết spec BM-2-901-51 + wireframe** trước khi làm hàng đợi offline | LAB-4 để ngoài phạm vi, nhưng #47 cần màn hình này. Phát hiện khi break | #48, #47 |

## 2. Giả định bổ sung

| # | Giả định | Chỗ spec / RFP để ngỏ | Ảnh hưởng tới issue / estimate |
|---|---|---|---|
| G-A | **1 SWP = 3 giờ**, áp đồng nhất cho mọi leaf; container = tổng con | Spec / RFP không có quy đổi; skill estimate-swp không suy ra giờ | Mọi trường "Giờ ước lượng" trên Project. Tổng 618h |
| G-B | Đội làm backlog này tương đương **~2 FTE** (các vai trò BE-1 / BE-2 / FE-1 / FE-2 / QA-1 / PL chia thời gian với phần baseline còn lại). Iteration 2 tuần, Sprint 1 bắt đầu 2027-01-04 | RFP không quy định đội hình; LAB-1 có đội cao điểm 6–7 người cho toàn baseline | Năng lực kế hoạch khoảng 46–52 SWP / sprint; 4 sprint |
| G-C | Thuế làm tròn **xuống** (`floor(amount × rate / 100)`) theo từng giao dịch | RFP nói có thuế ở dữ liệu kế toán nhưng không nói cách làm tròn | #53, #26, #54. Đổi sang làm tròn theo hóa đơn tháng thì +3 đến 5 SWP |
| G-D | `batch code` trong CSV kế toán = `YYYYMMDD-{số lần xuất}` (lần xuất lại tăng số) | Spec LAB-4 (EV1) chỉ liệt kê cột, không định nghĩa | #54, #56 |
| G-E | File bằng chứng 訂正: tối đa 5 file, 10MB / file, ảnh JPEG / PNG hoặc PDF, giữ 3 năm theo chính sách lưu trữ chung | RFP chỉ nói cần bằng chứng và thời gian giữ | #27 |
| G-F | Người đổi trạng thái tư cách vẫn là **SETTLEMENT** cho tới khi khách trả lời | RFP FR-PARTY-01 ghi "運用担当者", spec LAB-4 để TBD | #16. Đổi vai trò: chỉ sửa `require_role`, không đổi estimate |
| G-G | Danh mục 等級 tạm `特上 / 上 / 中 / 並` (giữ giả định P1 của LAB-4) | RFP không có danh mục | #20 |

## 3. Hướng đã chốt

| Vấn đề | Các phương án ở LAB-4 | Phương án chốt | Vì sao |
|---|---|---|---|
| Mở khóa 業務日 | (a) 1 người + lý do; (b) 2 người duyệt | **(a)** | Khách trả lời ở #35. Giữ đơn giản cho thao tác ngoại lệ; audit đủ để truy vết |
| Gửi email thông báo | "SMTP / Resend" (SAKURA_DESIGN §3) | **Resend qua Supabase Edge Function** | Có SDK, retry do outbox của mình quản lý, không phải dựng SMTP |
| Nơi chạy batch (EV1〜EV5) | pg_cron hoặc cron của Vercel | **pg_cron** gọi hàm DB; riêng gửi email gọi Edge Function | Quy tắc nằm trong DB (ADR-002); Vercel Hobby giới hạn cron |
| Offline hiện trường | ADR-007 Proposed: PWA + IndexedDB, cần PoC | **Giữ ADR-007**, kèm điều kiện ở S5 | PoC #45 đạt: 50 lot / 30 phút không mất bản ghi |
| Quy đổi ra giờ | LAB-1 ước theo 人日 từng chức năng; LAB-4 không có | **SWP × 3h** (G-A) | Một quy tắc áp đều, kiểm được trên 5 issue mẫu người đã duyệt (xem `estimate.md`) |
| せり trả về người thắng lỗi (`error_extra.index`) | CONFIRM_TRADE_TECH ghi "đích", chưa có issue riêng | **Gộp vào #53** (cùng sửa response API-TRD-03 / 04) | Cùng 1 lần sửa hợp đồng response; tách riêng sẽ sửa 2 lần cùng chỗ |
