# 桜水産市場 運営支援システム — LAB-5 Backlog

| | |
|---|---|
| Dự án | 桜水産市場 運営支援システム (prototype: `sakura-fish-market`) |
| Mã học viên | `duongph-3695` *(GitHub)* |
| Đề | **Product A** — sàn đấu giá thủy sản (Công ty CP Chợ Thủy sản Vịnh Sakura, khách hư cấu) |

## Tổng quan

- **Backlog break từ:** bộ spec LAB-4 [`sakura-fish-market/specs`](https://github.com/duongph-3695/sakura-fish-market/tree/main/specs), commit `879f7fb`, nộp ngày **2026-12-11**.
- **PREMISE.md có thay đổi:**
  - 6 chỗ sửa / thêm spec (S1–S6);
  - 7 giả định mới (G-A–G-G);
  - 6 hướng đã chốt.
- **Quy mô:**
  - **9 epic**, 39 issue, 11 sub-issue;
  - 46 work item có SWP, **tổng 206 SWP / 618 giờ**;
  - epic 完納奨励金 tách riêng: 11 work item, 40 SWP.
- **Đã chạy giả lập Sprint 1** (2027-01-04 → 01-15): kế hoạch 46 SWP, xong 31 SWP. Xem [progress-report.md](progress-report.md).

## Link

| | |
|---|---|
| Repo (public) | https://github.com/duongph-3695/sakura-market-lab5 |
| GitHub Project (public) | https://github.com/users/duongph-3695/projects/2 |
| Báo cáo HTML của skill chấm SWP (trong repo) | [`swp-report/estimate-swp-report.html`](swp-report/estimate-swp-report.html) |
| Cùng báo cáo, mở trên trình duyệt (GitHub Pages) | https://duongph-3695.github.io/sakura-market-lab5/swp-report/estimate-swp-report.html |

Đã mở thử cả 3 link (repo, Project, báo cáo HTML qua Pages) bằng **cửa sổ ẩn danh, không đăng nhập**: xem được đầy đủ.

## Cấu trúc repo

| File / thư mục | Nội dung |
|---|---|
| `README.md` | File này |
| [`PREMISE.md`](PREMISE.md) | Backlog khác bản LAB-4 ở đâu: spec sửa / thêm, giả định bổ sung, hướng đã chốt |
| [`task-breakdown.md`](task-breakdown.md) | Nguyên tắc chia task, spec → issue, hạng mục 完納奨励金, chỗ hở của spec LAB-4 |
| [`estimate.md`](estimate.md) | Issue mẫu skill chọn để kiểm, cách quy ra giờ, tổng theo epic, so với LAB-1 |
| [`progress-report.md`](progress-report.md) | Báo cáo Sprint 1: trạng thái, burndown, rủi ro trễ |
| [`AI-report.md`](AI-report.md) | Skill / prompt đã dùng, cách review, vấn đề phát hiện, tự đánh giá |
| [`swp-report/`](swp-report/) | `estimate-swp-report.html`: báo cáo HTML do skill `tkm:estimate-swp` render. `swp-final.json`: số SWP cuối đã trích từ payload của skill |
| [`skills/`](skills/) | `swp-to-project/`: skill tự viết để ghi SWP + giờ đã duyệt lên Project và đọc lại kiểm tra |
| [`backlog/`](backlog/) | `backlog.mjs`: nguồn backlog (epic → issue → sub-issue). `issue-map.json`: map mã nội bộ → số issue |
| [`scripts/`](scripts/) | Tạo issue, gán field Project, giả lập Sprint 1 (`create-backlog.mjs`, `set-fields.mjs`, `simulate-sprint1.mjs`, `project-lib.mjs`) |
| [`progress/`](progress/) | Ảnh burndown, dữ liệu burndown và sự kiện Sprint 1 |
| `.nojekyll`, `.gitignore` | Cấu hình GitHub Pages / git |

## Spec → epic

| Spec (mã / file LAB-4, hoặc dòng PREMISE) | Epic trên Project | Ghi chú |
|---|---|---|
| `_common/api-conventions.md`, `error-codes.md`, ADR-001, ADR-002, `SAKURA_DESIGN.md §7–§10`, `SAKURA_DB` G8 / G12 | [#1 — Nền tảng, chất lượng và vận hành](https://github.com/duongph-3695/sakura-market-lab5/issues/1) | |
| `participant/SK_PARTICIPANT_DETAIL_SPEC.md`, `API-PTC-03`, `CHANGE_PARTICIPANT_STATUS_TECH.md`, ADR-006, G11 | [#2 — Người tham gia và tư cách (許可 / 承認)](https://github.com/duongph-3695/sakura-market-lab5/issues/2) | Ràng buộc: 許可 ≠ 承認 (4 loại / 4 căn cứ) |
| `lot-intake/SK_LOT_DETAIL_SPEC.md`, `API-LOT-04` | [#3 — Lot và 目利き](https://github.com/duongph-3695/sakura-market-lab5/issues/3) | Người đánh giá, hệ thống chỉ lưu (không AI) |
| `trading/SK_AITAI_ENTRY_SPEC.md`, `SK_SERI_ENTRY_SPEC.md`, `CONFIRM_TRADE_TECH.md`, `API-TRD-03 / 04`, ADR-006, ADR-008, G1 / G4 / G6 | [#4 — Giao dịch 相対取引 / せり](https://github.com/duongph-3695/sakura-market-lab5/issues/4) | 相対取引 là luồng chính |
| `correction/SK_CORRECTION_DETAIL_SPEC.md`, `API-COR-01 / 04`, `DECIDE_CORRECTION_TECH.md`, ADR-003; PREMISE S4 | [#5 — 訂正申請 và reverse / delta sau khóa](https://github.com/duongph-3695/sakura-market-lab5/issues/5) | |
| `SAKURA_DB` G2 / G3 / G7, `SAKURA_DESIGN` EV5 | [#6 — Audit, thông báo và phân quyền đọc](https://github.com/duongph-3695/sakura-market-lab5/issues/6) | |
| `closing/SK_DAILY_CLOSING_SPEC.md`, `API-CLS-02`, `LOCK_BUSINESS_DAY_TECH.md`, ADR-004, EV1; PREMISE S1 | [#7 — Đối soát và khóa 業務日, xuất dữ liệu kế toán](https://github.com/duongph-3695/sakura-market-lab5/issues/7) | |
| `incentive/SK_INCENTIVE_SPEC.md`, `API-INC-02`, `CALCULATE_INCENTIVE_TECH.md`, ADR-005, G10, EV2; PREMISE S2, S3 | [#8 — 完納奨励金 (tách riêng)](https://github.com/duongph-3695/sakura-market-lab5/issues/8) | **Ràng buộc đặc thù của đề:** business logic nhiều biến, tách thành 11 work item (task-breakdown §3) |
| ADR-007, G5; PREMISE S5, S6 | [#9 — Làm việc khi rớt mạng ở hiện trường](https://github.com/duongph-3695/sakura-market-lab5/issues/9) | |
