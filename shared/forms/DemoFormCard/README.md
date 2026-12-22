# DemoFormCard

## Giới thiệu

`DemoFormCard` là wrapper card dùng chung bên ngoài các demo dạng form.
Component giữ lại class `box` để tương thích với style hiện có, đồng thời cho
phép mỗi demo bổ sung class và chủ đề giao diện riêng.

## Cấu trúc

- Phần tử `div` HTML có class nền `box`.
- Các class do bên gọi truyền vào được nối thêm sau class nền.
- Các thuộc tính tiêu chuẩn của `div` và phần tử con được chuyển tiếp.

## Props

| Prop                      | Định nghĩa                                                                                       |
| ------------------------- | ------------------------------------------------------------------------------------------------ |
| `children`                | Nội dung hiển thị bên trong card.                                                                |
| `className`               | Các class bổ sung tùy chọn, được nối sau `box`.                                                  |
| Các thuộc tính `div` khác | Thuộc tính tiêu chuẩn của `HTMLAttributes<HTMLDivElement>`, gồm `id`, `aria-*` và event handler. |

## Hành động

Component không có hành động tích hợp. Event handler HTML được truyền qua props
sẽ được chuyển tiếp đến phần tử card.

## Ví dụ sử dụng

### Card cơ bản

```tsx
<DemoFormCard>
  <h2>Đặt lại mật khẩu</h2>
  ...
</DemoFormCard>
```

### Bổ sung class bố cục và event handler

```tsx
<DemoFormCard className="stack account-card" onClick={trackCardClick}>
  ...
</DemoFormCard>
```
