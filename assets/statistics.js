'use strict';
const byId = id => document.getElementById(id);
const lessons = {
  'quy-tron-thap-phan': {
    question: 'Cho số gần đúng 12,486 với độ chính xác 0,02. Chọn hàng quy tròn rồi tìm kết quả.',
    options: [['Hàng phần trăm · 12,49', '0,02 lớn hơn một đơn vị hàng phần trăm (0,01).'],
      ['Hàng phần mười · 12,5'], ['Hàng đơn vị · 12', 'Hàng phần mười đã thỏa điều kiện và giữ được nhiều chữ số hơn.']],
    steps: ['0,01 < 0,02 < 0,1 nên hàng thấp nhất có một đơn vị lớn hơn d là hàng phần mười.',
      'Mốc giữa 12,4 và 12,5 là 12,45. Số 12,486 nằm bên phải mốc giữa nên quy tròn thành 12,5.'],
    axis: ['12,4', '12,45', '12,5', '12,486', 0.86],
  },
  'quy-tron-so-nguyen': {
    question: 'Cho số gần đúng 38 670 với độ chính xác 200. Chọn hàng quy tròn rồi tìm kết quả.',
    options: [['Hàng trăm · 38 700', '200 lớn hơn một đơn vị hàng trăm (100).'], ['Hàng nghìn · 39 000'],
      ['Hàng chục nghìn · 40 000', 'Hàng nghìn đã thỏa điều kiện và giữ được nhiều chữ số hơn.']],
    steps: ['100 < 200 < 1 000 nên chọn hàng nghìn.',
      'Mốc giữa 38 000 và 39 000 là 38 500. Số 38 670 nằm bên phải mốc giữa nên quy tròn thành 39 000.'],
    axis: ['38 000', '38 500', '39 000', '38 670', 0.67],
  },
  'phuong-sai-rut-gon': {
    question: 'Tìm phương sai của mẫu 2; 4; 6 bằng công thức rút gọn.',
    options: [['56/3', 'Đây là trung bình các bình phương. Còn phải trừ bình phương của trung bình.'],
      ['8/3'], ['16', 'Đây là bình phương của trung bình. Em cần lấy trung bình các bình phương trừ số này.']],
    steps: ['Trung bình là (2 + 4 + 6)/3 = 4. Trung bình các bình phương là (4 + 16 + 36)/3 = 56/3.',
      'Lấy 56/3 − 4² = 8/3. Có thể kiểm tra bằng định nghĩa (4 + 0 + 4)/3 = 8/3.'],
    formula: ['Bình phương từng giá trị', '4, 16, 36 → trung bình 56/3', 'Lấy trung bình trước', '4 → bình phương 16'],
  },
  'chung-minh-phuong-sai': {
    question: 'Sau khi khai triển và lấy trung bình, hai phần chứa x̄ là −2x̄·(Σxᵢ/n) và +x̄². Cộng chúng lại được gì?',
    options: [['0', 'Hai phần có hệ số −2 và +1 sau khi thay Σxᵢ/n bằng x̄.'],
      ['−x̄²'], ['+x̄²', 'Còn phải cộng phần −2x̄² đến từ tích chéo.']],
    steps: ['Khai triển (xᵢ − x̄)² = xᵢ² − 2xᵢx̄ + x̄².',
      'Lấy trung bình từng phần: Σxᵢ²/n − 2x̄·(Σxᵢ/n) + x̄².',
      'Thay Σxᵢ/n = x̄, rồi gộp −2x̄² + x̄² thành −x̄². Do đó s² = Σxᵢ²/n − x̄².'],
    formula: ['Tích chéo', '−2x̄ · (Σxᵢ/n) = −2x̄²', 'Bình phương của trung bình', '+x̄²'],
  },
  'tim-x-tu-phuong-sai': {
    question: 'Mẫu 2; 4; x có phương sai 8/3. Tìm tất cả các giá trị x.',
    options: [['Chỉ x = 6', 'Kiểm tra thêm điểm đối xứng với 6 qua x = 3.'],
      ['x = 0 hoặc x = 6'], ['Chỉ x = 3', 'Tại x = 3, phương sai bằng 2/3.']],
    steps: ['Từ công thức rút gọn, s² = (20 + x²)/3 − ((6 + x)/3)² = 2/3 + 2(x − 3)²/9.',
      'Đặt s² = 8/3, ta có (x − 3)² = 9, suy ra x = 0 hoặc x = 6.'],
    graph: true,
  },
  'tim-x-co-dieu-kien': {
    question: 'Mẫu 2; 4; x có phương sai 8/3. Biết x > 2, hãy tìm x.',
    options: [['x = 0 hoặc x = 6', 'Phương trình có hai nghiệm, nhưng 0 không thuộc miền x > 2.'],
      ['Chỉ x = 0', 'Điểm 0 nằm bên trái mốc 2 và không thỏa điều kiện.'], ['Chỉ x = 6']],
    steps: ['Phương trình 2/3 + 2(x − 3)²/9 = 8/3 cho hai nghiệm 0 và 6.',
      'Đối chiếu x > 2, loại 0 và giữ 6. Trên đồ thị, giao điểm hợp lệ nằm trong vùng tô.'],
    graph: true,
    restricted: true,
  },
  'so-sanh-phuong-sai': {
    question: 'Mẫu A là 3; 4; 5. Mẫu B là 1; 4; 7. Mẫu nào có phương sai lớn hơn?',
    options: [['Mẫu A', 'Các điểm của A gần mốc trung bình 4 hơn.'],
      ['Mẫu B'], ['Bằng nhau', 'Hai mẫu có cùng trung bình, nhưng các độ lệch khác nhau.']],
    steps: ['Cả hai mẫu có trung bình 4.',
      'A có phương sai (1 + 0 + 1)/3 = 2/3. B có phương sai (9 + 0 + 9)/3 = 6.'],
    dots: [[3, 4, 5], [1, 4, 7]],
  },
  'phuong-sai-tan-so': {
    question: 'Giá trị 2 xuất hiện 2 lần, 4 xuất hiện 3 lần, 6 xuất hiện 1 lần. Tìm phương sai.',
    options: [['8/3', 'Kết quả này ứng với mẫu chỉ có một số 2, một số 4 và một số 6.'],
      ['17/9'], ['46/3', 'Đây là trung bình các bình phương. Em còn phải trừ bình phương của trung bình.']],
    steps: ['Viết đầy đủ mẫu 2; 2; 4; 4; 4; 6. Mẫu có 6 quan sát.',
      'Trung bình là (2·2 + 3·4 + 1·6)/6 = 11/3. Trung bình các bình phương là (2·4 + 3·16 + 1·36)/6 = 46/3.',
      'Phương sai là 46/3 − (11/3)² = 17/9.'],
    frequencies: [[2, 2], [4, 3], [6, 1]],
  },
};

