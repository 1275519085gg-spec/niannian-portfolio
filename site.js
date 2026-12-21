function silk(canvas,foot=false,still=false){
 const c=canvas.getContext("2d"),{sin,cos,PI}=Math;let w,h,active=still,req=0,x=0,y=0,tx=0,ty=0,last=0,time=0;
 function size(){w=canvas.offsetWidth;h=canvas.offsetHeight;const px=Math.min(devicePixelRatio||1,1.8);canvas.width=w*px;canvas.height=h*px;c.setTransform(px,0,0,px,0,0);draw(time)}
 const gauss=u=>Math.exp(-u*u);
 function draw(t){
 c.clearRect(0,0,w,h);
 const mob=w<741&&!still,parts=mob?76:132,lines=mob?63:99,small=w<1100;
 const center=[],a=[],b=[],shift=[],sway=.042*sin(t*.55);
 for(let j=0;j<=parts;j++){
   const u=j/parts;
   let v=foot? .77-.45*u-.11*sin(7*u+t*.56):mob?.754+.196*sin(PI*u)-.075*u+.03*cos(8*u+t*.59):.80+.12*sin(PI*1.4*u-.12)+.048*sin(PI*3.55*u+.25)-.241*gauss((u-1.04)/.18);
   let m=foot?1:mob?.55:.46+.61*gauss((u-.85)/.35);
   v+=m*(.061*sin(7.1*u-t*.56)+.043*cos(12*u+t*.37)+.064*y*gauss((u-.5-x)/.24));
   if(!foot&&!mob)v+=.028*gauss((u-.27)/.26);
   center[j]=v*h;
   a[j]=h*m*(.048+.075*u+.024*cos(9*u+t*.45))*(mob?1.45:1)*cos(10.1*u+t*.54+.1*sin(t));
   b[j]=h*m*.064*sin(13*u-t*.43);
   shift[j]=h*m*.031*cos(14.9*u+t*.57);
 }
 const at=(j,f)=>{let u=j/parts,yy=center[j]+f*a[j]+(f*f-.33)*b[j]+Math.sin(f*3.6+t*.76)*shift[j];if(foot)return yy;let barrier=h*(mob?.756-.65*(u-.55)**2:still?.765-.81*(u-.5)**2:.57+.19*gauss((u-.22)/.32)-.28*gauss((u-1.07)/.18));return barrier+Math.log1p(Math.exp((yy-barrier)*39/h))*h/39};
 c.globalCompositeOperation="source-over";
 for(let n=0;n<=lines;n++){
  let f=2*n/lines-1;
  c.beginPath();for(let j=0;j<=parts;j++){const yy=at(j,f);if(!j)c.moveTo(0,yy);else c.lineTo(w*j/parts,yy)}
  c.lineWidth=(n%12===1?.98:.64)*(still?1.5:1);
  const o=.24+.33*(.5+.5*cos(f*8-t*.5))+.17*cos(f*14+t*.31);
  c.strokeStyle='rgba('+(n%17===0?'255,249,236,.82':(n%4===0?'235,51,35,':'182,10,16,')+Math.max(.08,o)*(.82-.39*Math.abs(f)))+')';c.stroke();
 }
 for(let k=0;k<98;k++){
  let u=(k*.618034+t*(.038+(k%17)*.002))%1, j=Math.floor(u*parts),d=u*parts-j,f=sin(k*78)*1.27;
  const yy=at(j,f)*(1-d)+at(j+1,f)*d+sin(k*26.4+t*.5)*h*(k%5? .018:.09);
  const xx=w*u; c.beginPath();c.arc(xx,yy,k%5==0?1.5:.82,0,PI*2);c.fillStyle=k%3?'rgba(200,19,25,.52)':'#fffcf7';c.fill()
 }
 }
 function tick(now){req=0;if(!active||document.hidden||document.body.classList.contains('stop')||document.querySelector('dialog[open]'))return;
 if(now-last>=32){time+=Math.min(65,now-last)*.001;last=now;x+=(tx-x)*.08;y+=(ty-y)*.08;draw(time)}
 req=requestAnimationFrame(tick)}
 function wake(){if(!req&&active)req=requestAnimationFrame(tick)}
 size();if(still)return;
 new ResizeObserver(size).observe(canvas);
 new IntersectionObserver(entries=>{active=entries[0].isIntersecting;wake()}).observe(canvas);
 window.addEventListener('pointermove',e=>{let r=canvas.getBoundingClientRect();tx=e.clientX/w-.5;ty=Math.min(.7,Math.max(-.7,(e.clientY-r.top)/h-.5))},{passive:true});
 document.addEventListener('visibilitychange',wake);window.addEventListener('wake',wake)
}

