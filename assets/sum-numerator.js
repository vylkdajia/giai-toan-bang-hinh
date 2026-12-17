'use strict';
(() => {
  const get = id => document.getElementById(id);
  const task = get('task'), visual = get('visual'), feedback = get('feedback'), actions = get('actions');
  const fraction = (a, b) => '<span class="frac"><span>' + a + '</span><span>' + b + '</span></span>';
  const initial = 'Khung trên vạch phân số bao trọn tử số. Hãy nhìn số 6 đang nhân với phần nào trong mỗi khung.';
  const drafts = { a: '', b: '' };
  const steps = [
    {
      title: 'Tử nào rút gọn ngay được?',
      prompt: 'Ở biểu thức nào, 6 là thừa số chung của toàn bộ tử và mẫu như đang viết?',
      choices: [
        ['Chỉ A', true, 'Trong A, 6 nhân cả (x + 3). Rút gọn thừa số 6 ở tử và mẫu, giữ nguyên x + 3.',
          fraction('<s class="factor">6</s>(x + 3)', '<s class="factor">6</s>') + '<span>= x + 3</span>'],
        ['Cả A và B: thấy số 6 thì gạch', false, 'Trong B, 6 chỉ nhân x, không nhân 3. Kiểm tra nhanh bằng x = 0: tử còn 3, nên biểu thức ban đầu bằng 1/2, không phải 3.',
          '<span>B tại x = 0:</span>' + fraction('<b class="term">3</b>', '6') + '<span>= 1/2 ≠ 3</span>'],
        ['Không biểu thức nào vì tử có dấu cộng', false, 'A có dấu cộng bên trong ngoặc, nhưng phép toán ở ngoài cùng là phép nhân. Số 6 nhân cả ngoặc.',
          '<span><b class="factor">6</b> × (x + 3)</span><span>→ 6 nhân cả nhóm</span>']
      ]
    },
    {
      title: 'Vậy rút gọn B thế nào?',
      prompt: 'Chọn cách giữ nguyên giá trị của (6x + 3)/6. Sau khi thử một cách, em có thể thử cách còn lại.',
      choices: [
        ['Chia cả hai hạng tử cho 6', true, 'Cách nhanh khi một hạng tử chia ngay được cho mẫu. Cả 6x và 3 đều phải chia cho 6.',
          fraction('6x', '6') + '<span>+</span>' + fraction('<b class="term">3</b>', '6') + '<span>= x + 1/2</span>'],
        ['Đặt 3 làm thừa số chung của tử', true, 'Cách này làm hiện thừa số chung của cả tử và mẫu. Rút 3 trước, rồi vẫn phải chia cả 2x + 1 cho 2.',
          fraction('<b class="factor">3</b>(2x + 1)', '<b class="factor">3</b> × 2') + '<span>=</span>' + fraction('2x + 1', '2') + '<span>= x + 1/2</span>'],
        ['Chỉ chia 6x, giữ nguyên +3', false, 'Em mới chia hạng tử 6x. Hạng tử +3 cũng nằm trên vạch phân số. Thế x = 0 để thấy kết quả x + 3 không thể đúng.',
          '<span>B tại x = 0:</span>' + fraction('<b class="term">3</b>', '6') + '<span>= 1/2 ≠ 3</span>']
      ]
    }
  ];
  let step = 0, selected = -1;
  const comparison = document.createElement('details');
  comparison.innerHTML = '<summary>So sánh hai cách đúng</summary><p>Chia từng hạng tử ít bước hơn ở bài này vì 6x chia cho 6 được ngay. Đặt thừa số chung hữu ích khi các hạng tử cùng chia hết cho một số và em muốn thấy vì sao được gạch. Cả hai cách đều cho x + 1/2.</p>';
  function control(label, handler, parent = actions) {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = label; b.addEventListener('click', handler); parent.append(b);
    return b;
  }
  function say(message, ok) {
    feedback.className = 'feedback ' + (ok ? 'good' : 'bad');
    feedback.textContent = message;
  }
  function jump(index) {
    step = index; selected = -1; render(); get('step-title').focus();
  }
  function updateChoice(group) {
    const choice = steps[step].choices[selected];
    const good = choice[1];
    [...group.children].forEach((b, i) => b.setAttribute('aria-pressed', String(i === selected)));
    visual.innerHTML = '<div class="reveal' + (good ? '' : ' wrong') + '"><p class="algebra-line">' + choice[3] + '</p></div>';
    say(choice[2], good); actions.replaceChildren();
    if (step) control('Quay lại bước trước', () => jump(step - 1));
    if (good) {
      if (step === 1 && !comparison.isConnected) task.append(comparison);
      control(step === 0 ? 'Sang bước tiếp' : 'Làm bài mới', () => jump(step + 1)).className = 'primary';
    } else comparison.remove();
  }
  // Bound input length and compare exact rational values rather than rounding.
  function ratio(value) {
    const s = value.trim().replace(/−/g, '-').replace(',', '.');
    if (s.length > 32) return null;
    const fractionMatch = s.match(/^([+-]?\d+)\s*\/\s*([+-]?\d+)$/);
    if (fractionMatch) {
      const q = BigInt(fractionMatch[2]);
      return q === 0n ? null : [BigInt(fractionMatch[1]), q];
    }
    if (!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(s)) return null;
    const parts = s.split('.');
    return [BigInt(parts.join('')), 10n ** BigInt(parts[1]?.length || 0)];
  }
  function transfer() {
    task.innerHTML = '<p class="algebra-line">Rút gọn ' + fraction('15x − 10','5') + '<span>thành ax + b.</span></p>' +
      '<p>Thử tự làm trên giấy, rồi nhập hai hệ số.</p><form id="transfer" novalidate><div class="transfer-fields">' +
      '<label>Hệ số a<input name="a" type="text" maxlength="32" autocomplete="off"></label>' +
      '<label>Hệ số b<input name="b" type="text" maxlength="32" autocomplete="off"></label>' +
      '</div><button type="submit">Kiểm tra bài mới</button></form>';
    const form = get('transfer');
    for (const key of ['a', 'b']) {
      const field = form.elements[key]; field.value = drafts[key];
      field.addEventListener('input', () => {
        drafts[key] = field.value; feedback.textContent = '';
      });
    }
    form.addEventListener('submit', event => {
      event.preventDefault();
      const a = ratio(form.elements.a.value), b = ratio(form.elements.b.value);
      if (!a || !b) {
        say('Nhập đủ hai hệ số dưới dạng số hoặc phân số có mẫu khác 0.', false);
        form.elements[a ? 'b' : 'a'].focus(); return;
      }
      const aRight = a[0] === 3n * a[1];
      const bRight = b[0] === -2n * b[1];
      if (aRight && bRight) say('Đúng: 3x − 2. Cả 15x và −10 đều đã được chia cho 5.', true);
      else if (aRight && b[0] === -10n * b[1]) say('Em đã chia 15x nhưng để nguyên −10. Hãy chia cả hạng tử thứ hai cho 5.', false);
      else if (aRight && b[0] === 2n * b[1]) say('Em đã chia cả hai hạng tử, nhưng mất dấu âm ở hạng tử thứ hai.', false);
      else if (aRight) say('Hệ số của x đúng. Kiểm tra lại phép chia và dấu của hạng tử −10.', false);
      else if (bRight) say('Hạng tử tự do đúng. Kiểm tra lại phép chia hệ số của 15x.', false);
      else say('Cả hai hệ số cần kiểm tra lại: chia riêng từng hạng tử của tử cho mẫu.', false);
    });
  }
  function render() {
    get('progress').textContent = 'BƯỚC ' + (step + 1) + ' / 3';
    get('step-title').textContent = steps[step]?.title || 'Tự làm một bài mới';
    visual.innerHTML = '<p>' + initial + '</p>'; feedback.textContent = '';
    comparison.open = false;
    task.replaceChildren(); actions.replaceChildren();
    if (step) control('Quay lại bước trước', () => jump(step - 1));
    if (step === 2) { transfer(); return; }
    const prompt = document.createElement('p'); prompt.textContent = steps[step].prompt; task.append(prompt);
    const group = document.createElement('div'); group.className = 'choices'; task.append(group);
    steps[step].choices.forEach(([label], i) => {
      control(label, () => { selected = i; updateChoice(group); }, group).setAttribute('aria-pressed', 'false');
    });
  }
  render();
})();
