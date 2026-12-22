# Skill: Update registry or export / Skill: Cập nhật registry hoặc export

Use for changes to registry metadata, taxonomy, playground settings, source transformation, generated component pages, or the CLI. Read `AGENTS.md`, [the architecture map](../../architecture.md), and [the registry/export checklist](../../checklists/registry-and-export.md).

Dùng khi thay metadata registry, taxonomy, thiết lập playground, biến đổi source, trang component sinh tự động hoặc CLI. Đọc `AGENTS.md`, [bản đồ kiến trúc](../../architecture.md) và [checklist registry/export](../../checklists/registry-and-export.md).

Trace the full flow before editing: metadata/schema → gallery/catalog → preview or customization → copied/exported source → CLI/generated pages → tests. Preserve stable IDs and safe no-overwrite behavior. Prefer a focused test that exercises the user-visible output.

Truy vết toàn luồng trước khi sửa: metadata/schema → gallery/catalog → preview/tùy chỉnh → source copy/export → CLI/trang sinh tự động → test. Bảo toàn ID ổn định và hành vi không ghi đè an toàn. Ưu tiên test tập trung kiểm tra đầu ra người dùng thấy.