const practice = {
  'quy-tron-thap-phan': ['Quy tròn 7,268 với d = 0,03.', 7.3, 'Chọn hàng phần mười rồi so với mốc giữa 7,25.'],
  'quy-tron-so-nguyen': ['Quy tròn 24 520 với d = 300.', 25000, 'Chọn hàng nghìn rồi so với mốc giữa 24 500.'],
  'phuong-sai-rut-gon': ['Tính phương sai của mẫu 1; 3; 5. Nhập phân số hoặc số nguyên.', 8/3, 'Hai phần của công thức là 35/3 và 3².'],
  'chung-minh-phuong-sai': ['Nếu x̄ = 5, hai phần −2x̄² và +x̄² cộng lại bằng bao nhiêu?', -25, 'Gộp hệ số thành −1 trước khi thay x̄ = 5.'],
  'tim-x-tu-phuong-sai': ['Mẫu 3; 5; x cũng có phương sai 8/3. Tìm hai giá trị x và ngăn cách bằng dấu chấm phẩy.', [1, 7], 'Hai nghiệm cách đều trung điểm 4, mỗi nghiệm cách 3 đơn vị.'],
  'tim-x-co-dieu-kien': ['Mẫu 3; 5; x có phương sai 8/3 và x < 4. Tìm x.', 1, 'Hai nghiệm cách đều 4, chỉ giữ nghiệm bên trái 4.'],
  'so-sanh-phuong-sai': ['A gồm 2; 4; 6. B gồm 3; 4; 5. Mẫu nào có phương sai lớn hơn? Nhập A hoặc B.', 'A', 'So sánh độ xa của các giá trị đến trung bình 4.'],
  'phuong-sai-tan-so': ['Giá trị 1 xuất hiện hai lần, 3 xuất hiện hai lần. Tính phương sai.', 1, 'Viết mẫu 1; 1; 3; 3 rồi tính các độ lệch so với 2.'],
};

