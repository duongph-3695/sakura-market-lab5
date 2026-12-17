# AI-report — Dùng AI trong LAB-5

## 1. Skill đã dùng và cách viết prompt cho từng việc

| Việc | Công cụ / skill | Cách giao việc cho AI |
|---|---|---|
| Đọc đề | Claude Code + Playwright MCP | Mở trang khóa học, trích yêu cầu nộp bài thành checklist trước khi làm |
| **Break task** | Claude Code (Opus) | Xem chi tiết dưới bảng |
| Tạo issue / Project | `gh` CLI qua script [`scripts/create-backlog.mjs`](scripts/create-backlog.mjs), [`set-fields.mjs`](scripts/set-fields.mjs) | AI viết script, không tạo tay từng issue. Quan hệ cha – con dùng API **sub-issue native**; thêm dòng `**Parent:** #N` để skill chấm điểm đọc được phân cấp |
| **Chấm SWP** | **`tkm:estimate-swp`** (Takumi kit) chạy đúng pipeline của skill | Xem chi tiết dưới bảng |
| **Ghi SWP lên Project** | Skill tự viết [`skills/swp-to-project`](skills/swp-to-project/SKILL.md) | estimate-swp chỉ đọc, không được ghi tracker, nên tách việc ghi ra skill riêng. Prompt giao cho Agent ghi trong SKILL.md: dry-run → so tổng với HTML → ghi thật → đọc lại, báo số item lệch, **không tự sửa điểm** |
| **Quy giờ** | Quy ước SWP × 3 (người chốt), áp bằng script | AI đề xuất 2 cách (ước trực tiếp / quy đổi). Người chọn quy đổi, AI lập bảng kiểm hệ số trên 5 issue mẫu ([estimate.md §2](estimate.md#2-cách-quy-ra-giờ)) |
| **Báo cáo tiến độ** | Claude Code + [`scripts/simulate-sprint1.mjs`](scripts/simulate-sprint1.mjs) + Playwright (vẽ burndown) | Xem chi tiết dưới bảng |

**Break task.** Prompt theo 3 lớp:
1. **Nạp đúng ngữ cảnh:**
   - Đọc index của bộ spec LAB-4.
   - Đọc bảng 12 gap của prototype (`SAKURA_DB §5`).
   - Đọc các mục "Câu hỏi mở / TBD".
   - Không nạp lại RFP 78 trang.
2. **Nguyên tắc chia:**
   - Mỗi issue là 1 sản phẩm giao được, ≤ 2 ngày.
   - FE / BE tách riêng.
   - Câu hỏi khách là issue riêng.
   - 完納奨励金: mỗi biến 1 issue.
3. **Định dạng:** viết thành file dữ liệu `backlog/backlog.mjs` (không viết thẳng lên GitHub), để người review cả backlog trong 1 file trước khi tạo.

**Chấm SWP.** Các bước:
1. Đọc issue qua cổng `tool_policy.py`: chỉ cho phép lệnh đọc, 2 lệnh được duyệt.
2. `selection.py` chọn 46 work item và 13 container.
3. `orchestration.py` chia 5 batch, giao cho **5 worker độc lập** (Claude Sonnet, đúng model skill chỉ định). Worker nhận rubric, hợp đồng output và batch, chỉ được đọc 3 file đó, trả JSON.
4. `estimate_swp.py validate / select`: skill tự chọn 5 issue mẫu.
5. Người duyệt từng issue mẫu, 2 bước: mức, rồi điểm.
6. `calibrate` và `render` ra HTML.

## 2. Review output của AI

### 2.1 Con người review ở bước nào

| Bước | Người làm gì |
|---|---|
| Sau khi AI soạn `backlog.mjs` | Đọc toàn bộ backlog trước khi tạo issue: độ hạt, tách 完納奨励金, phụ thuộc giữa issue |
| Chọn cách chạy skill | Quyết định cài Python để chạy **đúng skill**, thay vì để AI tự chấm và tự vẽ HTML giả lập |
| **Calibration SWP** | Duyệt lần lượt 5 issue mẫu skill chọn: mức độ, rồi điểm cụ thể. Giữ nguyên cả 5 (lý do ở [estimate.md §1](estimate.md#1-issue-mẫu-skill-chọn-để-kiểm)) |
| Quy đổi giờ | Chọn quy ước SWP × 3 và kiểm trên 5 issue mẫu |
| Báo cáo tiến độ | Đọc lại rủi ro / hành động như bản gửi khách: có hạn, có người làm, không tô hồng |

### 2.2 Vấn đề phát hiện trong output của AI và cách xử lý

| # | Vấn đề | Phát hiện bằng | Xử lý |
|---|---|---|---|
| 1 | **Cùng 1 batch (batch-004) worker trả về 2 lần, điểm khác nhau.** Ví dụ #45 PoC: 4 → 6, #50 diễn tập: 4 → 6, #42: 3 → 5 | So 2 thông báo kết quả của cùng batch | Lấy câu trả lời cuối của worker làm chuẩn, ghi vào `caveats` của report. Bài học: chấm bằng AI **không ổn định giữa 2 lần chạy**, nên calibration của người là bắt buộc. Level `high` (2 người chấm độc lập) sẽ lộ ra chỗ này |
| 2 | Body issue #36 còn ghi mã nội bộ "T30, T31" thay vì số issue | Đọc lại issue sau khi tạo | Sửa thành #39, #40 trên GitHub và trong `backlog.mjs` |
| 3 | Issue có phụ thuộc tới issue tạo sau nó (vd #16 phụ thuộc #30) thì lượt tạo đầu không có số để ghi | Script sinh `#undefined` khi chạy thử | Thêm lượt 2 trong script: cập nhật body khi đã đủ số |
| 4 | Script ghi field tưởng key là `SWP`, nhưng `gh` trả tên field đã viết thường | Bước đọc lại sau khi ghi báo lệch giả | Sửa hàm so sánh không phân biệt hoa thường; đọc lại: 0 lệch |
| 5 | AI định để HTML ở thư mục tự đặt; script render của skill **từ chối** đường dẫn ngoài `.takumi/outputs/artifacts/` | Lỗi `render-error` của skill | Render đúng thư mục skill quy định, rồi copy sang `swp-report/` theo yêu cầu đề. Không sửa script của skill |
| 6 | Transcript của worker không đọc lại được (file trống) | Script tách JSON báo lỗi | Ghi lại JSON từ kết quả worker trả về. Một số `rationale` được dịch sang tiếng Việt khi ghi, điểm không đổi; validator của skill vẫn pass |
| 7 | Skill `tkm:confidence` (đặt quy ước confidence) không có trong phiên làm việc | Danh sách skill của phiên | Dùng phương án dự phòng **mà skill quy định** (định nghĩa confidence trong rubric), ghi vào caveat. Không tự bịa taxonomy |
| 8 | Bản nháp đầu của báo cáo so sánh LAB-1 cộng sai: phần "không có trong LAB-5" ghi 803h, đúng là 816h | Cộng lại từng nhóm F07 / F10 / F11 / F17 / F18 / F20 / F21 | Sửa số |
| 9 | 5 issue mẫu skill chọn **không có issue màn hình (UI)** nào, trong khi có 11 work item UI | Đọc lại danh sách mẫu khi viết estimate | Không thêm mẫu ngoài thuật toán (skill cấm tự chọn). Ghi thành điểm cần cải thiện ở §3 |

## 3. Điểm đặc biệt trong cách dùng AI

**Tin là hiệu quả:**
- **Chạy đúng skill chuẩn của công ty, end-to-end**, thay vì để AI chấm "na ná":
  - cổng chỉ-đọc;
  - chọn phạm vi bằng script;
  - 5 worker độc lập;
  - validator;
  - người duyệt issue mẫu;
  - HTML do skill render.

  Nhờ vậy, mọi con số trong `estimate.md` lấy từ payload đã validate, không do AI nhẩm.
- **Tách quyền đọc / ghi:** skill chấm điểm không đụng board; skill ghi riêng chỉ chép đúng số đã duyệt và tự kiểm bằng cách đọc lại. Đây là "quality gate" nhỏ: AI tính, người duyệt, máy đối chiếu.
- **Backlog là dữ liệu** (`backlog.mjs`) rồi mới thành issue. Review, sửa, tạo lại đều lặp lại được; issue trên GitHub luôn khớp file nguồn.
- **Giả lập sprint có sự kiện thật trên issue** (comment, đóng issue, trạng thái), nên báo cáo tiến độ đối chiếu được với board, không phải bảng tự điền.

**Chưa tốt, khi làm thật cần cải thiện:**

| Chưa tốt | Vì sao lần này chưa làm | Khi làm thật |
|---|---|---|
| Chạy level `medium` (1 người chấm). Lỗi #1 cho thấy AI chấm dao động | Giới hạn token / thời gian | Chạy `high`: người chấm thứ 2 là model khác, trên nhóm issue rủi ro, để lộ chỗ bất đồng |
| Mẫu calibration không có issue UI (lỗi #9) | Thuật toán của skill chọn theo điểm, không theo loại việc | Chạy thêm 1 vòng estimate-swp riêng cho nhãn `fe` (`--label fe`) để có mẫu UI |
| Hệ số 3h / SWP mới kiểm bằng cảm nhận trên 5 issue | Chưa có dữ liệu thực tế | Sau 2–3 sprint, lấy giờ thực / SWP (skill `tkm:ki-pm-estimate`), cập nhật hệ số cho toàn bộ, không sửa lẻ |
| Sprint là giả lập; velocity 31 là số đặt ra | Bài lab không có đội thật | Lấy từ lịch sử Project; báo cáo tiến độ nên do AI tổng hợp từ board rồi người kiểm "có tô hồng không" |
| Chưa đẩy SWP lên KPI Insight (bước 5 của skill) | Chưa có kết nối / token KPI Insight | Bật kết nối, để skill tự push sau khi calibrate |
| Người phụ trách là vai trò giả định, không gán tài khoản thật | Đề cho phép giả định | Gán assignee thật để báo cáo theo người |
