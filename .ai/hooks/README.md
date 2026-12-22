# Optional hooks / Hook tùy chọn

Hooks are not registered or enabled by this repository. Provider hook protocols and configuration formats differ; configure a provider-specific adapter only after checking that provider's current documentation. Do not paste this generic script into a provider config that expects a different input/output protocol.

Repository này không đăng ký hay bật hook. Protocol và định dạng cấu hình hook khác nhau giữa các công cụ; chỉ cấu hình adapter riêng sau khi kiểm tra tài liệu hiện hành của công cụ đó. Không dán script chung này vào cấu hình yêu cầu protocol input/output khác.

`session-start.mjs` is a safe, manual example: it checks that the canonical guidance files exist and prints a short reminder. It reads no user data, invokes no build/test, and modifies no files.

`session-start.mjs` là ví dụ an toàn chạy thủ công: kiểm tra các tệp hướng dẫn chính tồn tại và in nhắc nhở ngắn. Script không đọc dữ liệu người dùng, không gọi build/test và không sửa file.

Run from the repository root:

Chạy từ thư mục gốc:

```sh
node .ai/hooks/session-start.mjs
```

Inspect the script before connecting it to any lifecycle event. Keep hooks opt-in and limited to predictable checks or reminders.

Hãy xem nội dung script trước khi gắn vào lifecycle event. Hook phải tùy chọn, giới hạn ở kiểm tra/nhắc nhở có thể dự đoán.