function readNumber(input) {
  const normalized = input.trim().replace(/(?<=\d)\s+(?=\d)/g, '').replace(',', '.').replace('−', '-');
  if (!/^-?(?:\d+(?:\.\d+)?|\.\d+)(?:\s*\/\s*\d+)?$/.test(normalized)) return NaN;
  const [numerator, denominator = 1] = normalized.split('/').map(Number);
  return numerator / denominator;
}
const closeTo = (left, right) => Math.abs(left - right) < 1e-8;
function matchesAnswer(input, expected) {
  if (typeof expected === 'string') return input.trim().toUpperCase() === expected;
  if (!Array.isArray(expected)) return closeTo(readNumber(input), expected);
  const values = input.split(';').map(readNumber).sort((a, b) => a - b);
  return values.length === expected.length && values.every((value, index) => closeTo(value, expected[index]));
}

const requested = new URLSearchParams(location.search).get('bai');
const problem = PROBLEMS.find(item => item.id === requested && item.lesson === 'statistics')
  || PROBLEMS.find(item => item.lesson === 'statistics');
const lesson = lessons[problem.id];
document.title = problem.title + ' · Giải Toán bằng hình';
byId('title').textContent = problem.title;
byId('question').textContent = lesson.question;
const [practiceQuestion, practiceAnswer, practiceHint] = practice[problem.id];
byId('practice-question').textContent = practiceQuestion;
byId('practice').onsubmit = event => {
  event.preventDefault();
  const correct = matchesAnswer(byId('practice-answer').value, practiceAnswer);
  const feedback = byId('practice-feedback');
  feedback.hidden = false;
  feedback.className = 'feedback ' + (correct ? 'good' : 'bad');
  feedback.textContent = correct ? 'Đúng rồi.' : practiceHint;
};

function element(tag, parent, content) {
  const node = document.createElement(tag);
  node.textContent = content;
  parent.append(node);
  return node;
}
for (const [answer, correction] of lesson.options) {
  const button = element('button', byId('choices'), answer);
  button.setAttribute('aria-pressed', 'false');
  button.onclick = () => {
    for (const choice of byId('choices').children) choice.setAttribute('aria-pressed', String(choice === button));
    const feedback = byId('feedback');
    feedback.hidden = false;
    feedback.className = 'feedback ' + (correction ? 'bad' : 'good');
    feedback.textContent = correction || 'Đúng rồi. Em có thể mở lời giải để đối chiếu các bước.';
  };
}
for (const step of lesson.steps) element('li', byId('steps'), step);
byId('geo').hidden = !lesson.graph;
byId('hint').onclick = () => {
  const figure = byId('figure');
  figure.hidden = !figure.hidden;
  byId('hint').setAttribute('aria-expanded', String(!figure.hidden));
  byId('hint').textContent = figure.hidden ? 'Xem hình gợi ý' : 'Ẩn hình gợi ý';
};

const drawing = byId('drawing');
const mint = '#76e4c3', amber = '#ffce76', grid = '#637590';
function svg(tag, attributes, label) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  if (label !== undefined) node.textContent = label;
  drawing.append(node);
}
const line = (x1, y1, x2, y2, stroke = grid) => svg('line', {x1, y1, x2, y2, stroke, 'stroke-width': 2});
const point = (cx, cy, fill = mint) => svg('circle', {cx, cy, r: 6, fill});
const label = (x, y, text, tone = '') => svg('text', {x, y, 'text-anchor': 'middle', class: tone}, text);
function describe(title, caption) {
  byId('figure-title').textContent = title;
  byId('visual-description').textContent = caption;
  byId('caption').textContent = caption;
}

function rounding([lower, midpoint, upper, original, fraction]) {
  describe('Hai mốc trên trục số', 'Chấm vàng là số đã cho. Vạch giữa chia trục thành hai phía để em chọn mốc gần hơn.');
  line(42, 103, 318, 103);
  [lower, midpoint, upper].forEach((text, index) => {
    const x = 42 + index * 138;
    line(x, 92, x, 114);
    label(x, 143, text);
  });
  const x = 42 + 276 * fraction;
  point(x, 103, amber);
  label(Math.min(x, 310), 77, original, 'warm');
}

function formula([firstLabel, firstValue, secondLabel, secondValue]) {
  describe('Theo dõi từng phần', 'Đọc riêng phần màu xanh và phần màu vàng trước khi ghép chúng vào công thức.');
  svg('rect', {x: 12, y: 14, width: 336, height: 82, rx: 10, fill: '#1a2c3c', stroke: mint});
  svg('rect', {x: 12, y: 111, width: 336, height: 82, rx: 10, fill: '#2d2831', stroke: amber});
  label(180, 49, firstLabel, 'accent');
  label(180, 76, firstValue);
  label(180, 146, secondLabel, 'warm');
  label(180, 173, secondValue);
}

