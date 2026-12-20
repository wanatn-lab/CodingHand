const {maps,level,simulate}=require('./engine')
const assert=require('node:assert/strict')
const loops=[['R','R',2,'U'],['D','D','R','R',4],['R','U',2,4],['L','L','D',3],['R','R','D',3,'D','D'],['U','R','R',3,'U','U']]
maps.forEach((m,i)=>{
 let l=level(i),code=loops[i-12]||[...l.path]
 assert.ok(code.length<=l.limit)
 assert.equal(simulate(l,code).win,true,'level '+(i+1))
 assert.equal(new Set(l.stars).size,l.stars.length)
 assert.ok(l.rocks.every(p=>p>=0&&p<l.w*l.h&&p!==l.start))
})
assert.equal(simulate(level(0),['L']).error,0)
assert.equal(simulate(level(0),[...'UURR']).win,undefined)
assert.equal(simulate(level(0),[...'URRRD']).win,false)
