/* Danh mục là nguồn duy nhất cho menu. Giữ nguyên mã bài sau khi phát hành. */
const TOPICS = [
  {id:'bat-phuong-trinh', name:'Bất phương trình hai ẩn', mark:'◩'},
  {id:'ham-so', name:'Hàm số bậc hai', mark:'∪'},
  {id:'lap-lo-hong', name:'Lấp lỗ hổng · Đại số', mark:'÷'}
];
const PROBLEMS = [
  {id:'chon-nua-mat-phang',topic:'bat-phuong-trinh',level:'Căn bản',title:'Tô về phía nào?',math:'x + y ≤ 4',summary:'Dựng đường biên, chọn điểm thử và đọc miền nghiệm.',skill:'Chọn điểm thử',lesson:'half-plane',variant:0},
  {id:'bien-net-dut',topic:'bat-phuong-trinh',level:'Căn bản',title:'Có lấy đường biên không?',math:'2x + y > 4',summary:'Nhìn sự khác nhau giữa nghiệm sát biên và nghiệm trên biên.',skill:'Xét dấu bằng',lesson:'half-plane',variant:1},
  {id:'goc-o-nam-tren-bien',topic:'bat-phuong-trinh',level:'Vận dụng',title:'Khi gốc O nằm trên biên',math:'x − 2y ≥ 0',summary:'Đổi chiến lược khi hai giao điểm với trục trùng nhau.',skill:'Đổi điểm thử',lesson:'half-plane',variant:2},
  {id:'day-parabol',topic:'ham-so',level:'Vận dụng',title:'Tìm đáy của parabol',math:'y = x² − 4x + 7',summary:'So sánh hoàn thành bình phương với công thức tọa độ đỉnh.',skill:'Nhìn dạng bình phương',lesson:'quadratic'},
  {id:'khi-tu-la-tong',topic:'lap-lo-hong',level:'Căn bản',title:'Khi tử là tổng',math:'(6x + 3)/6',summary:'Phân biệt rút gọn thừa số với chia từng hạng tử.',skill:'Rút gọn phân thức',lesson:'sum-numerator'}
];
const LESSON_FILES = {'half-plane':'lessons/half-plane.html',quadratic:'lessons/quadratic.html','sum-numerator':'lessons/sum-numerator.html'};
function lessonLink(p){return LESSON_FILES[p.lesson]+'?bai='+encodeURIComponent(p.id)}
