# Các hành động demo OTP

## Giới thiệu

`OtpDemoActions` là hàng nút dùng chung cho các demo mã OTP. Component thống
nhất hành vi Phát, Hủy, Khởi động lại, Gửi lại và tùy chọn Xác minh thủ công,
đồng thời giữ nguyên thiết kế ô nhập mã và giao diện riêng của từng demo.

## Cấu trúc

- Wrapper `.actions11` chứa các nút khả dụng.
- Nút chính `.go11` thay đổi giữa Phát demo, Hủy và Khởi động lại.
- Nút `.verify11` tùy chọn dành cho demo cần xác minh thủ công.
- Nút `.resend11` tùy chọn đặt lại demo và chuyển sang mã mẫu tiếp theo.

Các class được giữ nguyên để tương thích với style hiện có của demo.

## Props

| Prop             | Định nghĩa                                                                                                   |
| ---------------- | ------------------------------------------------------------------------------------------------------------ |
| `done`           | Cho biết demo đã thành công hay chưa; khi hoàn tất, hiển thị Khởi động lại thay cho các hành động đang chạy. |
| `playing`        | Cho biết animation demo đang chạy; đổi Phát demo thành Hủy.                                                  |
| `reset`          | Callback được gọi không tham số để đặt lại, hoặc nhận `true` khi chọn Gửi lại.                               |
| `play`           | Callback bắt đầu phát demo mẫu.                                                                              |
| `onVerify`       | Callback xác minh thủ công tùy chọn. Nếu không truyền, nút Xác minh bị ẩn.                                   |
| `verifyDisabled` | Vô hiệu hóa nút Xác minh khi là `true`. Mặc định là `false`.                                                 |
| `showResend`     | Hiển thị nút Gửi lại khi demo chưa hoàn tất. Mặc định là `true`.                                             |

## Hành động

| Hành động     | Ý nghĩa                                                         |
| ------------- | --------------------------------------------------------------- |
| Phát demo     | Gọi `play` để bắt đầu tương tác mẫu.                            |
| Hủy           | Gọi `reset()` để dừng phát và đưa demo về trạng thái ban đầu.   |
| Khởi động lại | Gọi `reset()` sau khi demo hoàn tất.                            |
| Gửi lại       | Gọi `reset(true)` để đặt lại và yêu cầu mã mẫu local tiếp theo. |
| Xác minh      | Gọi `onVerify`; chỉ hiển thị nếu prop này được truyền.          |

## Ví dụ sử dụng

### Phát, hủy, khởi động lại và gửi lại mã

```tsx
<OtpDemoActions done={done} playing={playing} reset={reset} play={play} />
```

### Xác minh thủ công, vô hiệu hóa trong lúc phát

```tsx
<OtpDemoActions
  done={done}
  playing={playing}
  reset={reset}
  play={play}
  onVerify={check}
  verifyDisabled={playing}
/>
```

### Ẩn nút gửi lại

```tsx
<OtpDemoActions
  done={done}
  playing={playing}
  reset={reset}
  play={play}
  showResend={false}
/>
```

`done` điều khiển trạng thái hoàn tất, `playing` điều khiển trạng thái phát và
các ví dụ trên minh họa callback/tùy chọn tương ứng với từng hành động.
