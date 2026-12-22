# Project purpose and goals / Mục đích và mục tiêu

## Purpose / Mục đích

Fragma UI is a browsable, interactive collection of interface examples for learning, exploration, and reuse. Its gallery lets visitors inspect designs at different sizes, adjust selected parameters, copy code, and create framework-oriented prompts. The CLI exports supported examples into another project.

Fragma UI là bộ sưu tập ví dụ giao diện có thể duyệt và tương tác để học hỏi, khám phá và tái sử dụng. Gallery giúp người xem thử giao diện ở nhiều kích thước, chỉnh tham số được hỗ trợ, sao chép mã và tạo prompt theo framework. CLI xuất các ví dụ được hỗ trợ sang dự án khác.

## Goals / Mục tiêu

- Make a broad set of polished UI patterns easy to discover and preview.
- Keep examples understandable, copyable, responsive, accessible, and respectful of reduced-motion preferences.
- Keep gallery metadata, live previews, tuned exports, CLI output, and tests aligned.
- Support an offline-capable gallery and clearly explain any external asset/licensing requirements.

- Giúp người dùng dễ tìm và xem trước nhiều mẫu UI hoàn thiện.
- Giữ ví dụ dễ hiểu, dễ sao chép, responsive, accessible và tôn trọng tùy chọn reduced-motion.
- Giữ metadata gallery, preview, mã export đã tinh chỉnh, đầu ra CLI và test đồng bộ.
- Hỗ trợ gallery hoạt động offline và nêu rõ yêu cầu về asset/giấy phép bên ngoài.

## Boundaries / Ranh giới

- This repository is a UI example gallery and exporter, not a hosted end-user product backend.
- Example data and interactions are demonstrations. Integrators must connect their own production authentication, persistence, navigation, email, payments, and other services.
- Do not introduce a new product promise or external service while implementing an isolated component or maintenance task.
- Keep the bilingual gallery and the existing React/TypeScript-first workflow intact unless the request explicitly changes them.

- Repository này là gallery và công cụ export ví dụ UI, không phải backend sản phẩm phục vụ người dùng cuối.
- Dữ liệu và tương tác trong ví dụ chỉ để minh họa. Bên tích hợp cần tự kết nối xác thực, lưu trữ, điều hướng, email, thanh toán và dịch vụ production khác.
- Không thêm cam kết sản phẩm hay dịch vụ bên ngoài khi chỉ thực hiện task component/bảo trì riêng lẻ.
- Giữ gallery song ngữ và quy trình ưu tiên React/TypeScript hiện tại trừ khi yêu cầu đổi rõ ràng.
