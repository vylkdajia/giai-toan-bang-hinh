const $ = id => document.getElementById(id);
const plot = $('plot');
const mint = '#85f1ce', blue = '#8cbaff', gold = '#ffc787';
const label = (x,y,t,c='') => `<text x="${x}" y="${y}" class="${c}">${t}</text>`;
const line = (x,y,u,v,c) => `<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="1.5"/>`;
const players = [
  {name:'An', scores:[4,5,5,5,6], color:mint},
  {name:'Bình', scores:[1,3,5,7,9], color:blue}
];
const first = new URLSearchParams(location.search).get('bai') !== 'dung-phuong-sai';
const answers=[], fields={};
let step=first?0:2, turn=0, part=4, solved=false, absolute=true;
const steps=[
  ['Em chọn ai?', 'Nếu cần một người có kết quả ít thay đổi qua các lượt, em chọn ai?',
   ['An','Bình','Hai bạn như nhau'],0,'An luôn trúng từ 4 đến 6 quả. Bình có lượt chỉ trúng 1 quả, có lượt trúng tới 9.','So sánh lượt thấp nhất và cao nhất của mỗi bạn.','Đặt kết quả lên trục →'],
  ['Ba lượt cùng trúng 5 quả','Mỗi chấm là một lượt. Chấm nằm trên số quả trúng. Vì sao có ba chấm xếp chồng ở số 5 của An?',
   ['An trúng 5 quả ở ba lượt','An trúng 3 quả ở lượt 5'],0,'Đúng ở lượt 2, 3 và 4. Các chấm của An tụ gần 5 hơn. Ta có thể đo mức độ tập trung ấy bằng một con số không?','Chọn lần lượt các lượt 2, 3 và 4 rồi nhìn vòng tròn vàng.','Bài 2 · Đo độ phân tán →'],
  ['Đo từ đâu?', 'Cả hai cùng đạt trung bình 5 quả. Ta dùng 5 làm mốc chung. Ở lượt đầu, ai cách mốc này xa hơn?',
   ['An','Bình'],1,'An thiếu 1 quả so với trung bình. Bình thiếu 4 quả. Đoạn dài hơn cho biết kết quả xa trung bình hơn.','Chọn lượt 1. Đếm số bước từ 4 đến 5 và từ 1 đến 5.','Thử cộng các độ lệch →'],
  ['Vì sao tổng lại bằng 0?', 'Lấy số quả trúng trừ đi 5, ta được độ lệch. Dấu âm là thấp hơn mốc, dấu dương là cao hơn. Tổng này có phân biệt được hai bạn không?',
   ['Có, Bình có lượt lệch tới 4','Không, cả hai tổng đều bằng 0'],1,'Ở Bình, −4 và +4 triệt tiêu nhau, −2 và +2 cũng vậy. Ta cần giữ lại độ lớn của mỗi độ lệch.','Ghép lượt 1 với lượt 5, rồi lượt 2 với lượt 4. Mỗi cặp cộng lại bằng bao nhiêu?','Giữ lại độ lớn →'],
  ['Vì sao dùng hình vuông?', 'Mỗi cạnh dài bằng khoảng cách đến 5. Ở lượt đầu, cạnh của Bình dài gấp 4 lần cạnh của An. Diện tích gấp mấy lần?',
   ['4 lần','8 lần','16 lần'],2,'Hình của Bình có 4 hàng, mỗi hàng 4 ô. Bình phương nhấn mạnh những lượt rất xa mốc. Giờ ta cộng diện tích của cả năm lượt.','Chọn lượt 1 rồi xem hình vuông. Đếm cả số hàng lẫn số cột.','Cộng cả năm lượt →'],
  ['Nếu chép bảng hai lần thì sao?', 'Thử chép lại đúng năm lượt của An. Tổng diện tích tăng gấp đôi, dù An không ném thêm quả nào. Kết quả có phân tán hơn không?',
   ['Có, vì tổng lớn hơn','Không, chỉ lặp lại dữ liệu'],1,'Cả tổng diện tích và số lượt đều gấp đôi. Chia tổng cho số lượt sẽ cho cùng một kết quả. Cả lượt có diện tích bằng 0 cũng được tính.','Mỗi kết quả xuất hiện gấp đôi số lần. Có điểm nào xa mốc 5 hơn trước không?','Tính trung bình mỗi lượt →'],
  ['Ai ném ổn định hơn?', 'Trung bình cộng của các bình phương độ lệch gọi là phương sai. Chỉ số này càng nhỏ, kết quả càng tập trung quanh trung bình. Hai bạn có cùng trung bình 5. Em chọn ai?',
   ['An','Bình'],0,'An có phương sai 0,4, nhỏ hơn 8 của Bình. Con số này giải thích điều em thấy trên biểu đồ chấm ban đầu.','So sánh diện tích trung bình mỗi lượt của hai bạn.','Đọc công thức →'],
  ['Đọc công thức qua một lượt','Chọn từng phần của công thức để lần theo kết quả của Bình. Chữ i chỉ thứ tự lượt, n là tổng số lượt.',null,null,'','','Tự làm →'],
  ['Đổi sang mẫu mới','Bốn lượt ném mới có kết quả 1, 3, 5 và 7. Tự tìm mốc, diện tích từng hình vuông và phương sai.',null,null,'','','Làm lại']
];
const x=v=>40+28*v;
const signed=d=>d<0?'−'+Math.abs(d):d>0?'+'+d:'0';
const tiles=(left,top,n,color,size)=>Array.from({length:n*n},(_,i)=>
  `<rect x="${left+i%n*size}" y="${top+Math.floor(i/n)*size}" width="${size}" height="${size}" fill="${color}" stroke="#101826"/>`).join('');
