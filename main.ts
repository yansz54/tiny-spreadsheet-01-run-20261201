import{readdirSync as R,readFileSync as F,writeFileSync as W,mkdirSync as M}from'node:fs'
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env
const E=v=>v&&typeof v=='object',th=e=>{throw e}
const[V,A,Y,D,Z,U,G]=['#VALUE!','#N/A','#REF!','#DIV/0!','#NAME?','#NUM!','#CIRC!'].map(c=>({e:c}))
const EP=-22091616e5
let m
const TOK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)]
const fin=x=>isFinite(x)?x:th(U)
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const N=v=>typeof v=='number'?v:v==null?0:E(v)?th(v):typeof v=='boolean'?+v:(m=NR.exec(v))?m[2]?+m[1]/100:+m[1]:th(V)
const T=v=>typeof v=='string'?v:v==null?'':E(v)?th(v):typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15)
const B=v=>typeof v=='boolean'?v:E(v)?th(v):v==null?false:typeof v=='number'?v!==0:(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:th(V)
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2
const ord=(a,b)=>{a??=[0,'',false][rk(b)];b??=[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
const lk=(v,l,t)=>{let f=-1;for(const[k,x]of l.entries()){if(x==null||E(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(!t){if(!o)return k}else if(o*t<=0)f=k;else break}return f}
const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5}
function parse(src){
const ts=[]
TOK.lastIndex=0
while(m=TOK.exec(src))ts.push(m)
let i=0
const e=p=>{
let a,t=ts[i++]
if(t[1])a=['l',+t[1]]
else if(t[2])a=['l',t[2].slice(1,-1).replace(/""/g,'"')]
else if(t[3]){const q=t[3].replace(/\$/g,'').split(':'),u=at(q[0]),w=at(q[1]||q[0]);a=['g',Math.min(u[0],w[0]),Math.min(u[1],w[1]),Math.max(u[0],w[0]),Math.max(u[1],w[1]),+!q[1]]}
else if(t[4]){const w=t[4].toUpperCase();if(ts[i]?.[5]==='('){i++;a=['f',w,[]];for(;ts[i]?.[5]!==')';ts[i]?.[5]===','&&i++)a[2].push(e(0));i++}else a=w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['m',w]}
else if(t[5]==='(')a=e(0),i++
else a=['n',t[5],e(6)]
while(ts[i]?.[5]==='%')a=['p',a],i++
while(ts[i]&&P[ts[i][5]]>p)a=['b',ts[i++][5],a,e(P[ts[i-1][5]])]
return a
}
return e(0)
}
const nm=n=>Array.isArray(n)?n[0]==='g'?[n]:n.flatMap(nm):[]
function wb(text){
const cells=new Map(),fr=[]
for(const line of text.split('\n')){
if(!line)continue
const[ref,s]=line.split('\t'),x={c:at(ref)[0],r:at(ref)[1],f:ref}
if(s[0]==='='){x.a=parse(s.slice(1));fr.push(x)}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s
cells.set(x.r*32+x.c,x)
}
const F=[...cells.values()].filter(x=>x.a)
const nb=w=>{const q=nm(w.a);return F.filter(g=>q.some(n=>g.c>=n[1]&g.c<=n[3]&g.r>=n[2]&g.r<=n[4]))}
const circ=new Set()
for(const f of F){
const v=[f],s=nb(f)
while(s.length){
const w=s.pop()
if(w===f){circ.add(f);break}
if(!v.includes(w)){v.push(w);s.push(...nb(w))}
}
}
const get=(c,r)=>{const x=cells.get(r*32+c);if(!x||!x.a)return x?x.v:null;if(circ.has(x))throw G;try{x.v??=ev(x.a)??0}catch(e){x.v=e}return E(x.v)?th(x.v):x.v}
const gv=(c,r)=>{try{return get(c,r)}catch(e){return e}}
const R=n=>n[0]==='g'?n.slice(1,5):null
const cellsOf=(q,g=get)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o}
const nums=a=>{const o=[];for(const n of a){const q=R(n);if(q){for(const v of cellsOf(q))typeof v=='number'&&o.push(v)}else o.push(N(ev(n)))}return o}
const H=(a,i)=>N(ev(a[i]))|0
const C=(a,l,h)=>a.length>=l&&a.length<=h
const ag=(a,f)=>f(nums(a))
const side=(a,l)=>{if(!C(a,1,2))throw V;const t=T(ev(a[0]));const n=a[1]?H(a,1):1;return n<0?th(V):l?t.slice(0,n):n===0?'':t.slice(-n)}
const part=(a,k)=>{if(!C(a,1,1))throw V;const n=N(ev(a[0]))|0;if(n<61|n>2958465)throw U;const t=new Date(EP+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]}
const FN={
SUM:a=>ag(a,x=>fin(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>ag(a,x=>x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):th(D)),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=R(x);if(q){for(const v of cellsOf(q,gv))typeof v=='number'&&n++}else{let v;try{v=ev(x)}catch{v=null}if(typeof v!=='string'&&v!=null)n++;else if(typeof v=='string')try{N(v);n++}catch(e){}}}return n},
IF:a=>{if(!C(a,2,3))throw V;const c=B(ev(a[0]));return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(!C(a,3,4))throw V;const v=ev(a[0])??th(A);const q=R(a[1])||th(V);const col=H(a,2);const ap=a.length<4||B(ev(a[3]));if(col<1||col>q[2]-q[0]+1)throw col<1?V:Y;const k=lk(v,cellsOf([q[0],q[1],q[0],q[3]],gv),ap?1:0);return k<0?th(A):get(q[0]+col-1,q[1]+k)},
INDEX:a=>{if(!C(a,2,3))throw V;const q=R(a[0])||th(V);let row=H(a,1);let col=1;if(a.length===3)col=H(a,2);else if(q[1]===q[3]&&q[2]>q[0])col=row,row=1;if(row<1||col<1||row>q[3]-q[1]+1||col>q[2]-q[0]+1)throw row<1||col<1?V:Y;return get(q[0]+col-1,q[1]+row-1)},
MATCH:a=>{if(!C(a,2,3))throw V;const v=ev(a[0])??th(A);const q=R(a[1])||th(V);const t=a.length<3?1:Math.sign(H(a,2));if(q[3]!==q[1]&&q[2]!==q[0])throw A;const k=lk(v,cellsOf(q,gv),t);return k<0?th(A):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=R(x);for(const v of q?cellsOf(q):[ev(x)])s+=T(v)}return s},
LEFT:a=>side(a,1),
RIGHT:a=>side(a,0),
LEN:a=>{if(!C(a,1,1))throw V;return T(ev(a[0])).length},
DATE:a=>{if(!C(a,3,3))throw V;const p=[H(a,0),H(a,1),H(a,2)];if(p[0]<1900|p[0]>9999)throw U;const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;if(s<61||s>2958465)throw U;return fin(s)},
YEAR:a=>part(a,0),
MONTH:a=>part(a,1),
DAY:a=>part(a,2),
}
function ev(n){
const k=n[0]
if(k==='l')return n[1]
if(k==='g')return n[5]?get(n[1],n[2]):th(V)
if(k==='m')th(Z)
if(k==='n')return n[1]==='+'?ev(n[2]):-N(ev(n[2]))||0
if(k==='p')return N(ev(n[1]))/100
if(k==='f')return FN[n[1]]?FN[n[1]](n[2]):th(Z)
return bn(n[1],ev(n[2]),ev(n[3]))
}
function bn(op,a,b){
if(op==='&')return T(a)+T(b)
if('<=>'.includes(op[0])){
const o=ord(a,b)
return o===0?op==='='||op[1]==='=':o<0?op[0]==='<':op[0]==='>'||op[1]==='>'
}
const x=N(a),y=N(b)
if(op==='+')return fin(x+y)
if(op==='-')return fin(x-y)
if(op==='*')return fin(x*y)
if(op==='/')return y===0?th(D):fin(x/y)
if(!x)return y===0?th(U):y<0?th(D):0
return fin(Math.pow(x,y))
}
const fmt=v=>E(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+v
return fr.map(x=>x.f+'\t'+fmt(gv(x.c,x.r))+'\n').join('')
}
for(const id of R(I)){const o=O+'/'+id;M(o,{recursive:true});W(o+'/values.txt',wb(F(I+'/'+id+'/workbook.txt','utf8')))}
