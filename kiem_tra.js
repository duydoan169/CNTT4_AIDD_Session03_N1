// Bài N1 - tự kiểm.  Chạy trong thư mục N1:  node kiem_tra.js
// Kiểm repo khác:  node kiem_tra.js duong/dan/todo-n1   (cac_buoc.md đặt cạnh repo hoặc trong starter/)
'use strict';
const fs = require('fs');
const path = require('path');
let K, M;
try {
  K = require(path.join(__dirname, '..', 'cong_cu', 'kiem.js'));
  M = require(path.join(__dirname, '..', 'cong_cu', 'du_an_mau.js'));
} catch (e) {
  console.log('Không thấy thư mục cong_cu. Giữ nguyên thư mục cong_cu nằm cạnh thư mục bài tập.'); process.exit(2);
}

const repo = K.tepBaiLam(__dirname, 'todo-n1');
const k = K.taoBaiKiem('N1', 'Ba bước, ba commit - kiểm repo ' + path.basename(repo));

// cac_buoc.md: cạnh repo, hoặc trong starter/ của bài.
const tepBuoc = [path.join(repo, '..', 'cac_buoc.md'), path.join(repo, '..', 'starter', 'cac_buoc.md')].find(p => fs.existsSync(p));
const hang = tepBuoc ? K.hangBang(K.docTep(tepBuoc)).filter(h => h.length >= 4) : [];
const hangDu = hang.filter(h => h[1] && /`(node|npm|git|diff)[^`]*`/.test(h[2]) && h[3]);
k.muc('cac_buoc.md có 3 bước, mỗi bước có thay đổi, lệnh kiểm tra trong cặp dấu ` và kết quả mong đợi', hang.length === 3 && hangDu.length === 3,
  tepBuoc ? `${hang.length} dòng bảng, ${hangDu.length} dòng điền đủ.` : 'Không thấy cac_buoc.md.');
if (!k.muc('Thư mục là một repo git', K.laRepo(repo), 'Chạy node tao_repo.js trong thư mục starter trước.')) { k.ketLuan(); return; }

const ds = K.cacCommit(repo);
const moi = ds.slice(1);
k.muc('Commit gốc còn ở đầu lịch sử, có đúng 3 commit mới, thông điệp bắt đầu bằng "Bước 1:", "Bước 2:", "Bước 3:"',
  ds.length === 4 && ds[0].msg === M.THONG_DIEP_GOC && moi.every((c, i) => c.msg.startsWith(`Bước ${i + 1}:`)),
  'git log (cũ đến mới): ' + ds.map(c => c.msg).join(' | '));

// Mỗi commit: dựng lại, xem đã có những thay đổi nào, chạy test và hai báo cáo.
const goc = K.dungCommit(repo, ds[0].sha);
const namGoc = K.chayApp(goc, ['2026-12-11', 'Nam']).out;
function thayDoi(dir) {
  const src = ['src/report.js', 'src/tasks.js', 'src/team.js', 'src/filters.js', 'src/app.js'].map(t => {
    const p = path.join(dir, t); return fs.existsSync(p) ? K.docTep(p) : '';
  });
  const ten = !src.some(s => /\bowner\s*:|\.owner\b/.test(s)) && (src[1].match(/assignee:/g) || []).length === 7;
  const anh = src[2].includes('Ánh');
  const free = K.chayApp(dir, ['2026-12-11']).out.includes('Việc chưa giao:');
  return { ten, anh, free };
}
function mongDoi(c) {
  const d = M.BAN_LUU.replace(/\n$/, '').split('\n');
  if (c.anh) d.splice(d.indexOf('- An: 1') + 1, 0, '- Ánh: 0');
  if (c.free) d.push('Việc chưa giao:', '- Cập nhật thư viện · 10/12');
  return d.join('\n') + '\n';
}
const dirs = moi.map(c => K.dungCommit(repo, c.sha));
const cd = dirs.map(thayDoi);
const tenThayDoi = { ten: 'đổi tên trường', anh: 'thêm Ánh', free: 'phần Việc chưa giao' };
const moTa = c => Object.keys(tenThayDoi).filter(x => c[x]).map(x => tenThayDoi[x]).join(' + ') || 'không thay đổi nào';
const motMot = cd.length === 3 && cd.every((c, i) => {
  const truoc = i ? cd[i - 1] : { ten: false, anh: false, free: false };
  const them = Object.keys(c).filter(x => c[x] && !truoc[x]);
  const mat = Object.keys(c).filter(x => !c[x] && truoc[x]);
  return them.length === 1 && mat.length === 0;
}) && cd[0].ten && !cd[0].anh && !cd[0].free;
k.muc('Mỗi commit thêm đúng một thay đổi; commit đầu là bước giữ nguyên kết quả (đổi tên trường)', motMot,
  'Thay đổi đã có sau từng commit: ' + cd.map((c, i) => `Bước ${i + 1}: ${moTa(c)}`).join('; '));
