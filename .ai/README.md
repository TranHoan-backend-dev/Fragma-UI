# AI support / Hỗ trợ AI

This folder is the shared, provider-neutral reference library. Root `AGENTS.md` is the entry point; `CLAUDE.md` and `GEMINI.md` point back to it. Keep provider-specific configuration in the provider's expected files, not in duplicated copies of project rules.

Thư mục này là kho tham chiếu dùng chung, không phụ thuộc nhà cung cấp. `AGENTS.md` ở thư mục gốc là điểm bắt đầu; `CLAUDE.md` và `GEMINI.md` dẫn về đó. Đặt cấu hình riêng của từng công cụ vào đúng tệp cấu hình, không sao chép quy tắc dự án.

## Contents / Nội dung

- [`project-purpose.md`](project-purpose.md): purpose, goals, boundaries / mục đích, mục tiêu, phạm vi.
- [`architecture.md`](architecture.md): repository map and change relationships / bản đồ repo và quan hệ khi thay đổi.
- [`workflows.md`](workflows.md): everyday development and verification / phát triển và xác minh.
- [`checklists/`](checklists/): focused change checklists / checklist theo loại thay đổi.
- [`skills/`](skills/): reusable task procedures / quy trình tác vụ tái sử dụng.
- [`hooks/`](hooks/): opt-in, non-mutating hook examples / ví dụ hook tùy chọn, không sửa file.
- [`scripts/`](scripts/): local read-only checks / kiểm tra cục bộ chỉ đọc.

## Safe use / Cách dùng an toàn

Read the root guidance and only the reference needed for the current task. Scripts under this folder must be explicit, bounded, and non-mutating. Hooks are not registered automatically; review their contents and configure a provider-specific adapter only when desired. Never put secrets, private URLs, or user data in this folder.

Đọc hướng dẫn gốc và chỉ xem tài liệu cần cho task hiện tại. Script trong thư mục này phải tường minh, giới hạn và không thay đổi dữ liệu. Hook không được đăng ký tự động; hãy xem mã và chỉ cấu hình adapter riêng cho công cụ khi cần. Không lưu secret, URL riêng tư hay dữ liệu người dùng trong thư mục này.

Run `node .ai/scripts/verify-guidance.mjs` to check required files and local Markdown links. Run `node .ai/hooks/session-start.mjs` only when you want the optional context reminder.

Chạy `node .ai/scripts/verify-guidance.mjs` để kiểm tra các tệp cần thiết và liên kết Markdown nội bộ. Chỉ chạy `node .ai/hooks/session-start.mjs` khi muốn nhận nhắc nhở ngữ cảnh tùy chọn.
