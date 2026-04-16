# Website Bán Chim

Dự án này là một website bán chim đơn giản kèm theo kế hoạch, kiến trúc, và hướng dẫn triển khai.

## 1. Mục tiêu

- Xây dựng website bán chim thân thiện với người dùng.
- Giúp khách hàng xem danh sách chim, tìm kiếm, và đặt mua.
- Cung cấp giao diện quản lý đơn hàng và sản phẩm.
- Tạo nền tảng dễ bảo trì và mở rộng.

## 2. Dự kiến thời gian thực hiện

1. Phân tích yêu cầu và thiết kế: 2 ngày
2. Thiết kế UI/UX và prototype: 2 ngày
3. Xây dựng front-end: 3-4 ngày
4. Xây dựng back-end và API: 3-4 ngày
5. Kiểm thử chức năng và sửa lỗi: 2-3 ngày
6. Triển khai, vận hành và bảo trì: 1-2 ngày

Tổng: 12-17 ngày làm việc cho phiên bản đầu tiên.

## 3. Các tác nhân (actor)

- Khách hàng: xem danh sách chim, tìm kiếm, xem chi tiết, đặt hàng.
- Quản trị viên: quản lý sản phẩm, xem đơn hàng, cập nhật trạng thái.
- Hệ thống: xử lý đơn hàng, lưu dữ liệu, trả về API.

## 4. Chức năng cơ bản

### Khách hàng
- Xem danh sách chim.
- Tìm kiếm theo tên hoặc loại.
- Xem chi tiết chim.
- Đặt hàng nhanh.
- Xem danh sách sản phẩm yêu thích / giỏ hàng.

### Quản trị viên
- Thêm/sửa/xóa chim.
- Quản lý đơn hàng.
- Cập nhật tồn kho.

### Hệ thống
- Cung cấp API sản phẩm.
- Cung cấp API đơn hàng.
- Lưu dữ liệu vào cơ sở dữ liệu.

## 5. Kiến trúc UI/UX

- Thanh điều hướng trên đầu trang: logo, danh mục, tìm kiếm.
- Trang chính hiển thị lưới sản phẩm.
- Thẻ sản phẩm rõ ràng: hình ảnh, tên, giá, nút mua.
- Trang chi tiết sản phẩm với mô tả và nút đặt hàng.
- Màu sắc tự nhiên, giao diện sạch, dễ đọc.
- Tương thích trên desktop và mobile.

## 6. Cơ sở dữ liệu

Mô hình cơ sở dữ liệu cơ bản:

- `products` (id, name, category, price, stock, description, image_url)
- `customers` (id, name, email, phone, address)
- `orders` (id, customer_id, total_price, status, created_at)
- `order_items` (id, order_id, product_id, quantity, price)

CSDL có thể dùng MySQL, PostgreSQL, SQLite hoặc MongoDB.

## 7. Triển khai front-end

- Front-end hiện tại là tĩnh bằng HTML/CSS/JavaScript.
- Mở `frontend/index.html` trong trình duyệt.
- Nếu muốn dùng máy chủ dev, cài `live-server` hoặc `http-server`.

## 8. Triển khai back-end

Back-end dùng Node.js + Express.

```bash
cd backend
npm install
npm start
```

API sẽ chạy tại `http://localhost:4000`.

## 9. Kiểm thử

- Kiểm thử chức năng: truy cập trang, tìm kiếm, đặt hàng.
- Kiểm thử API: `GET /api/products`, `POST /api/orders`.
- Kiểm thử tương thích: desktop và mobile.
- Kiểm thử bảo mật đơn giản: validate dữ liệu đầu vào.

## 10. Vận hành và bảo trì

- Giữ source code trong Git.
- Đặt cấu hình môi trường bằng biến môi trường.
- Sao lưu cơ sở dữ liệu định kỳ.
- Cập nhật phụ thuộc thường xuyên.
- Thực hiện kiểm thử hồi quy sau mỗi thay đổi.
