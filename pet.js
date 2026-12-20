const stages=['ไข่คาจู','เบบี้','ลิตเติล','นักพ่นไฟ','สายฟ้า','คริสตัล','กาแล็กซี','ราชา']
const milestones=[0,0,3,10,20,35,55,75]
const powers=['','♥','🍃','🔥','⚡','💎','🌠','🌈']
const pet={name:'',items:[],wear:{},best:{},tries:[],routes:[]}
const shop=[
 ['hat','🎩',2,'หมวก'],['hat','🎀',3,'โบ'],['eyes','🕶️',2,'แว่น'],['body','🧣',3,'ผ้าพันคอ'],
 ['color','🟣',3,'ม่วง',130],['color','🔵',3,'ฟ้า',55],['pattern','⭐',2,'ลายดาว'],['pattern','🌸',2,'ลายดอก'],
 ['house','🏰',5,'ปราสาท'],['house','🛖',2,'กระท่อม'],['garden','🌴',2,'ต้นไม้'],['garden','🌋',4,'ภูเขาไฟ'],
 ['friend','🐲',4,'มังกร'],['friend','🦕',5,'คอยาว'],['friend','🦖',6,'ทีเร็กซ์']
]
const growth=()=>pet.name?milestones.filter(n=>done.length>=n).length-1:0
const wallet=()=>done.length*2+pet.tries.filter(i=>!done.includes(i)).length-pet.items.reduce((a,n)=>a+shop[n][2],0)
const equipped=key=>shop[pet.wear[key]]?.[1]||''
const power=()=>Math.min(pet.power||growth(),growth())
function creature(stage=growth(),outfit=true){
 const tint=outfit?shop[pet.wear.color]?.[4]:undefined
 const hue=tint??[0,0,22,210,252,46,115,165][stage]
 const details=[
 '',
 '',
 '<path fill="#ffd36c" d="M24 74Q-8 44 6 32L31 54Z"/>',
 '<path fill="#ff6539" d="M26 90Q-3 80 10 42L19 55L23 24L38 69Z"/>',
 '<path fill="#ffed49" d="M24 88L1 55L15 56L5 24L35 48L22 47L40 77Z"/>',
 '<path fill="#9befff" d="M35 84L2 57L12 29L34 52ZM85 77L101 29L117 47L102 84Z"/>',
 '<path fill="#8970fb" d="M31 87Q-8 64 5 25Q30 35 48 65M84 75Q94 25 116 23Q124 77 89 90"/>',
 '<path fill="#ffc43d" d="M32 92Q0 88 1 21L41 53M84 83L117 19Q120 82 87 94"/>'
 ]
 const top=stage===7?'<path fill="#ffd344" d="M35 14L29 -7L49 1L60 -16L72 1L91 -7L86 15Z"/>':''
 const armor=stage>=5?'<path fill="#8bedff" d="M48 85L64 80L80 85L64 103Z"/>':''
 const horns=stage>=2?'<path fill="#fff1b6" d="M31 32Q17 22 22 4L43 22M91 25L105 3Q110 28 96 33"/>':''
 const outfitIcon=k=>outfit?equipped(k):''
 return '<span class="pet"><svg viewBox="0 0 120 120"><g stroke="#17465a" stroke-width="3" stroke-linejoin="round">'+details[stage]+'</g><image width="120" height="120" href="HERO" style="filter:hue-rotate('+hue+'deg)"/><g stroke="#17465a" stroke-width="3" stroke-linejoin="round">'+horns+armor+(outfitIcon('hat')?'':top)+'</g></svg>'+['hat','eyes','body','pattern'].map(k=>'<i class="'+k+'">'+outfitIcon(k)+'</i>').join('')+'</span>'
}
function hatch(){
 popup('<h2>ใครอยู่ในไข่นะ?</h2><button id="egg" aria-label="ฟักไข่">'+svg('<ellipse cx="50" cy="90" rx="39" ry="7" fill="#9eca62"/><path fill="#fff7cb" stroke="#175670" stroke-width="3" d="M50 4C17 4 -14 93 50 93S83 4 50 4Z"/><g fill="#36d4ab"><circle cx="40" cy="26" r="8"/><circle cx="65" cy="49" r="12"/><circle cx="31" cy="62" r="10"/><circle cx="57" cy="78" r="5"/></g>')+'</button><button class="go" id="crack">👆 ฟักไข่</button>',false)
 $('egg').onclick=$('crack').onclick=()=>{feedback('win');naming(true)}
}
function naming(first){
 popup('<div class="arrival">'+creature(1)+'</div><h2>ตั้งชื่อเพื่อนตัวน้อย</h2><input id="nickname" maxlength="16" aria-label="ชื่อคาจู" autocomplete="off"><div class="choices" id="names">'+['คาจู','โมจิ','ปุยเมฆ'].map(n=>'<button>'+n+'</button>').join('')+'</div><button class="go" id="begin">'+play+' ไปเล่นกัน</button>',!first)
 $('nickname').value=pet.name||'คาจู'
 $('names').onclick=e=>{if(e.target.tagName==='BUTTON')$('nickname').value=e.target.textContent}
 $('begin').onclick=()=>{pet.name=$('nickname').value.trim()||'คาจู';save();$('overlay').hidden=true;reset();greet()}
}
function greet(){
 $('hero').classList.add('hello')
 $('msg').textContent='👋 '+pet.name+' พร้อมแล้ว!'
 setTimeout(()=>{if($('msg').textContent.startsWith('👋'))$('msg').innerHTML='เก็บดาว '+star+' แล้วไปที่ '+flag},2400)
}
function home(tab=0){
 if(busy)reset()
 document.body.dataset.power=power()
 const stage=growth(),next=milestones[stage+1]
 popup('<div class="row"><button id="rename"></button><b>⭐ '+wallet()+'</b></div><div class="island"><span>'+(equipped('house')||'🏡')+'</span><span>'+equipped('garden')+'</span><button id="pat" aria-label="เล่นกับคาจู">'+creature()+'</button><b>'+equipped('friend')+'</b></div><div class="row rank"><b>Lv.'+(stage+1)+' '+stages[stage]+'</b>'+(next?'<progress value="'+done.length+'" max="'+next+'"></progress>'+done.length+'/'+next+'<div class="shadowPet">'+creature(stage+1,false)+'</div>':'👑')+'</div><div class="choices" id="categories">'+['🎒 แต่งตัว','🏝️ เกาะ','⚡ พลัง'].map((n,i)=>'<button class="'+(i===tab?'done':'')+'">'+n+'</button>').join('')+'</div><div id="catalog"></div><button class="go" id="backGame">'+play+' เล่นต่อ</button><button class="secondary" id="make">🛠️ สร้างด่าน</button>')
 $('rename').textContent=pet.name+' ✎'
 $('rename').onclick=()=>naming(false)
 $('pat').onclick=()=>{feedback('star');$('pat').classList.remove('jump');void $('pat').offsetWidth;$('pat').classList.add('jump')}
 $('backGame').onclick=$('close').onclick
 $('make').onclick=()=>editor()
 Array.from($('categories').children).forEach((b,i)=>b.onclick=()=>home(i))
 const offer=(label,selected,locked,action)=>{
  const b=document.createElement('button')
  b.className=selected?'done':''
  b.innerHTML=label;b.disabled=locked;b.onclick=action;$('catalog').append(b)
 }
 if(tab===2)powers.forEach((icon,i)=>{
  if(i)offer(icon+'<small>'+(i>stage?'🔒 Lv.'+(i+1):stages[i])+'</small>',i===power(),i>stage,()=>{pet.power=i;save();home(2);$('pat').click()})
 })
 else shop.forEach(([key,emoji,cost,title],i)=>{
  if((i<8?0:1)!==tab)return
  const owned=pet.items.includes(i),selected=pet.wear[key]===i
  offer(emoji+'<small>'+(owned?(selected?'✓ ':'')+title:'⭐ '+cost)+'</small>',selected,!owned&&wallet()<cost,()=>{
   if(!owned)pet.items.push(i)
   if(selected)delete pet.wear[key];else pet.wear[key]=i
   feedback('star');save();home(tab)
  })
 })
}
function customLevel(route){
 const base=level(0),solution=route.slice(1).map((p,i)=>({1:'R','-1':'L',5:'D','-5':'U'})[p-route[i]])
 return {...base,start:route[0],end:route[route.length-1],rocks:Array.from({length:20},(_,i)=>i).filter(i=>!route.includes(i)),stars:[route[Math.floor(route.length/2)]],limit:12,solution,path:solution.join(''),custom:true}
}
function editor(route=[]){
 popup('<h2>🛠️ สร้างด่าน</h2><p>แตะช่องติดกัน 3–13 ช่อง</p><div id="draw"></div><div class="choices"><button id="stepBack">↶</button><button id="tryMap" class="done">▶ เก็บและเล่น</button></div><div class="choices" id="saved"></div>')
 const last=route[route.length-1]
 for(let i=0;i<20;i++){
  const b=document.createElement('button'),k=route.indexOf(i)
  b.disabled=k>=0||route.length>=13||route.length>0&&Math.abs(i%5-last%5)+Math.abs(Math.floor(i/5)-Math.floor(last/5))!==1
  if(k>=0){b.className='done';b.innerHTML=k===0?creature():i===last?flag:k===Math.floor(route.length/2)?star:k+1}
  b.onclick=()=>{tone(550);editor([...route,i])};$('draw').append(b)
 }
 $('stepBack').disabled=!route.length
 $('stepBack').onclick=()=>editor(route.slice(0,-1))
 $('tryMap').disabled=route.length<3
 $('tryMap').onclick=()=>{
  if(!pet.routes.some(r=>r.join()===route.join()))pet.routes.push(route)
  save();start(index,route)
 }
 pet.routes.forEach((r,i)=>{
  const b=document.createElement('button');b.textContent='🏁 '+(i+1);b.onclick=()=>start(index,r);$('saved').append(b)
 })
}
let resting=false,played=0,lastTick=Date.now(),idle=0
setInterval(()=>{
 const now=Date.now()
 if(!resting&&!appPaused&&!document.hidden&&pet.name){
  played+=Math.min(1500,now-lastTick)
  if(!busy&&$('overlay').hidden&&++idle===16){
   $('hero').classList.add('curious')
   if(!document.querySelector('.point'))point($('hint'))
  }
 }
 lastTick=now
},1000)
document.addEventListener('pointerdown',()=>{idle=0;$('hero')?.classList.remove('curious')})
function victory(){
 const before=growth(),fresh=!l.custom&&!done.includes(index)
 if(fresh)done.push(index)
 const old=pet.best[index]
 if(!l.custom)pet.best[index]=Math.min(old||Infinity,code.length)
 save();grow();feedback('win')
 const next=index<89?index+1:maps.findIndex((_,i)=>!done.includes(i))
 const rest=played>=720000
 if(rest)played=0
 const title=before<growth()?'โตแล้ว! '+stages[growth()]:l.custom?'ผ่านด่านของฉันแล้ว!':'เย้! ผ่านด่าน '+(index+1)
 const score=l.custom?'🏁 '+code.length+' คำสั่ง':(fresh?'⭐ +'+(pet.tries.includes(index)?1:2)+' · ':'')+(old&&old>code.length?'🏅 สถิติใหม่ ':'🏅 ดีที่สุด ')+pet.best[index]+' คำสั่ง'
 popup('<div class="celebrate">⭐ 🎉 ⭐</div><div class="happy '+(before<growth()?'evolve':'')+'">'+creature()+'<em>'+powers[power()]+'</em></div><h2>'+title+'</h2><p>'+score+'</p>'+(rest?'<button id="rest">🌙 พักสายตากันเถอะ</button>':'')+'<button class="go guide" id="next">'+(l.custom?'กลับด่าน '+(index+1):next<0?'🏆 เลือกด่าน':'ไปด่าน '+(next+1)+arrow('R'))+'</button><div class="choices"><button id="replay">↻ เล่นอีกครั้ง</button><button id="gift">🏡 ⭐ '+wallet()+'</button></div>',false)
 $('next').onclick=()=>l.custom?start(index):next<0?choose():start(next)
 $('replay').onclick=()=>start(index,l.route)
 $('gift').onclick=()=>{start(l.custom||next<0?index:next);home()}
 if(rest)$('rest').onclick=()=>{
  resting=true;music.pause()
  popup('<h2>🌙 พักกันก่อนนะ</h2>'+creature()+'<p>ลุกยืดตัว มองไกล ๆ แล้วค่อยกลับมา</p><button class="go" id="resume">▶ เล่นต่อ</button>',false)
  $('resume').onclick=()=>{resting=false;start(l.custom||next<0?index:next)}
 }
}
