# Add a component / Thêm component

- Follow the component structure, naming, root-class, style, and registry requirements in `CONTRIBUTING.md`.
- Add a default-exported component under `src/pieces/`; scope styles to its unique `fg-...` root.
- Use semantic controls, meaningful labels, keyboard focus, touch-friendly behavior, and a reduced-motion variant.
- Keep initial preview defaults aligned with copied/exported code and registry metadata.
- Use only redistributable assets; include notices when required and keep offline behavior intact.
- Add/update gallery mappings, count assertions, and focused interaction tests.
- Validate the relevant viewports and supported output format; run `npm run verify` before submission.

- Làm theo yêu cầu cấu trúc component, naming, root-class, style và registry trong `CONTRIBUTING.md`.
- Thêm component default-export trong `src/pieces/`; giới hạn style trong root `fg-...` riêng.
- Dùng control ngữ nghĩa, nhãn rõ nghĩa, focus bàn phím, thao tác cảm ứng và biến thể reduced-motion.
- Đồng bộ mặc định preview ban đầu với mã copy/export và metadata registry.
- Chỉ dùng asset có thể phân phối lại; bổ sung notice nếu cần và giữ hoạt động offline.
- Bổ sung/cập nhật mapping gallery, assertion số lượng và test tương tác tập trung.
- Kiểm tra viewport/định dạng đầu ra liên quan; chạy `npm run verify` trước khi gửi.
