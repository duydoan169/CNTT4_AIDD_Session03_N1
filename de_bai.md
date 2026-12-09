## N1. Ba bước, ba commit

- Mức AI: AI-0 (tự sửa mã, tự kiểm, tự commit; không nhờ AI)
- Mức: Nâng cao (bắt buộc khi được giao)
- Kiến thức: chia nhỏ việc, bước giữ nguyên kết quả làm trước, mỗi bước có lệnh kiểm tra, commit sau mỗi bước đạt (Lesson 03)

**Bối cảnh.** Tuần sau nhóm nhập việc từ công cụ quản lý mới, ở đó trường người phụ trách tên là `assignee`. Chị Linh cần ba thay đổi: (a) đổi tên trường `owner` thành `assignee` ở mọi tệp, hai báo cáo giữ nguyên; (b) thêm bạn Ánh vào nhóm; (c) thêm phần `Việc chưa giao:` ở cuối báo cáo chung, mỗi việc chưa xong và chưa có người phụ trách là một dòng `- tên việc · ngày hạn`. Nam định giao agent làm một lần cho nhanh. Lần này Nam tự làm và chia bước.

**Yêu cầu.** Điền `starter/cac_buoc.md`, rồi làm lần lượt từng bước, kiểm bằng lệnh đã ghi, đạt thì commit với thông điệp bắt đầu bằng `Bước 1:`, `Bước 2:`, `Bước 3:`. Sau mỗi commit, ứng dụng vẫn chạy đúng: `npm test` 4/4, báo cáo riêng của Nam không đổi. Không sửa tệp test, `package.json`, `ban_luu.txt`.

**Đầu vào.** Trong `N1/starter`, chạy `node tao_repo.js`: được `N1/todo-n1` (1 commit, có `ban_luu.txt`).

**Đầu ra.** Repo `todo-n1` (4 commit, `git status` sạch) và `cac_buoc.md`. Báo cáo chung sau bước cuối:

```text
Báo cáo tuần đến 11/12/2026
Tổng số việc: 7
Đã xong: 1
Quá hạn: 4
Việc trễ theo người:
- Nam: 2
- An: 1
- Ánh: 0
- Bình: 0
- Hà: 0
- Chưa giao: 1
Sắp đến hạn (thứ Bảy – thứ Hai):
- Chuẩn bị demo · Bình · 14/12
Việc chưa giao:
- Cập nhật thư viện · 10/12
```

**Tự kiểm.** Trong thư mục `N1`, chạy `node kiem_tra.js`. Script dựng lại từng commit để chạy thử, không đụng vào repo của bạn.
