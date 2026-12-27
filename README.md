# Mèo Noel • Thả quà đêm tuyết

Giúp mèo lái xe trượt và giao quà qua các ống khói trong 45 giây. Tốc độ tăng dần theo thời gian.

## Chơi ngay

[Tải dự án từ GitHub](https://github.com/quantuworld/meo-noel/archive/refs/heads/main.zip), giải nén rồi mở [index.html](./index.html) bằng trình duyệt hiện đại. Trò chơi chạy ngoại tuyến và không cần cài đặt thêm.

- Bấm **Chơi ngay** để bắt đầu.
- Khi ống khói đi vào khung xanh, chạm màn hình, nhấp chuột hoặc nhấn phím cách để thả quà.
- Giao liên tiếp để được cộng thêm điểm. Ống khói vàng nhân đôi điểm trong 5 giây.
- Nhấn Esc hoặc nút tạm dừng để nghỉ. Chọn **Chơi lại** sau khi hết giờ.

## Mã nguồn

Toàn bộ HTML, CSS và JavaScript nằm trong `index.html`. Game vẽ bằng Canvas 2D, không cần máy chủ, khóa API hay thư viện ngoài. Kỷ lục được lưu trên trình duyệt bằng localStorage khi khả dụng.

Để kiểm tra sau khi chỉnh sửa, mở lại trang, thử giao một hộp quà, tạm dừng và tiếp tục. Khi hết giờ, kiểm tra điểm và bắt đầu ván mới ở cả màn hình dọc và ngang.
