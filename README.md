# MimoNails Landing Page (HTML/CSS/JS)

Landing page tĩnh cho tiệm nail **MimoNails**. Chỉ dùng **HTML + CSS + JavaScript**, sẵn sàng deploy.

## Chạy thử local

- Cách đơn giản nhất: mở `index.html` bằng trình duyệt.
- Hoặc dùng web server (khuyên dùng để test form/clipboard ổn định):

```bash
# nếu bạn có Python
python -m http.server 5173
```

Sau đó mở `http://localhost:5173`

## Deploy nhanh

- **GitHub Pages**: đẩy code lên repo → Settings → Pages → Deploy from branch → chọn `/ (root)`.
- **Netlify**: kéo-thả thư mục dự án (hoặc connect repo). Build command: none. Publish directory: `/`.
- **Vercel (static)**: import repo → framework: Other → output: `/`.

## Cần thay thông tin thật ở đâu?

- **Số điện thoại/địa chỉ/mạng xã hội**: trong `index.html` (section `#contact`).
- **Link gửi Zalo/Facebook/WhatsApp**: trong `script.js` (object `CONTACT`).
- **Ảnh gallery**: hiện đang là placeholder gradient trong CSS (`.shot__ph--1..6`). Khi có ảnh thật, bạn có thể:
  - Thay mỗi block `.shot__ph...` bằng `<img src="..." alt="...">`, hoặc
  - Giữ `<div>` và đổi `background-image: url(...)` trong CSS.

## Cấu trúc

- `index.html` — layout & nội dung
- `styles.css` — giao diện + responsive
- `script.js` — menu mobile, filter gallery, đặt lịch (tạo tin nhắn/copy), nút lên đầu

