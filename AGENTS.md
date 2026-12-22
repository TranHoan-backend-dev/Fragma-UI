# AI coding guidance / Hướng dẫn AI coding

## Project purpose / Mục đích dự án

Fragma UI is a gallery and toolkit of interactive React/TypeScript interface examples. People can preview examples, tune supported settings, copy/export code, and use the CLI. The examples use local/demo data; they are not a hosted application backend or production-ready authentication, payment, or email service.

Fragma UI là thư viện và bộ công cụ gồm các ví dụ giao diện React/TypeScript có tương tác. Người dùng có thể xem trước, tinh chỉnh các thiết lập được hỗ trợ, sao chép/xuất mã và dùng CLI. Ví dụ dùng dữ liệu cục bộ/dữ liệu mẫu; đây không phải backend ứng dụng hay dịch vụ xác thực, thanh toán, email sẵn sàng cho production.

## Working rules / Quy tắc làm việc

- Read the relevant source and tests before changing behavior. Keep changes focused and preserve the gallery, preview, export, CLI, and offline behavior unless the task explicitly changes them.
- Follow `CONTRIBUTING.md` for new components and registry entries. Keep registry metadata, taxonomy, gallery mappings, exporters, and tests consistent when a change touches them.
- Preserve accessibility: semantic controls, labels, keyboard focus, touch behavior, and reduced-motion support. Clean up listeners and pause continuous canvas work when hidden.
- Use existing dependencies and patterns. Do not add a dependency, generated artifact, CI workflow, or automation without a clear need.
- Treat credentials, private URLs, and personal data as sensitive; never copy them into source, logs, screenshots, or generated examples.
- Do not read generated/dependency directories listed in `.claudeignore` or `.geminiignore` unless the task specifically requires them. Do not skip source, tests, or project documentation.

- Đọc mã nguồn và test liên quan trước khi đổi hành vi. Giữ thay đổi tập trung và bảo toàn gallery, preview, export, CLI, offline trừ khi yêu cầu nêu rõ cần đổi.
- Làm theo `CONTRIBUTING.md` khi thêm component/registry. Giữ metadata, taxonomy, ánh xạ gallery, exporter và test nhất quán khi thay đổi liên quan.
- Bảo toàn accessibility: control ngữ nghĩa, nhãn, focus bàn phím, thao tác cảm ứng và hỗ trợ reduced-motion. Dọn listener và tạm dừng canvas liên tục khi bị ẩn.
- Dùng dependency và pattern sẵn có. Không thêm dependency, artifact sinh ra, CI workflow hay automation nếu không có nhu cầu rõ ràng.
- Xem credentials, URL riêng tư và dữ liệu cá nhân là nhạy cảm; không chép vào source, log, ảnh chụp hoặc ví dụ sinh ra.
- Không đọc thư mục dependency/đầu ra được liệt kê trong `.claudeignore` hoặc `.geminiignore` trừ khi task yêu cầu cụ thể. Không bỏ qua source, tests hay tài liệu dự án.

## Commands / Lệnh

Run commands from the repository root. Node.js 22.12+ and npm are required.

Chạy lệnh từ thư mục gốc. Cần Node.js 22.12+ và npm.

| Purpose / Mục đích | Command / Lệnh |
| --- | --- |
| Install / Cài dependency | `npm ci` |
| Start local site / Chạy site | `npm run dev` |
| Validate catalog / Kiểm tra catalog | `npm run check:catalog` |
| Build / Build | `npm run build` |
| Browser tests / Test trình duyệt | `npm test` |
| Full verification / Xác minh đầy đủ | `npm run verify` |
| Rust crate check / Kiểm tra crate Rust | `cargo check --locked --manifest-path rust/Cargo.toml` |
| Check AI guidance links / Kiểm tra liên kết hướng dẫn AI | `node .ai/scripts/verify-guidance.mjs` |

Prefer the smallest relevant check while iterating; run `npm run verify` before submitting application changes. Rust changes also require the Rust check. Do not claim a check passed unless it was run.

Ưu tiên chạy kiểm tra nhỏ nhất phù hợp khi đang sửa; chạy `npm run verify` trước khi gửi thay đổi ứng dụng. Thay đổi Rust cần chạy thêm kiểm tra Rust. Không khẳng định đã qua kiểm tra nếu chưa chạy.

## Project map / Bản đồ dự án

- `src/pieces/`: component examples; `src/fx/`: shared preview/effect helpers.
- `src/registry.json` and `src/taxonomy.json`: component catalog and controlled metadata.
- `src/catalog.ts`, `src/design.ts`, `src/Detail.tsx`, `src/Stage.tsx`: catalog, customization/export, detail and preview flows.
- `cli.mjs`, `scripts/`, `api/`: CLI, build/export helpers, and repository API.
- `tests/`: Playwright end-to-end coverage; `rust/`: Rust/Dioxus example.
- `.ai/`: bilingual project context, workflow references, opt-in hooks/scripts, and reusable task skills.

- `src/pieces/`: các ví dụ component; `src/fx/`: helper dùng chung cho preview/effect.
- `src/registry.json` và `src/taxonomy.json`: catalog component và metadata có kiểm soát.
- `src/catalog.ts`, `src/design.ts`, `src/Detail.tsx`, `src/Stage.tsx`: luồng catalog, tùy chỉnh/xuất, chi tiết và preview.
- `cli.mjs`, `scripts/`, `api/`: CLI, helper build/export và API repository.
- `tests/`: kiểm thử end-to-end Playwright; `rust/`: ví dụ Rust/Dioxus.
- `.ai/`: ngữ cảnh dự án, workflow, hook/script tùy chọn và skill tác vụ, bằng Anh–Việt.

## AI support docs / Tài liệu hỗ trợ AI

- Start with `.ai/README.md`, then read only the relevant project guide or skill.
- Use `.ai/skills/add-component/SKILL.md` for a new example, `.ai/skills/update-registry-export/SKILL.md` for catalog/export changes, and `.ai/skills/review-change/SKILL.md` for a focused review.
- Hooks are opt-in. Never install or register one automatically. The included session-start example only checks required guidance files and prints a reminder; it does not edit files or run project builds.
- `.claudeignore` is the project-maintained Claude ignore guidance; its automatic enforcement depends on the installed Claude Code version. Honor any additional read-deny rules configured in the local Claude Code environment. `.geminiignore` provides Gemini CLI exclusions.

- Bắt đầu với `.ai/README.md`, sau đó chỉ đọc hướng dẫn/skill liên quan.
- Dùng `.ai/skills/add-component/SKILL.md` khi thêm ví dụ; `.ai/skills/update-registry-export/SKILL.md` khi đổi catalog/export; `.ai/skills/review-change/SKILL.md` khi review tập trung.
- Hook là tùy chọn. Không tự cài đặt hay đăng ký hook. Ví dụ session-start chỉ kiểm tra các tệp hướng dẫn cần thiết và in nhắc nhở; không sửa tệp hay chạy build.
- `.claudeignore` là hướng dẫn bỏ qua do dự án duy trì cho Claude; việc tự động áp dụng tùy phiên bản Claude Code. Tuân thủ mọi giới hạn đọc bổ sung được cấu hình trong môi trường Claude Code cục bộ. `.geminiignore` cung cấp quy tắc loại trừ cho Gemini CLI.
