import {compatibility} from '../src/compatibility.mjs';
function test_compatibility(check) {
 const fields=["a","b"],states=[null,{type:"bool",required:false},{type:"bool",required:true},{type:"string",required:false},{type:"string",required:true}];
 const schemas=states.flatMap(a=>states.map(b=>({version:1,fields:[a,b].flatMap((v,i)=>v?[{name:fields[i],...v}]:[])})));
 const messages=s=>s.fields.reduce((acc,f)=>acc.flatMap(m=>[...(f.required?[]:[m]),{...m,[f.name]:f.type}]),[{}]);
 const accepts=(r,m)=>r.fields.every(f=>Object.hasOwn(m,f.name)?m[f.name]===f.type:!f.required);
 let n=0;for(const w of schemas)for(const r of schemas){if(check(w,r).compatible!==messages(w).every(m=>accepts(r,m)))throw Error("directional oracle mismatch");n++}
 const schema=schemas[0];
 for(const x of [{version:2,fields:[]},{version:1,fields:[{name:"a",type:"unknown",required:true}]},{version:1,fields:[{name:"a",type:"bool",required:true},{name:"a",type:"bool",required:false}]}]){let rejected=false;try{check(x,schema)}catch{rejected=true}if(!rejected)throw Error("malformed accepted");n++}
 return n;
}
console.log('Compatibility checks passed:',test_compatibility(compatibility));
