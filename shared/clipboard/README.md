# Hook clipboard

## Giới thiệu

`useClipboard` quản lý trạng thái sao chép vào clipboard cho các nút demo. Hook
cho biết thao tác thành công hay thất bại, có thể tự đặt lại trạng thái sau một
khoảng thời gian và tùy chọn mở hộp thoại sao chép dự phòng của trình duyệt.

## Cấu trúc

- Nhận nội dung cần sao chép dưới dạng chuỗi hoặc hàm trả về chuỗi tại thời điểm
  người dùng yêu cầu sao chép.
- Cung cấp `status`, `copy()` và `reset()`.
- Khi lỗi clipboard xảy ra, hook sẽ trả trạng thái `error` hoặc dùng hộp thoại
  dự phòng nếu tùy chọn này được bật.
- Tự chuyển trạng thái về `idle` sau `resetAfter` mili giây nếu giá trị này lớn
  hơn 0.

## Tham số

| Tham số          | Định nghĩa                                                                                                                       |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `value`          | Chuỗi cần sao chép hoặc hàm không tham số trả về chuỗi đó.                                                                       |
| `resetAfter`     | Số mili giây trước khi trạng thái trở về `idle`. Mặc định là `2300`; giá trị `<= 0` sẽ tắt việc tự đặt lại.                      |
| `fallbackPrompt` | Nếu là `true`, mở `window.prompt` khi truy cập clipboard thất bại và báo thành công sau khi hiện hộp thoại. Mặc định là `false`. |

## Hành động

| Hành động | Ý nghĩa                                                                                   |
| --------- | ----------------------------------------------------------------------------------------- |
| `copy()`  | Thử ghi nội dung vào clipboard và trả về `true` nếu thành công, ngược lại trả về `false`. |
| `reset()` | Đặt trạng thái về `idle` ngay lập tức.                                                    |

## Các trạng thái trả về

| Trạng thái | Ý nghĩa                                                      |
| ---------- | ------------------------------------------------------------ |
| `idle`     | Chưa có kết quả sao chép hiện tại.                           |
| `copied`   | Nội dung đã được ghi hoặc hộp thoại dự phòng đã được mở.     |
| `error`    | Ghi vào clipboard thất bại và không dùng hộp thoại dự phòng. |

## Ví dụ sử dụng

### Sao chép URL cố định và hiển thị phản hồi có thời hạn

```tsx
const { status, copy } = useClipboard(url)
<button onClick={copy}>{status === "copied" ? "Đã sao chép" : "Sao chép liên kết"}</button>
```

### Lấy URL hiện tại khi bấm và mở hộp thoại nếu sao chép thất bại

```tsx
const { status, copy, reset } = useClipboard(() => window.location.href, {
  fallbackPrompt: true,
  resetAfter: 1800,
});
```

### Tắt tự động đặt lại trạng thái

```tsx
const { status, copy } = useClipboard(text, { resetAfter: 0 });
```

Các ví dụ bao gồm mọi tùy chọn và cả hai hành động được cung cấp.
