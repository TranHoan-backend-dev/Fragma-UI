# DemoFormStack

## Giới thiệu

`DemoFormStack` là wrapper nội dung theo chiều dọc, dùng trong các form nhiều
bước và trạng thái xác nhận. Component giữ class `stack` được các demo hiện có
sử dụng.

## Cấu trúc

- Phần tử `div` HTML có class nền `stack`.
- Các class do bên gọi truyền vào được nối thêm sau class nền.
- Nội dung con và thuộc tính tiêu chuẩn của `div` được chuyển tiếp.

## Props

| Prop                      | Định nghĩa                                                                                       |
| ------------------------- | ------------------------------------------------------------------------------------------------ |
| `children`                | Nội dung hiển thị trong stack.                                                                   |
| `className`               | Các class bổ sung tùy chọn, được nối sau `stack`.                                                |
| Các thuộc tính `div` khác | Thuộc tính tiêu chuẩn của `HTMLAttributes<HTMLDivElement>`, gồm `id`, `aria-*` và event handler. |

## Hành động

Component không có hành động tích hợp. Event handler HTML được truyền qua props
sẽ được chuyển tiếp đến wrapper.

## Ví dụ sử dụng

### Stack cơ bản

```tsx
<DemoFormStack>
  <h2>Tạo tài khoản</h2>
  <input aria-label="Tên" />
</DemoFormStack>
```

### Bổ sung class bố cục và event handler

```tsx
<DemoFormStack className="confirmation" onAnimationEnd={handleAnimationEnd}>
  <p role="status">Tài khoản đã sẵn sàng</p>
</DemoFormStack>
```
