'use strict';
const $=id=>document.getElementById(id);
const problem=PROBLEMS.find(p=>p.id==='day-parabol');
$('title').textContent=problem.title;$('equation').textContent=problem.math;
const paths=[
 {name:'Viết lại thành bình phương cộng một số',kind:'Đúng · thấy ngay vì sao nhỏ nhất',why:'x² − 4x + 7 = (x − 2)² + 3. Bình phương không âm và bằng 0 tại x = 2. Vậy y nhỏ nhất là 3.',note:'Hình cho thấy parabol y = x² tịnh tiến sang phải 2 đơn vị và lên 3 đơn vị.',mode:'square'},
 {name:'Tính hoành độ đỉnh bằng −b/(2a)',kind:'Đúng · nhanh nếu đã nhớ công thức',why:'Với a = 1, b = −4, hoành độ đỉnh là 2. Thay x = 2 được y = 3. Vì a > 0, parabol mở lên nên đỉnh là điểm thấp nhất.',note:'Đường thẳng x = 2 là trục đối xứng. Hai điểm có cùng y sáng lên ở hai phía trục.',mode:'axis'},
 {name:'Lấy 7 vì đó là số hạng tự do',kind:'Nhầm tung độ gốc với giá trị nhỏ nhất',why:'7 chỉ là y khi x = 0. Tại x = 2, ta được y = 3 < 7, nên 7 không thể là giá trị nhỏ nhất.',note:'Hai chấm trên hình là (0; 7) và (2; 3). Hãy so sánh độ cao của chúng.',mode:'error'}
];
let step=0,selected=null,guess=null,neededReview=false;
const len=(x1,y1,x2,y2,attr='')=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" '+attr+'/>';
const tx=(x,y,s,attr='')=>'<text x="'+x+'" y="'+y+'" '+attr+'>'+s+'</text>';
const px=x=>161+x*33,py=y=>242-y*19;
function point(x,y,label,color){
 return '<circle class="point" cx="'+px(x)+'" cy="'+py(y)+'" r="5" fill="'+color+'"/>'+tx(px(x)+7,py(y)-8,label,'fill="'+color+'" font-size="13"');
}
function curve(f,color,attr=''){
 const coords=Array.from({length:101},(_,i)=>{const x=-4+i/10;return px(x)+','+py(f(x))});
 return '<polyline class="curve" points="'+coords.join(' ')+'" fill="none" stroke="'+color+'" stroke-width="3" '+attr+'/>';
}
function paint(){
 const mode=step===0?paths[selected]?.mode:step===1?'axis':null;
 const transfer=step===2,valid=transfer&&guess?.ok;
 let s='<defs><clipPath id="plane"><rect x="28" y="20" width="371" height="227"/></clipPath><marker id="end" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0 0L9 4L0 8Z" fill="#85f1ce"/></marker></defs><g clip-path="url(#plane)">';
 for(let i=-4;i<=7;i++)s+=len(px(i),20,px(i),247,'stroke="#354058"');
 for(let i=0;i<=12;i++)s+=len(28,py(i),399,py(i),'stroke="#354058"');
 s+=len(28,py(0),399,py(0),'stroke="#b8c5da"')+len(px(0),20,px(0),247,'stroke="#b8c5da"');
 if(!transfer)s+=curve(x=>(x-2)**2+3,'#ffc787');
 if(mode==='square')s+=curve(x=>x*x,'#7487b0','stroke-dasharray="5 5"')+len(px(0)+4,py(0)-4,px(2)-6,py(3)+5,'stroke="#85f1ce" stroke-width="2" marker-end="url(#end)"');
 if(mode==='axis')s+=len(px(2),21,px(2),py(0),'stroke="#85f1ce" stroke-dasharray="6 5"')+point(1,4,'(1; 4)','#a6d9ff')+point(3,4,'(3; 4)','#a6d9ff');
 if(mode==='error')s+=point(0,7,'(0; 7)','#ffb4a9');
 if(mode)s+=point(2,3,'(2; 3)','#85f1ce');
 if(valid)s+=curve(x=>(x+3)**2+2,'#ffc787')+point(-3,2,'(−3; 2)','#85f1ce');
 s+='</g>';
 for(let i=-3;i<=7;i++)s+=tx(px(i),262,i,'text-anchor="middle" fill="#cbd6e5" font-size="11"');
 for(let i=2;i<=10;i+=2)s+=tx(24,py(i)+4,i,'text-anchor="end" fill="#cbd6e5" font-size="11"');
 $('plot').innerHTML=s;$('plot').setAttribute('aria-label',valid?'Đỉnh của đồ thị mới tại (−3; 2)':transfer?'Đồ thị bài mới chưa hiện':mode?'Parabol với đỉnh tại (2; 3)':'Parabol chưa đánh dấu đỉnh');
 $('caption').textContent=transfer?(valid?'Đồ thị mới xác nhận đỉnh (−3; 2).':'Đồ thị xuất hiện sau khi em tự tìm đúng đỉnh.'):(step===0?paths[selected]?.note:null)||'Đường màu cam biểu diễn hàm số trong đề.';
}
function button(text,id){return '<button type="button" id="'+id+'">'+text+'</button>'}
function draw(focus=false){
 const p=paths[selected], c=$('controls');
 if(step===0){
   c.innerHTML='<p class="eyebrow">01 / 03 · TỰ CHỌN</p><h2 id="question" tabindex="-1">Bắt đầu thế nào để tìm giá trị nhỏ nhất?</h2><div class="choices">'+paths.map((o,i)=>'<button type="button" data-path="'+i+'" aria-pressed="'+(i===selected)+'">'+o.name+'</button>').join('')+'</div>'+
   (p?'<div class="feedback" aria-live="polite"><strong class="'+(selected===2?'bad':'good')+'">'+p.kind+'</strong><p>'+p.why+'</p></div><div class="lesson-actions">'+button('Thử phương án khác','retry')+(selected!==2?button('So sánh hai cách đúng','next'):'')+'</div>':'');
   c.querySelectorAll('[data-path]').forEach(b=>b.onclick=()=>{selected=Number(b.dataset.path);neededReview ||= selected===2;draw();c.querySelector('[aria-pressed="true"]').focus()});
 }else if(step===1){
   c.innerHTML='<p class="eyebrow">02 / 03 · SO SÁNH</p><h2 id="question" tabindex="-1">Chọn theo điều đề hỏi</h2><p><strong>Muốn giải thích vì sao có giá trị nhỏ nhất?</strong> Dạng bình phương cho thấy ngay phần không âm và khi nào nó bằng 0.</p><p><strong>Chỉ cần tọa độ đỉnh?</strong> Công thức đỉnh thường nhanh hơn khi hệ số không đẹp; vẫn phải nhìn dấu của a để biết đó là đáy hay đỉnh cao nhất.</p><div class="lesson-actions">'+button('← Quay lại thử cách khác','back')+button('Tự làm bài mới','next')+'</div>';
 }else{
   c.innerHTML='<p class="eyebrow">03 / 03 · TỰ KIỂM</p><h2 id="question" tabindex="-1">Tìm điểm thấp nhất của y = x² + 6x + 11</h2><p>Nhập tọa độ đỉnh trước khi xem hình.</p><form id="transfer"><div class="transfer-fields"><label>Hoành độ x<input required name="x" type="number" step="any"></label><label>Tung độ y<input required name="y" type="number" step="any"></label></div><button type="submit">Kiểm tra</button></form><p id="verdict" role="status"></p><div class="lesson-actions">'+button('← Quay lại so sánh','back')+'</div>';
   $('transfer').onsubmit=e=>{
      e.preventDefault();const f=new FormData(e.currentTarget),x=Number(f.get('x')),y=Number(f.get('y'));
      guess={ok:x===-3&&y===2};const v=$('verdict');
      v.className=guess.ok?'good':'bad';v.textContent=guess.ok?
      ('Đúng: (−3; 2). '+(neededReview?'Em vừa áp dụng được cách tìm đỉnh trên một bài khác.':'Thử nói vì sao 2 là nhỏ nhất, không chỉ là y tại x = −3.')):
      x!==-3?'Chưa đúng hoành độ đỉnh. Kiểm lại dấu khi tính hoành độ.':'Đúng hoành độ. Kiểm lại phép thay vào biểu thức để tìm tung độ.';
      paint();
   };
 }
 const bind=(id,f)=>{if($(id))$(id).onclick=f};
 bind('retry',()=>{selected=null;draw(true)});bind('next',()=>{step++;guess=null;draw(true)});bind('back',()=>{step--;guess=null;draw(true)});paint();if(focus)$('question').focus();
}
draw();