const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const body=document.body,dlg=$('dialog'),content=$('#content'),menu=$('.menu'),nav=$('nav'),motion=$('.motion'),cards=all('.card');
let paused=matchMedia('(prefers-reduced-motion:reduce)').matches;
body.classList.add('js');
function stop(on){
 paused=on;body.classList.toggle('stop',on);
 motion.title=on?'开启页面动效':'暂停页面动效';motion.setAttribute('aria-label',motion.title);
 if(on)all('.cover video').forEach(v=>{v.pause();v.classList.remove('on')});else window.dispatchEvent(new Event('wake'));
}
stop(paused);motion.onclick=()=>stop(!paused);
silk($('#silk'));silk($('#endSilk'),true);
function toggleNav(on){menu.setAttribute('aria-expanded',on);menu.setAttribute('aria-label',on?'关闭导航':'打开导航');nav.classList.toggle('on',on)}
menu.onclick=()=>toggleNav(!nav.classList.contains('on'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleNav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleNav(false)});
const links=all('nav a'),sections=links.map(l=>$(l.getAttribute('href'))),head=$('header'),progress=$('.progress'),visual=$('.visual');
function scroll(){
 let y=scrollY;head.classList.toggle('scrolled',y>36);
 progress.style.transform='scaleX('+Math.min(1,y/(document.documentElement.scrollHeight-innerHeight))+')';
 let index=-1;
 sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.36)index=i});
 links.forEach((a,i)=>a.classList.toggle('active',i===index));
 if(!paused&&y<innerHeight*1.4)visual.style.translate='0 '+y*.105+'px'
}
window.addEventListener('scroll',scroll,{passive:true});scroll();
function cycle(box,imgs,names,cls,render){
 let i=0;function show(n){i=(n+imgs.length)%imgs.length;imgs.forEach((im,k)=>{im.classList.toggle(cls,i===k);im.setAttribute('aria-hidden',i!==k)});render(i,names[i])}
 box.querySelectorAll('button').forEach(b=>b.onclick=()=>show(i+(b.classList.contains('prev')?-1:1)));show(0)
}
cycle($('.frames'),all('.visual .pic'),['讲师肖像','授课现场','插画形象'],'focus',(i,name)=>{$('.frameName span').textContent=name;$('.frameName b').textContent='0'+(i+1)});
cycle($('.caption'),all('.album img'),['在工作坊现场','落在海风里的休息日','球场边的摄影师'],'visible',(i,name)=>{$('.caption b').textContent=name;$('.caption em').textContent='0'+(i+1)});
const io=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(!e.isIntersecting)return;let el=e.target;el.classList.add('seen');io.unobserve(el);
 if(el.dataset.num&&!paused){const started=performance.now();function count(t){let q=Math.min(1,(t-started)/1200);el.textContent=Math.round((1-(1-q)**3)*el.dataset.num);if(q<1)requestAnimationFrame(count)}requestAnimationFrame(count)}
}),{rootMargin:'0px 0px 0px 0px',threshold:.035});
all('.reveal,[data-num]').forEach(el=>io.observe(el));
all('.filters button').forEach((btn,i)=>btn.onclick=()=>{
 all('.filters button').forEach(b=>b.setAttribute('aria-pressed',b===btn));$('.grid').classList.toggle('filtered',i!==0);
 let seq=0;cards.forEach(c=>{c.hidden=i!==0&&c.querySelector('small').textContent!==btn.textContent;if(!c.hidden){c.classList.add('seen');if(!paused)c.animate([{transform:'translateY(20px)',opacity:0},{transform:'none',opacity:1}],{duration:420,delay:seq++*55,easing:'ease-out',fill:'backwards'})}})
});
const tasks=[
 ['资料归档','为两天的课堂准备好材料','第一天放入生图练习、提示词示例。第二天放入小组任务、路演模板、评分表。','逐个检查链接，确认学员有权限打开。'],
 ['课前调研','找出一件值得做的事','示例问题「上周哪项工作反复做了三次以上？你从哪里拿资料，最后交出什么？」','检查问题能否指向具体任务，避免收集敏感原文。'],
 ['群内通知','把准备事项说清楚','示例文案「明天来之前，选一个你总在重复的工作，带上一份去掉姓名和客户信息的样本。我们一起做第一版。」','核对日期和对象，确认后才发送。'],
 ['预热海报','给第一张海报留一个悬念','画面是一张桌子，左边堆满相同的表格，右边只剩一个按钮。主标题「明天，你想省掉哪一步？」','检查文字是否清晰，手机上能否一眼看懂。'],
 ['作业配置','让每一件作品都找得到','按个人兴趣、个人工作、团队作品分开收集。每份提交包括名称、问题、使用说明和作品文件。','用测试身份提交一次，检查文件能否下载。']
];
const steps=all('.steps button'),run=$('#run');let job=0;
function inspect(i){
 steps.forEach((s,k)=>{s.classList.toggle('selected',k===i);s.setAttribute('aria-pressed',i===k)});
 const [tag,title,desc,check]=tasks[i];
 $('#deliver').innerHTML='<div><span class="mono">0'+(i+1)+' &nbsp; / &nbsp; '+tag+'</span><h3>'+title+'</h3><p>'+desc+'</p><p class="check">我来把关 · '+check+'</p></div>';
}
steps.forEach((s,i)=>s.onclick=()=>inspect(i));inspect(0);
function playTask(){
 clearTimeout(job);steps.forEach(s=>s.classList.remove('ready','running'));
 $('.desk').scrollIntoView({block:'center',behavior:paused?'instant':'smooth'});
 let n=0;function step(){
  if(n>0){steps[n-1].classList.remove('running');steps[n-1].classList.add('ready')}
  $('#done').textContent='0'+n;$('.track span').style.width=n*20+'%';
  if(n===5){$('#status').textContent='五份草稿，等我检查';run.firstChild.textContent='再看一次分工';return}
  $('#status').textContent=tasks[n][0]+'中';steps[n].classList.add('running');inspect(n++);job=setTimeout(step,1700)
 }step()
}
run.onclick=playTask;
const media={koi:'assets/movie4.mp4',whale:'assets/movie3.mp4',reel:'assets/reel.mp4'};
const games={mochi:'assets/mochi.html',timer:'assets/timer.html',gift:'assets/gift.html'};
const titles={reel:'念念 · 作品短片',mochi:'团子乐队',timer:'台上的三分钟',gift:'把掌声装进礼盒',whale:'日落之前',koi:'魔幻广东 · 夜游',studio:'两个人的摄影棚',talk:'从一句话到一张图',gallery:'企业黑客松作品展厅'};
const notes={
 reel:['20 秒，五个作品','从广东的夜色到海边的落日，中间是可以演奏的乐队、路演的倒计时，以及工作坊最后的那只礼盒。配乐选自《团子乐队》。'],
 mochi:['我想让第一次玩的人也能跟上节拍','点播放，让乐队先合奏起来。再把一个声部关掉，用手点小动物，把这个声部补回去。你也可以换歌、调速度、录四小节，下载自己的合奏。','这段互动里，画面、节拍和触摸反馈都是一件事。按下去的那一刻，声音和角色动作得一起回应你。'],
 koi:['如果骑楼之间游过一条金鱼','我把广东的街巷想象成一座巨大的水族箱。镜头贴着水面追过去，先见到金色的反光，才看清跃出水面的鱼。','我用 3D 场景给这段奇遇找一个可信的尺度。街灯、窗格和月亮留在画面里，观众才知道，这条鱼到底有多大。'],
 whale:['主角在第七秒才出场','先让观众的目光跟着排球来回走，等这个节奏变得熟悉，再让蓝鲸打破它。','这是一个用 Web 3D 制作的 15 秒短片。海浪退去，镜头没有急着切走。最后飘回来的那个小家伙，是我给这场意外留的笑点。'],
 gift:['让颁奖多一点期待','点击蝴蝶结，礼盒打开，奖品先出现，随后飞向对应的获奖卡片。现场需要快进时，可以直接看排名，也可以从头重播。','本页使用虚构队名和示例分数，部分奖品换成了我的影像明信片。横屏看效果更好。'],
 timer:['让最后一排的人也看得清','路演时，讲台上的人需要看清还剩多久，主持人需要一键暂停和重置。我把主要空间留给时间，把设置收进角落。','点齿轮可以修改时长、预览结束动效和试听提醒。时间到时，人声和铃声只播放一遍。'],
 studio:['先在照片上搭一次景','我和室友先租下房间，拍下空屋的样子，在照片上画家具和布景的位置。哪里放椅子，灯从哪边进，人站在哪里，先画出来再搬。','从买材料到搭景试光，花了一个月。我们同时做宣传、接待、化妆、拍摄和修图。第三个月，工作室营业收入超过 10 万元。','这次创业留下的习惯一直跟着我。遇到一个很大的想法，我会先把它画成别人能看懂、能讨论的第一版。'],
 talk:['把「好看」拆成可以试的选择','在 AI 生图课上，我会先问三个问题。谁会看到这张图？在哪儿看到？看完以后，希望他做什么？','比如做一张开课海报。第一轮只描述主体，第二轮给标题留出位置，第三轮再改光线。每次只动一个条件，大家就能看出是哪一句话改变了结果。','最后把提示词换成自己的业务场景。能独立说清楚为什么这样改，才算真正掌握。'],
 gallery:['让下一场学员找到和自己有关的灵感','企业黑客松结束后，我把五家企业的学员提交按用途整理，为每一份作品配上分类和说明。作品由学员创作，我做的是展厅、整理和逐项核对。','从 224 条原始提交中排除 5 条老师或测试记录，得到 219 条学员记录。其中 10 项存在原始材料异常，已单独标记。这里展示的是提交数量，不代表每一件原作都通过了功能验收。']
};
const extra={
 studio:'<div class="triptych"><img src="assets/sketch.webp" alt="在照片上规划布景"><img src="assets/light.webp" alt="搭景过程"><img src="assets/studio.webp" alt="布置好的摄影棚"></div>',
 talk:'<img class="wide" src="assets/talk.webp" alt="念念讲授提示词工程">',
 gallery:'<div class="stats"><p><b>219</b> 项学员提交 · 5 家企业</p><div>个人兴趣<i style="width:100%"></i>97</div><div>个人工作<i style="width:93.81%"></i>91</div><div>团队作品<i style="width:31.96%"></i>31</div></div>'
};
cards.filter(c=>media[c.dataset.id]).forEach(c=>{
 let v;
 c.addEventListener('pointerenter',e=>{if(paused||e.pointerType==='touch'||dlg.open)return;
 if(!v){v=document.createElement('video');v.loop=v.muted=v.playsInline=true;v.setAttribute('aria-hidden','true');v.src=media[c.dataset.id];c.querySelector('.cover').append(v)}
 v.play().then(()=>{if(!v.paused)v.classList.add('on')}).catch(()=>{})});
 c.onpointerleave=()=>{if(v){v.pause();v.classList.remove('on')}}
});
function openBox(title,kind,markup){
 all('.cover video').forEach(v=>{v.pause();v.classList.remove('on')});
 dlg.className=kind;$('#modalTitle').textContent=title;content.innerHTML=markup;
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;$('#quit').focus({preventScroll:true});
}
function project(id){
 let el,kind='story',title=titles[id];
 if(media[id]){kind='watch';el='<video playsinline controls autoplay src="'+media[id]+'"></video>'}
 else if(games[id]){kind='play '+id;el='<iframe title="'+title+'" sandbox="allow-scripts allow-downloads" allow="fullscreen;autoplay" allowfullscreen src="'+games[id]+'"></iframe>'}
 else el=extra[id];
 const [lead,...body]=notes[id],list=cards.filter(c=>!c.hidden).map(c=>c.dataset.id),i=list.indexOf(id),next=list[(i+1)%list.length];
 const bar='<div class="artCaption"><small>'+(i<0?'SHOWREEL':('0'+(i+1)+' / 0'+list.length))+'</small>'+(list.length>1||i<0?'<button id="more">下一件 · '+titles[next]+' <svg><use href="#arr"/></svg></button>':'<button id="allWorks">查看全部作品 ↗</button>')+'</div>';
 openBox(title,kind,el+'<div class="text"><h4>'+lead+'</h4>'+body.map(t=>'<p>'+t+'</p>').join('')+'</div>'+bar);
 if($('#more'))$('#more').onclick=()=>project(next);
 if($('#allWorks'))$('#allWorks').onclick=()=>{dlg.close();$('.filters button').click()}
}
all('[data-id]').forEach(c=>c.onclick=()=>project(c.dataset.id));
$('#quit').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg){let r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)dlg.close()}};
dlg.addEventListener('close',()=>{content.replaceChildren();clearTimeout(timer);window.dispatchEvent(new Event('wake'))});
const cardURL='assets/card.jpg',web=/^https?:$/.test(location.protocol)&&!['localhost','127.0.0.1','0.0.0.0'].includes(location.hostname);
const intro='我是念念（肖菲），AI 工作坊导师、创意开发者、摄影师。我和室友开过摄影工作室，也做网站、动画和可以合奏的团子乐队。现在，我带企业团队把工作难题做成 AI 工具。';
let timer;
function msg(s){clearTimeout(timer);const tip=$('#message');tip.textContent=s;timer=setTimeout(()=>tip.textContent='',3200)}
async function copyText(t){
 try{await navigator.clipboard.writeText(t);msg('已复制，可以粘贴分享了')}catch(e){
 let el=$('.manual')||document.createElement('textarea');el.className='manual';el.readOnly=true;el.value=t;content.append(el);el.focus();el.select();
 if(document.execCommand('copy')){el.remove();msg('已复制，可以粘贴分享了')}else msg('请长按下方文字复制')
 }}
