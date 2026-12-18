/* Danh mục là nguồn duy nhất cho menu. Giữ nguyên mã bài sau khi phát hành. */
const TOPICS = [
  {id:'bat-phuong-trinh', name:'Bất phương trình hai ẩn', mark:'◩'},
  {id:'ham-so', name:'Hàm số bậc hai', mark:'∪'},
  {id:'sai-so', name:'Số gần đúng và sai số', mark:'≈'},
  {id:'phuong-sai', name:'Phương sai', mark:'σ²'},
  {id:'lap-lo-hong', name:'Lấp lỗ hổng · Đại số', mark:'÷'}
];
const PROBLEMS = [
  {id:'chon-nua-mat-phang',topic:'bat-phuong-trinh',level:'Căn bản',title:'Tô về phía nào?',math:'x + y ≤ 4',summary:'Dựng đường biên, chọn điểm thử và đọc miền nghiệm.',skill:'Chọn điểm thử',lesson:'half-plane',variant:0},
  {id:'bien-net-dut',topic:'bat-phuong-trinh',level:'Căn bản',title:'Có lấy đường biên không?',math:'2x + y > 4',summary:'Nhìn sự khác nhau giữa nghiệm sát biên và nghiệm trên biên.',skill:'Xét dấu bằng',lesson:'half-plane',variant:1},
  {id:'goc-o-nam-tren-bien',topic:'bat-phuong-trinh',level:'Vận dụng',title:'Khi gốc O nằm trên biên',math:'x − 2y ≥ 0',summary:'Đổi chiến lược khi hai giao điểm với trục trùng nhau.',skill:'Đổi điểm thử',lesson:'half-plane',variant:2},
  {id:'day-parabol',topic:'ham-so',level:'Vận dụng',title:'Tìm đáy của parabol',math:'y = x² − 4x + 7',summary:'So sánh hoàn thành bình phương với công thức tọa độ đỉnh.',skill:'Nhìn dạng bình phương',lesson:'quadratic'},
  {id:'quy-tron-thap-phan',topic:'sai-so',level:'Căn bản',title:'Chọn hàng quy tròn',math:'a = 12,486 · d = 0,02',summary:'Chọn hàng dựa vào độ chính xác rồi đọc trục số.',skill:'Quy tròn số thập phân',lesson:'statistics'},
  {id:'phuong-sai-rut-gon',topic:'phuong-sai',level:'Căn bản',title:'Tính phương sai bằng công thức rút gọn',math:'2; 4; 6',summary:'So sánh trung bình bình phương và bình phương trung bình.',skill:'Tính phương sai',lesson:'statistics'},
  {id:'chung-minh-phuong-sai',topic:'phuong-sai',level:'Vận dụng',title:'Vì sao công thức rút gọn đúng?',math:'(xᵢ − x̄)²',summary:'Theo dõi các hạng tử sau khi khai triển.',skill:'Chứng minh công thức',lesson:'statistics'},
  {id:'tim-x-tu-phuong-sai',topic:'phuong-sai',level:'Vận dụng',title:'Tìm x khi biết phương sai',math:'2; 4; x · s² = 8/3',summary:'Di chuyển x trên đồ thị và đếm giao điểm.',skill:'Tìm giá trị chưa biết',lesson:'statistics'},
  {id:'quy-tron-so-nguyen',topic:'sai-so',level:'Căn bản',title:'Quy tròn số nguyên',math:'a = 38 670 · d = 200',summary:'Dùng mốc giữa để chọn số tròn nghìn.',skill:'Quy tròn số nguyên',lesson:'statistics'},
  {id:'tim-x-co-dieu-kien',topic:'phuong-sai',level:'Vận dụng',title:'Tìm x có thêm điều kiện',math:'2; 4; x · x > 2',summary:'Đọc giao điểm trong miền được phép.',skill:'Lọc nghiệm',lesson:'statistics'},
  {id:'so-sanh-phuong-sai',topic:'phuong-sai',level:'Căn bản',title:'Cùng trung bình, khác phương sai',math:'3; 4; 5 và 1; 4; 7',summary:'So sánh khoảng cách đến trung bình trên hai biểu đồ chấm.',skill:'So sánh độ phân tán',lesson:'statistics'},
  {id:'phuong-sai-tan-so',topic:'phuong-sai',level:'Vận dụng',title:'Phương sai từ bảng tần số',math:'2 × 2; 4 × 3; 6 × 1',summary:'Hiện các quan sát lặp để tính tổng và phương sai.',skill:'Dùng tần số',lesson:'statistics'},
  {id:'khi-tu-la-tong',topic:'lap-lo-hong',level:'Căn bản',title:'Khi tử là tổng',math:'(6x + 3)/6',summary:'Phân biệt rút gọn thừa số với chia từng hạng tử.',skill:'Rút gọn phân thức',lesson:'sum-numerator'}
];
const LESSON_FILES = {'half-plane':'lessons/half-plane.html',quadratic:'lessons/quadratic.html',statistics:'lessons/statistics.html','sum-numerator':'lessons/sum-numerator.html'};
function lessonLink(p){return LESSON_FILES[p.lesson]+'?bai='+encodeURIComponent(p.id)}
