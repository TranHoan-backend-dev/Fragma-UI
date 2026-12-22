# Skill: Add a component / Skill: Thêm component

Use this workflow when asked to add a new interface example. Read `AGENTS.md`, `CONTRIBUTING.md`, and [the component checklist](../../checklists/add-component.md) first.

Dùng quy trình này khi được yêu cầu thêm ví dụ giao diện mới. Trước tiên đọc `AGENTS.md`, `CONTRIBUTING.md` và [checklist component](../../checklists/add-component.md).

1. Inspect a nearby component with similar interaction and identify reusable helpers in `src/fx/`.
2. Implement the smallest self-contained component with accessible controls, responsive behavior, reduced motion, and scoped styles.
3. Add correct metadata to `src/registry.json`; use only taxonomy values from `src/taxonomy.json`.
4. Update affected gallery mappings, tests, and count assertions. Do not alter unrelated entries.
5. Run catalog validation and focused browser tests; run `npm run verify` before handing off when practical.

1. Xem component gần nhất có tương tác tương tự và tìm helper có thể dùng lại trong `src/fx/`.
2. Tạo component độc lập nhỏ nhất có control accessible, responsive, reduced motion và style giới hạn.
3. Thêm metadata đúng vào `src/registry.json`; chỉ dùng taxonomy trong `src/taxonomy.json`.
4. Cập nhật mapping gallery, test và assertion số lượng liên quan. Không sửa entry không liên quan.
5. Chạy kiểm tra catalog và test trình duyệt tập trung; chạy `npm run verify` trước khi bàn giao khi phù hợp.
