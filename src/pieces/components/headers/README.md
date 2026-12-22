# Nút bật/tắt menu header

## Giới thiệu

`HeaderMenuToggle` là nút menu có ngữ nghĩa và hỗ trợ truy cập, dùng chung cho
các header demo dạng gọn. Component hiển thị trạng thái mở/đóng và giao quyền
quản lý hành vi cho bên gọi.

## Cấu trúc

- Nút HTML native có `type="button"`.
- Nội dung biểu tượng/nhãn do bên gọi cung cấp.
- Trạng thái `aria-expanded` và `aria-controls` tùy chọn.
- Callback khi bấm và ref nút tùy chọn do bên gọi truyền vào.

## Props

| Prop        | Định nghĩa                                                          |
| ----------- | ------------------------------------------------------------------- |
| `open`      | Trạng thái mở hiện tại, được phản ánh qua `aria-expanded`.          |
| `onToggle`  | Callback chạy khi người dùng kích hoạt nút.                         |
| `label`     | Tên truy cập được gán vào `aria-label`.                             |
| `children`  | Nội dung hiển thị trong nút, thường gồm nhãn menu và biểu tượng.    |
| `className` | Class tùy chọn được gán vào nút HTML.                               |
| `buttonRef` | Ref tùy chọn trỏ đến nút HTML.                                      |
| `controls`  | ID tùy chọn của menu được điều khiển, phản ánh qua `aria-controls`. |

## Hành động

| Hành động     | Ý nghĩa                                                               |
| ------------- | --------------------------------------------------------------------- |
| Kích hoạt nút | Gọi `onToggle`; bên gọi tự quản lý trạng thái menu và cách đóng menu. |

## Ví dụ sử dụng

### Điều khiển mở/đóng cơ bản

```tsx
<HeaderMenuToggle
  open={open}
  onToggle={() => setOpen(!open)}
  label="Menu trang"
>
  {open ? "Đóng" : "Menu"}
</HeaderMenuToggle>
```

### Dùng biểu tượng, menu được điều khiển và ref để focus

```tsx
<HeaderMenuToggle
  open={open}
  onToggle={closeOrOpen}
  label="Menu chương"
  controls="chapter-links"
  buttonRef={triggerRef}
>
  {open ? <X /> : <Menu />}
</HeaderMenuToggle>
```

Hai ví dụ bao gồm toàn bộ props và hành động của nút.
