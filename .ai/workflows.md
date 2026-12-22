# Development workflow / Quy trình phát triển

## Before editing / Trước khi sửa

1. Read `AGENTS.md` and the relevant source, tests, and existing contribution guidance.
2. Identify whether the change affects the component, registry/taxonomy, preview, export/CLI, generated pages, or Rust example.
3. Keep the diff focused; do not make unrelated formatting or generated-output changes.

1. Đọc `AGENTS.md` cùng source, test và hướng dẫn đóng góp liên quan.
2. Xác định thay đổi có ảnh hưởng component, registry/taxonomy, preview, export/CLI, trang sinh tự động hay ví dụ Rust không.
3. Giữ diff tập trung; không format lan rộng hay sửa đầu ra sinh tự động không liên quan.

## Implement and verify / Thực hiện và xác minh

- For a component, check keyboard and touch interaction, visible focus, narrow layouts, reduced motion, cleanup of listeners/animation, copyable source, and offline behavior.
- For a registry/export change, run `npm run check:catalog` and the relevant Playwright test; verify generated/exported output if applicable.
- For TypeScript/site changes, run the focused test first, then `npm run verify` before submission when practical.
- For `rust/` changes, run `cargo check --locked --manifest-path rust/Cargo.toml`.
- For documentation-only AI support changes, run `node .ai/scripts/verify-guidance.mjs`.

- Với component, kiểm tra bàn phím/cảm ứng, focus hiển thị, màn hình hẹp, reduced motion, dọn listener/animation, source có thể copy và hoạt động offline.
- Với registry/export, chạy `npm run check:catalog` và test Playwright liên quan; kiểm tra đầu ra sinh/export nếu phù hợp.
- Với TypeScript/site, chạy test liên quan trước, sau đó chạy `npm run verify` trước khi gửi khi điều kiện cho phép.
- Với thay đổi `rust/`, chạy `cargo check --locked --manifest-path rust/Cargo.toml`.
- Với tài liệu AI, chạy `node .ai/scripts/verify-guidance.mjs`.

## Handoff / Bàn giao

Report the meaningful behavior change, exact checks run, and any check not run. Do not imply that demo data or a visual-only preview represents a production integration.

Báo cáo thay đổi hành vi quan trọng, các kiểm tra đã chạy và kiểm tra chưa chạy. Không ám chỉ dữ liệu demo hay preview trực quan là tích hợp production.
