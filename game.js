const $=id=>document.getElementById(id)
const svg=(body,cls='')=>'<svg class="'+cls+'" viewBox="0 0 100 100" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>'
const icon=d=>svg('<path d="'+d+'" fill="none" stroke="currentColor" stroke-width="10"/>')
const star=svg('<path fill="#ffda20" stroke="#ef9309" stroke-width="6" d="M44 10Q50 0 56 10L68 32L92 36Q100 39 93 48L76 65L80 88Q80 97 70 92L50 81L27 93Q19 96 20 87L24 64L6 47Q0 38 10 36L34 32Z"/><path fill="none" stroke="#fff9a5" stroke-width="6" d="M17 43L39 39L50 19"/><path stroke="#925010" stroke-width="6" d="M38 51v5M62 51v5"/><path fill="none" stroke="#925010" stroke-width="4" d="M45 61q5 6 10 0"/>','star')
const rock=svg('<ellipse cx="50" cy="83" rx="45" ry="10" fill="#72b949"/><path fill="#8397b3" stroke="#536c88" stroke-width="5" d="M7 68L24 30L51 18L76 28L94 69L84 83H19Z"/><path fill="#bacadd" d="M12 65L26 32L51 21L73 30L56 46L33 46Z"/><path fill="#677e9b" d="M47 80L68 67L76 36L91 68L82 80Z"/><path fill="#7cce43" stroke="#52973b" stroke-width="4" d="M19 40Q17 27 30 24Q39 6 53 15Q72 8 80 28Q82 44 64 37Q56 53 46 39Q37 34 33 44Q25 51 19 40Z"/>')
const flag=svg('<ellipse cx="47" cy="86" rx="34" ry="9" fill="#77b342"/><path stroke="#764329" stroke-width="9" d="M28 11V84"/><path fill="#ff565f" stroke="#cd3549" stroke-width="4" d="M32 17Q46 6 65 16T95 17L84 35L95 53Q79 61 63 53T32 56Z"/><circle fill="#ffd347" stroke="#bb7227" stroke-width="3" cx="28" cy="10" r="7"/><path stroke="white" stroke-width="6" fill="none" d="M46 33L54 40L69 27"/>')
const grass=svg('<path fill="#6ec33b" d="M50 76Q13 76 5 37Q28 33 43 58Q29 16 51 13Q70 11 61 57Q78 26 98 37Q88 76 50 76"/>','grass')
const arrow=d=>svg('<path transform="rotate('+({L:-90,U:0,D:180,R:90})[d]+' 50 50)" fill="white" stroke="white" stroke-width="10" d="M50 9L91 51H64V90H36V51H9Z"/>')
const play=svg('<path fill="white" d="M18 15Q18 1 32 9L89 42Q101 50 89 58L32 91Q18 99 18 85Z"/>')
const names={L:'ซ้าย',R:'ขวา',U:'ขึ้น',D:'ลง'}
const worlds=['เกาะก้าวแรก','ป่าชวนคิด','อ่าวคำสั่งซ้ำ']
let index=0,l,code=[],done=[],busy=false,token=0,sound=true,ctx
try{const data=JSON.parse(localStorage.kaju);index=data.index;done=data.done;sound=data.sound}catch{}
function save(){try{localStorage.kaju=JSON.stringify({index,done,sound})}catch{}}
const music=new Audio()
music.loop=true
music.volume=0.28
music.preload='auto'
let audioUnlocked=false
let appPaused=false
function setAppPaused(paused){appPaused=paused;syncMusic()}
let musicTrack=''
function syncMusic(){
 const track=index>=12?'kaju_gameplay_loop_alt_cove.ogg':'kaju_gameplay_loop.ogg'
 if(track!==musicTrack){music.pause();music.src=track;musicTrack=track}
 if(sound&&audioUnlocked&&!document.hidden&&!appPaused)music.play().catch(()=>{})
 else music.pause()
}
document.addEventListener('pointerdown',()=>{audioUnlocked=true;syncMusic()},{capture:true})
document.addEventListener('keydown',()=>{audioUnlocked=true;syncMusic()},{capture:true})
document.addEventListener('visibilitychange',syncMusic)
function tone(hz){
 if(!sound)return
 try{
 ctx??=new AudioContext()
 ctx.resume()
 const o=ctx.createOscillator(),g=ctx.createGain()
 o.frequency.value=hz;o.connect(g);g.connect(ctx.destination)
 g.gain.value=.08;g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.26)
 o.start();o.stop(ctx.currentTime+.27)
 }catch{}
}
function soundIcon(){
 $('sound').innerHTML=icon('M10 39H28L52 18V82L28 61H10Z'+(sound?'M68 34Q80 50 68 66M81 21Q102 50 81 79':'M68 38L91 62M68 62L91 38'))
 $('sound').setAttribute('aria-pressed',sound)
}
$('sound').onclick=()=>{sound=!sound;soundIcon();save();syncMusic();tone(600)}
soundIcon()
$('program').innerHTML=icon('M32 22L7 50L32 78M68 22L93 50L68 78M58 12L42 88')+'ชุดคำสั่ง'
$('undo').innerHTML=icon('M35 17L9 43L35 68M10 43H64Q92 43 89 66Q86 83 66 83')+'ย้อนกลับ'
$('clear').innerHTML=icon('M12 24H88M37 22V11H63V22M22 36L28 89H72L78 36M43 42V73M57 42V73')+'ล้างทั้งหมด'
for(const d of 'LUDR'){
 const b=document.createElement('button')
 b.className=d;b.innerHTML=arrow(d);b.ariaLabel=names[d];b.setAttribute('aria-label',names[d])
 b.onclick=()=>add(d);$('dirs').append(b)
}
function position(p){
 const h=$('hero')
 h.style.left=(p%l.w)*100/l.w+'%';h.style.top=(Math.floor(p/l.w)-.08)*100/l.h+'%'
}
function reset(){
 token++;busy=false
 const b=$('board')
 b.style.gridTemplateColumns='repeat('+l.w+',1fr)'
 b.style.filter=['','hue-rotate(22deg)','hue-rotate(-25deg)'][Math.floor(index/6)]
 b.innerHTML=Array.from({length:l.w*l.h},(_,p)=>'<div class="cell">'+(l.rocks.includes(p)?rock:p===l.end?flag:l.stars.includes(p)?star:p%3===0?grass:'')+'</div>').join('')+'<div id="hero" style="width:'+100/l.w+'%;height:'+108/l.h+'%"><img alt="คาจู" src="HERO"></div>'
 position(l.start)
 $('msg').innerHTML='เก็บดาว '+star+' ให้ครบ แล้วไปที่ธง '+flag
 render()
}
function render(active=-1,bad=-1){
 $('count').textContent=code.length+' / '+l.limit
 $('queue').innerHTML=Array.from({length:l.limit},(_,i)=>{
 const d=code[i],loop=typeof d==='number'
 return '<div class="slot '+(d?'full '+(loop?'loop':d):'')+(i===active?' active':'')+(i===bad?' bad':'')+'">'+(d?loop?'↻ '+d:arrow(d):i+1)+'</div>'
 }).join('')
 $('run').innerHTML=busy?'■ หยุด':play+'เริ่มเดิน'
 $('undo').disabled=$('clear').disabled=!code.length||busy
 $('hint').disabled=busy
 for(const b of $('dirs').children)b.disabled=busy||code.length>=l.limit
 for(const b of $('loops').children)b.disabled=busy||code.length>=l.limit||expand(code).length<+b.value
}
function start(i){
 index=i;l=level(i);code=[];save();syncMusic()
 $('overlay').hidden=true
 $('choose').innerHTML=icon('M12 12H40V40H12ZM60 12H88V40H60ZM12 60H40V88H12ZM60 60H88V88H60Z')+' ด่าน '+(i+1)+' ▾'
 $('loops').innerHTML=''
 if(i>=12)for(let n=1;n<=4;n++){
 const b=document.createElement('button');b.className='loop';b.textContent='↻ '+n;b.value=n;b.onclick=()=>add(n);$('loops').append(b)
 }
 if(i>=9&&i<12){
 code=[...l.path]
 code[code.length-2]=({L:'R',R:'L',U:'D',D:'U'})[code[code.length-2]]
 }
 reset()
 if(i>=9&&i<12)$('msg').textContent='มีลูกศรผิด 1 ตัว ลองหาให้เจอ!'
 if((i===9||i===12)&&!done.includes(i))help()
}
$('queue').onclick=e=>{
 const slot=e.target.closest('.full')
 if(!slot||busy||index<9||index>=12)return
 const i=[...$('queue').children].indexOf(slot)
 code[i]=({L:'U',U:'R',R:'D',D:'L'})[code[i]]
 tone(620);reset()
}
function add(d){
 if(busy||code.length>=l.limit)return
 code.push(d);tone(340+code.length*32);reset()
 if(code.length===l.limit)$('msg').textContent='เต็มแล้ว ลองกดเริ่มเดิน'
}
$('undo').onclick=()=>{code.pop();reset()}
$('clear').onclick=()=>{code=[];reset()}
$('hint').onclick=()=>{
 reset()
 const steps=expand(code)
 let k=0
 while(k<steps.length&&steps[k].dir===l.path[k])k++
 const repeatHints=[{2:2},{4:4},{2:2,4:4},{3:3},{3:3},{3:3}]
 const repeat=index>=12&&repeatHints[index-12][k]
 $('msg').textContent=k===l.path.length?'ลองกดเริ่มเดินได้เลย':k<steps.length?'ลองแก้คำสั่งที่ '+(steps[k].i+1)+' ตามทางตัวอย่าง':repeat?'กด ↻ '+repeat+' เพื่อซ้ำ '+repeat+' ก้าวล่าสุด':'ก้าวที่ '+(k+1)+' ไปทาง'+names[l.path[k]]
 if(k<l.path.length&&code.length===l.limit&&k===steps.length)$('msg').textContent='ลองล้างแล้วใช้คำใบ้ทีละก้าว'
 if(k===l.path.length&&k<steps.length){$('msg').textContent='ลองย้อนกลับเพื่อตัดก้าวที่เกินมา';return}
 if(k<steps.length){
 render(-1,steps[k].i)
 if(index>=9&&index<12)$('msg').textContent='แตะช่องสีแดงให้ชี้'+(names[l.path[k]]||'ใหม่')
 }
}
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))
$('run').onclick=async()=>{
 if(busy)return reset()
 if(!code.length){$('msg').textContent='แตะลูกศรเพื่อเพิ่มคำสั่งก่อนนะ';return}
 reset();busy=true;render()
 const id=token,{frames,error,win}=simulate(l,code)
 let stars=l.stars.length
 for(const f of frames){
 if(id!==token)return
 position(f.p);render(f.i);tone(360)
 await wait(390)
 if(id!==token)return
 if(f.stars.length<stars){
 stars--;$('board').children[f.p].innerHTML='';tone(910)
 }
 }
 busy=false;render(-1,error)
 if(win){
 if(!done.includes(index))done.push(index)
 save();tone(1200)
 popup('<img src="HERO"><h2>เก่งมาก คาจูถึงธงแล้ว!</h2><p>ผ่านแล้ว '+done.length+' จาก 18 ด่าน</p><button class="go" id="next">'+(index===17?'เลือกด่าน':'ด่านต่อไป')+'</button>')
 $('next').onclick=()=>index===17?choose():start(index+1)
 }else{
 tone(190)
 $('msg').textContent=error!==undefined?'ก้าวนี้ติด ลองแก้ช่องสีแดง':stars?'ยังเหลือดาวอีก '+stars+' ดวง':'อีกนิดเดียว เดินต่อไปที่ธง'
 }
}
function popup(html){
 $('dialog').innerHTML='<div class="row" style="justify-content:flex-end"><button class="icon" id="close" aria-label="ปิด">✕</button></div>'+html
 $('overlay').hidden=false
 $('close').onclick=()=>{$('overlay').hidden=true;reset()}
}
function choose(){
 if(busy)reset()
 popup(worlds.map((name,j)=>'<p>'+name+' • '+['4–5','6–7','8–10'][j]+' ปี</p><div class="grid">'+Array.from({length:6},(_,k)=>{
 const i=j*6+k
 return '<button value="'+i+'" class="'+(done.includes(i)?'done':'')+'">'+(i+1)+'</button>'
 }).join('')+'</div>').join('')+'<p class="small">สีเขียวคือด่านที่ผ่านแล้ว</p>')
 document.querySelectorAll('.grid button').forEach(b=>b.onclick=()=>start(+b.value))
}
function help(){
 if(busy)reset()
 popup('<img src="HERO"><h2>พาคาจูไปที่ธง</h2><p>แตะลูกศรเรียงกัน ทีละก้าว<br>เก็บดาวทุกดวง หลบก้อนหิน แล้วหยุดที่ธง</p><p>กด “เริ่มเดิน” เพื่อดูผล<br>ถ้าเดินติด ลองย้อนกลับแล้วเปลี่ยนลูกศร</p>'+(index>=12?'<p>ปุ่มสีชมพู ↻ 2 ให้เดินซ้ำ 2 ก้าวล่าสุดอีกครั้ง เช่น → ↓ ↻ 2 จะได้ → ↓ → ↓</p>':index>=9?'<p>แตะลูกศรในชุดคำสั่งเพื่อหมุนทีละตัว</p>':'<p>ลองเริ่มด้วย '+names[l.path[0]]+' 1 ก้าว</p>')+'<button class="go" id="ok">ลองเล่นเลย</button>')
 $('ok').onclick=$('close').onclick
}
$('choose').onclick=choose;$('help').onclick=help
start(index)
