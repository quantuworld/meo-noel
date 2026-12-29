# Mèo Noel V3 • Thả quà đêm tuyết

[Tải V3 từ GitHub](https://github.com/quantuworld/meo-noel/archive/refs/heads/meo-noel-v3.zip), giải nén rồi mở [index.html](./index.html) bằng trình duyệt hiện đại. Trò chơi chạy ngoại tuyến trong một tệp, dùng Canvas 2D và Web Audio, không cần máy chủ hay thư viện ngoài.

## Chơi trong 45 giây

Chạm màn hình, nhấp chuột hoặc nhấn Space khi **tâm ống khói** vào khung xanh. Điểm được chốt ngay lúc thả. Xe tăng tốc dần. Nhấn Esc hoặc nút tạm dừng để nghỉ. Trò chơi tự tạm dừng khi bạn chuyển tab.

| Vị trí tâm lúc thả | Kết quả | Điểm | Năng lượng |
| --- | --- | ---: | ---: |
| Vùng vàng | Perfect | 30 | +20% |
| Gần vùng vàng | Great | 20 | +15% |
| Phần còn lại trong khung | Good | 10 | +10% |
| Ngoài khung hoặc bỏ qua | Hụt | 0 | −15% |

Đạt chuỗi 5, 10 và 15 lần giao liên tiếp để nhân điểm lần lượt 1,2, 1,5 và 2. Hụt làm mất chuỗi. Đầy năng lượng sẽ bật **Christmas Fever** trong 7 giây. Các lần giao tiếp theo được nhân đôi điểm, hụt vẫn giữ chuỗi và thanh tạm ngừng nạp.

## Vật phẩm và sự kiện

- **×2 Ống khói vàng** nhân đôi điểm trong 5 giây, tính từ lần giao trúng ống vàng. Đồng hồ vàng tạm dừng trong Fever. Tổng hệ số tối đa cùng combo là ×4.
- **◆ Khiên** bảo vệ chuỗi và năng lượng cho một lần hụt. Khiên được giữ lại khi Fever đang bật.
- **◎ Nam châm** mở rộng khung xanh trong 6 giây.

Mỗi ván có hai sự kiện khác nhau, mỗi sự kiện kéo dài 7 giây. **Phố vàng** biến ống khói thường thành ống vàng. **Sao băng** tặng thêm một sao mỗi quà. **Tuyết phép** nạp gấp đôi năng lượng.

## Tủ đồ

Kết thúc ván, bạn nhận 1 sao mỗi 5 quà, 1 sao mỗi Perfect và 3 sao nếu từng đạt chuỗi 10. Sao tích lũy mở các bộ mũ và xe Bạc hà (10), Mận tuyết (30), Băng lam (65) và Hoàng kim (120). Đổi bộ không tiêu sao và không ảnh hưởng điểm.

Trình duyệt lưu kỷ lục, sao, bộ đang mặc và tùy chọn âm thanh trong localStorage khi khả dụng. Nếu bị chặn, tiến trình chỉ giữ trong phiên hiện tại. Khi mở tệp trực tiếp, trình duyệt có thể lưu riêng theo đường dẫn tệp.

## Kiểm tra sau khi chỉnh sửa

Chơi cả màn hình dọc và ngang. Thử thả ở tâm và sát mép, bỏ qua một ống khi có khiên, tạm dừng trong Fever rồi tiếp tục. Kết thúc ván, kiểm tra sao, đổi bộ, tải lại trang và chơi lại. Điểm và chuỗi của ván mới phải về 0, kỷ lục và bộ đã chọn được giữ nếu trình duyệt cho phép lưu.

Đồng hồ 45 giây chạy theo thời gian thực. Vật lý được chia thành bước tối đa 0,05 giây để khung hình chậm không bỏ lỡ ống khói. Khi trang bị ẩn, ván tự tạm dừng và thời gian còn lại được giữ nguyên. Có thể chạy `node tests/timer.test.mjs` sau khi cài Playwright.
