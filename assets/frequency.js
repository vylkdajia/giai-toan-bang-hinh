const $ = id => document.getElementById(id);
const times='<mo>×</mo>';
const samples=[[4,5,5,5,6],[2,2,4,4,4,8],[2,2,5,7]];
const stages=[
  ['Ghi một lần có đủ không?', 'An trúng 5 quả ở ba lượt. Nếu chỉ ghi các giá trị 4, 5, 6, em sẽ mất thông tin gì?',
   ['Số lần mỗi kết quả xuất hiện','Giá trị cao nhất'],0,
   'Số lần xuất hiện gọi là tần số. Ghi số 5 một lần kèm tần số 3 vẫn giữ được cả ba lượt.',
   'Em vẫn thấy số 6. Còn có thể biết An trúng 5 quả bao nhiêu lần không?', 'Đếm số lượt →'],
  ['Có mấy lượt ném?', 'Bảng có ba cột kết quả. Để tính diện tích trung bình mỗi lượt, ta chia tổng diện tích cho bao nhiêu?',
   ['3 giá trị','5 lượt'],1,
   'Ba lượt trúng 5 quả đều có diện tích bằng 0. Chúng vẫn được tính vào số lượt. Phương sai của An vẫn bằng 0,4.',
   'Chọn cột 5. Chỉ riêng cột này đã có ba lượt. Cộng cả hàng tần số để đếm đủ.', 'Thử bảng mới →'],
  ['Tìm mốc cho buổi mới', 'Lần này An trúng 2 quả hai lần, 4 quả ba lần và 8 quả một lần. Muốn tìm trung bình, em tính hai lượt trúng 2 quả thế nào?',
   ['Chỉ cộng 2 một lần','Cộng 2 hai lần'],1,
   'Mỗi lượt đều góp vào tổng. Có 24 quả trúng trong 6 lượt nên mốc mới là 4 quả.',
   'Chọn cột 2. Bỏ một lượt sẽ làm tổng hụt 2 quả.', 'Dựng các hình vuông →'],
  ['Hai lượt, mấy hình vuông?', 'Mỗi lượt trúng 2 quả cách mốc 4 đúng 2 đơn vị. Mỗi hình có 4 ô. Cả nhóm này đóng góp bao nhiêu ô?',
   ['4 ô','8 ô','16 ô'],1,
   'Có hai hình riêng, mỗi hình 4 ô. Nhân diện tích mỗi hình với tần số rồi cộng các nhóm. Chia 24 ô cho 6 lượt, phương sai bằng 4.',
   'Đếm số hình ở cột 2. Bình phương từng khoảng cách trước khi cộng diện tích.', 'Tự làm →']
];
let step=0;
const selected=[5,5,2,2], answers=[], saved=[];
function draw(){
  const sample=samples[step<2?0:step<4?1:2];
  const values=[...new Set(sample)];
  const groups=values.map(v=>sample.filter(n=>n===v).length);
  const count=sample.length;
  const center=sample.reduce((a,b)=>a+b)/count;
  const v=selected[step], f=groups[values.indexOf(v)];
  const correct=step<4&&answers[step]===stages[step][3];
  $('data').textContent=['Buổi đầu · Kết quả theo lượt','Buổi đầu · Trung bình 5 quả','Buổi mới · Kết quả theo lượt','Buổi mới · Trung bình 4 quả','Bảng của một bạn khác'][step];
  $('rounds').innerHTML=step===4?'':sample.map((n,i)=>
    `<span class="${n===v?'lit':''}">Lượt ${i+1}<b>${n}</b></span>`).join('');
  function row(title,cells){
    return '<tr><th scope="row">'+title+'</th>'+cells.map((cell,i)=>
      `<td class="${values[i]===v?'lit':''}">${cell}</td>`).join('')+'</tr>';
  }
  const headers=values.map(n=>step===4?n:`<button aria-label="Chọn nhóm ${n} quả" aria-pressed="${n===v}">${n}</button>`);
  let rows=row('Số quả trúng',headers)+row('Tần số (lượt)',groups);
  if(step===1||step===3){
    rows+=row('Hình của từng lượt',values.map((n,i)=>{
      const side=Math.abs(n-center);
      return Array.from({length:groups[i]},()=>side?
        `<span class="grid-square" role="img" aria-label="${side*side} ô" style="--side:${side}">${'<i></i>'.repeat(side*side)}</span>`:'<span class="zero">0</span>').join('');
    }));
    if(correct)rows+=row('Tổng số ô',values.map((n,i)=>groups[i]*(n-center)**2));
  }
  if(step===2&&correct)rows+=row('Tổng số quả',values.map((n,i)=>groups[i]*n));
  $('groups').innerHTML='<table aria-label="Bảng tần số">'+rows+'</table>';
  $('groups').querySelectorAll('button').forEach((button,i)=>button.onclick=()=>{
    selected[step]=values[i];draw();$('groups').querySelectorAll('button')[i].focus();
  });
  $('caption').textContent=step===4?'Đọc theo cột. Hàng trên cho biết số quả trúng, hàng dưới cho biết số lượt đạt kết quả đó.':
    `Chọn một số ở hàng đầu để tìm các lượt tương ứng. Có ${f} lượt trúng ${v} quả.`;
  $('math').replaceChildren();
  if(step===0||step===4)return;
  if(step===2){
    $('math').innerHTML=math(Array(f).fill(num(v)).join(plus)+eq+num(f)+times+num(v));
    if(correct)$('math').innerHTML+=math(mean+eq+frac([4,12,8].map(num).join(plus),num(count))+eq+num(center));
  }else{
    const d=Math.abs(v-center);
    $('math').innerHTML=math(num(f)+times+square(num(d))+(correct?eq+num(f*d*d):''));
    $('caption').textContent+=` Mỗi lượt cách mốc ${d} đơn vị. Số 0 chỉ hình có diện tích bằng 0.`;
    if(correct){
      const areas=values.map((n,i)=>num(groups[i]*(n-center)**2));
      $('math').innerHTML+=math(variance+frac(areas.join(plus),'<mrow>'+groups.map(num).join(plus)+'</mrow>')+eq+num(step===1?'0,4':4));
    }
  }
}
function feedback(text,wrong=false){
  $('feedback').textContent=text;
  $('feedback').className=wrong?'bad':'';
}
function practice(){
  $('heading').textContent='Tự tính từ bảng';
  $('task').innerHTML='<p>Tìm số lượt và trung bình. Sau đó tính tổng diện tích của riêng nhóm trúng 2 quả rồi tìm phương sai của cả mẫu.</p><form>'+
    ['Số lượt','Trung bình','Số ô của nhóm 2','Phương sai'].map((t,i)=>`<label>${t}<input inputmode="decimal" required></label>`).join('')+
    '<button>Kiểm tra</button></form>';
  const form=$('task').querySelector('form');
  form.querySelectorAll('input').forEach((field,i)=>{
    field.value=saved[i]??'';
    field.oninput=()=>{saved[i]=field.value;feedback('');$('math').replaceChildren();$('continue').hidden=$('next').hidden=true};
  });
  form.onsubmit=e=>{
    e.preventDefault();
    const error=[4,4,8,4.5].findIndex((n,i)=>Number(form.elements[i].value.trim().replace(',','.'))!==n);
    if(error!==-1){
      feedback(['Cộng cả hàng tần số.','Nhớ tính cả hai lượt trúng 2 quả khi tìm tổng.','Có hai lượt cách mốc 2 đơn vị. Tính diện tích từng hình rồi cộng lại.','Cộng thêm diện tích của hai lượt trúng 5 và 7 quả, rồi chia cho tổng số lượt.'][error],true);
      form.elements[error].focus();return;
    }
    $('math').innerHTML=math(variance+frac([8,1,9].map(num).join(plus),num(4))+eq+num('4,5'));
    feedback('Đúng rồi! Hai lượt trúng 2 quả góp 8 ô. Hai lượt còn lại góp 1 và 9 ô. Cả bốn lượt có 18 ô.');
    $('continue').hidden=$('next').hidden=false;
  };
}
function render(){
  document.querySelector('progress').value=step+1;
  $('story').textContent=step<2?'An muốn ghi gọn năm lượt ném mà vẫn tính được phương sai như bài trước.':
    step<4?'Ở buổi mới, kết quả lặp lại nằm cả ngoài mốc trung bình. Ta cần tính đủ phần của từng lượt.':'Lần này em chỉ có bảng tần số. Hãy thử tính mà không viết lại cả dãy.';
  $('back').hidden=step===0;
  $('continue').hidden=$('next').hidden=true;
  $('next').textContent='Làm lại';
  feedback('');draw();
  if(step===4){practice();return}
  const [title,q,options,right,why,hint,next]=stages[step];
  $('heading').textContent=title;
  $('task').innerHTML='<p>'+q+'</p><div class="choices">'+options.map((t,i)=>
    `<button aria-pressed="${answers[step]===i}">${t}</button>`).join('')+'</div>';
  $('task').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
    answers[step]=i;render();$('task').querySelectorAll('button')[i].focus();
  });
  $('next').textContent=next;
  $('next').hidden=answers[step]!==right;
  if(answers[step]!==undefined)feedback(answers[step]===right?why:hint,answers[step]!==right);
}
function move(n){
  if(step+n===5){location.reload();return}
  step+=n;render();$('heading').focus({preventScroll:true});document.querySelector('main').scrollIntoView();
}
$('back').onclick=()=>move(-1);
$('next').onclick=()=>move(1);
render();
