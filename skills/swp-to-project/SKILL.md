---
name: swp-to-project
description: "Ghi SWP đã review (output của tkm:estimate-swp) và giờ ước lượng lên trường của GitHub Project. Dùng SAU khi estimate-swp đã calibrate xong và người dùng đã duyệt issue mẫu. Không tự chấm điểm."
argument-hint: "<swp-final.json> [--hours-per-swp 3] [--dry-run]"
---

# swp-to-project

Bước "Agent ghi SWP lên Project" của LAB-5. Skill `tkm:estimate-swp` **chỉ đọc** tracker. Nó không được tạo hay sửa field / item (xem "Non-negotiable boundaries" của skill đó), nên việc ghi điểm lên board tách ra thành skill riêng này.

## Đầu vào

- `swp-report/swp-final.json`: trích từ payload đã validate và calibrate của estimate-swp. Mỗi dòng có:
  - `issue`: số issue;
  - `kind`: `leaf` | `container`;
  - `swp`: final SWP;
  - `children`: các issue con, chỉ có ở container.
- GitHub Project đã có 2 trường Number: `SWP`, `Giờ ước lượng`.

## Quy tắc (không được đổi trong skill)

1. **Chỉ ghi số đã có trong file.** Không chấm lại, không làm tròn lại SWP, không cộng thêm.
2. Dừng, không ghi gì, nếu `calibrationStatus` không phải `accepted`, `calibrated` hoặc `skipped`.
3. **Giờ = SWP × hours-per-swp.** Mặc định 3, quy ước ghi ở `estimate.md` mục "Cách quy ra giờ".
   - Leaf: tính từ SWP của chính nó.
   - Container (epic, issue có sub-issue): SWP = tổng con, giờ = tổng giờ con (đã có sẵn trong file, chỉ kiểm lại).
4. Trước khi ghi, kiểm tra: SWP container = tổng SWP các con trong file. Lệch thì dừng.
5. `--dry-run`: chỉ in bảng sẽ ghi.
6. Sau khi ghi, đọc lại Project (`gh project item-list`) và so từng item. Lệch thì báo lỗi, không tự sửa.

## Cách chạy

```bash
node skills/swp-to-project/push.mjs swp-report/swp-final.json --dry-run
node skills/swp-to-project/push.mjs swp-report/swp-final.json
```

Cần `gh` đã đăng nhập, có scope `project`.

## Prompt đã dùng để giao cho Agent (Claude Code)

> Đọc `swp-report/swp-final.json` (output đã calibrate của estimate-swp). Chạy `skills/swp-to-project/push.mjs` với `--dry-run`, cho tôi xem bảng. Nếu tổng SWP và tổng giờ khớp HTML report, chạy thật. Sau đó đọc lại Project và báo số item đã ghi, số item lệch (nếu có). Không tự sửa điểm.
