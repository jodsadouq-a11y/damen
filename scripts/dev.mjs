// Local preview only: runs the built worker on 127.0.0.1 with an in-memory
// database and a fixed demo identity. Never expose this server or deploy it,
// because it signs every visitor in without a password.
import {createServer} from 'node:http'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync,readdirSync} from 'node:fs'
import {createHash} from 'node:crypto'

const port=Number(process.env.PORT||8787),origin='http://127.0.0.1:'+port
const mailOf=u=>u+'@example.test'
const db=new DatabaseSync(':memory:')
for(const f of readdirSync('drizzle').filter(f=>f.endsWith('.sql')).sort())db.exec(readFileSync('drizzle/'+f,'utf8'))

const owner=createHash('sha256').update(mailOf('owner')).digest('hex')
const code=readFileSync('dist/server/index.js','utf8').replace(/^const OWNER=.*;/,'const OWNER="'+owner+'";')
const worker=(await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'))).default

const DB={
 prepare(q){
  const stmt=db.prepare(q);let params=[]
  return {
   bind(...x){params=x;return this},
   all(){return {results:stmt.all(...params)}},
   first(){return stmt.get(...params)||null},
   run(){return {meta:stmt.run(...params)}}
  }
 },
 batch(list){db.exec('BEGIN');try{const rows=list.map(q=>q.run());db.exec('COMMIT');return rows}catch(e){db.exec('ROLLBACK');throw e}}
}
const store=new Map()
const BUCKET={
 async put(k,v){store.set(k,v)},
 async get(k){return store.has(k)?{body:store.get(k)}:null},
 async delete(k){store.delete(k)}
}
const env={DB,BUCKET}
const identity=u=>({'oai-authenticated-user-id':u,'oai-authenticated-user-email':mailOf(u)})

async function call(user,path,data){
 const res=await worker.fetch(new Request(origin+'/api/'+path,{method:data?'POST':'GET',headers:{...identity(user),origin,'content-type':'application/json','x-damen':'1'},body:data?JSON.stringify(data):undefined}),env,{waitUntil(){}})
 const out=await res.json()
 if(!res.ok)throw new Error(path+': '+JSON.stringify(out))
 return out
}

// Fictional members, so the pages are not empty.
const people=[
 ['demo','سارة','رائد أعمال','التقنية الزراعية','فلسطين','أبني حلولًا بسيطة لتتبّع مصدر المنتجات الزراعية.','نبحث عن مزارعين لتجربة نموذجنا الأول في تتبّع زيت الزيتون. ما أهم معلومة تتوقعونها على العبوة؟'],
 ['investor','كريم','مستثمر','التقنية الزراعية','الأردن','مهتم بالشركات الناشئة في مراحلها المبكرة.','نصيحة قبل أول عرض: اكتب رقم العملاء الذين تحدثت معهم قبل أن تكتب توقعات الإيراد.'],
 ['founder','ليان','رائد أعمال','الخدمات اللوجستية','السعودية','أعمل على تسهيل التوصيل للمتاجر الصغيرة.','أنهينا أول أسبوع تجريبي للتوصيل. التحدي الأكبر كان توحيد مواعيد الاستلام.']
]
for(const [u,alias,kind,sector,market,bio,body] of people){
 db.prepare("INSERT INTO access15(id,token,mail,hint,kind,expires,uid,state) VALUES(?,?,?,'','كلاهما',0,?,'active')").run(u,u,u,u)
 await call(u,'community',{op:'profile',alias,kind,sector,market,bio,visible:true})
 // Posting requires an approved professional identity, so review it as the owner.
 await call(u,'path17',{op:'identity',proof:'https://example.test/'+u})
 const {ref}=(await call('owner','path17')).requests.find(r=>r.proof.endsWith('/'+u))
 await call('owner','path17',{op:'decide',ref,state:'approved',note:'demo'})
 // Founders may post only with an approved project.
 if(kind==='رائد أعمال'){
  const project={title:'مشروع '+alias,team:'فريق تجريبي',sector,country:market,currency:market==='السعودية'?'SAR':'ILS',city:market==='السعودية'?'جدة':'طولكرم',goal:100000,share:10,income:0,minimum:500,risks:'بيانات تجريبية',story:bio}
  db.prepare("INSERT INTO proposals VALUES(?,?,?,'accepted',1,'',?)").run('demo-'+u,u,JSON.stringify(project),Date.now())
  db.prepare('INSERT INTO path17 VALUES(?,?)').run('demo-'+u,JSON.stringify({summary:bio,attempts:0,approved:1}))
 }
 await call(u,'community',{op:'post',body})
}
await call('owner','profile',{alias:'إدارة ضامن',kind:'مستثمر'})

const user=process.env.DEMO_USER||'demo'
if(user!=='owner'&&!people.some(p=>p[0]===user))throw new Error('DEMO_USER must be owner, '+people.map(p=>p[0]).join(', '))

createServer(async (req,res)=>{
 try{
  // Only accept direct local requests, not other sites or rebound host names.
  if(req.headers.host!=='127.0.0.1:'+port){res.writeHead(403);res.end('Open '+origin);return}
  const chunks=[];for await(const c of req)chunks.push(c)
  const headers=new Headers()
  for(const [k,v] of Object.entries(req.headers))if(!k.startsWith('oai-'))headers.set(k,String(v))
  for(const [k,v] of Object.entries(identity(user)))headers.set(k,v)
  const hasBody=!['GET','HEAD'].includes(req.method)
  const out=await worker.fetch(new Request(origin+req.url,{method:req.method,headers,body:hasBody?Buffer.concat(chunks):undefined}),env,{waitUntil(){}})
  res.writeHead(out.status,Object.fromEntries(out.headers))
  res.end(Buffer.from(await out.arrayBuffer()))
 }catch(e){console.error(e);if(!res.headersSent)res.writeHead(500);res.end('Error')}
}).listen(port,'127.0.0.1',()=>console.log('Damen preview as "'+user+'": '+origin))