function graph(svg,description,height=240){
  plot.setAttribute('viewBox','0 0 360 '+height);
  plot.setAttribute('aria-label',description);
  plot.innerHTML=svg;
}
function controls(labels,current,select){
  $('tools').innerHTML=labels.map((t,i)=>`<button aria-pressed="${current===i}">${t}</button>`).join('');
  $('tools').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
    select(i);
    visual();
    $('tools').children[i].focus();
  });
}
function rounds(){
  controls(['1','2','3','4','5'],turn,i=>turn=i);
  $('tools').setAttribute('aria-label','Chọn lượt ném');
}
function dots(showDistance,animate){
  let svg='';
  players.forEach(({name,scores,color},p)=>{
    const y=94+p*116;
    svg+=label(36,y-67,name,p?'blue':'mint')+line(40,y,320,y,'#72839a');
    if(showDistance)svg+=line(180,y-80,180,y,gold);
    for(let j=0;j<=10;j++)svg+=label(x(j),y+17,j,j===5?'mean':'');
    scores.forEach((v,i)=>{
      const cy=y-13-22*scores.slice(0,i).filter(q=>q===v).length;
      const dx=94+54*i-x(v),dy=y-33-cy;
      svg+=`<g class="${animate?'move':''}" style="--dx:${dx}px;--dy:${dy}px">
        <circle cx="${x(v)}" cy="${cy}" r="8" fill="${color}"/>
        ${turn===i?`<circle cx="${x(v)}" cy="${cy}" r="11" fill="none" stroke="${gold}" stroke-width="2"/>`:''}</g>`;
    });
    if(showDistance){
      const v=scores[turn];
      svg+=line(x(v),y-74,180,y-74,color)+line(x(v),y-79,x(v),y-69,color)+
        label(v>5?111:272,y-68,'Cách '+Math.abs(v-5)+' quả');
    }
  });
  graph(svg,'Số quả trúng từ 0 đến 10. An 4, 5, 5, 5, 6. Bình 1, 3, 5, 7, 9.');
  $('caption').textContent=`Vòng vàng đánh dấu lượt ${turn+1}. An trúng ${players[0].scores[turn]} quả, Bình trúng ${players[1].scores[turn]} quả. Chọn lượt khác để đối chiếu.`;
  rounds();
}
function table(deviations){
  let svg=label(35,24,'Lượt');
  for(let i=0;i<5;i++)svg+=label(94+54*i,24,i+1);
  players.forEach(({scores,name,color},p)=>{
    const y=61+116*p;
    svg+=label(35,y+5,name,p?'blue':'mint');
    scores.forEach((v,i)=>{
      const cx=94+54*i;
      svg+=`<circle cx="${cx}" cy="${y}" r="17" fill="${color}" fill-opacity=".15" stroke="${color}"/>`+label(cx,y+5,v);
      if(deviations)svg+=label(cx,y+40,signed(v-5),'mean');
    });
    svg+=deviations?label(35,y+40,'Lệch','mean'):label(180,y+46,'25 quả trong 5 lượt · Trung bình 5 quả');
  });
  graph(svg,'Số quả trúng mỗi lượt. An 4, 5, 5, 5, 6. Bình 1, 3, 5, 7, 9.');
}
function squares(){
  let svg='';
  players.forEach(({scores,name,color},p)=>{
    const d=Math.abs(scores[turn]-5),cx=92+176*p;
    svg+=label(cx,25,name,p?'blue':'mint')+label(cx,51,'Cách mốc '+d+' quả');
    svg+=line(cx-14*d,180,cx+14*d,180,color);
    if(!absolute)svg+=tiles(cx-14*d,180-28*d,d,color,28);
    svg+=label(cx,207,absolute?'Độ dài '+d:'Diện tích '+d*d+' ô');
  });
  graph(svg,'Lượt '+(turn+1)+'. '+players.map(p=>p.name+' cách mốc '+Math.abs(p.scores[turn]-5)+' quả').join('. '),220);
  $('caption').textContent='Lượt '+(turn+1)+' · '+(absolute?'Mỗi đoạn dài bằng khoảng cách từ kết quả đến 5. Dùng đoạn này làm cạnh để dựng hình vuông.':'Mỗi ô có cạnh dài một đơn vị. Thử lượt 3 để xem khi trúng đúng 5 quả.');
  if(!absolute){
    const d=Math.abs(players[1].scores[turn]-5);
    $('math').innerHTML=math('<mtext>Bình </mtext>'+square(num(d))+eq+num(d)+'<mo>×</mo>'+num(d)+eq+num(d*d));
  }
  rounds();
  $('mode').hidden=false;
  $('mode').textContent=absolute?'Dựng hình vuông':'Chỉ xem khoảng cách';
}
function totals(copy){
  let svg='';
  (copy?[players[0],players[0]]:players).forEach(({name,scores,color},p)=>{
    const y=20+126*p;
    const areas=scores.map(v=>(v-5)**2);
    const count=copy&&p?2:1;
    const total=areas.reduce((a,b)=>a+b)*count;
    svg+=label(180,y,`${name} · ${5*count} lượt · Tổng ${total} ô`,name==='An'?'mint':'blue');
    for(let j=0;j<count;j++)scores.forEach((v,i)=>{
      const d=Math.abs(v-5),cx=48+66*i,baseline=y+60+j*34;
      svg+=tiles(cx-d*6,baseline-d*12,d,color,12)+label(cx,baseline+17,areas[i]);
    });
    if(!copy)svg+=label(180,y+101,'Trung bình mỗi lượt '+(total/5).toLocaleString('vi-VN')+' ô','mean');
  });
  graph(svg,copy?'An có 2 ô trong 5 lượt. Chép hai lần được 4 ô trong 10 lượt.':'An có 2 ô, Bình có 40 ô trong 5 lượt.',266);
  $('caption').textContent=copy?'An chỉ lệch 1 quả ở lượt đầu và cuối nên có hai ô. Bên dưới, mỗi hàng là một bản sao của năm lượt ấy.':'Mỗi cột ứng với một lượt. Số dưới hình cho biết diện tích. Lượt trúng đúng 5 quả có diện tích bằng 0.';
  if(copy&&answers[5]===1)$('math').innerHTML=math(frac(num(2),num(5))+eq+frac(num(4),num(10))+eq+num('0,4'));
  if(!copy)$('math').innerHTML=math(frac(num(2),num(5))+eq+num('0,4')+'<mspace width="1em"/>'+frac(num(40),num(5))+eq+num(8));
}
function formula(){
  const marked=(i,body)=>`<mrow data-part="${i}" class="${part===i?'active':''}">${body}</mrow>`;
  const diff=delta.replace(mean,marked(0,mean));
  const expression=marked(4,frac(num(1),'<mi>n</mi>'))+marked(3,sum)+
    marked(2,square('<mo>(</mo>'+marked(1,diff)+'<mo>)</mo>'));
  const descriptions=['Mốc chung là trung bình 5 quả.','Lượt đầu Bình trúng 1 quả, thấp hơn mốc 5 đúng 4 quả.','Khoảng cách 4 tạo hình vuông gồm 16 ô.','Cộng diện tích của cả 5 lượt của Bình.','Chia tổng 40 cho số lượt, kể cả lượt thứ ba.'];
  const examples=[mean+eq+num(5),num(1)+'<mo>−</mo>'+num(5)+eq+'<mo>−</mo>'+num(4),
    square('<mo>(</mo><mo>−</mo>'+num(4)+'<mo>)</mo>')+eq+num(16),
    [16,4,0,4,16].map(num).join(plus)+eq+num(40),variance+frac(num(40),num(5))+eq+num(8)];
  const svg=players[1].scores.map((v,i)=>{
    const cx=48+66*i,d=Math.abs(v-5);
    return label(cx,24,v+' quả')+(part<2?label(cx,78,part?signed(v-5):'5','mean'):
      tiles(cx-6*d,100-12*d,d,part===2&&i===0?gold:blue,12)+label(cx,120,d*d));
  }).join('');
  graph(svg,descriptions[part],135);
  $('caption').textContent=descriptions[part];
  $('math').innerHTML=math(variance+expression)+math(examples[part]);
  controls(['Trung bình','Độ lệch','Bình phương','Tổng','Chia đều'],part,i=>part=i);
}
function cancellation(){
  table(true);
  $('caption').textContent='Lượt 1 của Bình thấp hơn mốc 4 quả. Lượt 5 lại cao hơn đúng 4 quả. Ghép hai lượt ấy rồi làm tương tự với lượt 2 và 4.';
  const pair=n=>'<mo>(</mo><mo>−</mo>'+num(n)+plus+num(n)+'<mo>)</mo>';
  $('math').innerHTML=math(pair(4)+plus+pair(2)+plus+num(0)+eq+num(0));
}
function visual(animate=false){
  for(const id of ['math','tools','caption'])$(id).replaceChildren();
  $('tools').removeAttribute('aria-label');
  $('mode').hidden=true;
  $('data').textContent=['Số quả trúng trong mỗi lượt','Số quả trúng · Mỗi chấm là một lượt','Vạch vàng · Trung bình 5 quả','Độ lệch của từng lượt','Cùng một đơn vị đo','An · Bản gốc và bản chép','Diện tích của từng lượt','Bình · Từ 5 lượt đến phương sai','Mẫu mới'][step];
  switch(step){
    case 0:table(false);$('caption').textContent='Đọc theo cột. Ở lượt 1, An trúng 4 trong 10 quả, Bình trúng 1 trong 10 quả.';break;
    case 1:case 2:dots(step===2,animate);break;
    case 3:cancellation();break;
    case 4:squares();break;
    case 5:case 6:totals(step===5);break;
    case 7:formula();break;
    case 8:practice();break;
  }
}
function drawPoints(values,center,squares){
  let svg=line(40,154,320,154,'#72839a');
  for(let i=0;i<=8;i++)svg+=label(60+30*i,178,i);
  if(squares)svg+=line(180,22,180,154,gold)+label(180,202,'Trung bình','mean');
  values.forEach(v=>{
    const cx=60+30*v;
    svg+=`<circle cx="${cx}" cy="154" r="6" fill="${mint}"/>`;
    if(squares)svg+=tiles(cx-15*Math.abs(v-center),140-30*Math.abs(v-center),Math.abs(v-center),mint,30);
  });
  graph(svg,'Mẫu mới '+values.join(', '),215);
}
function feedback(message,wrong=false){
  $('feedback').textContent=message;
  $('feedback').className=wrong?'bad':'';
}
function practice(){
  const values=[1,3,5,7];
  $('data').textContent='Mẫu · 1 ; 3 ; 5 ; 7';
  drawPoints(values,solved?4:null,solved,false);
  if(!solved){
    const labels=['Trung bình',...values.map(v=>'Diện tích tại '+v),'Phương sai'];
    $('task').innerHTML+=`<form>${labels.map((name,i)=>`<label>${name}<input type="number" step="any" required value="${fields[i]??''}"></label>`).join('')}<button>Kiểm tra</button></form>`;
    const form=$('task').querySelector('form');
    form.oninput=()=>labels.forEach((_,i)=>fields[i]=form.elements[i].value);
    form.onsubmit=e=>{
      e.preventDefault();
      const error=[4,9,1,1,9,5].findIndex((n,i)=>form.elements[i].valueAsNumber!==n);
      if(error>=0){
        feedback(error===0?'Cộng bốn giá trị rồi chia cho số quan sát.':error===5?'Chia tổng diện tích cho số quan sát.':'Kiểm tra lại bình phương khoảng cách từ '+values[error-1]+' đến trung bình.',true);
        form.elements[error].focus();
      }else{solved=true;render()}
    };
    return;
  }
  $('math').innerHTML=math(variance+frac(num(20),num(4))+eq+num(5));
  $('task').innerHTML='<p>Đúng rồi! Nếu thêm một bạn đạt 4 điểm, phương sai thay đổi thế nào?</p>';
  choices(['Giảm','Không đổi','Tăng'],0,'Tổng diện tích vẫn bằng 20. Chia cho 5 quan sát, ta được phương sai bằng 4.','Điểm mới nằm ở trung bình nên diện tích tăng thêm bằng 0. Số quan sát thì sao?');
  if(answers[8]===0){
    $('feedback').insertAdjacentHTML('afterend','<a id="continue" href="frequency.html?bai=phuong-sai-tan-so">Bài 3 · Gộp các lượt giống nhau →</a>');
    $('data').textContent='Mẫu · 1 ; 3 ; 4 ; 5 ; 7';
    drawPoints([1,3,4,5,7],4,true,false);
    $('math').innerHTML=math(variance+frac(num(20),num(5))+eq+num(4));
  }
}

