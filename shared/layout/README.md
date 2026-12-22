# Khung demo

## Giới thiệu

`DemoFrame` cung cấp ranh giới container theo kích thước dùng chung cho các demo
responsive và cô lập. Component gom các thiết lập bố cục root mặc định; có thể
ghi đè hoặc bổ sung style bằng prop `style` và class CSS.

## Cấu trúc

- Phần tử root `div.fg-demo-frame`.
- Các class do bên gọi truyền vào được nối thêm.
- Có thể ghi đè thiết lập bố cục root bằng prop `style`.
- Các thuộc tính tiêu chuẩn của `HTMLAttributes<HTMLDivElement>` được chuyển
  tiếp đến root.

## Props

| Prop                      | Định nghĩa                                                                  |
| ------------------------- | --------------------------------------------------------------------------- |
| `className`               | Các class bổ sung tùy chọn, được nối sau `fg-demo-frame`.                   |
| `style`                   | Style inline tùy chọn, được gộp và ưu tiên hơn thiết lập mặc định của root. |
| Các thuộc tính `div` khác | Thuộc tính tiêu chuẩn như `id`, `title`, `aria-*` và event handler.         |

## Hành động

Khung không có hành động tương tác. Các sự kiện DOM truyền qua thuộc tính của
`div` được chuyển tiếp đến root.

## Ví dụ sử dụng

### Khung responsive mặc định

```tsx
<DemoFrame className="fg-example">
  <div className="scene">...</div>
</DemoFrame>
```

### Ghi đè thiết lập và gắn sự kiện

```tsx
<DemoFrame
  className="fg-example"
  style={{ minHeight: 180 }}
  onPointerEnter={() => setHovered(true)}
>
  ...
</DemoFrame>
```
