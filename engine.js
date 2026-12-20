// Start, route, rocks. The last world limits program length.
const maps=[
 [10,'RRR',[2,9,16]],[16,'UUU',[5,8,12,19]],[8,'LLD',[2,5,12,18]],
 [15,'RRUU',[6,9,11,18]],[3,'DDLLD',[1,7,10,14]],[14,'ULLUL',[0,3,13,16]],
 [18,'LLUUR',[5,8,12,14,19]],[0,'DDRRRU',[1,7,9,15,17]],
 [4,'LLDDLLD',[1,6,9,13,16,19]],[24,'UURRRUU',[2,7,16,19,22,27]],
 [5,'DDLLDLLU',[3,9,12,14,18,24,29]],[28,'ULLUURRU',[1,5,11,12,16,19,23,25]],
 [24,'RRRRU',[8,13,20,23,29]],[0,'DDRRDDRR',[1,7,15,19,25]],
 [24,'RURURURU',[2,6,12,21,26,29]],[5,'LLDLLD',[0,10,12,15,19,27]],
 [0,'RRDRRDDD',[3,7,12,15,17,21,25]],[24,'URRURRUU',[2,7,13,25,21,27]]
]
const original=maps.splice(0)
const loops=[['R','R',2,'U'],['D','D','R','R',4],['R','U',2,4],['L','L','D',3],['R','R','D',3,'D','D'],['U','R','R',3,'U','U']]
function generate(world,n){
 // Fixed seed keeps saved stages stable across devices.
 let seed=98761+world*71+n*137
 const pick=m=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*m/4294967296)}
 const w=world?6:5,size=w*(w-1)
 for(let attempt=0;attempt<5000;attempt++){
  const start=pick(size),route=[start],solution=[]
  const period=2+n%3
  const length=world===0?3+Math.floor(n/7):world===1?6+Math.floor(n/5):2*period+Math.min(5-period,Math.floor(n/6))
  let path=''
  while(path.length<length){
   const i=path.length,p=route[i]
   const moves={U:p-w,D:p+w,L:p%w?p-1:-1,R:p%w===w-1?-1:p+1}
   const options=Object.keys(moves).filter(d=>moves[d]>=0&&moves[d]<size&&!route.includes(moves[d]))
   const repeat=world===2&&i>=period&&i<2*period
   const d=repeat?path[i-period]:options[pick(options.length)]
   if(!options.includes(d))break
   if(!repeat)solution.push(d)
   else if(i===period)solution.push(period)
   path+=d;route.push(moves[d])
  }
  if(path.length!==length||solution.length>6&&world===2||maps.some(m=>m[1]===path))continue
  const free=Array.from({length:size},(_,i)=>i).filter(i=>!route.includes(i))
  const rocks=Array.from({length:3+world+Math.floor(n/8)},()=>free.splice(pick(free.length),1)[0])
  return [start,path,rocks,solution]
 }
 throw Error('No route '+world+' '+n)
}
for(let world=0;world<3;world++){
 for(let k=0;k<6;k++){
  const [start,path,rocks]=original[6*world+k]
  maps.push([start,path,rocks,world===2?loops[k]:[...path]])
 }
 for(let n=0;n<24;n++)maps.push(generate(world,n))
}
function level(i){
 const [start,path,rocks,solution]=maps[i],world=Math.floor(i/30),n=i%30,w=i>=33?6:5,h=w-1
 const move=(p,d)=>({U:p-w,D:p+w,L:p%w?p-1:-1,R:p%w===w-1?-1:p+1})[d]
 const route=[start]
 for(const d of path)route.push(move(route[route.length-1],d))
 const stars=(world===0?[1+Math.floor((path.length-2)*n/30)]:world===1?[1,path.length-1]:[1,Math.floor(path.length/2),path.length-1]).map(k=>route[k])
 const debug=world===1&&n>=3&&n%6>=3
 const initial=debug?[...solution]:world===1&&n>=6?solution.slice(0,Math.floor(path.length/2)):[]
 if(debug){
  const j=1+(n*7)%(path.length-1)
  initial[j]=({L:'R',R:'L',U:'D',D:'U'})[initial[j]]
 }
 return {start,path,rocks,w,h,move,stars,end:route[route.length-1],limit:world===2?solution.length:world===0?6:12,world,solution,initial,debug}
}
function expand(code){
 const steps=[]
 code.forEach((d,i)=>{
 if(typeof d==='number')steps.push(...steps.slice(-d).map(({dir})=>({dir,i})))
 else steps.push({dir:d,i})
 })
 return steps
}
function simulate(l,code){
 let p=l.start,stars=l.stars.slice(),frames=[]
 for(const {dir,i} of expand(code)){
 const next=l.move(p,dir)
 if(next<0||next>=l.w*l.h||l.rocks.includes(next))return {frames,error:i}
 p=next
 stars=stars.filter(s=>s!==p)
 frames.push({p,stars,i})
 }
 return {frames,win:p===l.end&&!stars.length}
}
if(typeof module!=='undefined')module.exports={maps,level,simulate}