function shareBox(){
 openBox('分享念念的名片','business','<img class="bizcard" alt="念念的图片名片，可长按保存" src="'+cardURL+'"><div class="btns"><a class="pill dark" href="'+cardURL+'" download="念念的个人名片.jpg"><svg><use href="#save"/></svg>保存名片</a><button class="pill" id="send"><svg><use href="#share"/></svg><span>分享名片</span></button></div><button class="copy">复制个人简介</button><p id="message" role="status" style="font-size:13px;text-align:center;margin-top:10px;color:#39617b"></p>');
 const send=$('#send'),url=location.href.split('#')[0];
 $('.copy').onclick=()=>copyText(intro);
 if(web){send.querySelector('span').textContent=navigator.share?'分享网页':'复制网址';send.onclick=async()=>{if(navigator.share)try{await navigator.share({title:document.title,url});return}catch(e){if(e.name==='AbortError')return}copyText(url)}}
 else{
 let file;
 if(navigator.canShare&&cardURL.startsWith('data:')){try{const [_,b64]=cardURL.split(',');file=new File([Uint8Array.from(atob(b64),x=>x.charCodeAt(0))],'念念的个人名片.jpg',{type:'image/jpeg'});if(!navigator.canShare({files:[file]}))file=null}catch{file=null}}
 if(!file){send.remove();msg('也可以把本页 HTML 文件和名片一起转发。')}
 else send.onclick=async()=>{try{await navigator.share({files:[file],title:'念念的个人名片'})}catch(e){if(e.name!=='AbortError')msg('可点击「保存名片」，从相册或文件中转发。')}};
 }
}
all('[data-share]').forEach(b=>b.onclick=shareBox);
