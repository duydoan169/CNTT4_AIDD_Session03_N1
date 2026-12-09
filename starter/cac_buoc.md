# Các bước cho việc lớn của chị Linh

Mỗi bước: một thay đổi, một lệnh kiểm tra (đặt trong cặp dấu `), một kết quả mong đợi. Bước giữ nguyên kết quả làm trước. Trong bảng, dấu | của lệnh viết là \|, ví dụ `node src/app.js 2026-12-11 \| diff ban_luu.txt -`.

| Bước | Thay đổi | Lệnh kiểm tra | Kết quả mong đợi |
|---|---|---|---|
| 1 | Đổi trường `owner` thành `assignee` trong `src/tasks.js` và cập nhật mọi chỗ đọc trường đó trong `src/report.js` | `npm test` | 4/4 test đạt; báo cáo chung đúng như trước và báo cáo riêng của Nam không đổi |
| 2 | Thêm Ánh vào danh sách thành viên trong `src/team.js` | `npm test` | 4/4 test đạt; báo cáo chung có dòng `- Ánh: 0` và báo cáo riêng của Nam không đổi |
| 3 | Thêm mục `Việc chưa giao:` vào cuối báo cáo chung, chỉ liệt kê việc chưa xong và chưa có người phụ trách | `npm test` | 4/4 test đạt; báo cáo chung có `- Cập nhật thư viện · 10/12`, báo cáo riêng của Nam không đổi |
