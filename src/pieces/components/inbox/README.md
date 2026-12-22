# Header hộp thư

## Giới thiệu

`InboxHeader` dùng chung hàng tiêu đề, số lượng và hành động cho các demo inbox.
Bên gọi truyền các nút lọc, hoàn tác hoặc hành động khác vào component.

## Cấu trúc

- Wrapper `div.fg-shared-inbox-header`.
- Tiêu đề in đậm, có thể nối thêm số lượng.
- Nội dung hành động tùy chọn hiển thị sau tiêu đề.

## Props

| Prop        | Định nghĩa                                                                                |
| ----------- | ----------------------------------------------------------------------------------------- |
| `title`     | Nội dung tiêu đề; hỗ trợ văn bản, biểu tượng hoặc node React khác.                        |
| `count`     | Số lượng tùy chọn nối sau tiêu đề theo dạng ` · số_lượng`. Giá trị `0` vẫn được hiển thị. |
| `children`  | Các control hành động tùy chọn.                                                           |
| `className` | Class tùy chọn được nối vào class của wrapper dùng chung.                                 |

## Hành động

Header không có hành động tích hợp. Các control con giữ nguyên hành vi do bên
gọi định nghĩa và được render như nội dung truyền vào.

## Ví dụ sử dụng

### Hiển thị số lượng và nút hoàn tác

```tsx
<InboxHeader title="Hộp thư đến" count={unreadCount}>
  <button onClick={undo}>Hoàn tác</button>
</InboxHeader>
```

### Bộ lọc chưa đọc với số lượng bằng 0

```tsx
<InboxHeader title="Mailroom" count={0} className="spread">
  <button aria-pressed={unreadOnly} onClick={() => setUnreadOnly(!unreadOnly)}>
    Chưa đọc
  </button>
</InboxHeader>
```

Ví dụ bao gồm mọi prop; hành vi của các nút do bên gọi quản lý.
