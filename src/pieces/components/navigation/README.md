# Trạng thái lựa chọn cho demo

## Giới thiệu

`useDemoSelection` dùng chung logic lựa chọn theo chỉ mục cho tabs và thanh điều
hướng, trong khi mỗi demo vẫn tự quyết định cách render control và giao diện.

## Cấu trúc

- Lưu chỉ mục của mục đang được chọn.
- Trả về mục đã chọn và hành động `select(index)`.
- Chỉ gọi callback `onSelect` tùy chọn khi chỉ mục hợp lệ.
- Bỏ qua chỉ mục ngoài phạm vi hoặc không phải số nguyên.

## Tham số

| Tham số        | Định nghĩa                                                  |
| -------------- | ----------------------------------------------------------- |
| `items`        | Danh sách chỉ đọc theo thứ tự các giá trị có thể chọn.      |
| `initialIndex` | Chỉ mục ban đầu. Mặc định là `0`.                           |
| `onSelect`     | Callback tùy chọn nhận mục được chọn và chỉ mục của mục đó. |

## Hành động

| Hành động       | Ý nghĩa                                                                            |
| --------------- | ---------------------------------------------------------------------------------- |
| `select(index)` | Chọn mục hợp lệ và gọi `onSelect(item, index)`. Chỉ mục không hợp lệ sẽ bị bỏ qua. |

## Giá trị trả về

| Giá trị    | Ý nghĩa                                                                               |
| ---------- | ------------------------------------------------------------------------------------- |
| `index`    | Chỉ mục đang được chọn.                                                               |
| `selected` | Mục đang được chọn; là `undefined` nếu chỉ mục ban đầu không tồn tại trong danh sách. |
| `select`   | Hành động chọn mục như mô tả ở trên.                                                  |

## Ví dụ sử dụng

### Chọn mục đầu tiên và nhận callback

```tsx
const items = ["Trang chủ", "Khám phá", "Đã lưu"] as const;
const { index, selected, select } = useDemoSelection(items, 0, (item) =>
  onChange?.(item),
);
```

### Bắt đầu ở mục không phải đầu tiên

```tsx
const { index, select } = useDemoSelection(["Ngày", "Hoàng hôn", "Đêm"], 1);
```

### Điều khiển các nút và sử dụng giá trị đang chọn

```tsx
{
  items.map((item, i) => (
    <button key={item} aria-pressed={i === index} onClick={() => select(i)}>
      {item}
    </button>
  ));
}
<p>Mục đang chọn: {selected}</p>;
```

Ví dụ bao gồm tham số chỉ mục ban đầu, callback, giá trị đã chọn và hành động
chọn.
