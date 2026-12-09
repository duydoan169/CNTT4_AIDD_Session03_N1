// Bài N1 - dựng repo luyện tập todo-n1 (chạy một lần, trong thư mục N1/starter):  node tao_repo.js
// Dựng lại từ đầu:  node tao_repo.js --lam-lai
'use strict';
const path = require('path');
const M = require(path.join(__dirname, '..', '..', 'cong_cu', 'du_an_mau.js'));

M.taoRepo(path.join(__dirname, '..', 'todo-n1'), [M.COMMIT_GOC], {
  // Nam lưu báo cáo chung trước khi bắt đầu (git bỏ qua tệp này)
  'ban_luu.txt': M.BAN_LUU,
});
