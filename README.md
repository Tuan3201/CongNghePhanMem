# Website Bán Chim - Hướng Dẫn Thiết Lập

## 🚀 Chạy Website

1. Mở file `index.html` trực tiếp trong trình duyệt
2. Website sẽ hoạt động ngay lập tức

## 📋 Thiết Lập Google Form Để Nhận Đơn Hàng

### Bước 1: Tạo Google Form
1. Truy cập [Google Forms](https://forms.google.com)
2. Tạo form mới với các trường sau:
   - **Họ và tên** (Short answer)
   - **Email** (Short answer)
   - **Số điện thoại** (Short answer)
   - **Địa chỉ giao hàng** (Paragraph)
   - **Chi tiết đơn hàng** (Paragraph)
   - **Tổng tiền** (Short answer)

### Bước 2: Lấy Form ID và Entry IDs
1. Trong URL của form, copy phần ID: `https://docs.google.com/forms/d/FORM_ID/edit`
2. Mở Developer Tools (F12) trong trình duyệt
3. Trong tab Elements, tìm các input fields
4. Mỗi input sẽ có attribute `name="entry.ENTRY_ID"`
5. Ghi chú các ENTRY_ID tương ứng với từng trường

### Bước 3: Cập Nhật Code
Trong file `index.html`, tìm hàm `submitOrder` và thay thế:

```javascript
const formData = {
    'entry.123456789': fullName, // Thay 123456789 bằng ENTRY_ID thực tế của trường "Họ và tên"
    'entry.987654321': email,    // ENTRY_ID của trường "Email"
    'entry.555666777': phone,    // ENTRY_ID của trường "Số điện thoại"
    'entry.111222333': address,  // ENTRY_ID của trường "Địa chỉ giao hàng"
    'entry.444555666': orderDetails, // ENTRY_ID của trường "Chi tiết đơn hàng"
    'entry.777888999': formatPrice(total) // ENTRY_ID của trường "Tổng tiền"
};

// Thay thế FORM_ID trong URL
const baseUrl = 'https://docs.google.com/forms/d/e/FORM_ID/formResponse';
```

### Bước 4: Cập Nhật URL Iframe
Thay thế FORM_ID trong iframe src:
```html
<iframe src="https://docs.google.com/forms/d/e/FORM_ID/viewform?embedded=true"></iframe>
```

## 🎯 Tính Năng

- ✅ Xem danh sách chim cảnh
- ✅ Thêm sản phẩm vào giỏ hàng
- ✅ Tính tổng tiền tự động
- ✅ Đặt hàng qua Google Form
- ✅ Giao diện responsive
- ✅ Thiết kế đẹp, dễ sử dụng

## 📝 Lưu Ý

- Website hoạt động hoàn toàn offline
- Dữ liệu đơn hàng được gửi trực tiếp đến Google Sheets qua Form
- Có thể tùy chỉnh hình ảnh, giá cả, mô tả sản phẩm
- Form Google cần được publish và cho phép submit từ bên ngoài

## 🔧 Tùy Chỉnh Thêm

- Thay đổi danh sách sản phẩm trong biến `products`
- Điều chỉnh CSS để thay đổi giao diện
- Thêm validation cho form nếu cần
- Tích hợp thanh toán online (VNPay, Momo, etc.)