moi.slice(0, 3).forEach((c, i) => {
  const t = K.chayTest(dirs[i]);
  const chung = K.chayApp(dirs[i], ['2026-12-11']);
  const nam = K.chayApp(dirs[i], ['2026-12-11', 'Nam']);
  const loi = [];
  if (!(t.tests === 4 && t.pass === 4 && t.fail === 0)) loi.push(`npm test: tests ${t.tests}, pass ${t.pass}, fail ${t.fail}`);
  const x = K.khacDauTien(mongDoi(cd[i]), chung.out);
  if (chung.ma !== 0 || x) loi.push(`báo cáo chung (với thay đổi: ${moTa(cd[i])}): ${x || chung.ra.split('\n')[0]}`);
  const y = K.khacDauTien(namGoc, nam.out);
  if (y) loi.push('báo cáo riêng của Nam: ' + y);
  k.muc(`Sau commit "${c.msg}": npm test 4/4, báo cáo chung đúng thay đổi đã có, báo cáo riêng của Nam không đổi`, loi.length === 0, loi.join('\n'));
});
const lon = moi.map(c => K.soDongDoi(repo, `${c.sha}~1`, c.sha));
k.muc('Mỗi commit là một thay đổi nhỏ: không quá 40 dòng thêm và bớt', moi.length > 0 && lon.every(n => n > 0 && n <= 40), 'Số dòng đổi từng commit: ' + lon.join(', '));

// Bản cuối với dữ liệu khác: việc đã xong và việc đã có người không vào phần Việc chưa giao.
const cuoi = dirs[dirs.length - 1];
const { mod } = cuoi ? K.napModule(path.join(cuoi, 'src', 'report.js')) : { mod: null };
const list = [
  { id: 'A', title: 'Viết tài liệu', assignee: null, due: '2026-12-12', done: true },
  { id: 'B', title: 'Dọn thư mục', assignee: null, due: '2026-12-15', done: false },
  { id: 'C', title: 'Họp khách hàng', assignee: 'An', due: '2026-12-15', done: false },
];
const r = mod && typeof mod.weeklyReport === 'function' ? K.goi(mod.weeklyReport, list, new Date(2026, 11, 11, 17, 0)) : { loi: new Error('không nạp được src/report.js') };
const hai = r.kq ? String(r.kq).split('\n').slice(-2) : [];
k.muc('Phần Việc chưa giao chỉ ghi việc chưa xong, chưa có người (thử với danh sách khác)', hai.join('|') === 'Việc chưa giao:|- Dọn thư mục · 15/12',
  r.loi ? K.tenLoi(r.loi) : 'Hai dòng cuối: ' + JSON.stringify(hai));
const doc = t => { const p = path.join(repo, t); return fs.existsSync(p) ? K.docTep(p) : null; };
const daDoi = ['package.json', 'test/filters.test.js', 'test/report.test.js'].filter(t => doc(t) !== M.TODO_APP[t]);
k.muc('Không sửa package.json và tệp test', daDoi.length === 0, 'Đã đổi: ' + daDoi.join(', '));
const st = K.chay('git status --short', repo).out.trimEnd();
k.muc('ban_luu.txt còn nguyên, git status --short không in gì', doc('ban_luu.txt') === M.BAN_LUU && st === '',
  (doc('ban_luu.txt') === M.BAN_LUU ? '' : 'ban_luu.txt đã đổi hoặc mất. ') + (st ? 'git status --short:\n' + st : ''));
[goc, ...dirs].forEach(K.xoa);
k.ketLuan();
