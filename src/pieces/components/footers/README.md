# Danh sách liên kết chân trang

## Giới thiệu

`FooterLinks` hiển thị một nhóm liên kết chân trang gọn cùng nhãn bản quyền tùy
chọn. Component thống nhất cách ánh xạ danh sách liên kết, đồng thời cho phép
mỗi demo tự định kiểu wrapper và các liên kết.

## Cấu trúc

- Wrapper `div.fg-shared-footer-links`.
- Nội dung `.fg-shared-footer-copyright` nếu có.
- Một thẻ liên kết HTML cho mỗi mục được cấu hình.

## Props

| Prop                             | Định nghĩa                                                                                                     |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `links`                          | Danh sách chỉ đọc gồm các đối tượng `FooterLink`.                                                              |
| `className`                      | Class tùy chọn được nối vào class của wrapper dùng chung.                                                      |
| `copyright`                      | Nội dung React tùy chọn, hiển thị trước các liên kết.                                                          |
| `FooterLink.label`               | Nội dung hiển thị của liên kết.                                                                                |
| `FooterLink.href`                | Địa chỉ đích của liên kết.                                                                                     |
| `FooterLink.ariaLabel`           | Tên truy cập tùy chọn thay thế cho nội dung hiển thị.                                                          |
| Các trường khác của `FooterLink` | Thuộc tính thẻ liên kết tiêu chuẩn, ngoại trừ `children` và `href`, ví dụ `target`, `rel`, `onClick`, `title`. |

## Hành động

Mỗi liên kết thực hiện điều hướng theo hành vi mặc định của trình duyệt. Nếu
truyền event handler, component sẽ gắn handler đó vào liên kết tương ứng.

## Ví dụ sử dụng

### Liên kết chính sách và điều khoản

```tsx
<FooterLinks
  copyright="© Echo"
  links={[
    { label: "Quyền riêng tư", href: "#privacy" },
    { label: "Điều khoản", href: "#terms" },
  ]}
/>
```

### Liên kết email có thuộc tính và nhãn tùy biến

```tsx
<FooterLinks
  className="contact-links"
  links={[
    {
      label: "Gửi email",
      href: "mailto:hello@example.com",
      ariaLabel: "Gửi email đến hello@example.com",
      title: "Liên hệ",
    },
  ]}
/>
```

Các ví dụ minh họa props tùy chọn, cấu hình liên kết và hành động điều hướng.