function choices(options,correct,why,hint){
  $('task').innerHTML+='<div class="choices">'+options.map((t,i)=>`<button aria-pressed="${answers[step]===i}">${t}</button>`).join('')+'</div>';
  $('task').querySelectorAll('button').forEach((button,i)=>button.onclick=()=>{
    answers[step]=i;
    render();
    $('task').querySelectorAll('button')[i].focus();
  });
  const right=answers[step]===correct;
  if(answers[step]!==undefined)feedback(right?why:hint,!right);
  $('next').hidden=!right;
}

function render(animate=false){
  const [title,question,options,correct,why,hint,next]=steps[step];
  const intro=step<2;
  document.title=(intro?'Cùng trung bình, khác phương sai':'Đo độ phân tán bằng cách nào?')+' · Giải Toán bằng hình';
  document.querySelector('.eyebrow').textContent=`PHƯƠNG SAI · BÀI ${intro?1:2}  /  BƯỚC ${step+1} TRONG 9`;
  document.querySelector('h1').textContent=intro?'Ai ném bóng ổn định hơn?':'Đo độ phân tán bằng cách nào?';
  $('story').textContent=step===8?'Hãy thử cách đo vừa tìm được trên một bộ kết quả khác.':
    'An và Bình mỗi bạn ném 5 lượt, mỗi lượt 10 quả. Cả hai đều trúng trung bình 5 quả mỗi lượt.';
  document.querySelector('progress').value=step+1;
  $('heading').textContent=title;
  $('task').innerHTML='<p>'+question+'</p>';
  $('back').hidden=step===0;
  $('next').hidden=step!==7;
  $('next').textContent=next;
  $('continue')?.remove();
  feedback('');
  visual(animate);
  if(step===4&&absolute){
    $('task').innerHTML='<p>Một lượt thấp hơn 4 quả và một lượt cao hơn 4 quả đều cách mốc 4 quả. Đó là giá trị tuyệt đối của độ lệch.</p><p>Muốn những lượt xa mốc có ảnh hưởng mạnh hơn, ta có thể bình phương khoảng cách. Bấm “Dựng hình vuông” để xem vì sao.</p>';
    return;
  }
  if(options)choices(options,correct,why,hint);
}
function navigate(direction){
  if(step===8&&direction===1){location.reload();return}
  step+=direction;
  if(direction===1&&(step===2||step===4))turn=0;
  render(step===1&&direction===1);
  $('heading').focus({preventScroll:true});
  document.querySelector('main').scrollIntoView();
}
$('mode').onclick=()=>{absolute=!absolute;render();$('mode').focus()};
$('math').onclick=e=>{
  const target=e.target.closest('[data-part]');
  if(step===7&&target){part=Number(target.dataset.part);visual()}
};
$('back').onclick=()=>navigate(-1);
$('next').onclick=()=>navigate(1);
render();
