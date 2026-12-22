# Shared demo components

Reusable UI and state helpers extracted from `src/pieces`. Each package keeps
its implementation and usage guide together:

| Package       | Shared module                                    | Used by                                    |
| ------------- | ------------------------------------------------ | ------------------------------------------ |
| `clipboard/`  | `useClipboard`                                   | `CopyLink`, `CarbonCopy`                   |
| `footers/`    | `FooterLinks`                                    | `ContactFooter`, `LocaleFooter`            |
| `forms/`      | `DemoFormCard`, `DemoFormStack`, `DemoFormField` | `SeedSignup`, `VaultReset`, `PostmarkLink` |
| `headers/`    | `HeaderMenuToggle`                               | `NovaHeader`, `IndexHeader`                |
| `inbox/`      | `InboxHeader`                                    | `DriftInbox`, `DispatchInbox`              |
| `layout/`     | `DemoFrame`                                      | OTP demos                                  |
| `navigation/` | `useDemoSelection`                               | Tabs and navigation rails                  |
| `otp/`        | `OtpDemoActions`                                 | OTP demos                                  |

Read each package's `README.md` for anatomy, prop definitions, actions, and
usage examples.
