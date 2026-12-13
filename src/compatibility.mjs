export function compatibility(writer,reader) {
 const validate=s=>{
  if(!s||s.version!==1||!Array.isArray(s.fields)||Object.keys(s).length!==2)throw Error("unsupported schema");
  const out=new Map();
  for(const f of s.fields){
   if(!f||Object.keys(f).length!==3||typeof f.name!=="string"||!/^[a-z][a-z0-9_]{0,127}$/.test(f.name)||!["bool","i64","string","bytes"].includes(f.type)||typeof f.required!=="boolean"||out.has(f.name))throw Error("invalid field");
   out.set(f.name,f);
  }return out;
 };
 const w=validate(writer),r=validate(reader),reasons=[];
 for(const [name,f] of r){
  const from=w.get(name);
  if(f.required&&(!from||!from.required))reasons.push({field:name,reason:"required_field_not_guaranteed"});
  if(from&&from.type!==f.type)reasons.push({field:name,reason:"type_mismatch"});
 }
 return {compatible:reasons.length===0,reasons:reasons.sort((a,b)=>a.field<b.field?-1:a.field>b.field?1:a.reason<b.reason?-1:a.reason>b.reason?1:0)};
}
