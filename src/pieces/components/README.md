# Các component dùng chung cho demo

Các tiện ích giao diện và trạng thái được tách từ `src/pieces`. Mỗi package
được tổ chức cùng phần triển khai và hướng dẫn sử dụng:

| Package       | Module dùng chung                                | Component sử dụng                          |
| ------------- | ------------------------------------------------ | ------------------------------------------ |
| `clipboard/`  | `useClipboard`                                   | `CopyLink`, `CarbonCopy`                   |
| `footers/`    | `FooterLinks`                                    | `ContactFooter`, `LocaleFooter`            |
| `forms/`      | `DemoFormCard`, `DemoFormStack`, `DemoFormField` | `SeedSignup`, `VaultReset`, `PostmarkLink` |
| `headers/`    | `HeaderMenuToggle`                               | `NovaHeader`, `IndexHeader`                |
| `inbox/`      | `InboxHeader`                                    | `DriftInbox`, `DispatchInbox`              |
| `layout/`     | `DemoFrame`                                      | Các demo OTP                               |
| `navigation/` | `useDemoSelection`                               | Các tab và thanh điều hướng                |
| `otp/`        | `OtpDemoActions`                                 | Các demo OTP                               |

README trong từng package trình bày cấu trúc, props, hành động và ví dụ sử dụng.
