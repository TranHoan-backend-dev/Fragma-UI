# Registry and export changes / Thay đổi registry và export

- Keep IDs, filenames, slugs, taxonomy values, and links aligned. Check `src/taxonomy.json` for allowed values.
- Preserve required bilingual descriptions, device targets, dimensions, and palette fields.
- Run `npm run check:catalog` after registry/schema changes.
- When changing playground controls or source transformation, verify both the live preview and downloaded/copied source with non-default values and restored defaults.
- For CLI changes, test the relevant `node cli.mjs` command and ensure it does not overwrite existing user files.
- Rebuild only when generated output is part of the task; inspect generated diffs and sitemap changes before keeping them.

- Giữ ID, tên file, slug, taxonomy và liên kết nhất quán. Kiểm tra giá trị hợp lệ trong `src/taxonomy.json`.
- Bảo toàn mô tả song ngữ, thiết bị mục tiêu, kích thước và palette bắt buộc.
- Chạy `npm run check:catalog` sau thay đổi registry/schema.
- Khi đổi control playground hoặc biến đổi source, kiểm tra cả preview và mã tải/copy với giá trị khác mặc định rồi khôi phục mặc định.
- Với thay đổi CLI, chạy lệnh `node cli.mjs` liên quan và bảo đảm không ghi đè file hiện có của người dùng.
- Chỉ build khi đầu ra sinh là một phần của task; xem diff artifact và sitemap trước khi giữ lại.
