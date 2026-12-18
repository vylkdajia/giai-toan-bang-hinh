const assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path'), vm=require('node:vm'), {pathToFileURL}=require('node:url');
const root=path.join(__dirname,'..');
const base=process.env.TEST_BASE_URL;
const entry=file=>base?new URL(file,base).href:pathToFileURL(path.join(root,file)).href;
const index=entry('index.html');
const model=vm.runInNewContext(fs.readFileSync(path.join(root,'assets/catalog.js'),'utf8')+'\n;({TOPICS,PROBLEMS,LESSON_FILES})');
assert.equal(new Set(model.TOPICS.map(x=>x.id)).size,model.TOPICS.length);
assert.equal(new Set(model.PROBLEMS.map(x=>x.id)).size,model.PROBLEMS.length);
const halfFile=fs.readFileSync(path.join(root,'lessons/half-plane.html'),'utf8');
const variants=vm.runInNewContext(halfFile.match(/const D=(\[[\s\S]*?\]);/)[1]);
assert.equal(model.PROBLEMS.filter(x=>x.lesson==='half-plane').length,variants.length);
for(const p of variants){
  const v=([x,y])=>p.a*x+p.b*y;
  for(const pair of [p.cheap,p.extra]){
    assert.notDeepEqual(pair[0],pair[1]);
    for(const pt of pair) assert.equal(v(pt),p.c);
  }
  assert.ok(p.p.some(point=>v(point)!==p.c));
  assert.ok(JSON.stringify(p.wrong[0])===JSON.stringify(p.wrong[1]) || p.wrong.some(pt=>v(pt)!==p.c));
}
for(const p of model.PROBLEMS){
  assert.match(p.id,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.ok(model.TOPICS.some(x=>x.id===p.topic));
  for(const key of ['title','math','summary','skill','level'])assert.ok(p[key]);
  assert.ok(fs.existsSync(path.join(root,model.LESSON_FILES[p.lesson])));
}
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BIN||undefined,headless:true,args:['--no-sandbox']});
 try{
  const page=await browser.newPage({viewport:{width:1366,height:900}}); const errors=[],external=[];
  page.on('pageerror',e=>{console.error(e);errors.push(e.message)});
  page.on('request',r=>{if(/^https?:/.test(r.url())&&(!base||new URL(r.url()).origin!==new URL(base).origin))external.push(r.url())});
  await page.goto(index);
  assert.equal(await page.locator('.card').count(),13);
  await page.locator('#query').fill('goc o');
  assert.equal(await page.locator('.card').count(),1);
  await page.locator('#topic').selectOption('ham-so');
  assert.equal(await page.locator('.card').count(),0);
  await page.getByRole('button',{name:'Xóa bộ lọc'}).click();
  await page.locator('#level').selectOption('Vận dụng');
  assert.equal(await page.locator('.card').count(),6);
  await page.getByRole('link',{name:/Khi gốc O/}).click();
  await page.getByRole('heading',{name:'Khi gốc O nằm trên biên',exact:true}).waitFor();
  await page.getByRole('button',{name:/Dựng biên từ/}).click();
  assert.equal(await page.locator('#next').count(),0);
  await page.getByRole('button',{name:'So sánh phương án'}).click();
  assert.equal(await page.locator('.compare li').count(),3);
  await page.getByRole('button',{name:'Thử phương án khác'}).click();
  await page.getByRole('button',{name:/Chọn hai điểm nhỏ/}).click();
  await page.getByRole('button',{name:'Sang bước tiếp'}).click();
  await page.getByRole('button',{name:'Thử P(0; 0)',exact:true}).click();
  assert.equal(await page.locator('#next').count(),0);
  await page.getByRole('button',{name:'Thử P(2; 0)',exact:true}).click();
  await page.locator('#next').click();
  await page.getByRole('button',{name:/Tô phía không chứa/}).click();
  assert.ok(await page.locator('polygon.shade').count());
  await page.getByRole('button',{name:/Tô phía chứa/}).click();
  await page.locator('#next').click();
  await page.getByRole('button',{name:/quay lại bước trước/i}).click();
  await page.getByRole('heading',{name:'Tô phía nào?'}).waitFor();
  await page.getByRole('link',{name:/Về thư viện/}).click();
  assert.equal(await page.locator('.card').count(),6);
  await page.getByRole('link',{name:/Tìm đáy của parabol/}).click();
  await page.getByRole('button',{name:/Lấy 7/}).click();
  assert.match(await page.locator('.feedback').innerText(),/Nhầm tung độ gốc/);
  await page.getByRole('button',{name:'Thử phương án khác'}).click();
  await page.getByRole('button',{name:/Viết lại thành/}).click();
  await page.locator('#next').click();
  await page.locator('#back').click();
  await page.getByRole('button',{name:/hoành độ đỉnh/}).click();
  await page.locator('#next').click();await page.locator('#next').click();
  const x=page.getByRole('spinbutton',{name:'Hoành độ x'}), y=page.getByRole('spinbutton',{name:'Tung độ y'});
  await x.fill('3');await y.fill('2');await page.getByRole('button',{name:'Kiểm tra',exact:true}).click();
  assert.match(await page.locator('#verdict').innerText(),/Chưa đúng hoành độ/);
  await x.fill('-3');await page.getByRole('button',{name:'Kiểm tra',exact:true}).click();
  assert.match(await page.locator('#verdict').innerText(),/Đúng: \(−3; 2\)/);
  assert.equal(await page.locator('#plot .point').count(),1);
  const opened=[];
  for(const p of model.PROBLEMS){
   await page.goto(entry(model.LESSON_FILES[p.lesson])+'?bai='+p.id);
   assert.match(await page.title(),new RegExp(p.title.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')));
   opened.push(page.url());
  }
  {
   await page.setViewportSize({width:390,height:844});
   const cases=[
    {id:'chon-nua-mat-phang',point:'Thử P(0; 0)',side:'Tô phía chứa',border:'Lấy đường biên',value:'3',yes:false,error:/nằm trên biên/},
    {id:'bien-net-dut',point:'Thử P(0; 0)',side:'Tô phía không chứa',border:'Không lấy đường biên',value:'4',yes:false,error:/4 > 5/},
    {id:'goc-o-nam-tren-bien',point:'Thử P(2; 0)',side:'Tô phía chứa',border:'Lấy đường biên',value:'0',yes:true,error:/nằm trên biên/}
   ];
   for(const c of cases){
    await page.goto(entry('lessons/half-plane.html')+'?bai='+c.id);
    for(const name of [/(Dùng hai giao điểm|Chọn hai điểm nhỏ)/,c.point,new RegExp('^'+c.side),new RegExp('^'+c.border)]){
     await page.getByRole('button',{name,exact:typeof name==='string'}).click();
     await page.locator('#next').click();
    }
    const form=page.locator('#transfer'), feedback=page.locator('#transfer-result');
    assert.equal(await feedback.innerText(),'');
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    const n=form.getByRole('spinbutton',{name:'Giá trị vế trái tại P'});
    const pick=yes=>form.getByRole('radio',{name:yes?'Có':'Không',exact:true}).check();
    const submit=()=>form.getByRole('button',{name:'Kiểm tra bài mới'}).click();
    await n.fill('99');await pick(!c.yes);await submit();
    assert.match(await feedback.innerText(),/Chưa đúng vế trái/);
    await n.fill(c.value);await submit();
    assert.match(await feedback.innerText(),c.error);
    await pick(c.yes);await submit();
    assert.match(await feedback.innerText(),/^Đúng:/);
   }
  }
  await page.setViewportSize({width:1366,height:900});
  await page.goto(index);
  await page.locator('#topic').selectOption('lap-lo-hong');
  await page.locator('#level').selectOption('');
  await page.locator('#query').fill('khi tu la tong');
  assert.equal(await page.locator('.card').count(),1);
  await page.getByRole('link',{name:/Khi tử là tổng/}).click();
  await page.getByRole('heading',{name:'Tử nào rút gọn ngay được?'}).waitFor();
  const btn=(name)=>page.getByRole('button',{name,exact:true});
  const out=page.getByRole('status');
  await btn('Cả A và B: thấy số 6 thì gạch').focus();
  await page.keyboard.press('Enter');
  assert.match(await out.innerText(),/6 chỉ nhân x/);
  assert.match(await page.locator('#visual').innerText(),/1\/2 ≠ 3/);
  assert.equal(await btn('Sang bước tiếp').count(),0);
  await btn('Chỉ A').click();
  assert.match(await out.innerText(),/giữ nguyên x \+ 3/);
  await btn('Sang bước tiếp').click();
  await btn('Chia cả hai hạng tử cho 6').click();
  assert.match(await page.locator('#visual').innerText(),/x \+ 1\/2/);
  await page.getByText('So sánh hai cách đúng', {exact:true}).click();
  assert.match(await page.locator('details').innerText(),/ít bước hơn/);
  await btn('Đặt 3 làm thừa số chung của tử').click();
  assert.match(await page.locator('#visual').innerText(),/2x \+ 1/);
  await btn('Chỉ chia 6x, giữ nguyên +3').click();
  assert.equal(await btn('Làm bài mới').count(),0);
  await btn('Chia cả hai hạng tử cho 6').click();
  await btn('Làm bài mới').click();
  assert.equal(await out.innerText(),'');
  assert.ok(!(await page.locator('main').innerText()).includes('3x − 2'));
  const a=page.getByRole('textbox',{name:'Hệ số a'});
  const b=page.getByRole('textbox',{name:'Hệ số b'});
  const submit=()=>btn('Kiểm tra bài mới').click();
  await submit();
  assert.match(await out.innerText(),/Nhập đủ/);
  await a.fill('3'); await b.fill('-10'); await submit();
  assert.match(await out.innerText(),/để nguyên −10/);
  await b.fill('2'); await submit();
  assert.match(await out.innerText(),/mất dấu âm/);
  await a.fill('1/0'); await b.fill('-2'); await submit();
  assert.match(await out.innerText(),/mẫu khác 0/);
  await a.fill('6/2'); await b.fill('−2,0'); await submit();
  assert.match(await out.innerText(),/^Đúng: 3x − 2/);
  for (const width of [320,390]) {
   await page.setViewportSize({width,height:844});
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  }
  await btn('Quay lại bước trước').click();
  await btn('Đặt 3 làm thừa số chung của tử').click();
  await btn('Làm bài mới').click();
  assert.equal(await b.inputValue(),'−2,0');
  await page.getByRole('link',{name:'← Về thư viện'}).click();
  assert.equal(await page.locator('.card').count(),1);
  await page.setViewportSize({width:390,height:844});
  await page.goto(index);
  assert.ok(await page.locator('.card').count()>0);
  for(const url of [index,...opened]){
   await page.goto(url);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),url+' has horizontal overflow');
  }
  if(process.env.SNAP){await page.goto(index);await page.screenshot({path:'/tmp/gtbh-mobile.png'});await page.setViewportSize({width:1366,height:900});await page.screenshot({path:'/tmp/gtbh-desktop.png'})}
  assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
  console.log('PASS: catalog, routes, filters, replay, visual feedback, independent checks for inequalities and algebra, stored filters, mobile width, no third-party requests.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
