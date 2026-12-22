# Architecture map / Bản đồ kiến trúc

## Main paths / Đường dẫn chính

| Path | Responsibility |
| --- | --- |
| `src/pieces/` | Individual interactive React examples / Ví dụ React tương tác |
| `src/fx/` | Shared preview/effect components / Component preview và hiệu ứng dùng chung |
| `src/registry.json` | Content metadata consumed by the gallery and CLI / Metadata cho gallery và CLI |
| `src/taxonomy.json` | Allowed classifications / Phân loại được phép |
| `src/catalog.ts` | Catalog loading, filtering, and lookup / Nạp, lọc và tra cứu catalog |
| `src/design.ts` | Playground settings and transformed exports / Thiết lập playground và export đã biến đổi |
| `src/Detail.tsx`, `src/Stage.tsx`, `src/Site.tsx` | Detail, preview stage, and site composition / Trang chi tiết, preview và site |
| `cli.mjs`, `scripts/`, `api/` | CLI, build/export tooling, and repository API / CLI, công cụ build/export và API repo |
| `tests/` | Playwright browser checks / Kiểm thử trình duyệt Playwright |
| `rust/` | Rust/Dioxus example crate / Ví dụ crate Rust/Dioxus |

## Change relationships / Quan hệ khi thay đổi

- A new example normally requires a component, registry entry, gallery/test integration, and copy/export checks. Follow `CONTRIBUTING.md` and `.ai/checklists/add-component.md`.
- Registry schema or taxonomy changes affect catalog validation and may affect filters, labels, generated pages, sitemap, and CLI; use `.ai/checklists/registry-and-export.md`.
- Playground controls can affect both the preview and source transformation. Test exported source, not only the visible control.
- Build output is generated under `dist/`; do not hand-edit generated files unless the task explicitly targets a generated artifact.

- Ví dụ mới thường cần component, entry registry, tích hợp gallery/test và kiểm tra copy/export. Làm theo `CONTRIBUTING.md` và `.ai/checklists/add-component.md`.
- Đổi schema registry/taxonomy có thể ảnh hưởng kiểm tra catalog, bộ lọc, nhãn, trang sinh tự động, sitemap và CLI; xem `.ai/checklists/registry-and-export.md`.
- Control playground có thể ảnh hưởng cả preview và biến đổi source. Hãy kiểm tra mã export, không chỉ control hiển thị.
- Build sinh đầu ra trong `dist/`; không sửa tay file sinh ra trừ khi task nhắm trực tiếp vào artifact đó.
