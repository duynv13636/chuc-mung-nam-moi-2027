# Quà năm mới 2027

Mở `index.html` bằng trình duyệt là chạy, không cần cài gì. Cần có mạng để tải font chữ.

## 1. Thay nội dung

Mọi câu chữ nằm trong khối `CONFIG` ở đầu file `script.js`:

| Muốn sửa | Tìm mục |
|---|---|
| Tên người yêu, tên bạn | `ten`, `tenGui` |
| Cách xưng hô anh/em | `goi`, `xung` (đổi một lần, cả trang đổi theo) |
| Chữ trên 6 tấm ảnh | `photos` |
| Bức thư | `letter` (mỗi dòng là một đoạn) |
| Voucher | `voucher` |
| Lời chào sau giao thừa | `newYearTitle` |

Giữ nguyên dấu nháy `'...'` và dấu phẩy cuối dòng. Nếu câu có dấu nháy đơn, viết là `\'`.

Tiêu đề hiện ra khi gửi link nằm ở đầu file `index.html` (`<title>` và `og:title`).

## 2. Thay ảnh và nhạc

Chép đè lên file cùng tên trong `assets/`:

- **Ảnh:** `photo1.jpg` đến `photo6.jpg`. Ảnh vuông là đẹp nhất, ảnh khác tỉ lệ sẽ được cắt giữa. Nên nén còn dưới 500 KB mỗi ảnh. Ảnh HEIC của iPhone phải xuất sang JPG, đổi đuôi file là không đủ.
- **Nhạc:** `music.mp3`, nên dưới 5 MB. File có sẵn là một đoạn nhạc hộp mẫu.
- **Mã QR (không bắt buộc):** chép ảnh vào `assets/qr.jpg`, rồi trong `CONFIG.voucher` đổi `qr: ''` thành `qr: 'assets/qr.jpg'`.

Tên file phân biệt chữ hoa, chữ thường khi đưa lên mạng: `Photo1.JPG` sẽ không hiện.

## 3. Xem thử lúc giao thừa

Thêm vào cuối địa chỉ trang:

- `index.html?thu=10`: còn 10 giây tới giao thừa
- `index.html?thu=0`: đã qua giao thừa

Khi gửi cho người yêu, nhớ gửi link **không** có phần `?thu=`.

## 4. Đưa lên mạng miễn phí

**Vercel**

1. Đăng nhập [vercel.com](https://vercel.com) và cài [Node.js](https://nodejs.org).
2. Mở terminal trong thư mục này, chạy `npx vercel --prod`, chọn các mặc định.
3. Lấy link dạng `https://ten-du-an.vercel.app`.

**GitHub Pages**

1. Tạo repository **Public** trên [github.com](https://github.com/new).
2. Chọn "uploading an existing file", kéo `index.html`, `style.css`, `script.js` và thư mục `assets` vào, bấm **Commit changes**.
3. Vào **Settings > Pages**, chọn nhánh `main`, thư mục `/ (root)`, bấm **Save**.
4. Đợi khoảng 1 đến 2 phút, link có dạng `https://ten-ban.github.io/ten-repo/`.

**Về riêng tư:** ai có link cũng xem được trang. Với GitHub Pages và repository Public, ảnh và bức thư còn xem được ngay trên GitHub. Nếu ngại, hãy dùng Vercel.

Gửi link xong, tự mở thử trên điện thoại một lần trước nhé.
