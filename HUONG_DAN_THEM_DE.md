# Hướng dẫn thêm đề mới — Web ôn thi Toán 12

Trang web gồm các file: `index.html`, `style.css`, `app.js`, `data.js`,
`mathjax-tex-svg.js` và các file PDF đề/đáp án.
**Chỉ cần sửa file `data.js`** khi thêm đề, không cần đụng vào các file còn lại.

## Thêm một đề mới

1. Chuẩn bị file PDF của đề và PDF đáp án (nếu có), đặt cùng thư mục
   với `index.html`. Tên file nên ngắn, không dấu, ví dụ `de-so-2.pdf`,
   `dap-an-so-2.pdf` để tránh lỗi liên kết.
2. Mở `data.js`, sao chép toàn bộ một khối đề (từ dấu `{` đến `},`)
   trong mảng `window.EXAMS`, dán xuống dưới và sửa lại:
   - `id`: mã ngắn không dấu, không trùng đề khác, ví dụ `"de-so-2"`.
   - `title`: tên đề hiện trên trang chủ.
   - `moTa`: dòng mô tả ngắn (có thể để `""`).
   - `thoiGianPhut`: thời gian làm bài, tính bằng phút.
   - `pdfDe`, `pdfDapAn`: đúng tên file PDF (để `""` nếu không có,
     nút tương ứng sẽ tự ẩn).
   - `questions`: danh sách câu hỏi.
3. Mỗi câu hỏi gồm `phan` ("I", "II", "III" hoặc "IV"), `so` (số câu
   trong phần), `type` (dạng câu), `q` (nội dung, công thức LaTeX
   trong cặp `$...$`) và `giaiThich` (lời giải chi tiết).
   Bốn dạng câu:

   **Trắc nghiệm nhiều phương án** (`type: "mcq"`, mỗi câu 0,25 điểm):

   ```js
   { phan: "I", so: 1, type: "mcq",
     q: "Nội dung câu hỏi, ví dụ $y = x^3 - 3x + 1$",
     options: ["Phương án A", "Phương án B", "Phương án C", "Phương án D"],
     answer: 0,          // 0 = A, 1 = B, 2 = C, 3 = D
     giaiThich: "Lời giải chi tiết" },
   ```

   **Đúng – sai** (`type: "tf"`, đúng 1/2/3/4 ý được 0,1/0,25/0,5/1 điểm):

   ```js
   { phan: "II", so: 1, type: "tf",
     q: "Nội dung câu hỏi",
     statements: [
       { text: "Ý a", answer: true },
       { text: "Ý b", answer: false },
       { text: "Ý c", answer: true },
       { text: "Ý d", answer: true }
     ],
     giaiThich: "Lời giải từng ý" },
   ```

   **Trả lời ngắn** (`type: "short"`, mỗi câu 0,5 điểm; học sinh nhập
   dấu phẩy hay dấu chấm thập phân đều được chấm đúng):

   ```js
   { phan: "III", so: 1, type: "short",
     q: "Nội dung câu hỏi",
     dapAn: "3,75",
     giaiThich: "Lời giải chi tiết" },
   ```

   **Tự luận** (`type: "essay"`, giáo viên chấm; điểm tự luận = 10 trừ tổng điểm Phần I–III, chia đều cho các câu tự luận):

   ```js
   { phan: "IV", so: 1, type: "essay",
     q: "Nội dung câu hỏi",
     dapAn: "Đáp án tóm tắt",
     giaiThich: "Lời giải chi tiết" },
   ```

   Lưu ý: trong công thức LaTeX, dấu `\` phải viết gấp đôi, ví dụ
   `$\\dfrac{2x-1}{x+1}$`, `$(-\\infty;\\ 0)$`.
   Bảng số liệu, bảng biến thiên, hình vẽ có thể chèn HTML/SVG thẳng
   vào chuỗi `q` (xem các biến `BBT1`, `BANG_CAU9`... ở đầu `data.js`).
4. Lưu file, tải các file đã sửa/thêm lên repo GitHub
   `DE_ON_TAP_TOAN_12` (nút **Add file → Upload files**, chọn file,
   **Commit changes**). Sau khoảng 1 phút trang sẽ tự cập nhật.

## Các chế độ tự có cho mọi đề

- **Bài giảng**: xem từng câu theo phần, kèm đáp án đúng và lời giải.
- **Luyện tập**: làm từng câu, biết đúng/sai ngay (kể cả từng ý đúng/sai
  và câu trả lời ngắn); câu tự luận có nút xem lời giải để tự đối chiếu.
- **Làm bài**: tính giờ theo `thoiGianPhut`, nộp bài chấm tự động
  Phần I (0,25/câu), Phần II (0,1/0,25/0,5/1 theo số ý đúng),
  Phần III (0,5/câu); Phần IV tự luận do giáo viên chấm.
  Đề có thang điểm khác (ví dụ Phú Thọ Phần I 20 câu, mỗi câu
  0,35 điểm) thì thêm trường `diem: 0.35` vào từng câu liên quan,
  web sẽ chấm theo điểm đó.
- **Trình chiếu**: chiếu từng câu khổ lớn; phím →/Space: câu sau,
  ←: câu trước, Enter: hiện/ẩn đáp án và lời giải, Esc: thoát.

## Mẹo

- Muốn đổi màu giao diện: sửa các mã màu trong `style.css`.
- Muốn đổi tiêu đề trang/tên giáo viên: sửa trong `index.html`.
- Sau khi sửa, mở trang và bấm thử cả 4 nút của đề mới trước khi
  gửi link cho học sinh.
