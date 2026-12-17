# Task breakdown — từ spec LAB-4 sang backlog GitHub Project

Project: https://github.com/users/duongph-3695/projects/2 · Nguồn backlog: [`backlog/backlog.mjs`](backlog/backlog.mjs) (tạo issue bằng [`scripts/create-backlog.mjs`](scripts/create-backlog.mjs))

**Quy mô:** 9 epic → 39 issue → 11 sub-issue. Tổng 59 issue, trong đó **46 work item được chấm điểm** (leaf).

## 1. Nguyên tắc chia task

**Độ hạt — chia tới đâu thì dừng:**
- 1 issue = **1 sản phẩm giao được, kiểm được độc lập**, 1 người làm xong trong ≤ 2 ngày (≈ ≤ 16h ≈ ≤ 5–6 SWP). Một số issue vượt mức này được giữ nguyên có lý do, xem bảng ở mục 2.
- Màn hình và hàm DB của cùng 1 spec **tách 2 issue** khi người làm khác nhau (FE / BE), ví dụ #15 SK_PARTICIPANT_DETAIL và #16 API-PTC-03.
- Câu hỏi cho khách là **issue riêng** (nhãn `question`, có điểm), vì nó chặn issue khác và phải theo dõi được trên board.

**Khi nào tách sub-issue:** khi 1 hạng mục kỹ thuật trong spec gồm nhiều phần **khác chuyên môn hoặc giao ở sprint khác nhau**, nhưng vẫn cần 1 chỗ nhìn chung.

| Issue cha | Sub-issue | Lý do tách |
|---|---|---|
| #12 Hạ tầng production | #49 cấu hình, #50 diễn tập PITR | Diễn tập phải chờ cấu hình, khác sprint |
| #23 CONFIRM_TRADE thiết kế đích | #51 khóa dòng, #52 bộ đếm chứng từ, #53 thuế | 3 gap độc lập (G6, G1, G4), migration riêng |
| #34 EV1 xuất CSV kế toán | #54 tạo CSV, #55 job + retry, #56 API tải / xuất lại | Nội dung file, vận hành, quyền tải là 3 việc kiểm khác nhau |
| #37 Nhập CSV thu tiền | #57 parse + validate, #58 màn hình, #59 job 11:00 | BE / FE / hạ tầng |

**Định nghĩa xong (DoD), ghi ở mọi issue:**
- đạt "Tiêu chí xong" riêng của issue;
- review code đạt;
- CI xanh, gồm 30 test quy tắc DB 100%;
- spec LAB-4 liên quan được cập nhật nếu hành vi đổi.

Issue `question`: xong khi có câu trả lời của khách, ghi vào spec / PREMISE.

**Cách dùng trên Project:**
- Quan hệ **sub-issue native** của GitHub, cộng dòng `**Parent:** #N` trong body để skill estimate-swp đọc được phân cấp.
- Trường `Loại` = Epic / Issue / Sub-issue.
- Chỉ **leaf** được chấm SWP. SWP của container = **tổng con**, không chấm lại.
- `Iteration` gán cho mọi issue và sub-issue; epic không gán.
- `Phụ trách (giả định)` là vai trò, không phải tài khoản thật.

## 2. Spec → issue

| Spec LAB-4 | Epic | Issue / sub-issue | Phần spec chưa thành issue và vì sao |
|---|---|---|---|
| `api-conventions.md`, `error-codes.md` (G8) | #1 | #10 | — |
| ADR-002 (CI cho test quy tắc) | #1 | #11 | — |
| ADR-001, SAKURA_DESIGN §8 N3 / N4, §10 D1 | #1 | #12 → #49, #50 | — |
| SAKURA_DESIGN §7 (MFA, khóa, timeout) | #1 | #13 (10 SWP, giữ 1 issue vì 3 phần cùng cấu hình Supabase Auth, tách ra không giao độc lập được) | SSO: ngoài phạm vi (A10) |
| SAKURA_DB G12, SAKURA_DESIGN §8 N1 / N2 | #1 | #14 | — |
| SK_PARTICIPANT_DETAIL, API-PTC-03, CHANGE_PARTICIPANT_STATUS_TECH | #2 | #15, #16 | Sửa thông tin cơ bản / gia hạn: LAB-4 để ngoài phạm vi |
| SAKURA_DESIGN EV3, EV4 (G11) | #2 | #17, #18 | — |
| SK_LOT_DETAIL, API-LOT-04 | #3 | #19, #20 | SCR-201 tiếp nhận lot online: prototype đã đủ, không có gap |
| SK_AITAI_ENTRY, SK_SERI_ENTRY | #4 | #21, #22 | — |
| CONFIRM_TRADE_TECH, ADR-006, ADR-008 (G1, G4, G6) | #4 | #23 → #51, #52, #53 | — |
| SK_CORRECTION_DETAIL, API-COR-01, API-COR-04, DECIDE_CORRECTION_TECH, ADR-003 | #5 | #24, #25, #26, #27, #28 | — |
| SAKURA_DB G2, G3, G7 | #6 | #29, #30, #31 | — |
| SK_DAILY_CLOSING, API-CLS-02, LOCK_BUSINESS_DAY_TECH, ADR-004 (G9), EV1 | #7 | #32, #33, #34 → #54, #55, #56, #35 | — |
| SK_INCENTIVE, API-INC-02, CALCULATE_INCENTIVE_TECH, ADR-005 (G10), EV2 | #8 | #36, #37 → #57, #58, #59, #38, #39, #40, #41, #42, #43, #44 | Bậc tỷ lệ (A03): chưa tạo issue triển khai, chờ #36. Có bậc thì thêm 1 issue khoảng 5 SWP |
| ADR-007 (G5) | #9 | #45, #46, #47, #48 | — |
| Màn hình 引渡し (SCR-501〜503), báo cáo 11 loại, master / tham số, người tham gia bên ngoài | — | — | LAB-4 không có spec chi tiết (PREMISE LAB-4 §4); prototype đã chạy luồng giao hàng. Đưa vào backlog đợt sau khi có spec |
| `docs/screen-list.md` mục mock "Dữ liệu nghiệp vụ / chuyển đổi" | — | — | Chuyển đổi dữ liệu là phase riêng (LAB-1 P8), không thuộc backlog chức năng |

