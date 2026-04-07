# Pizza Order App - Expo

## 1. Cách chạy

### Cách 1: Tạo project Expo mới rồi chép file vào
```bash
npx create-expo-app pizza-order-app --template blank
```

Sau đó chép đè các file trong bộ này vào project vừa tạo.

Chạy app:
```bash
cd pizza-order-app
npm install
npm start
```

### Cách 2: Chạy trực tiếp bộ file này
Nếu máy đã có Node.js và Expo:
```bash
cd pizza-order-app
npm install
npm start
```

## 2. Cấu trúc thư mục
- `App.js`: điều hướng giữa 3 màn hình bằng state
- `data/categories.json`: dữ liệu danh mục
- `data/products.json`: dữ liệu sản phẩm, size, add-ons
- `screens/HomeScreen.js`: trang chủ
- `screens/OrderScreen.js`: màn hình chọn món
- `screens/CartScreen.js`: màn hình giỏ hàng
- `components/*`: các component giao diện
- `utils/price.js`: hàm tính giá

## 3. Luồng dữ liệu
- Home đọc `categories.json` và `products.json`
- Chọn category để lọc sản phẩm theo `categoryId`
- Chọn 1 sản phẩm để mở màn hình Order
- Order chọn size, add-ons, quantity và tính lại giá
- Bấm Add để thêm món vào Cart
- Cart hiển thị danh sách món và tổng tiền

## 4. Ghi chú
- Bộ code này không dùng React Navigation để dễ chạy cho sinh viên mới học.
- Ảnh đang dùng URL online. Nếu muốn, có thể thay bằng ảnh local sau.
