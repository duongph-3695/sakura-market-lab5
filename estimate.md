# Estimate — SWP và giờ ước lượng

**Báo cáo HTML của skill:**
- trong repo: [`swp-report/estimate-swp-report.html`](swp-report/estimate-swp-report.html)
- mở trên trình duyệt: https://duongph-3695.github.io/sakura-market-lab5/swp-report/estimate-swp-report.html

**Cách sinh báo cáo:**
- Skill: `tkm:estimate-swp` v2.1.0-beta.2 (Takumi kit), level `medium`.
- Nguồn: GitHub Project #2.
- Script của skill: `selection.py` → `orchestration.py` → `estimate_swp.py validate / select / calibrate / render`.

**Kết quả:**
- 46 work item được chấm, 13 container được cộng tổng.
- **Calibration: `accepted`** (người duyệt đủ 5 issue mẫu, giữ nguyên điểm).
- Dữ liệu số đã trích: [`swp-report/swp-final.json`](swp-report/swp-final.json).

## 1. Issue mẫu skill chọn để kiểm

Skill tự chọn 5 issue mẫu bằng thuật toán cố định:
- điểm thấp nhất;
- điểm ở trung vị;
- điểm cao nhất;
- điểm lệch xa trung vị nhất;
- issue AI kém tự tin nhất.

Người duyệt (PL) đi lần lượt từng issue, 2 bước: chọn mức (rất dễ / dễ / vừa / khó / rất khó), rồi chọn điểm cụ thể trong mức.

| Issue | Skill chấm (Scope × Complexity → SWP) | Bạn chốt | Lý do |
|---|---|---|---|
| #35 Làm rõ: mở khóa 業務日 có cần người thứ 2 (điểm thấp nhất) | S1 × C0 → **1** | **1** (giữ) | Chỉ 1 câu hỏi kèm 2 phương án và cập nhật 1 chỗ spec. Thời gian chờ khách không tính vào công |
| #51 Khóa dòng người mua khi kiểm 参加上限 + test đồng thời (trung vị) | S2 × C3 → **4** | **4** (giữ) | Phạm vi hẹp (1 câu `FOR UPDATE` trong 1 hàm) nhưng khó vì đồng thời: thứ tự khóa, chống deadlock, script chạy song song. S2 × C3 đúng tính chất "hẹp nhưng khó" |
| #30 notification_outbox + job gửi email retry 3 lần (cao nhất) | S5 × C3 → **10** | **10** (giữ) | Một hệ con mới: bảng, job, tích hợp dịch vụ ngoài, thông báo in-app, retry có lịch. Không tới mức "khó" vì pattern outbox quen thuộc |
| #13 MFA + khóa sau 5 lần sai + timeout 30 phút (lệch xa trung vị) | S5 × C3 → **10** | **10** (giữ) | Đã cân nhắc tách 3 issue nhưng giữ 1: cả 3 phần cùng cấu hình Supabase Auth và cùng middleware, tách ra không giao độc lập được. 10 SWP ≈ 30h là hợp lý cho phần bảo mật cần test kỹ |
| #26 DECIDE_CORRECTION: thuế cho reverse / delta + audit before / after (kém tự tin nhất) | S3 × C2 → **5** | **5** (giữ) | AI kém tự tin vì cách làm tròn thuế chưa chốt. Giả định G-C (floor) đã cố định trong PREMISE nên điểm không đổi; nếu khách chọn cách khác thì chấm lại |