## 3. Hạng mục chịu ràng buộc đặc thù của đề — 完納奨励金

Epic **#8** (nhãn `完納奨励金`) gồm 11 work item, tổng 40 SWP / 120h. Đây là epic có tổng điểm cao nhất, và có nhiều item độ tin cậy medium nhất (6 / 11).

| Ràng buộc (biến) | Issue | Vì sao tách riêng |
|---|---|---|
| Định nghĩa "số tiền đủ điều kiện" (trước / sau thuế), bậc tỷ lệ | #36 (question) | Biến chưa chốt. Để trong issue code sẽ làm code phải viết lại khi khách trả lời |
| Nguồn dữ liệu thu tiền (CSV kế toán) | #37 → #57, #58, #59 | Phụ thuộc hệ thống ngoài; lỗi dữ liệu ảnh hưởng trực tiếp tiền thưởng |
| Version tỷ lệ theo ngày cuối kỳ | #38 | Quy tắc thời gian (ADR-005). Sai ngày chọn version là sai cả kỳ |
| Công thức: đúng hạn / trễ (không ân hạn), `floor × 110/100`, ngưỡng | #39 | Phần thuần toán học; tách thành hàm thuần để test biên riêng |
| Đối tượng (仲卸 / 売買参加者) | #40 | Khác prototype; đổi đối tượng không được kéo theo đổi công thức |
| Trạng thái kỳ (calculated → fixed, maker / checker) | #41 | Bảo vệ số đã chi trả; là quy trình, không phải công thức |
| Màn hình | #42 | FE độc lập với logic |
| Golden test vector + regression khi đổi tỷ lệ | #43 | NFR-OPS-02: đổi tỷ lệ không được làm đổi kết quả kỳ cũ. Cần bộ test riêng có người duyệt |
| Ảnh hưởng 訂正 sau khóa lên kỳ đã tính | #44 (question) | FR-INC-03 chưa rõ, có thể sinh thêm việc |

## 4. Chỗ hở / mâu thuẫn của spec LAB-4 phát hiện khi break

| Spec | Chỗ hở / mâu thuẫn | Xử lý |
|---|---|---|
| `CALCULATE_INCENTIVE_TECH §5` vs prototype | Ghi "đối tượng khác prototype" nhưng không chốt hành vi | Đã sửa thiết kế: [PREMISE S2](PREMISE.md#1-spec-thêm--bỏ--sửa-so-với-lab-4) |
| `SK_INCENTIVE §4.3 A-4` | Màn hình phải tự chọn version từ `API-RAT-01`, lặp lại quy tắc ADR-005 ở client | Đã sửa thiết kế: PREMISE S3 |
| `API-COR-01` | Có nói cần file bằng chứng nhưng hợp đồng API không có field | Đã sửa thiết kế: PREMISE S4 |
| `SAKURA_DESIGN EV1` | Cột `batch code` không có định nghĩa | Giả định: PREMISE G-D |
| `SAKURA_DB §4.7` `tax_amount` | "Cách làm tròn TBD" | Giả định: PREMISE G-C. Kèm ghi chú trong #53 |
| `SAKURA_DESIGN §11 Q4` | Mở khóa có cần người thứ 2 | Tạo issue làm rõ **#35** → đã có câu trả lời, PREMISE S1 |
| `SAKURA_DESIGN §11 Q2`, `CALCULATE_INCENTIVE_TECH §5` | Số tiền đủ điều kiện, bậc tỷ lệ | Tạo issue làm rõ **#36** (Blocked, chờ khách 01-20) |
| `DECIDE_CORRECTION_TECH §5`, `API-COR-04` TBD | 訂正 sau khóa có làm đổi 奨励金 kỳ đã tính | Tạo issue làm rõ **#44** |
| `ADR-007` | Cần màn hình SCR-504 nhưng LAB-4 không có spec | Tạo issue **#48** (viết spec), PREMISE S6 |
| `API-PTC-03` TBD | Vai trò đổi tư cách: SETTLEMENT hay 運用担当者 | Giả định PREMISE G-F; để mở. Đổi vai trò chỉ sửa 1 dòng `require_role`, không ảnh hưởng estimate |
| `CONFIRM_TRADE_TECH 4.5` vs `API-TRD-04` | Technical Design có `error_extra.index` cho せり, API Design chỉ ghi ở Other Notes là prototype chưa có | Gộp vào #53: PREMISE "Hướng đã chốt" |
