# Báo cáo tiến độ — Sprint 1

| | |
|---|---|
| Iteration trên Project | **Sprint 1** (trường `Iteration`, [GitHub Project #2](https://github.com/users/duongph-3695/projects/2)) |
| Thời gian (giả lập) | **2027-01-04 (Thứ Hai) → 2027-01-15 (Thứ Sáu)**, 10 ngày làm việc |
| Ngày báo cáo | 2027-01-15, cuối sprint |
| Dự án | 桜水産市場 運営支援システム: đưa luồng lõi từ prototype lên production |

> Đây là sprint **giả lập** cho bài LAB-5. Trạng thái và comment sự kiện trên các issue được tạo bằng [`scripts/simulate-sprint1.mjs`](scripts/simulate-sprint1.mjs).

## 1. Tóm tắt

- Kế hoạch **46 SWP / 10 work item**. Hoàn thành **31 SWP (67%) / 7 item**.
- Phần còn lại 15 SWP:
  - 1 item chờ review xong: #29 audit;
  - 2 item bị chặn vì **chờ khách quyết định**: #49 chi phí gói Supabase Pro, #36 định nghĩa 完納奨励金.
- Không có lỗi chất lượng: CI với 30 test quy tắc DB đã chạy từ ngày 9, xanh.
- Kết quả quan trọng:
  - đã xử lý 2 rủi ro dữ liệu của prototype: đánh số chứng từ trùng (#52), vượt 参加上限 khi đồng thời (#51);
  - PoC offline trên iPad đạt (#45).
- **Cần khách hàng:**
  1. duyệt chi phí gói Supabase Pro;
  2. trả lời câu hỏi về 完納奨励金 trước **2027-01-20**.

  Hai việc này đang chặn Sprint 2.

## 2. Trạng thái

### 2.1 Phạm vi Sprint 1

| Trạng thái | Số issue | Tổng SWP | Ghi chú |
|---|---|---|---|
| Done | 7 | 31 | #10 format lỗi API, #11 CI, #35 câu hỏi mở khóa (đã có trả lời), #39 engine 奨励金, #45 PoC offline, #51 khóa người mua, #52 bộ đếm chứng từ |
| In Review | 1 | 10 | #29 audit before / after: code xong 14 hàm, reviewer yêu cầu thêm test cho 2 hàm → còn khoảng 1 ngày |
| Blocked | 2 | 5 | #49 gói Supabase Pro (chờ khách duyệt chi phí); #36 định nghĩa số tiền đủ điều kiện và bậc tỷ lệ (khách hẹn 01-20) |
| In Progress | 0 | 0 | |
| Todo | 0 | 0 | |
| **Tổng Sprint 1** | **10** | **46** | Velocity thực: **31 SWP** (≈ 93h) |

### 2.2 Toàn bộ backlog (sau Sprint 1)

| Trạng thái | Số work item | Tổng SWP |
|---|---|---|
| Done | 7 | 31 |
| In Review / Blocked (chuyển Sprint 2) | 3 | 15 |
| Todo (Sprint 2〜4) | 36 | 160 |
| **Tổng** | **46** | **206** |

## 3. Burndown

![Burndown Sprint 1](progress/burndown-sprint1.png)

| Cuối ngày | 01-04 | 01-05 | 01-06 | 01-07 | 01-08 | 01-11 | 01-12 | 01-13 | 01-14 | 01-15 |
|---|---|---|---|---|---|---|---|---|---|---|
| Kế hoạch (SWP còn) | 41,4 | 36,8 | 32,2 | 27,6 | 23,0 | 18,4 | 13,8 | 9,2 | 4,6 | 0 |
| Thực tế (SWP còn) | 46 | 45 | 45 | 41 | 41 | 35 | 30 | 26 | 21 | **15** |
| Issue đóng trong ngày | — | #35 | — | #51 | — | #52 | #39 | #10 | #11 | #45 |

Dữ liệu: [`progress/sprint1-burndown.json`](progress/sprint1-burndown.json).

**Thực tế lệch kế hoạch ở đâu:**
- **Tuần đầu chậm hẳn** (còn 41 / 46 sau 5 ngày):
  - #52 bộ đếm chứng từ và #51 khóa dòng đều là migration có test đồng thời; phải làm tuần tự vì cùng sửa hàm `confirm_trade_internal`;
  - #11 CI mất thêm 2 ngày vì image Postgres của GitHub Actions khác version với Supabase (15 vs 17).
- **Tuần 2 bắt kịp tốc độ** (giảm khoảng 5 SWP / ngày), nhưng không bù được tuần đầu.
- **15 SWP còn lại không phải do làm chậm.** 5 SWP bị chặn bởi quyết định của khách (#49, #36), 10 SWP là #29 đang review. Nếu khách trả lời đúng hẹn, phần bị chặn xong trong 2 ngày đầu Sprint 2.

## 4. Rủi ro trễ tiến độ

| Rủi ro | Issue | Ảnh hưởng tới mốc nào | Hành động | Ai làm, khi nào |
|---|---|---|---|---|
| **Kế hoạch Sprint 2 vượt năng lực.** Kế hoạch gốc 68 SWP + 15 SWP chuyển sang = 83 SWP, trong khi velocity thực 31 SWP | Toàn Sprint 2 (#13, #30, #31, #43…) | Hết Sprint 4 (2027-02-26): dự báo thiếu khoảng 1 sprint nếu giữ velocity 31 | Họp lập kế hoạch Sprint 2: giữ ≤ 40 SWP, ưu tiên item chặn người khác (#53 thuế, #30 outbox). Đề xuất khách: thêm 1 sprint, hoặc dời #27 file bằng chứng và #47 offline sang đợt sau | PL, 2027-01-18 (sprint planning) |
| **Khách chưa duyệt chi phí Supabase Pro** → chưa có PITR | #49, #50 | NFR RTO / RPO, điều kiện trước go-live; diễn tập #50 ở Sprint 2 | Gửi bảng chi phí so sánh Free / Pro kèm rủi ro mất dữ liệu; hạn trả lời 01-22. Quá hạn thì làm diễn tập trên project staging gói Pro tạm thời (chi phí bên mình chịu 1 tháng) | PL gửi 01-18; BE-2 chuẩn bị staging |
| **Định nghĩa 完納奨励金 chưa chốt** | #36 → #40, #43 (và #42, #41) | Sprint 2: bộ golden test #43 phải viết lại nếu đổi định nghĩa; mốc chạy thử 奨励金 kỳ 2027-01 | Viết #43 theo 2 phương án (trước / sau thuế) để chạy ngay khi có câu trả lời; #40 làm sau 01-20 | PL nhắc khách 01-19; QA-1 viết vector 01-18〜01-20 |
| **#29 chưa review xong** chặn #26 (thuế + audit cho reverse / delta) | #29 → #26 | Sprint 3 | Ưu tiên review #29 ngày 01-18, giới hạn sửa ≤ 1 ngày | Reviewer BE-1, 01-18 |
| **Safari xóa dữ liệu offline** của PWA không mở trong 7 ngày (phát hiện ở PoC #45) | #47 | Sprint 4 | Thiết kế: đồng bộ ngay khi có mạng, cảnh báo khi còn bản ghi chưa gửi quá 1 giờ (PREMISE S5) | FE-2, khi bắt đầu #47 |
| **Cách làm tròn thuế là giả định** (floor theo giao dịch) | #53, #26, #54 | Sprint 2〜3: đổi cách tính thì phải backfill lại thuế | Gửi kèm câu hỏi thuế trong buổi họp 01-20 với khách | PL, 01-20 |

## 5. Kế hoạch Sprint 2 (đề xuất, chờ chốt ngày 01-18)

- Hoàn tất phần chuyển sang: #29, #36 (khi khách trả lời), #49 (khi duyệt).
- Ưu tiên: #53 thuế, #30 outbox (chặn #16, #18, #55), #38 + #43 (完納奨励金), #25 hủy sau khóa.
- Dời sang Sprint 3: #13 MFA (10 SWP), #50 diễn tập PITR (phụ thuộc #49).
