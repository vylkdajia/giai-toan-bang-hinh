# Giải Toán bằng hình · v0.2

Thư viện có 12 bài Toán 10 và 1 bài luyện nền đại số, chia thành 5 chủ đề. Không cần tài khoản, máy chủ xử lý dữ liệu hay dịch vụ AI. Bài bất phương trình có sổ lỗi lưu trên trình duyệt nếu nơi mở trang cho phép. Đáp án từ việc bấm lựa chọn **không** được xem là đã thành thạo.

## Mở bản thử
Giải nén toàn bộ gói, giữ nguyên cấu trúc thư mục rồi mở `index.html` bằng trình duyệt trên máy tính. Có thể phục vụ thư mục này bằng một máy chủ tĩnh để thử trên điện thoại. Không cần cài thư viện để dùng website. Bản ổn định chạy tại [GitHub Pages](https://vylkdajia.github.io/giai-toan-bang-hinh/). Bài “Khi tử là tổng” nằm trong chủ đề “Lấp lỗ hổng · Đại số”.

Thử ba tình huống:
- **Khi gốc O nằm trên biên:** chọn biên sai, thử điểm O, rồi đổi điểm và so sánh hai nửa mặt phẳng. Cuối bài, tự tính vế trái và quyết định điểm mới có thuộc miền nghiệm trước khi xem giải thích. Đây là trường hợp mẹo dùng gốc tọa độ không áp dụng.
- **Khi tử là tổng:** lọc “Lấp lỗ hổng · Đại số”, thử gạch 6 ở cả hai tử, so sánh hai cách đúng rồi tự nhập hệ số ở bài mới.
- **Tìm đáy của parabol:** thử lấy 7, quan sát phản ví dụ, chọn một trong hai cách đúng, rồi tự nhập hai tọa độ cho bài mới.

## Quy trình phát triển và thêm bài

1. **Chốt mục tiêu học.** Mỗi bài tập trung một quyết định quan trọng. Xác định lớp/chủ đề/mức độ, người học cần biết trước gì, lỗi nào thực sự thường gặp và sẽ dùng bài mới nào để kiểm tra.
2. **Giải và đối chiếu bằng tay.** Viết ít nhất hai hướng nếu cả hai có giá trị. Với mỗi hướng, ghi vì sao phép biến đổi hợp lệ, khi nào nhanh hơn và khi nào không dùng được. Với lỗi sai, dùng một phản ví dụ hoặc một bước tính để chỉ rõ chỗ sai; không nói chung chung “thử lại”.
3. **Viết kịch bản tương tác.** Mỗi bước có câu hỏi, lựa chọn, kết quả trực quan và lời giải thích. Cho quay lại mà không mất ngữ cảnh bài. Kết thúc bằng một yêu cầu tự làm, không hiện trước đáp án. Không thêm hoạt ảnh nếu hình không giúp người học hiểu lý do hoặc hệ quả.
4. **Đăng ký bài trong danh mục.** Thêm một mục vào `assets/catalog.js`; menu tự nhóm và lọc. Giữ mã bài ổn định để đường dẫn cũ không gãy. Chủ đề mới phải đăng ký trong `TOPICS`. Dùng bài mẫu cùng loại hoặc tạo trang trong `lessons/` rồi khai báo trong `LESSON_FILES`. Hiện ba bài bất phương trình dùng chung phần tương tác và dữ liệu biến thể; bài parabol có trang riêng.
5. **Kiểm trước khi phát hành.** Kiểm phép tính, điểm biên, nhánh đúng/sai, nút quay lại, bài tự kiểm, URL mở thẳng, bộ lọc, thao tác bằng bàn phím và giao diện hẹp. Kiểm không có thông tin học sinh hay tệp riêng. Dùng trình duyệt thật để kiểm bản xem thử. Khi có Playwright và Chromium, có thể chạy bài kiểm tự động bằng `node tests/smoke.cjs` (dùng `CHROMIUM_BIN` để trỏ tới Chromium đã cài nếu cần).
6. **Phát hành có kiểm soát.** Làm trên nhánh riêng → xem trước → anh Vinh duyệt → gộp vào nhánh phát hành. Với GitHub Pages, đặt `index.html`, `assets/` và `lessons/` tại thư mục nguồn Pages, giữ đường dẫn tương đối; kiểm lại menu, một link bài trực tiếp và một nhánh sai tại URL đã phát hành. Không đưa thông tin học sinh, tệp riêng hoặc dữ liệu nhạy cảm lên repo.

### Phiếu nhận bài mới

| Trường | Điền |
|---|---|
| Đề và nguồn/quyền sử dụng | Nguyên đề hoặc đề tự soạn; nguồn nếu có |
| Phân loại | Lớp, chủ đề, mức độ, kỹ năng trọng tâm |
| Mấu chốt | Nên nhận ra gì trước khi tính? |
| Hai cách | Cách A, cách B; lợi/hại và điều kiện áp dụng |
| Nhánh sai | Lỗi cụ thể → hệ quả dễ thấy → cách tự kiểm |
| Hình | Vật nào/dấu nào/miền nào đổi nếu chọn phương án đó? |
| Tự kiểm | Bài khác số hoặc khác bối cảnh, tự làm trước khi xem hình |

### Các nguồn tham khảo thiết kế

- [Graspable Math](https://activities.graspablemath.com/branch/d/explorations/multi-step-equations-guide.html): cho thử và so sánh hai hướng giải phương trình.
- [Mathigon](https://mathigon.org/faqs): tương tác theo bước thay vì xem lời giải thụ động.
- [Eedi](https://help.eedi.co.uk/en/articles/6368626-how-do-quizzes-work): thiết kế lựa chọn sai để chỉ ra một ngộ nhận cụ thể.

Bài, đồ họa và lời giải của bản này được viết riêng; không sao chép bài từ các trang tham khảo.
