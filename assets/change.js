const $=id=>document.getElementById(id);
const original=[4,5,5,5,6];
const states=[{value:2},{value:2}];
const saved=[];
let step=0;
const fmt=n=>n.toLocaleString('vi-VN',{maximumFractionDigits:2});
const x=n=>30+30*n;
const label=(cx,y,text,cls='')=>`<text x="${cx}" y="${y}" class="${cls}">${text}</text>`;
const line=(x1,y1,x2,y2,color)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${color}" stroke-width="1.5"/>`;
const mint='#85f1ce',blue='#8cbaff',gold='#ffc787';
function stats(values){
  const center=values.reduce((a,b)=>a+b)/values.length;
  const total=values.reduce((s,v)=>s+(v-center)**2,0);
  return {center,total,result:total/values.length};
}
// Both rows use the same scale. The number inside a dot is the round.
function row(values,top,title,color){
  const {center}=stats(values);
  const y=top+102;
  let svg=label(43,top+16,title)+label(248,top+16,'Trung bình '+center,'mean');
  svg+=line(30,y,330,y,'#72839a')+line(x(center),top+22,x(center),y,gold);
  for(let i=0;i<=10;i++)svg+=label(x(i),y+17,i,i===center?'mean':'small');
  values.forEach((v,i)=>{
    const cy=y-14-24*values.slice(0,i).filter(n=>n===v).length;
    svg+=`<circle cx="${x(v)}" cy="${cy}" r="11" fill="${color}"/>`+label(x(v),cy+4,i+1,'score');
  });
  return svg;
}
function area(cx,side){
  const unit=12;
  let svg='';
  for(let i=0;i<side*side;i++){
    svg+=`<rect x="${cx-unit*side/2+unit*(i%side)}" y="${334-unit*(1+Math.floor(i/side))}" width="12" height="12" stroke="#101826" fill="${blue}"/>`;
  }
  return svg+label(cx,351,side*side);
}
function draw(){
  const state=states[step];
  const shown=state.prediction!==undefined;
  const k=state.value;
  const changed=original.map(v=>step===0?v+k:5+(v-5)*k);
  const {center,total,result}=stats(changed);
  const plot=$('plot');
  plot.setAttribute('viewBox','0 0 360 '+(shown?362:130));
  plot.setAttribute('aria-label','An ban đầu '+original.join(', ')+(shown?'. Sau khi đổi '+changed.join(', ')+'. Trung bình '+center:''));
  plot.innerHTML=row(original,0,'Ban đầu',mint)+(shown?
    row(changed,128,'Sau đổi',blue)+label(180,271,'Diện tích mới theo lượt 1 đến 5')+
    changed.map((v,i)=>area(48+i*66,Math.abs(v-center))).join(''):'');
  $('controls').hidden=!shown;
  $('amountLabel').textContent=step===0?`Cộng ${k} quả vào mỗi lượt`:`Nhân từng độ lệch với ${k}`;
  $('data').textContent='Số trong chấm là thứ tự lượt';
  $('caption').textContent=shown?
    `Lượt 1 từ 4 thành ${changed[0]} quả. ${step===0?'Trung bình là '+center+' quả. Khoảng cách vẫn bằng 1.':'Trung bình vẫn là 5 quả. Khoảng cách đến mốc là '+k+'.'} Ba lượt ở mốc vẫn góp 0 ô.`:
    'Đọc số quả trúng trên trục ngang. An trúng 4, 5, 5, 5 và 6 quả. Hai lượt ngoài cùng góp mỗi lượt 1 ô, nên phương sai là 0,4.';
  $('math').innerHTML=shown?math(variance+frac(num(total),num(5))+eq+num(fmt(result))):'';
}
const activities=[
  ['Ném tốt hơn có đều hơn?', 'Giả sử ở mỗi lượt An đều trúng thêm 2 quả. Em dự đoán phương sai sẽ thế nào?',
   ['Giảm','Giữ nguyên','Tăng'],1,'Mỗi điểm cùng dịch sang phải 2 đơn vị. Trung bình cũng tăng từ 5 lên 7.',
   'Vì sao phương sai vẫn bằng 0,4?', ['Các điểm vẫn cách mốc mới như cũ','Trung bình vẫn bằng 5'],0,
   'Hai hình vuông vẫn có cạnh 1. Tổng diện tích và số lượt đều giữ nguyên.','Thử thay đổi khoảng cách →'],
  ['Giữ mốc, kéo xa hai phía','Quay về kết quả ban đầu. Giữ mốc 5 và đưa mỗi điểm ra xa mốc gấp đôi. Phương sai sẽ thế nào?',
   ['Giữ nguyên','Gấp đôi','Gấp bốn'],2,'Lượt 1 từ 4 xuống 3, lượt 5 từ 6 lên 7. Hai thay đổi bù nhau nên trung bình vẫn là 5.',
   'Vì sao phương sai tăng từ 0,4 lên 1,6?', ['Có gấp đôi số lượt','Mỗi cạnh gấp đôi nên diện tích gấp bốn'],1,
   'Mỗi hình có 2 hàng và 2 cột. Tổng tăng từ 2 lên 8 ô, vẫn chia cho 5 lượt.','Tự làm →']
];
function buttons(items,key){
  const state=states[step];
  $('task').innerHTML+='<div class="choices">'+items.map((t,i)=>`<button aria-pressed="${state[key]===i}">${t}</button>`).join('')+'</div>';
  $('task').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
    state[key]=i;render();
    if(key==='prediction')$('amount').focus();
    else $('task').querySelectorAll('button')[i].focus();
  });
}
function explore(){
  const state=states[step];
  const [title,q,options,correct,why,check,reasons,right,explanation,next]=activities[step];
  $('heading').textContent=title;
  $('amount').min=step===0?0:1;
  $('amount').max=4;
  $('amount').value=state.value;
  $('next').textContent=next;
  draw();
  if(state.prediction===undefined){
    $('task').innerHTML='<p>'+q+'</p>';
    buttons(options,'prediction');return;
  }
  if(state.value!==2){
    const observation=step===0?'Mốc dịch cùng các điểm. Phương sai vẫn là 0,4.':
      state.value===1?'Các điểm đã về vị trí ban đầu.':`Cạnh dài gấp ${state.value} lần. Mỗi hình có ${state.value} hàng và ${state.value} cột nên phương sai gấp ${state.value**2} lần.`;
    $('task').innerHTML=`<p>${observation}</p><p>Đưa thanh về 2 để giải thích trường hợp đã dự đoán.</p><button id="restore">Trở về 2</button>`;
    $('restore').onclick=()=>{state.value=2;render();$('amount').focus()};
    return;
  }
  $('task').innerHTML=`<p>Dự đoán của em — <b>${options[state.prediction]}</b></p><p>${state.prediction===correct?'Đúng rồi! ':'Cùng kiểm tra lại. '}${why}</p><p>${check}</p>`;
  buttons(reasons,'reason');
  if(state.reason!==undefined){
    const ok=state.reason===right;
    $('feedback').textContent=ok?explanation:step===0?'Đọc số dưới vạch vàng ở cả hai hàng.':'Đếm lại số chấm rồi đếm ô trong một hình vuông.';
    $('feedback').className=ok?'':'bad';
    $('next').hidden=!ok;
  }
}
function practice(){
  $('heading').textContent='Làm ngược lại thì sao?';
  $('data').textContent='Mẫu mới · 2, 4, 6';
  $('plot').setAttribute('viewBox','0 0 360 130');
  $('plot').setAttribute('aria-label','Ba lượt trúng 2, 4, 6 quả. Trung bình 4.');
  $('plot').innerHTML=row([2,4,6],0,'Ban đầu',mint);
  $('controls').hidden=true;
  $('caption').textContent='Mỗi câu bắt đầu từ chính mẫu trên. Số trong chấm là thứ tự lượt.';
  $('math').innerHTML=math(variance+frac(num(8),num(3)));
  $('task').innerHTML='<form><p>1. Cộng 1 vào cả ba kết quả.</p><label>Trung bình mới<input required></label><label>Phương sai mới<input required></label><p>2. Trở về mẫu ban đầu. Giữ mốc 4 và giảm mỗi khoảng cách còn một nửa.</p><label>Kết quả lượt đầu<input required></label><label>Phương sai mới<input required></label><p>Nhập phân số bằng dấu gạch chéo.</p><button>Kiểm tra</button></form>';
  const form=$('task').querySelector('form');
  const fields=[...form.querySelectorAll('input')];
  fields.forEach((field,i)=>{
    field.value=saved[i]??'';
    field.oninput=()=>{saved[i]=field.value;$('feedback').textContent='';$('continue').hidden=$('next').hidden=true;$('math').innerHTML=math(variance+frac(num(8),num(3)))};
  });
  form.onsubmit=e=>{
    e.preventDefault();
    const error=[5,8/3,3,2/3].findIndex((value,i)=>{
      const raw=fields[i].value.trim().replace(',','.');
      if(!/^\d+(?:\.\d+)?(?:\s*\/\s*\d+)?$/.test(raw))return true;
      const [a,b=1]=raw.split('/').map(Number);
      return !(Math.abs(a/b-value)<1e-8);
    });
    $('feedback').className=error<0?'':'bad';
    if(error>=0){
      $('feedback').textContent=['Mốc cũng tăng thêm 1.','Mỗi khoảng cách đến mốc mới có đổi không?','Từ 2 đi nửa đường tới 4.','Cạnh còn một nửa thì diện tích còn một phần tư.'][error];
      fields[error].focus();return;
    }
    $('feedback').textContent='Đúng rồi! Mẫu 3, 5, 7 giữ nguyên phương sai. Mẫu 3, 4, 5 chỉ còn hai ô đơn vị, vẫn chia cho ba lượt.';
    $('math').innerHTML=math('<mtext>Câu 1 </mtext>'+variance+frac(num(8),num(3)))+math('<mtext>Câu 2 </mtext>'+variance+frac(num(2),num(3)));
    $('continue').hidden=$('next').hidden=false;
  };
}
function render(){
  document.querySelector('progress').value=step+1;
  $('story').textContent=step===2?'Thử hai thay đổi riêng biệt trên một mẫu mới.':'Trở lại năm lượt ném đầu tiên của An. Hãy dự đoán trước, rồi kéo thanh để kiểm tra.';
  $('feedback').textContent='';
  $('back').hidden=step===0;
  $('continue').hidden=$('next').hidden=true;
  $('next').textContent='Làm lại';
  if(step===2)practice();else explore();
}
$('amount').oninput=e=>{states[step].value=Number(e.target.value);render()};
function move(n){
  if(step+n===3){location.reload();return}
  step+=n;render();$('heading').focus({preventScroll:true});document.querySelector('main').scrollIntoView();
}
$('back').onclick=()=>move(-1);
$('next').onclick=()=>move(1);
render();
