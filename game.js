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
let index=0,l,code=[],done=[],busy=false,token=0,sound=true,ctx,problem=-1
try{const data=JSON.parse(localStorage.kaju);const migrate=i=>data.v===2?i:Math.floor(i/6)*30+i%6
 index=migrate(data.index);done=data.done.map(migrate);sound=data.sound;Object.assign(pet,data.pet||{})}catch{}
function save(){try{localStorage.kaju=JSON.stringify({v:2,index,done,sound,pet})}catch{}}
const music=new Audio()
music.loop=true
music.volume=0.28
music.preload='auto'
let audioUnlocked=false
let appPaused=false
function setAppPaused(paused){appPaused=paused;syncMusic()}
let musicTrack=''
function syncMusic(){
 const track=index>=60?'kaju_gameplay_loop_alt_cove.ogg':'kaju_gameplay_loop.ogg'
 if(track!==musicTrack){music.pause();music.src=track;musicTrack=track}
 if(!resting&&sound&&audioUnlocked&&!document.hidden&&!appPaused)music.play().catch(()=>{})
 else music.pause()
}
document.addEventListener('pointerdown',()=>{audioUnlocked=true;syncMusic()},{capture:true})
document.addEventListener('keydown',()=>{audioUnlocked=true;syncMusic()},{capture:true})
document.addEventListener('visibilitychange',syncMusic)
function tone(hz){
 if(!sound||appPaused||document.hidden)return
 try{
 ctx??=new AudioContext()
 ctx.resume()
 const o=ctx.createOscillator(),g=ctx.createGain()
 o.frequency.value=hz;o.connect(g);g.connect(ctx.destination)
 g.gain.value=.08;g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.26)
 o.start();o.stop(ctx.currentTime+.27)
 }catch{}
}
function feedback(kind){
 if(!sound||appPaused||document.hidden)return
 try{
 ctx??=new AudioContext();ctx.resume()
 const notes=kind==='win'?[523,659,784,1047]:kind==='star'?[740,988]:[392,294]
 const start=ctx.currentTime
 notes.forEach((hz,i)=>{
  const o=ctx.createOscillator(),g=ctx.createGain(),t=start+i*(kind==='win'?.13:.16)
  o.type=kind==='fail'?'sine':'triangle';o.frequency.value=hz
  o.connect(g);g.connect(ctx.destination)
  g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.13,t+.02)
  g.gain.exponentialRampToValueAtTime(.001,t+.22)
  o.start(t);o.stop(t+.23)
 })
 }catch{}
}
function soundIcon(){
 $('sound').innerHTML=icon('M10 39H28L52 18V82L28 61H10Z'+(sound?'M68 34Q80 50 68 66M81 21Q102 50 81 79':'M68 38L91 62M68 62L91 38'))
 $('sound').setAttribute('aria-pressed',sound)
}
$('sound').onclick=()=>{sound=!sound;soundIcon();save();syncMusic();tone(600)}
soundIcon()
$('program').innerHTML=icon('M32 22L7 50L32 78M68 22L93 50L68 78M58 12L42 88')+'ชุดคำสั่ง'
$('undo').innerHTML=icon('M35 17L9 43L35 68M10 43H64Q92 43 89 66Q86 83 66 83')+'ถอย'
$('clear').innerHTML=icon('M12 24H88M37 22V11H63V22M22 36L28 89H72L78 36M43 42V73M57 42V73')+'ล้าง'
for(const d of 'LUDR'){
 const b=document.createElement('button')
 b.className=d;b.innerHTML=arrow(d);b.ariaLabel=names[d];b.setAttribute('aria-label',names[d])
 b.onclick=()=>add(d);$('dirs').append(b)
}
function position(p){
 const h=$('hero')
 h.style.left=(p%l.w)*100/l.w+'%';h.style.top=(Math.floor(p/l.w)-.08)*100/l.h+'%'
}
function grow(){
 const stage=growth()
 document.body.dataset.power=power()
 document.body.classList.toggle('starter',l.world===0)
 document.body.style.setProperty('--size',.76+.045*stage)
 document.body.style.setProperty('--tint',stage*22+'deg')
 $('program').innerHTML='🏡 Lv.'+(stage+1)+' <progress max="'+(milestones[stage+1]||90)+'" value="'+done.length+'"></progress> ⭐ '+wallet()
}
let assisted=false
function point(target){
 document.querySelectorAll('.point').forEach(b=>b.classList.remove('point'))
 if(target)target.classList.add('point')
}
function coach(){
 const result=simulate(l,code)
 const first=code.findIndex((d,i)=>d!==l.solution[i])
 const wrong=result.error!==undefined?result.error:first
 const guide=assisted||index<3||index===60||index<10&&!code.length
 const next=l.solution[code.length]
 const button=typeof next==='number'?document.querySelector('#loops [value="'+next+'"]'):document.querySelector('#dirs .'+next)
 if(result.win){
  point($('run'));$('instruction').textContent='กด ▶ ให้คาจูเดินเลย!'
 }else if(l.debug&&first>=0&&first<l.solution.length){
  $('instruction').textContent='แตะลูกศรในช่องเพื่อหมุน'
  if(guide){point($('queue').children[first]);$('msg').innerHTML='หมุนให้ชี้ '+arrow(l.solution[first])}
 }else if((guide&&wrong>=0)||result.error!==undefined||code.length===l.limit){
  point($('undo'));$('instruction').textContent='แตะ ↶ เพื่อลบก้าวล่าสุด'
 }else if(guide){
  point(button);$('instruction').textContent=typeof next==='number'?'แตะ ↻ '+next+' ซ้ำ '+next+' ก้าวล่าสุด':'แตะลูกศรตามมือ'
 }else if(!code.length)$('instruction').textContent='แตะลูกศรบอกทาง'
 else $('instruction').textContent='เพิ่มลูกศร หรือกด ▶ ลองเดิน'
}
function reset(){
 token++;busy=false;problem=-1
 const b=$('board')
 b.style.gridTemplateColumns='repeat('+l.w+',1fr)'
 b.style.filter=['','hue-rotate(22deg)','hue-rotate(-25deg)'][l.world]
 b.innerHTML=Array.from({length:l.w*l.h},(_,p)=>'<div class="cell">'+(l.rocks.includes(p)?rock:p===l.end?flag:l.stars.includes(p)?star:p%3===0?grass:'')+'</div>').join('')+'<div id="hero" style="width:'+100/l.w+'%;height:'+108/l.h+'%">'+creature()+'</div>'
 position(l.start)
 grow()
 const preview=simulate(l,code)
 for(const f of preview.frames){
  const tile=b.children[f.p]
  tile.classList.add('trail')
 }
 if(preview.frames.length)b.children[preview.frames[preview.frames.length-1].p].classList.add('destination')
 $('msg').innerHTML='เก็บดาว '+star+' ให้ครบ แล้วไปที่ธง '+flag
 render()
}
function render(active=-1,bad=-1){
 $('count').textContent=code.length+' / '+l.limit
 point(null)
 if(busy)$('instruction').textContent='ดูคาจูเดินตามลูกศร'
 $('queue').innerHTML=Array.from({length:l.limit},(_,i)=>{
 const d=code[i],loop=typeof d==='number'
 return '<div class="slot '+(d?'full '+(loop?'loop':d):'')+(i===active?' active':'')+(i===bad?' bad':'')+'">'+(d?loop?'↻ '+d:arrow(d):i+1)+'</div>'
 }).join('')
 $('run').disabled=!code.length
 $('run').innerHTML=busy?'■ หยุด':play+'เริ่มเดิน'
 $('undo').disabled=$('clear').disabled=!code.length||busy
 $('hint').disabled=busy
 for(const b of $('dirs').children)b.disabled=busy||code.length>=l.limit
 for(const b of $('loops').children)b.disabled=busy||code.length>=l.limit||expand(code).length<+b.value
 if(!busy&&bad<0)coach()
}
function start(i,route){
 assisted=false
 index=i;l=route?{...customLevel(route),route}:level(i);code=[];save();syncMusic()
 $('overlay').hidden=true
 $('choose').innerHTML=icon('M12 12H40V40H12ZM60 12H88V40H60ZM12 60H40V88H12ZM60 60H88V88H60Z')+' ด่าน '+(i+1)+' ▾'
 if(route)$('choose').textContent='🏁 ของฉัน ▾'
 $('loops').innerHTML=''
 if(l.world===2)for(let n=1;n<=4;n++){
 const b=document.createElement('button');b.className='loop';b.textContent='↻ '+n;b.value=n;b.onclick=()=>add(n);$('loops').append(b)
 }
 code=l.initial.slice()
 reset()
 if(l.debug)$('msg').textContent='มีลูกศรผิด 1 ตัว ลองหมุนดู!'
 if(l.debug&&!done.includes(i)&&i===33){assisted=true;coach()}
}
$('queue').onclick=e=>{
 const slot=e.target.closest('.full')
 if(!slot||busy)return
 const i=[...$('queue').children].indexOf(slot)
 if(i===problem&&(!l.debug||i>=l.solution.length)){code.splice(i);assisted=true;reset();return}
 if(typeof code[i]!=='string')return
 code[i]=({L:'U',U:'R',R:'D',D:'L'})[code[i]]
 tone(620);reset()
}
function add(d){
 if(busy||code.length>=l.limit)return
 code.push(d);tone(340+code.length*32);reset()

}
$('undo').onclick=()=>{code.pop();reset()}
$('clear').onclick=()=>{code=[];reset()}
$('hint').onclick=()=>{assisted=true;reset()}
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))
$('run').onclick=async()=>{
 if(busy)return reset()
 if(!code.length){$('msg').textContent='แตะลูกศรเพื่อเพิ่มคำสั่งก่อนนะ';return}
 reset();busy=true;render()
 document.querySelectorAll('.trail').forEach(t=>t.classList.remove('trail','destination'))
 const id=token,{frames,error,win}=simulate(l,code)
 let stars=l.stars.length
 for(const f of frames){
 if(id!==token)return
 position(f.p);render(f.i);tone(360)
 await wait(390)
 if(id!==token)return
 if(f.stars.length<stars){
 stars--;$('board').children[f.p].innerHTML='';feedback('star')
 }
 }
 busy=false
 if(win){
 victory()
 }else{
 if(!l.custom&&!pet.tries.includes(index)&&!done.includes(index)){
  pet.tries.push(index);save();grow()
  const bonus=document.createElement('span')
  bonus.className='bonus';bonus.textContent='⭐ +1';$('program').append(bonus)
 }
 feedback('fail');assisted=true
 if(error!==undefined){
  const mismatch=code.findIndex((d,i)=>d!==l.solution[i])
  problem=l.debug&&mismatch>=0?mismatch:error
  render(-1,problem)
  $('hero').classList.add('angry')
  if(frames.length&&frames[frames.length-1].p%l.w>=l.w/2||!frames.length&&l.start%l.w>=l.w/2)$('hero').classList.add('flip')
  $('msg').textContent='อุ๊ย! ทางนี้ไปไม่ได้'
  $('instruction').textContent=l.debug&&problem<l.solution.length?'แตะช่องแดงเพื่อหมุน':'แตะช่องแดงเพื่อลบตั้งแต่ก้าวนี้'
  point($('queue').children[problem])
 }else{
  render()
  $('msg').innerHTML=stars?'ยังเหลือ '+star+' อีก '+stars+' ดวง':'อีกนิดเดียว ไปที่ '+flag
 }
 }
}
function popup(html,closable=true){
 $('dialog').scrollTop=0
 $('dialog').innerHTML=(closable?'<div class="row" style="justify-content:flex-end"><button class="icon" id="close" aria-label="ปิด">✕</button></div>':'')+html
 $('overlay').hidden=false
 if(closable)$('close').onclick=()=>{$('overlay').hidden=true;reset()}
}
function choose(world=l.world){
 if(busy)reset()
 const tabs=worlds.map((name,j)=>'<button class="'+(world===j?'done':'')+'" data-world="'+j+'">'+['🌱','🌳','🌊'][j]+' '+['4–5','6–7','8–10'][j]+'</button>').join('')
 popup('<div class="row tabs">'+tabs+'</div><p>'+worlds[world]+'</p><div class="grid">'+Array.from({length:30},(_,k)=>{
 const i=world*30+k
 return '<button value="'+i+'" class="'+(done.includes(i)?'done ':'')+(i===index?'active':'')+'">'+(i+1)+'</button>'
 }).join('')+'</div>')
 document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>choose(+b.dataset.world))
 document.querySelectorAll('.grid button').forEach(b=>b.onclick=()=>start(+b.value))
}
function help(){
 if(busy)reset()
 popup(creature()+'<h2>พาคาจูไปที่ธง</h2><div class="demo">'+star+' ➜ '+flag+'</div><p>'+(l.world===2?'→ ↓ ↻ 2 = → ↓ → ↓':l.debug?'แตะลูกศรในช่องเพื่อหมุน':'แตะลูกศร แล้วกด ▶')+'</p><button class="go" id="ok">👆 ช่วยบอกทาง</button>')
 $('ok').onclick=()=>{assisted=true;$('close').click()}
}
$('choose').onclick=()=>choose();$('help').onclick=help
$('program').onclick=()=>home()
start(index)
if(!pet.name)hatch()
else greet()
