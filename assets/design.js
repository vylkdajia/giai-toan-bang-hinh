const $=id=>document.getElementById(id);
const names=['Đội A','Đội B','B sau khi sửa'];
const colors=['#85f1ce','#8cbaff','#ffc787'];
const scores=[Array(5).fill(''),Array(5).fill(''),[]];
const notes=['','',''];
const fmt=n=>n.toLocaleString('vi-VN',{maximumFractionDigits:2});
let step=0,verified=false;
const valid=s=>/^(?:[0-9]|10)$/.test(s.trim());
function stats(row){
  const values=row.filter(valid).map(Number);
  const total=values.reduce((a,b)=>a+b,0);
  const area=values.reduce((s,v)=>s+(v-5)**2,0);
  return {values,total,area};
}
// Order does not affect either sum. Enumerate each possible multiset only once.
function reachable(min=0,left=5,total=25,area=0,result=new Set()){
  if(left===0){
    if(total===0)result.add(area);
    return result;
  }
  for(let v=min;v<=10&&v*left<=total;v++)
    reachable(v,left-1,total-v,area+(v-5)**2,result);
  return result;
}
const possible=reachable();
const visible=()=>step===0?[0,1]:step===1?[1,2]:[0,1,2];
function draw(){
  const rows=visible();
  $('plot').setAttribute('viewBox',`0 0 360 ${rows.length*110+25}`);
  const descriptions=[];
  let svg='';
  rows.forEach((id,index)=>{
    const {values,total,area}=stats(scores[id]);
    const complete=values.length===5;
    const summary=complete?`Tổng ${total} · Trung bình ${fmt(total/5)}`:`Đã nhập ${values.length} trong 5 lượt`;
    $('out'+id).textContent=summary;
    descriptions.push(names[id]+' '+values.join(', ')+'. '+summary);
    const y=index*110+104;
    const color=colors[id];
    svg+=`<text class="team" x="12" y="${y-84}" style="fill:${color}">${names[id]}</text>
      <path d="M30 ${y}h300" stroke="#72839a"/>
      <path d="M180 ${y-96}v96" stroke="#ffc787" stroke-dasharray="4 3"/>`;
    values.forEach((v,i)=>{
      const stack=values.slice(0,i).filter(n=>n===v).length;
      svg+=`<circle cx="${30+30*v}" cy="${y-10-stack*18}" r="7" fill="${color}"/>`;
    });
    if(complete&&total===25&&step!==2)
      svg+=`<text x="285" y="${y-84}" class="small">${area} ô</text>`;
  });
  for(let i=0;i<=10;i++)svg+=`<text x="${30+30*i}" y="${rows.length*110+13}" class="${i===5?'mean':'small'}">${i}</text>`;
  $('plot').innerHTML=svg;
  $('plot').setAttribute('aria-label',descriptions.join('. '));
}
function resetCheck(){
  verified=false;
  $('review').hidden=true;
  $('feedback').textContent='';
  $('math').replaceChildren();
  $('next').textContent='Kiểm tra';
  $('next').hidden=false;
}
function inputs(){
  $('scores').innerHTML=visible().map(id=>{
    const editable=step===0||step===1&&id===2;
    return `<fieldset><legend style="color:${colors[id]}">${names[id]}</legend><div class="entries">${scores[id].map((_,i)=>
      `<label>Lượt ${i+1}<input inputmode="numeric" data-team="${id}" data-index="${i}" ${editable?'':'readonly'}></label>`).join('')}</div><output id="out${id}"></output></fieldset>`;
  }).join('');
  $('scores').querySelectorAll('input').forEach(input=>{
    const {team,index}=input.dataset;
    input.value=scores[team][index];
    input.oninput=()=>{
      scores[team][index]=input.value;
      input.setAttribute('aria-invalid',Boolean(input.value)&&!valid(input.value));
      if(team==='1')scores[2]=[];
      notes.fill('');
      resetCheck();draw();
    };
  });
}
function render(){
  resetCheck();
  document.querySelector('progress').value=step+1;
  $('heading').textContent=['Đội nào ổn định hơn?','Thay đổi đội B','Giải thích bằng kết quả của em'][step];
  $('back').hidden=step===0;
  $('caption').textContent='Mỗi chấm là một lượt. Vạch vàng là mốc 5. '+(step===2?'Đọc lại ba bảng để kiểm chứng.':'Khi trung bình đạt 5, hình cho biết tổng số ô của năm hình vuông.');
  $('task').innerHTML=[
    '<p>Điền số nguyên từ 0 đến 10. Cả hai đội cần trung bình 5 quả mỗi lượt. Hãy làm cho đội A ổn định hơn đội B.</p><details><summary>Gợi ý khi cần</summary>Trung bình 5 sau năm lượt đòi hỏi tổng 25. Thử đưa các kết quả của A gần 5 hơn của B.</details>',
    '<p>Giữ nguyên bảng B ban đầu để so sánh. Sửa hàng bên dưới sao cho trung bình vẫn bằng 5 và phương sai gấp bốn lần ban đầu.</p><details><summary>Gợi ý khi cần</summary>Hai bảng đều có năm lượt. Thử thay đổi khoảng cách đến 5 để tổng diện tích gấp bốn. Nếu một điểm vượt giới hạn, em có thể phân bố lại các khoảng cách hoặc quay lại chọn bảng khác.</details>',
    '<p>Tự tính phương sai của hai bảng B. Có thể dùng dấu phẩy thập phân.</p><label>B ban đầu<input inputmode="decimal"></label><label>B sau khi sửa<input inputmode="decimal"></label><p>Em đã thay đổi những lượt nào? Vì sao trung bình vẫn là 5 và phương sai tăng gấp bốn?</p><textarea aria-label="Lời giải thích" rows="4"></textarea><p>Trang kiểm tra các con số. Em tự đối chiếu phần giải thích.</p>'
  ][step];
  $('task').querySelectorAll('input,textarea').forEach((field,i)=>{
    field.value=notes[i];
    field.oninput=()=>{notes[i]=field.value;resetCheck()};
  });
  inputs();draw();
}
function error(text,field){
  $('feedback').textContent=text;
  $('feedback').className='bad';
  if(field)field.focus();
}
function verify(){
  for(const id of visible()){
    const i=scores[id].findIndex(v=>!valid(v));
    if(i>=0)return error(`${names[id]}, lượt ${i+1} cần một số nguyên từ 0 đến 10.`,$('scores').querySelector(`[data-team="${id}"][data-index="${i}"]`));
    const {total}=stats(scores[id]);
    if(total!==25)return error(`${names[id]} có tổng ${total}. Hãy ${total<25?'tăng':'giảm'} tổng ${Math.abs(25-total)} quả để đạt trung bình 5.`);
  }
  const [a,b,c]=scores.map(row=>stats(row).area);
  if(step===0){
    if(a>=b)return error(a===b?'Hai tổng diện tích bằng nhau. Để A ổn định hơn, tổng của A cần nhỏ hơn.':'A đang phân tán hơn B. Thử đưa các điểm của A gần 5 hơn.');
    if(!possible.has(4*b))return error('Hai đội đã đạt yêu cầu đầu tiên. Nhưng với 5 điểm nguyên từ 0 đến 10 và tổng 25, không thể tạo '+4*b+' ô cho bước sau. Thu hẹp đội B và chỉnh A nếu cần.');
    $('feedback').textContent=`Cùng chia cho 5 lượt, ${a} ô của A cho phương sai nhỏ hơn ${b} ô của B. Em đã đạt yêu cầu đầu tiên.`;
    $('next').textContent='Sửa bảng B →';
  }else if(step===1){
    if(c!==4*b)return error(`Trung bình đã đúng. So với ${b} ô ban đầu, ${c} ô vẫn ${c<4*b?'ít hơn':'nhiều hơn'} mức gấp bốn.`);
    $('feedback').textContent='Cả hai bảng đều đạt trung bình 5. Tổng diện tích mới đúng gấp bốn. Bây giờ hãy tự kiểm chứng bằng phép tính.';
    $('next').textContent='Giải thích →';
  }else{
    for(const [i,total] of [b,c].entries()){
      const raw=notes[i].trim().replace(',','.');
      if(!/^\d+(?:\.\d+)?$/.test(raw)||Number(raw)!==total/5)
        return error('Kiểm tra lại B '+(i?'sau khi sửa':'ban đầu')+'. Cộng năm bình phương độ lệch rồi chia cho 5.',$('task').querySelectorAll('input')[i]);
    }
    if(!notes[2].trim())return error('Hãy ghi lại cách em giữ trung bình và làm thay đổi phương sai.',$('task').querySelector('textarea'));
    $('math').innerHTML=[1,2].map(id=>{
      const areas=scores[id].map(v=>num((Number(v)-5)**2));
      return names[id]+math(variance+frac(areas.join(plus),num(5))+eq+num(fmt(stats(scores[id]).area/5)));
    }).join('');
    $('feedback').textContent='Hai kết quả tính phương sai đều đúng.';
    $('reason').textContent=`Mỗi bảng có tổng 25 sau 5 lượt, nên trung bình cùng bằng 5. Tổng bình phương độ lệch từ ${b} lên ${c}, gấp bốn lần. Số lượt giữ nguyên nên phương sai cũng gấp bốn.`;
    $('review').hidden=false;
    $('next').hidden=true;
  }
  $('feedback').className='good';
  verified=true;
}
function go(direction){
  step+=direction;
  if(step===1&&!scores[2].length)scores[2]=scores[1].slice();
  render();
  $('heading').focus({preventScroll:true});
  document.querySelector('main').scrollIntoView();
}
$('challenge').onsubmit=e=>{e.preventDefault();if(verified&&step<2)go(1);else verify()};
$('back').onclick=()=>go(-1);
render();