**Vì sao không sửa issue nào:**
- Cả 5 điểm đều khớp với cách đội thường hình dung khối lượng (đối chiếu bằng giờ ở mục 2).
- Thứ tự tương đối đúng: việc hẹp nhưng khó (#51) thấp hơn hệ con mới (#30).
- Không có calibration rule nào được tạo, nên 41 issue còn lại giữ nguyên điểm AI chấm.
- Rủi ro của việc "chấp nhận hết": 5 issue mẫu chưa phủ hết loại việc (không có mẫu UI / màn hình). Ghi lại ở AI-report §3.

## 2. Cách quy ra giờ

**Cách đã chọn:** quy ước đổi **SWP → giờ, 1 SWP = 3 giờ**. Không ước giờ trực tiếp từng issue.

**Vì sao:**
- **Một quy tắc áp đều cho mọi issue**, không có chỗ để "nắn" giờ từng issue cho khớp con số mong muốn. Độ khó đã nằm trong SWP (Complexity nhân vào Scope); giờ chỉ là đổi đơn vị.
- Skill estimate-swp cố ý không suy ra giờ (v1). Ước giờ trực tiếp sẽ thành 2 nguồn ước lượng song song, dễ mâu thuẫn với SWP.
- Hệ số được kiểm trên 5 issue mẫu người đã duyệt:

| Issue | SWP | × 3h | Kiểm bằng cảm nhận công việc (dev dùng Claude Code) |
|---|---|---|---|
| #35 | 1 | 3h | Soạn câu hỏi + ví dụ, đọc lại spec, cập nhật spec sau khi có trả lời |
| #51 | 4 | 12h | 1,5 ngày: sửa hàm + script test song song + chạy 10 lần + review |
| #26 | 5 | 15h | Khoảng 2 ngày: 2 dòng điều chỉnh có thuế, cột audit, test |
| #30 | 10 | 30h | Khoảng 4 ngày: bảng, Edge Function, retry, in-app, test lỗi |
| #13 | 10 | 30h | Khoảng 4 ngày: MFA, middleware, 2 màn hình, khóa, timeout, test bảo mật |

**Quy tắc cụ thể:**
1. **Leaf:** `Giờ = finalSWP × 3`. Không làm tròn (SWP là số nguyên nên giờ luôn nguyên).
2. **Container** (epic, issue có sub-issue): `Giờ = tổng giờ các con`, đúng như SWP = tổng SWP con. Không nhân lại.
3. Giờ gồm: code (có AI hỗ trợ), unit test, tự kiểm, sửa theo review. **Không gồm:** review của người khác, test tích hợp / tổng hợp, PM. Các phần này tính ở cấp phase như LAB-1, không chia vào issue.
4. Ghi lên Project bằng skill [`skills/swp-to-project`](skills/swp-to-project/SKILL.md), cùng 1 hệ số cho cả 59 item. Đọc lại sau khi ghi: 0 lệch.
5. Đổi hệ số (vd sau 2 sprint có velocity thực) thì chạy lại skill với `--hours-per-swp` mới cho **toàn bộ** item, không sửa lẻ.

> **Lưu ý khi xem HTML:** nút "Giờ" trong báo cáo của skill mặc định **1 giờ / SWP**, vì Project chưa có dữ liệu giờ lịch sử. Hệ số này người xem tự chỉnh được, và skill ghi rõ chỉ để tham khảo. Nhập **3** vào ô hệ số thì số giờ trên HTML khớp với trường "Giờ ước lượng" trên Project và bảng dưới đây.

## 3. Tổng theo epic

| Epic | Số issue | Tổng SWP | Tổng giờ | Ghi chú |
|---|---|---|---|---|
| #1 Nền tảng, chất lượng và vận hành | 5 issue / 6 work item | 34 | 102 | MFA #13 (10) chiếm gần 1/3 |
| #2 Người tham gia và tư cách (許可 / 承認) | 4 / 4 | 13 | 39 | |
| #3 Lot và 目利き | 2 / 2 | 6 | 18 | Prototype đã gần đủ, chỉ còn hoàn thiện |
| #4 Giao dịch 相対取引 / せり | 3 / 5 | 21 | 63 | 3 gap dữ liệu (G1, G4, G6) |
| #5 訂正申請 và reverse / delta | 5 / 5 | 25 | 75 | File bằng chứng #27 (8) là mục mới (PREMISE S4) |
| #6 Audit, thông báo và phân quyền đọc | 3 / 3 | 25 | 75 | 2 issue 10 SWP (#29, #30) |
| #7 Đối soát, khóa 業務日, xuất kế toán | 4 / 6 | 21 | 63 | |
| **#8 完納奨励金 (tách riêng)** | **9 / 11** | **40** | **120** | Cao nhất; 6 / 11 item độ tin cậy medium; 2 câu hỏi khách đang mở |
| #9 Làm việc khi rớt mạng | 4 / 4 | 21 | 63 | PoC đã giảm rủi ro (Sprint 1) |
| **Tổng** | **39 issue + 11 sub-issue = 46 work item** | **206** | **618** | ≈ 77 人日 |

Phân bố điểm của 46 work item:

| SWP | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 |
|---|---|---|---|---|---|---|---|---|
| Số item | 3 | 1 | 15 | 5 | 10 | 8 | 1 | 3 |

Không item nào vượt 10, nên không cần tách thêm.

## 4. So với estimate LAB-1

LAB-1 (bản B, có AI) ước **chế tạo + unit test** theo 人日 cho toàn baseline, làm từ đầu. Quy ra giờ: 1 人日 = 8h.

| Phần (epic LAB-5 ↔ nhóm chức năng LAB-1) | LAB-1 | LAB-5 | Chênh | Vì sao |
|---|---|---|---|---|
| #1 Nền tảng ↔ 基盤 35,9 + F01 認証・権限 23,0 + F19 監視・バックアップ 6,1 | 520h | 102h | −418h | Prototype đã có khung Next.js / Supabase, auth, RLS, 30 test. LAB-5 chỉ còn phần lên production (CI, region, PITR, MFA) |
| #2 Người tham gia ↔ F02 15,9 | 127h | 39h | −88h | Prototype đã có màn hình và 4 loại / 4 căn cứ; còn hoàn thiện + 2 batch |
| #3 Lot ↔ F03 24,4 | 195h | 18h | −177h | Tiếp nhận và 目利き đã chạy; LAB-1 còn tính in nhãn, chụp chứng từ (ngoài phạm vi spec LAB-4) |
| #4 Giao dịch ↔ F04 22,5 + F05 5,3 | 222h | 63h | −159h | Luồng xác định đã có; còn 3 gap dữ liệu và hoàn thiện 2 màn hình |
| #5 訂正 ↔ F06 18,6 + F15 証憑 7,6 | 210h | 75h | −135h | reverse / delta, maker / checker đã có; thêm file bằng chứng (PREMISE S4) |
| #6 Audit / thông báo ↔ F13 10,9 + F14 10,3 | 170h | 75h | −95h | Audit đã ghi; còn before / after, outbox, phân quyền đọc (G7 phát hiện ở LAB-4) |
| #7 Đối soát / kế toán ↔ F08 19,2 + F12 10,6 | 238h | 63h | −175h | Khóa ngày đã có; LAB-1 còn tính tranh chấp (SCR-603 / 604), không có trong spec LAB-4 |
| **#8 完納奨励金 ↔ F09 22,0** | **176h** | **120h** | **−56h** | **Chênh ít nhất.** Prototype có công thức nhưng còn nhiều biến chưa chốt (#36, #44), cần import CSV thật, trạng thái kỳ, bộ test. Đúng nhận định LAB-1 rằng phần này AI giảm được ít (C03) |
| #9 Offline ↔ F16 22,7 | 182h | 63h | −119h | Chỉ 2 màn hình hiện trường (A06); PoC Sprint 1 đã chốt cách làm (PREMISE S5) |
| **Tổng phần có trong LAB-5** | **2.040h** | **618h** | **−1.422h (−70%)** | |
| Không có trong LAB-5: F07 引渡し, F10 規程・料率版, F11 報告, F17 マスタ, F18 移行ツール, F20 個人情報, F21 照会 | 816h | — | — | F10 đã xong ở prototype. Các nhóm còn lại chưa có spec chi tiết LAB-4 (task-breakdown §2) |

**Đọc con số này thế nào:** LAB-5 không phải ước lại toàn dự án mà là **phần việc còn lại** để đưa các luồng lõi từ prototype LAB-2 lên mức production, theo spec LAB-4.

Chênh −70% chủ yếu do:
1. **Prototype đã làm sẵn** phần khung và luồng lõi.
2. **Phạm vi spec LAB-4 hẹp hơn LAB-1:** 7 màn hình lõi, so với 64 màn hình.

Không nên dùng −70% để kết luận LAB-1 ước dư.

Điểm đáng chú ý là **完納奨励金 giữ gần nguyên khối lượng** (−32%). Nhiều biến nghiệp vụ nên prototype không gánh bớt được nhiều. Đây cũng là lý do đề yêu cầu tách riêng phần này.