function varianceGraph(restricted) {
  describe('Phương sai thay đổi theo x', 'Đường vàng biểu diễn s² = 8/3. Dùng thanh trượt để tìm nơi chấm xanh gặp đường vàng.' +
    (restricted ? ' Vùng tô ứng với x > 2.' : ' Quan sát hai phía của đáy parabol.'));
  const xPosition = x => 40 + (x + 1) * 39;
  const yPosition = y => 177 - y * 42;
  const variance = x => 2/3 + 2 * (x - 3) ** 2 / 9;
  const control = element('label', byId('tools'), 'Thử giá trị x');
  const slider = element('input', control, '');
  Object.assign(slider, {type: 'range', min: '-1', max: '7', step: '0.25', value: '3'});
  const readout = element('output', byId('tools'), '');
  const format = new Intl.NumberFormat('vi-VN', {maximumFractionDigits: 3});
  function draw() {
    const x = Number(slider.value);
    drawing.replaceChildren();
    if (restricted) {
      svg('rect', {x: xPosition(2), y: 17, width: xPosition(7) - xPosition(2), height: 160, fill: '#203b36'});
      svg('line', {x1: xPosition(2), x2: xPosition(2), y1: 17, y2: 177, stroke: mint, 'stroke-dasharray': '4 4'});
    }
    line(40, 177, 352, 177);
    for (let tick = -1; tick <= 7; tick++) {
      line(xPosition(tick), 177, xPosition(tick), 183);
      label(xPosition(tick), 202, tick);
    }
    line(40, yPosition(8/3), 352, yPosition(8/3), amber);
    label(19, yPosition(8/3) + 5, '8/3', 'warm');
    const curve = Array.from({length: 81}, (_, index) => {
      const value = index / 10 - 1;
      return [xPosition(value), yPosition(variance(value))].join(',');
    });
    svg('polyline', {points: curve.join(' '), fill: 'none', stroke: mint, 'stroke-width': 2});
    point(xPosition(x), yPosition(variance(x)));
    readout.textContent = 'x = ' + format.format(x) + ' · s² ≈ ' + format.format(variance(x)) +
      (Math.abs(variance(x) - 8/3) < 1e-9 ? ' · Chạm đường vàng' : '') +
      (restricted ? (x > 2 ? ' · Thỏa x > 2' : ' · Ngoài miền x > 2') : '');
  }
  slider.oninput = draw;
  draw();
}

function dotPlots(samples) {
  describe('Hai mẫu trên cùng thang đo', 'Vạch dọc là trung bình 4. So sánh độ xa của các chấm đến vạch này.');
  const position = value => 46 + (value - 1) * 46;
  line(position(4), 24, position(4), 164, amber);
  samples.forEach((values, row) => {
    const y = 62 + row * 74;
    line(position(1), y, position(7), y);
    label(19, y + 5, row === 0 ? 'A' : 'B');
    values.forEach(value => point(position(value), y, row === 0 ? mint : amber));
  });
  for (let value = 1; value <= 7; value++) label(position(value), 189, value);
}

function frequencyPlot(frequencies) {
  describe('Từ tần số đến số quan sát', 'Bấm từng giá trị để hiện các chấm tương ứng với số lần xuất hiện.');
  const revealed = new Set();
  function draw() {
    drawing.replaceChildren();
    line(35, 155, 325, 155);
    frequencies.forEach(([value, count], index) => {
      const x = 75 + index * 105;
      label(x, 181, value);
      if (revealed.has(value)) for (let i = 0; i < count; i++) point(x, 135 - i * 30);
    });
    const count = frequencies.reduce((sum, [value, frequency]) => sum + (revealed.has(value) ? frequency : 0), 0);
    byId('visual-description').textContent = 'Đã hiện ' + count + ' quan sát.';
    readout.textContent = byId('visual-description').textContent;
  }
  const buttons = element('div', byId('tools'), '');
  buttons.className = 'lesson-actions';
  const readout = element('p', byId('tools'), '');
  readout.setAttribute('role', 'status');
  frequencies.forEach(([value, count]) => {
    const button = element('button', buttons, value + ' · ' + count + ' lần');
    button.setAttribute('aria-pressed', 'false');
    button.onclick = () => {
      if (revealed.has(value)) revealed.delete(value);
      else revealed.add(value);
      button.setAttribute('aria-pressed', String(revealed.has(value)));
      draw();
    };
  });
  draw();
}

if (lesson.axis) rounding(lesson.axis);
else if (lesson.formula) formula(lesson.formula);
else if (lesson.graph) varianceGraph(lesson.restricted);
else if (lesson.dots) dotPlots(lesson.dots);
else frequencyPlot(lesson.frequencies);
