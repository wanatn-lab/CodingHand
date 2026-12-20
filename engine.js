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
function level(i){
 const [start,path,rocks]=maps[i],w=i>=9?6:5,h=w-1
 const move=(p,d)=>({U:p-w,D:p+w,L:p%w?p-1:-1,R:p%w===w-1?-1:p+1})[d]
 const route=[start]
 for(const d of path)route.push(move(route[route.length-1],d))
 const stars=(i<6?[1]:i<12?[1,path.length-1]:[1,Math.floor(path.length/2),path.length-1]).map(k=>route[k])
 return {start,path,rocks,w,h,move,stars,end:route[route.length-1],limit:i<12?12:[4,5,5,4,6,6][i-12]}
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
