# Chèn logo và chữ

Ứng dụng chèn logo, chữ lên ảnh sản phẩm. Miễn phí, không cần tài khoản, không cần mạng: ảnh được xử lý ngay trên máy, không gửi đi đâu.

**Dùng:** tải file [`index.html`](index.html) về máy rồi bấm đúp để mở bằng Chrome, Edge, Firefox hoặc Safari.

- Gõ từ khóa sản phẩm (MMA, toluene, cà phê…) để nhận chữ đề xuất, sau đó sửa tùy ý. Chữ đã sửa có thể lưu lại cho lần sau.
- Ô **Giá bán**: gõ `25000/kg` sẽ thành `25.000 đ/kg`. Giá được nhớ riêng theo từng từ khóa.
- 8 bố cục, 6 khổ ảnh. Kéo thả, đổi cỡ, đổi màu từng phần, hoàn tác được.
- Lưu nhiều logo, tách nền trắng, lấy màu từ logo.
- Xuất JPG hoặc PNG đến 3000 px cạnh ngắn (tối đa 16,7 megapixel). Xuất được nhiều ảnh cùng lúc.

Logo, ảnh và chữ lưu trong trình duyệt của từng máy; xóa dữ liệu trình duyệt thì chúng cũng mất.

## Sửa mã

| File | Nội dung |
|---|---|
| `src/goi-y.js` | Danh mục sản phẩm và câu chữ đề xuất. Thêm sản phẩm bằng cách thêm một dòng. |
| `src/ve.js` | Các bố cục và phần vẽ ảnh |
| `src/app.js`, `src/trang.html` | Giao diện |

Sửa xong chạy `python3 build.py` để tạo lại `index.html`.

Phông chữ Be Vietnam Pro, Montserrat, Oswald, Lora theo giấy phép SIL OFL (xem `src/fonts/`).
