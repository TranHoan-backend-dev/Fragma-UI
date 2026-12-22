# DemoFormField

## Giới thiệu

`DemoFormField` cung cấp wrapper nhãn có ngữ nghĩa dùng chung cho các form demo.
Component giữ class `field` để mỗi màn hình có thể tiếp tục định nghĩa giao
diện trường nhập theo chủ đề riêng.

## Cấu trúc

- Phần tử `<label>` HTML có class nền `field`.
- Các class do bên gọi truyền vào được nối thêm.
- Các control lồng bên trong vẫn được liên kết ngữ nghĩa với nhãn.

## Props

| Prop                     | Định nghĩa                                                                                                   |
| ------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `children`               | Nội dung nhãn và/hoặc control form lồng bên trong.                                                           |
| `className`              | Các class bổ sung tùy chọn, được nối sau `field`.                                                            |
| Các thuộc tính nhãn khác | Thuộc tính tiêu chuẩn của `LabelHTMLAttributes<HTMLLabelElement>`, gồm `htmlFor`, `aria-*` và event handler. |

## Hành động

Component không có hành động riêng. Khi bấm nhãn, trình duyệt thực hiện hành vi
HTML mặc định và focus vào control được lồng bên trong hoặc được tham chiếu.
Các event handler HTML được chuyển tiếp đến phần tử nhãn.

## Ví dụ sử dụng

### Nhãn có input lồng bên trong

```tsx
<DemoFormField>
  Email
  <input type="email" required />
</DemoFormField>
```

### Bổ sung class và handler cho input

```tsx
<DemoFormField className="email-field">
  Email
  <input value={email} onChange={(event) => setEmail(event.target.value)} />
</DemoFormField>
```
