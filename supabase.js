/* DEMO: cliente Supabase simulado en memoria con datos FALSOS. No hay red ni base de datos. Para producción se usa supabase-real.js. */
const today = new Date(); const iso = (d)=>d.toISOString().slice(0,10);
const addD = n => { const d=new Date(); d.setDate(d.getDate()+n); return iso(d); };
const mkQ = (bank, i, q, opts, c, ex) => ({ id: bank.replace(/\W/g,'')+i, bank, ord:i, question:q, options:opts, correct:c, explanation:ex, parte:1, orden:i });
const DB = {
  tasks: [ {id:1,title:'Entregar PAC de Redes (ejemplo)',area:'estudios',done:false,created_at:new Date().toISOString()}, {id:2,title:'Preparar CV (ejemplo)',area:'personal',done:false,created_at:new Date().toISOString()}, {id:3,title:'Reunión de trabajo (ejemplo)',area:'trabajo',done:true,created_at:new Date().toISOString()} ],
  notes: [ {id:1,title:'Ideas Draker (ejemplo)',body:'Nota de ejemplo con datos falsos.',tags:['ideas'],updated_at:new Date().toISOString()} ],
  topics: [ {id:1,module:'Redes locales',title:'Direccionamiento IP (ejemplo)',done:true,ord:1}, {id:2,module:'Redes locales',title:'Enrutamiento (ejemplo)',done:false,ord:2}, {id:3,module:'Sistemas operativos',title:'Particiones (ejemplo)',done:false,ord:3} ],
  lessons: [], resources: [],
  test_questions: [1,2,3,4,5].map(i=>mkQ('Asignatura 1 U01',i,'Pregunta de ejemplo '+i+': ¿cuál es la opción correcta?',['Opción A','Opción B','Opción C','Opción D'],i%4,'Explicación de ejemplo (datos falsos).')),
  test_question_state: [], test_attempts: [], test_answers: [], test_summaries: [], quiz_results: [], kana_stats: [],
  agenda_hidden: [], agenda_cal_hidden: [], personalizacion: [], jp_learning: [], sala_settings: [
    {key:'tareas_importantes', value: JSON.stringify([{id:'d1',titulo:'Examen de ejemplo',fecha:addD(21),nota:'dato falso'}])},
  ], music: [], music_entries: [], music_reports: [], food_items: [], facturas_config: [], facturas: [], fin_entries: [], pdfs: [], salud_push: [], push_subscriptions: [], dinero_pagos: [], dinero_push: [], sport_sessions: []
};
let nid = 1000;
class Q {
  constructor(t){ this.t=t; this.f=[]; this.o=null; this.l=null; this.r=null; this.op='select'; this.pl=null; this.one=null; this.oc=null; }
  select(){ if(this.op==='select') this.op='select'; return this; }
  insert(p){ this.op='insert'; this.pl=p; return this; }
  update(p){ this.op='update'; this.pl=p; return this; }
  upsert(p,o){ this.op='upsert'; this.pl=p; this.oc=(o&&o.onConflict)||'id'; return this; }
  delete(){ this.op='delete'; return this; }
  eq(c,v){ this.f.push(r=>r[c]===v); return this; } neq(c,v){ this.f.push(r=>r[c]!==v); return this; }
  in(c,v){ this.f.push(r=>v.includes(r[c])); return this; }
  gte(c,v){ this.f.push(r=>r[c]>=v); return this; } lte(c,v){ this.f.push(r=>r[c]<=v); return this; }
  gt(c,v){ this.f.push(r=>r[c]>v); return this; } lt(c,v){ this.f.push(r=>r[c]<v); return this; }
  like(c,v){ const re=new RegExp('^'+String(v).replace(/%/g,'.*')+'$'); this.f.push(r=>re.test(String(r[c]))); return this; }
  ilike(c,v){ const re=new RegExp('^'+String(v).replace(/%/g,'.*')+'$','i'); this.f.push(r=>re.test(String(r[c]))); return this; }
  is(c,v){ this.f.push(r=>r[c]===v||(v===null&&r[c]==null)); return this; }
  not(){ return this; } or(){ return this; } contains(c,v){ this.f.push(r=>Array.isArray(r[c])&&v.every(x=>r[c].includes(x))); return this; }
  order(c,o){ this.o=[c,!(o&&o.ascending===false)]; return this; }
  limit(n){ this.l=n; return this; } range(a,b){ this.r=[a,b]; return this; }
  single(){ this.one='single'; return this; } maybeSingle(){ this.one='maybe'; return this; }
  then(res,rej){ return Promise.resolve(this.run()).then(res,rej); }
  run(){
    const T = DB[this.t] || (DB[this.t]=[]); let out;
    const app = r => this.f.every(fn=>fn(r));
    if(this.op==='insert'){ const ps=[].concat(this.pl).map(p=>Object.assign({id:++nid,created_at:new Date().toISOString(),updated_at:new Date().toISOString()},p)); T.push(...ps); out=ps; }
    else if(this.op==='update'){ out=T.filter(app); out.forEach(r=>Object.assign(r,this.pl,{updated_at:new Date().toISOString()})); }
    else if(this.op==='upsert'){ out=[]; [].concat(this.pl).forEach(p=>{ const k=this.oc.split(','); let r=T.find(x=>k.every(c=>x[c]===p[c])); if(r) Object.assign(r,p); else { r=Object.assign({id:++nid},p); T.push(r); } out.push(r); }); }
    else if(this.op==='delete'){ out=T.filter(app); DB[this.t]=T.filter(r=>!app(r)); }
    else { out=T.filter(app).map(r=>Object.assign({},r)); }
    if(this.o){ const [c,asc]=this.o; out=out.slice().sort((a,b)=>(a[c]>b[c]?1:a[c]<b[c]?-1:0)*(asc?1:-1)); }
    if(this.r) out=out.slice(this.r[0],this.r[1]+1); if(this.l!=null) out=out.slice(0,this.l);
    if(this.one==='single') return out.length===1?{data:out[0],error:null}:{data:null,error:{message:'no row',code:'PGRST116'}};
    if(this.one==='maybe') return {data:out[0]||null,error:null};
    return {data:out,error:null};
  }
}
export function createClient(){
  const user={id:'demo-user',email:'demo@ejemplo.com'};
  const session={access_token:'demo',refresh_token:'demo',expires_at:Math.floor(Date.now()/1000)+86400,user};
  let cbs=[];
  return {
    from:t=>new Q(t),
    rpc:async()=>({data:null,error:null}),
    functions:{invoke:async()=>({data:{calendars:[],events:[]},error:null})},
    auth:{
      getSession:async()=>({data:{session},error:null}), getUser:async()=>({data:{user},error:null}), refreshSession:async()=>({data:{session},error:null}),
      onAuthStateChange:cb=>{ cbs.push(cb); setTimeout(()=>cb('INITIAL_SESSION',session),0); return {data:{subscription:{unsubscribe(){}}}}; },
      signInWithPassword:async()=>({data:{session,user},error:null}), signOut:async()=>({error:null})
    },
    storage:{from:()=>({createSignedUrls:async p=>({data:(p||[]).map(x=>({path:x,signedUrl:''})),error:null}),createSignedUrl:async()=>({data:{signedUrl:''},error:null}),upload:async()=>({data:{},error:null}),remove:async()=>({data:[],error:null}),list:async()=>({data:[],error:null}),download:async()=>({data:null,error:{message:'demo'}})})}
  };
}
