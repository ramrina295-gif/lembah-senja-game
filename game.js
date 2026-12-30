{
const $=i=>document.getElementById(i),T=16,MW=84,MH=74,KEY='lembah-senja-1';
const h=(t,p,...k)=>{const e=Object.assign(document.createElement(t),p||{});e.append(...k.filter(x=>x!=null));return e};
const ic=(id,l)=>{const c=View.icon(id,l);c.className='ic';return c};
const rnd=n=>Math.random()*n|0,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[rnd(a.length)],lerpN=(a,b,t)=>a+(b-a)*t;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Dunia ---------- */
const G=new Uint8Array(MW*MH),solid=new Uint8Array(MW*MH),at=(x,y)=>y*MW+x; // 0 rumput 1 jalan 2 air 3 ladang 5 kayu 6 batu 7 lantai rumah
const inn=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH,fill=(x,y,w,q,v,m=G)=>{for(let j=y;j<y+q;j++)for(let i=x;i<x+w;i++)m[at(i,j)]=v};
const B=[{k:'home',x:3,y:4,w:5,wall:'#f7e3c0',roof:'#d9573a',sign:'house'},{k:'coop',x:12,y:4,w:3,wall:'#e8b96f',roof:'#c9853a',sign:'hen'},{k:'barn',x:17,y:4,w:5,wall:'#d96a50',roof:'#8a4a5c',sign:'cow'},
 {k:'shop',x:28,y:4,w:5,wall:'#fff1de',roof:'#3f8fa8',sign:'b_lobak'},{k:'smith',x:36,y:4,w:5,wall:'#cfc4c8',roof:'#5d5a80',sign:'hoe'},{k:'hall',x:43,y:4,w:3,wall:'#f7e3c0',roof:'#4a8f5c',sign:'balai'},
 {k:'lib',x:28,y:15,w:4,wall:'#efe0ee',roof:'#7a5fc0',sign:'buku'},{k:'flower',x:43,y:15,w:4,wall:'#fff1de',roof:'#e07a98',sign:'bunga'},{k:'hut',x:28,y:21,w:4,wall:'#bcd8d0',roof:'#3f7f7a',sign:'nila'},
 {k:'warung',x:50,y:4,w:5,wall:'#ffe9c8',roof:'#e08a2e',sign:'nasi'},{k:'klinik',x:58,y:4,w:4,wall:'#f4fbf6',roof:'#3f9f8f',sign:'jamu'},{k:'mine',x:72,y:6,w:5,wall:'#8c8398',roof:'#5d5a80',sign:'hammer'},
 {k:'kebun',x:50,y:15,w:4,wall:'#e4efc8',roof:'#4a9c6a',sign:'semangka'},{k:'jaka',x:68,y:15,w:4,wall:'#e8d3b0',roof:'#8a5a48',sign:'emas'}];
const WAT=new Uint8Array(MW*LH);
fill(3,14,18,8,3);fill(0,25,MW,3,2);fill(0,42,MW,4,4);fill(0,46,MW,LH-46,2);for(let y=31;y<42;y++)for(let x=53;x<75;x++)if(((x-63.5)/9.6)**2+((y-36.5)/4.4)**2<1)G[at(x,y)]=2;for(let i=0;i<WAT.length;i++)WAT[i]=G[i]==2?1:0;
fill(4,12,73,1,1);fill(52,7,1,5,1);fill(60,7,1,5,1);fill(74,9,1,3,1);fill(49,12,1,7,1);fill(49,18,5,1,1);fill(66,12,1,7,1);fill(66,18,6,1,1);fill(63,12,2,13,1);fill(63,28,2,5,1);fill(58,12,1,3,1);fill(55,15,7,6,6);fill(62,18,1,1,1);fill(23,32,2,10,1);fill(5,7,1,5,1);fill(30,7,1,5,1);fill(38,7,1,5,1);fill(44,7,1,5,1);fill(13,7,1,4,1);fill(23,12,2,13,1);fill(23,28,2,4,1);fill(16,10,1,2,1);
fill(34,13,8,8,6);fill(37,12,2,1,6);fill(30,18,4,1,1);fill(42,18,4,1,1);fill(33,18,1,7,1);fill(24,24,9,1,1);
fill(23,25,2,3,5);fill(9,24,2,3,5);fill(63,25,2,3,5);fill(63,33,2,3,5);fill(23,46,2,3,5);const CLIFF=[];for(let y=1;y<11;y++)for(let x=65;x<83;x++)if(y<4||y<6&&x>67||y<9&&x>69&&(x<72||x>76)||x>78)CLIFF.push([x,y]);CLIFF.forEach(p=>solid[at(...p)]=1);
for(const b of B){fill(b.x,b.y,b.w,3,1,solid);b.d=b.x+(b.w>>1)}
for(let i=0;i<G.length;i++)if(G[i]==2||i>=LH*MW)solid[i]=1;
const BIN=[9,8],TR=[18,7],FT=[37,16],LAMPS=[[33,13],[42,13],[26,11],[8,11],[33,21],[42,21],[22,23],[50,13],[57,11],[65,13],[72,11],[62,23],[62,29],[22,41],[25,33]],BENCH=[[56,16],[60,16],[56,20],[60,20]];BENCH.forEach(p=>solid[at(...p)]=1);
solid[at(...BIN)]=1;fill(...TR,2,1,1,solid);fill(...FT,2,2,1,solid);LAMPS.forEach(l=>solid[at(...l)]=1);
const FEN=[];for(let x=11;x<=22;x++)if(x!=16)FEN.push([x,10,0]);for(let y=7;y<10;y++)FEN.push([11,y,1],[22,y,1]);FEN.forEach(f=>solid[at(f[0],f[1])]=1);
const TREES=[],addTree=(x,y,edge)=>{if(solid[at(x,y)]||G[at(x,y)])return;TREES.push({x,y,edge,k:hash(x,y)<.4?1:hash(y,x)<.5?2:0,hp:3});solid[at(x,y)]=1};
for(let x=0;x<MW;x++){addTree(x,0,1);if(hash(x,5)<.45)addTree(x,1,1)}for(let y=1;y<42;y++){addTree(0,y,1);addTree(MW-1,y,1)}
const NOTREE=[[53,8],[57,19],[73,10],[54,9],[69,19],[61,8],[59,19],[64,30],[53,19],[57,20],[27,42]];
for(let y=29;y<33;y++)for(let x=1;x<47;x++)if(hash(x*3,y*7)<.27&&!(x>20&&x<28))addTree(x,y);
for(let y=33;y<41;y++)for(let x=1;x<52;x++)if(hash(x*3,y*7)<.3-(y>38?.15:0)&&!(x>20&&x<28))addTree(x,y);
for(let y=29;y<41;y++)for(let x=52;x<83;x++)if(hash(x*3,y*7)<.13&&(x<61||x>66))addTree(x,y);
for(let y=13;y<24;y++)for(let x=48;x<83;x++)if(hash(x*3,y*7)<.1&&!NOTREE.some(p=>Math.abs(p[0]-x)+Math.abs(p[1]-y)<2))addTree(x,y);
[[25,8],[9,3],[24,4],[26,15],[26,20],[1,9],[2,23],[15,23],[35,23],[40,23],[45,22],[22,15],[25,3],[34,4],[42,3],[1,17],[47,4],[48,9],[56,5],[64,6],[64,9],[67,8]].forEach(p=>addTree(...p));
TREES.push({x:58,y:17,edge:1,k:2,hp:3,big:1});solid[at(58,17)]=1;
const treeAt=(x,y)=>TREES.findIndex(t=>t.x==x&&t.y==y),bAt=(x,y)=>B.find(b=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+3);

const base=solid.slice(),KEEP=[[29,12],[21,23],[25,30],[7,8],[6,13],[10,11],[42,11],[40,8],[32,8],[27,13],[26,24],[31,24],[31,19],...NOTREE];
const inside=()=>S.y>=RY*T,mining=()=>zone(S.x,S.y)==2,doorX=()=>RX+(RW[S.up.house-1]>>1);
// Petak yang tak bisa dilewati: dasar peta, batu, dan perabot
function block(){solid.set(base);for(const r of S.rocks)solid[at(r[0],r[1])]=1;const w=RW[S.up.house-1];fill(RX,RY,w,RD,0,solid);fill(RX,RY,w,RD,7);for(const f of ROOM(S))fill(RX+f.x,RY+f.y,f.w,f.d,1,solid);solid[at(doorX(),RY+RD)]=0;
 const m=S.mine;fill(MX,MY,CW,CH,1,solid);fill(MX,MY,CW,CH,8);if(m.f){for(let i=0;i<CW*CH;i++)if(m.open[i]=='1')solid[at(MX+i%CW,MY+(i/CW|0))]=0;for(const r of m.rocks)solid[at(r[0],r[1])]=1;if(m.dn)solid[at(...m.dn)]=1;if(m.box)solid[at(...m.box)]=1}}
/* ---------- Tambang ---------- */
// Satu lantai: gua acak yang pasti tersambung, batu di dalamnya, lumpi, dan tangga turun
function makeFloor(f){const m=S.mine,I=(x,y)=>y*CW+x;let L,seen;for(let k=0;k<40;k++){const sd=Math.random()*900,op=(x,y)=>x>0&&y>0&&x<CW-1&&y<CH-1&&(Math.abs(x-8)<2&&y<4||hash(x*7+sd|0,y*13)*.45+(Math.sin(x*.9+sd)+Math.cos(y*1.1+sd*2)+2)*.14<.62);
  L=[[8,1]];seen=new Set([I(8,1)]);for(let i=0;i<L.length;i++)for(const [a,b]of DV){const x=L[i][0]+a,y=L[i][1]+b;if(op(x,y)&&!seen.has(I(x,y))){seen.add(I(x,y));L.push([x,y])}}if(L.length>85)break}
 m.f=f;m.max=Math.max(m.max,f);m.open=Array.from({length:CW*CH},(_,i)=>seen.has(i)?'1':'0').join('');m.rocks=[];m.foes=[];m.dn=m.box=null;m.n=0;
 const far=L.filter(([x,y])=>Math.hypot(x-8,y-1)>2.2),fr=[];
 for(const [x,y]of far){if(Math.random()>.36){fr.push([x,y]);continue}const r=Math.random();let t=0,c=0;for(const [k,p]of[[7,f>14?.012+f*.0006:0],[6,f>20?.05:0],[5,f>10?.045:0],[4,f>2?.04:0],[3,f>15?.1+(f-15)*.008:0],[2,f>7?.17:0],[1,f<13?.3:.14]])if(r<(c+=p)){t=k;break}m.rocks.push([MX+x,MY+y,t,[2,3,5,7,5,6,8,10][t]+(f/10|0)])}
 const take=()=>fr.splice(rnd(fr.length),1)[0];
 if(f==DEEP){if(!m.won){const [x,y]=fr.reduce((a,b)=>b[1]>a[1]?b:a);fr.splice(fr.findIndex(p=>p[0]==x&&p[1]==y),1);m.box=[MX+x,MY+y]}}else if(Math.random()<.15){const [x,y]=take();m.dn=[MX+x,MY+y]}
 if(f>1&&f%5)for(let i=Math.min(4,1+(f/7|0));i--;){const p=fr.filter(p=>p[1]>5);if(!p.length)break;const [x,y]=pick(p);m.foes.push({x:(MX+x+.5)*T,y:(MY+y+.6)*T,hp:3+(f/6|0)})}}
function goMine(f){mode='fade';P.path=P.then=null;fish=null;const e=$('fade');e.children[0].textContent='Lantai '+f;e.children[1].textContent=CAVE[Math.min(2,(f-1)/10|0)].n;e.classList.add('on');beep(220,.3,'triangle',.1,0,110);setTimeout(()=>{makeFloor(f);block();S.x=(MX+8.5)*T;S.y=(MY+1.8)*T;S.dir=0;P.mv=0;P.hurt=0;setTimeout(()=>{e.classList.remove('on');mode='play'},450)},480)}
function outMine(){mode='fade';P.path=P.then=null;const e=$('fade');e.children[0].textContent=e.children[1].textContent='';e.classList.add('on');beep(180,.25,'triangle',.1,0,340);setTimeout(()=>{S.x=74.5*T;S.y=9.7*T;S.dir=0;P.mv=0;S.mine.f=0;block();e.classList.remove('on');mode='play';save(0)},460)}
const lifts=()=>{const r=[1];for(let f=5;f<S.mine.max;f+=5)r.push(f);if(S.mine.max>1)r.unshift(S.mine.max);return r};
function mineP(){const m=S.mine;panel(mining()?'Lift tambang':'Tambang Bukit Timur',[h('p',{},m.max?`Lantai terdalam yang pernah kamu capai: ${m.max} dari ${DEEP}. Lift bisa langsung ke sana, ke lantai 1, dan ke setiap lima lantai. Bijih dan permata bisa ditempa di bengkel Raka.`:`Tambang ini ${DEEP} lantai. Pecahkan batu dengan palu sampai tangga turun muncul. Makin dalam, makin berharga isinya.`),h('div',{className:'row'},...lifts().map(f=>btn(f==m.max&&f>1?`Lanjut ke lantai ${f}`:'Lantai '+f,()=>{close();goMine(f)},{className:f==m.f||f!=m.max&&m.max>1?'':'go',disabled:mining()&&f==m.f}))),mining()?btn('Keluar ke permukaan',()=>{close();outMine()}):h('p',{},'Sentuhan lumpi menguras tenaga. Kalau tenagamu habis atau lewat tengah malam, kamu pingsan dan dibawa pulang.')])}
function mineAct(tx,ty){const m=S.mine,cx=tx*T+8,cy=ty*T+8,tool=TOOLS[S.tool][0],arm=['hammer','axe','hoe','sickle'].includes(tool);
 if(tx==MX+8&&ty==MY)return{t:'Lift',f:mineP};
 const fo=m.foes.find(e=>Math.hypot(e.x-cx,e.y-cy)<13);
 if(fo)return arm?{t:'Pukul',f:()=>{if(!use(1,'tambang'))return;swing(tool,()=>{if(Math.hypot(fo.x-S.x,fo.y-S.y)>34)return;fo.hp-=S.up[tool]+(tool=='hammer'?1:0);const d=Math.hypot(fo.x-S.x,fo.y-S.y)||1;fo.kx=(fo.x-S.x)/d*130;fo.ky=(fo.y-S.y)/d*130;fo.hit=.3;beep(300,.12,'sine',.12,0,90);const c=CAVE[Math.min(2,(m.f-1)/10|0)].c;View.burst(fo.x/T,.3,fo.y/T,[c,'#fff'],fo.hp>0?8:26,{v:1.8,up:2.6});if(fo.hp<=0){m.foes.splice(m.foes.indexOf(fo),1);S.stat.foe++;xp('tambang',6+m.f/3);if(Math.random()<.55)gain(Math.random()<.2?m.f>20?'rubi':m.f>10?'safir':'ametis':m.f>18?'emas':m.f>8?'perak':'tembaga');sfx.get()}})}}:{t:'Ambil palu',f:()=>setTool(6)};
 if(m.dn&&m.dn[0]==tx&&m.dn[1]==ty)return{t:'Turun',f:()=>goMine(m.f+1)};
 if(m.box&&m.box[0]==tx&&m.box[1]==ty)return{t:'Ambil kristal',f:()=>swing('pick',()=>{m.box=null;m.won=1;block();gain('kristal');sfx.win();View.burst(tx+.5,.6,ty+.5,['#ff8a5c','#ffd23f','#fff','#f27aa0'],110,{v:3,up:6,g:5,t:2.4,s:.08});talk('kristal','Kristal Senja! Cahayanya hangat seperti matahari terbenam. Kakekmu pernah mencarinya seumur hidup.',[['Bawa pulang',()=>{close();save(1)}]])})};
 const rk=m.rocks.find(r=>r[0]==tx&&r[1]==ty);if(!rk)return null;
 return tool!='hammer'?{t:'Ambil palu',f:()=>setTool(6)}:{t:'Pecahkan',f:()=>{if(!use(2,'tambang'))return;swing('hammer',()=>{const l=S.up.hammer,t=rk[2];rk[3]-=l+(lvl('tambang')>=5?1:0);View.burst(tx+.5,.5,ty+.4,['#c9c4d0','#97909f',ORE[t]||'#fff'],rk[3]>0?9:24,{v:2,up:3});sfx.rock();if(rk[3]>0)return;
  m.rocks.splice(m.rocks.indexOf(rk),1);m.n++;S.stat.rock++;const x2=bonus('tambang');add('batu',1);if(t)gain(ORES[t],(t<4?1+rnd(2)+Math.max(0,l-2):1)+x2);else gain('batu',1+x2);xp('tambang',[4,6,9,14,10,14,20,40][t]);sfx.get();
  if(!m.dn&&m.f<DEEP&&(Math.random()<.08+m.n*.04||!m.rocks.length)){m.dn=[tx,ty];sfx.win();toast('Tangga turun ditemukan!')}block()})}}}
function moveFoes(dt){const m=S.mine;P.hurt=Math.max(0,(P.hurt||0)-dt);for(const e of m.foes){e.hit=Math.max(0,(e.hit||0)-dt);const dx=S.x-e.x,dy=S.y-e.y,d=Math.hypot(dx,dy)||1,v=16+m.f*.5;let vx=0,vy=0;if(d<80&&d>7&&!P.hurt){vx=dx/d*v;vy=dy/d*v}vx+=e.kx||0;vy+=e.ky||0;e.kx=(e.kx||0)*Math.exp(-dt*9);e.ky=(e.ky||0)*Math.exp(-dt*9);if(free(e.x+vx*dt,e.y))e.x+=vx*dt;if(free(e.x,e.y+vy*dt))e.y+=vy*dt;
  if(d<11&&!P.hurt&&!(P.jh>.2)&&mode=='play'){P.hurt=1.6;S.st=Math.max(0,S.st-(6+m.f/4)*(S.jimat.rubi?.5:1));sfx.bad();View.burst(S.x/T,.8,S.y/T,['#ff8a8a','#fff'],12,{v:1.6});e.kx=-dx/d*150;e.ky=-dy/d*150;toast('Aduh! Tenaga berkurang');if(S.st<=0)return sleep(1)}}}
/* ---------- Level keahlian ---------- */
const lvl=k=>lvOf(S.xp[k]),level=()=>1+Object.keys(SKILL).reduce((a,k)=>a+lvl(k)-1,0),bonus=k=>Math.random()<(lvl(k)-1)*.04?1:0;
function xp(k,n){const a=lvl(k);S.xp[k]+=n;const b=lvl(k);if(b>a){S.maxSt+=2*(b-a);S.st=Math.min(S.maxSt,S.st+20);sfx.win();toast(`${SKILL[k][0]} naik ke level ${b}!`);View.burst(S.x/T,1.5,S.y/T,['#ffd23f','#fff','#ff8a5c'],46,{v:2.2,up:4.5,g:5,t:1.6})}}
function skills(){panel('Level '+level(),[h('p',{},'Keahlian naik sendiri saat dipakai. Setiap level mengurangi tenaga yang terpakai 5%, menambah peluang hasil ganda 4%, dan menambah tenaga maksimal 2.'),...Object.entries(SKILL).map(([k,[n,i,d]])=>{const l=lvl(k),a=lvAt(l),b=lvAt(l+1),q=l>9?1:(S.xp[k]-a)/(b-a),br=h('div',{className:'xp'},h('i'));br.firstChild.style.width=q*100+'%';return h('div',{className:'it'},ic(i),h('div',{},`${n}, level ${l}`,br,h('small',{},l>9?'Sudah level tertinggi':`${Math.floor(S.xp[k]-a)}/${b-a} menuju level ${l+1}. Naik dengan ${d}.${k=='tambang'&&l<5?' Level 5: pukulan palu lebih kuat.':''}`)))})])}
/* ---------- Usaha di timur ---------- */
function warung(){const L=['nasi','supL','dadar','bakarI','bakarJ','sambal','supJ'];panel('Warung Mbok Sri',[h('p',{},`Uangmu ${S.gold.toLocaleString('id-ID')} G. Masakan matang, cocok untuk bekal ke tambang.`),...L.map(k=>{const p=ITEMS[k].buy||Math.round(ITEMS[k].sell*1.5/10)*10;return row(k,`${ITEMS[k].n}${S.inv[k]?' (punya '+S.inv[k]+')':''}`,`${p} G, tenaga +${ITEMS[k].e}`,btn('Beli',()=>buy(p,()=>add(k),warung),{className:'go'}))})])}
function klinik(){panel('Klinik Dewi',[h('p',{},`Uangmu ${S.gold.toLocaleString('id-ID')} G`),row('jamu',ITEMS.jamu.n,`${ITEMS.jamu.buy} G, tenaga +${ITEMS.jamu.e}. Bisa dibawa.`,btn('Beli',()=>buy(ITEMS.jamu.buy,()=>add('jamu'),klinik),{className:'go'})),row('herba','Pijat pemulihan','350 G, tenaga langsung penuh',btn('Pijat',()=>buy(350,()=>{S.st=S.maxSt;toast('Badan terasa segar')},klinik),{className:'go',disabled:S.st>=S.maxSt}))])}
function jual(){const L=ORES.concat('kristal').filter(k=>S.inv[k]),v=k=>Math.round(ITEMS[k].sell*1.25),j=(k,n)=>{const g=v(k)*n;add(k,-n);S.gold+=g;S.stat.earn+=g;sfx.coin();jual()};panel('Rumah Pak Jaka',[h('p',{},'Pak Jaka membayar tunai untuk hasil tambang, 25% di atas kotak kirim. Sisakan bijih dan permata untuk menempa alat dan jimat di bengkel Raka.'),...L.map(k=>row(k,`${ITEMS[k].n} ×${S.inv[k]}`,v(k)+' G per buah',btn('Jual 1',()=>j(k,1)),btn('Semua',()=>j(k,S.inv[k]),{className:'go'}))),...(L.length?[]:[h('p',{},'Kamu belum membawa hasil tambang.')])])}
const paint=s=>View.setSeason(s);

/* ---------- Status ---------- */
let S=null,playing=false,mode='title'; // title play talk panel fade
const fresh=(name,look)=>({v:3,name,look,day:1,season:0,year:1,min:360,gold:500,st:100,maxSt:100,tool:0,seed:'b_lobak',inv:{b_lobak:8},tiles:{},cut:{},forage:[],animals:[],fed:0,pen:0,npc:Object.fromEntries(Object.keys(NPC).map(k=>[k,{h:0,talk:0,gift:0,met:0}])),ship:{},wx:0,up:{hoe:1,can:1,axe:1,rod:1,sickle:1,hammer:1,house:1},rocks:[],weeds:[],chest:{},next:0,warm:0,deco:{wall:0,floor:0,rug:0,bed:0,own:{}},spouse:'',goal:0,fest:0,stat:{hoe:0,plant:0,water:0,days:0,met:0,harvest:0,fish:0,fest:0,earn:0,rock:0,cook:0,foe:0},mine:{f:0,max:0,won:0,tip:0,open:'',rocks:[],foes:[],dn:null,box:null,n:0},xp:{tani:0,tambang:0,ikan:0,hutan:0,ternak:0},skip:0,jimat:{},x:5.5*T,y:8*T,dir:0,snd:1,vm:.7,va:.8,t:0});
const P={path:null,then:null,fr:0,mv:0,swing:0,dur:1,sw:'',cb:null,ang:0,show:null,lie:0,hold:0},N={};
let fish=null,db=null,uid=null,cloudBusy=false;
const local=()=>{try{const s=JSON.parse(localStorage.getItem(KEY));return s&&s.v?s:null}catch{return null}};
const upg=s=>{const f=fresh(s.name,s.look);if(s.v<2){s.v=2;if(s.goal>=6)s.goal+=3}for(const k of['npc','up','stat','deco','mine','xp'])s[k]={...f[k],...s[k]};
 if(s.v<3){s.v=3;s.cut={};if(s.y>=640)s.y+=(RY-40)*T;if(s.goal>=9){s.skip=s.goal-9;s.goal=9}const q=s.stat;s.xp={tani:q.harvest*8+q.plant*2,tambang:q.rock*5,ikan:q.fish*10,hutan:q.days*4,ternak:s.animals.reduce((a,b)=>a+b.h/5,0)};for(const k in s.xp)s.maxSt+=2*(lvOf(s.xp[k])-1)}return{...f,...s}};
function save(cloud){if(!S)return;if(P.jp?.to){[S.x,S.y]=P.jp.to;P.jp=null;P.jh=0}S.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}
 if(cloud&&db&&uid&&!cloudBusy){cloudBusy=true;db.doc('data/users/'+uid+'/save').set({t:S.t,json:JSON.stringify(S)}).catch(()=>{}).finally(()=>cloudBusy=false)}}
const has=(id,n=1)=>(S.inv[id]||0)>=n,add=(id,n=1)=>{S.inv[id]=(S.inv[id]||0)+n;if(S.inv[id]<=0)delete S.inv[id]};
const inSeason=()=>Object.keys(CROPS).filter(k=>CROPS[k].s==S.season);
const isFest=()=>S.day==10&&S.min>=540&&S.min<1020;

/* ---------- Suara ---------- */
let AC=null,bus=null;
for(const f of['suara.js','musik.js']){const e=document.createElement('script');e.src=f;e.async=true;document.head.append(e)}
const bufs={},layers={},MUS={siang:1,malam:1,tambang:1},nowT=()=>AC.currentTime,fadeTo=(p,v,k)=>p.setTargetAtTime(v,nowT(),k);
const snd=()=>{if(!AC)try{AC=new AudioContext();const g=(to,v)=>{const n=AC.createGain();n.gain.value=v;n.connect(to);return n},cmp=AC.createDynamicsCompressor();cmp.connect(AC.destination);const all=g(cmp,1.8),f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=18000;f.connect(all);bus={all,mus:g(all,.6),amb:g(f,.8),fx:g(all,.8),f};mixS()}catch{AC=null}if(AC&&!document.hidden)AC.resume?.().catch?.(()=>{})};
// Rekaman dibuka saat pertama kali dibutuhkan
function buf(n){if(bufs[n])return bufs[n].b;const t=window.SND?.[n];if(!t||!AC)return null;const e=bufs[n]={b:null};const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<u.length;i++)u[i]=s.charCodeAt(i);AC.decodeAudioData(u.buffer).then(b=>e.b=b).catch(()=>{});return null}
function fx(n,v=.6,rate=1,jit=.06){if(!AC||AC.state!='running'||S&&!S.snd)return false;const b=buf(n);if(!b)return false;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;s.playbackRate.value=rate*(1+(Math.random()*2-1)*jit);g.gain.value=v;s.connect(g).connect(bus.fx);s.start();return true}
// Lapisan berulang: tiap putaran bersilangan dengan putaran berikutnya sehingga sambungannya tak terdengar
function layer(n,v){let l=layers[n];if(!l){if(v<=0)return;l=layers[n]={g:AC.createGain(),v:0,next:0,live:[]};l.g.gain.value=0;l.g.connect(MUS[n]?bus.mus:bus.amb)}
 if(l.v!=v){l.v=v;fadeTo(l.g.gain,v,MUS[n]?1.3:.8);if(!v)l.off=nowT()+7}
 if(!v){if(l.off&&nowT()>l.off){l.live.forEach(s=>{try{s.stop()}catch{}});l.g.disconnect();delete layers[n];if(MUS[n])delete bufs[n]}return}
 const b=buf(n);if(!b||nowT()<l.next-1)return;const X=MUS[n]?2.5:1.5,t=Math.max(nowT()+.05,l.next),d=b.duration,s=AC.createBufferSource(),e=AC.createGain();s.buffer=b;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(1,t+(l.next?X:.4));e.gain.setValueAtTime(1,t+d-X);e.gain.linearRampToValueAtTime(0,t+d);s.connect(e).connect(l.g);s.start(t);l.next=t+d-X;l.live.push(s);s.onended=()=>{e.disconnect();l.live=l.live.filter(q=>q!=s)}}
// Apa yang terdengar sekarang: tergantung jam, musim, cuaca, dan jarak ke air
function scape(){const o={siang:0,malam:0,tambang:0,burung:0,jangkrik:0,hujan:0,ombak:0,sungai:0,gua:0},W=playing?S:null;if(!W){o.siang=.8;o.burung=.4;return o}
 const z=zone(W.x,W.y),m=W.min,n=clamp((m-1090)/90,0,1)+clamp((350-m)/40,0,1),x=z?5.5:W.x/T,y=z?7:W.y/T,wet=W.wx&&W.season<3,near=(d,r)=>clamp(1-d/r,0,1)**1.6;
 if(z==2){o.tambang=.8;o.gua=.7;return o}
 o[n>.5?'malam':'siang']=isFest()?1:.8;const q=wet?.25:W.wx?.4:1;o.burung=(1-n)*q*[.75,.6,.45,.12][W.season];o.jangkrik=n*q*[.4,.55,.4,0][W.season];o.hujan=wet?.85:0;
 o.sungai=.55*near(Math.max(0,25-y,y-28),8);o.sungai=Math.max(o.sungai,.3*near(Math.max(0,Math.hypot((x-63.5)/9.6,(y-36.5)/4.4)-1)*5,6));o.ombak=.9*near(Math.max(0,46-y),14);return o}
let cluck=0;
function mixS(){if(!AC||!bus||AC.state!='running')return;const on=S&&!S.snd?0:1.8,z=playing?zone(S.x,S.y):0,o=scape();fadeTo(bus.all.gain,on,.15);fadeTo(bus.mus.gain,.75*(S?S.vm:.7),.2);fadeTo(bus.amb.gain,(S?S.va:.8)*(z==1?.45:1),.4);fadeTo(bus.fx.gain,S?S.va:.8,.2);fadeTo(bus.f.frequency,z==1?650:18000,.3);if(on)for(const k in o)layer(k,Math.round(o[k]*50)/50);
 for(const k of['langkah','dig','petik'])buf(k);
 if(playing&&mode=='play'&&!z&&S.min<1140&&(cluck-=.25)<0){cluck=4+Math.random()*7;let b=null,m=9;for(const a of S.animals){if(a.in)continue;const d=Math.hypot(a.x-S.x,a.y-S.y)/T;if(d<m){m=d;b=a}}if(b)fx(b.k=='hen'?'ayam':'sapi',.4*(1-m/9),1,.1)}}
setInterval(mixS,250);
for(const e of['pointerdown','keydown','touchend'])document.addEventListener(e,snd,{passive:true});
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume()});
function beep(f,d=.12,type='square',v=.05,w=0,sl=0){if(!AC||!bus||!S?.snd)return;const o=AC.createOscillator(),g=AC.createGain(),t=nowT()+w;o.type=type=='square'?'triangle':type;o.frequency.setValueAtTime(f,t);if(sl)o.frequency.exponentialRampToValueAtTime(sl,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0004,t+d);o.connect(g).connect(bus.fx);o.start(t);o.stop(t+d+.02)}
const sfx={dig:()=>fx('dig',.7)||beep(160,.1,'triangle',.16,0,70),water:()=>fx('siram',.45),splash:()=>fx('cebur',.7),rock:()=>fx('palu',.75)||beep(420,.09,'square',.08,0,150),get:()=>{fx('petik',.45);[660,880].forEach((f,i)=>beep(f,.12,'sine',.035,i*.07))},coin:()=>fx('koin',.6)||beep(988,.14,'sine',.04),bad:()=>beep(180,.16,'triangle',.06,0,120),win:()=>[523,659,784,1047].forEach((f,i)=>beep(f,.35,'triangle',.05,i*.12)),chop:()=>fx('tebang',.75)||beep(240,.08,'sawtooth',.07,0,90),talk:()=>beep(520,.05,'sine',.03)};

/* ---------- Antarmuka ---------- */
function toast(t,i){const p=h('p',{className:'box'},t);$('toast').append(p);while($('toast').children.length>3)$('toast').firstChild.remove();setTimeout(()=>p.remove(),2600)}
let hudKey='';
function hud(){const g=GOALS[S.goal],m=S.min-S.min%10,k=[S.day,S.season,m,S.gold,S.st|0,S.tool,S.seed,S.inv[S.seed],S.goal,g&&g[1](S),S.wx,Object.values(S.up),inside(),S.mine.f,mining(),level(),S.maxSt].join();if(k==hudKey)return;hudKey=k;
 $('date').textContent=`${SE[S.season]} ${S.day}`;$('clock').textContent=String(m/60|0).padStart(2,0)+':'+String(m%60).padStart(2,0);$('lvb').textContent='Level '+level();$('wx').textContent=mining()?'Lantai '+S.mine.f:isFest()?'Festival':S.wx?(S.season==3?'Salju':'Hujan'):'Cerah';$('gold').textContent=S.gold.toLocaleString('id-ID')+' G';
 const i=$('st').firstChild;i.style.width=S.st/S.maxSt*100+'%';i.style.background=S.st<20?'var(--hot)':'';
 $('goal').hidden=!g;if(g)$('goal').textContent=`${g[0]} (${Math.min(g[1](S),g[2])}/${g[2]})`;
 $('bar').replaceChildren(...TOOLS.map(([id,n],i)=>{const sd=id=='seed',b=h('button',{title:`${sd&&has(S.seed)?ITEMS[S.seed].n:n} (${i+1})`,ariaLabel:n,className:S.tool==i?'on':'',onclick:()=>setTool(i)},ic(sd?S.seed:id,sd?0:S.up[id]));if(sd)b.append(h('em',{},String(S.inv[S.seed]||0)));return b}))}
function setTool(i){if(mode!='play'||P.swing>0)return;if(i==S.tool&&i!=4)i=7;P.hold=3;if(i==4){const own=Object.keys(S.inv).filter(k=>ITEMS[k].seed);if(own.length){const j=own.indexOf(S.seed);S.seed=j<0?own[0]:S.tool==4?own[(j+1)%own.length]:S.seed}}S.tool=i;fish=null;sfx.talk();$('toast').replaceChildren();toast(i==4&&has(S.seed)?ITEMS[S.seed].n:TOOLS[i][1]+(S.up[TOOLS[i][0]]>1?' '+LVN[S.up[TOOLS[i][0]]]:''))}
function panel(title,kids){fish=null;P.path=null;mode='panel';$('talk').hidden=true;$('mt').textContent=title;$('body').replaceChildren(...kids);if($('modal').hidden){$('modal').hidden=false;$('mx').focus()}}
function close(){P.talkTo='';P.glad=0;if(mode=='panel'||mode=='talk'){$('modal').hidden=$('talk').hidden=true;mode='play';document.activeElement?.blur?.()}}
const btn=(t,f,o={})=>h('button',{textContent:t,onclick:f,...o});
const row=(id,n,sub,...b)=>h('div',{className:'it'},ic(id),h('div',{},n,h('small',{},sub)),...b);
const hearts=n=>'♥'.repeat(n/100|0)+'♡'.repeat(10-(n/100|0));
function talk(id,text,opts){fish=null;P.path=null;mode='talk';$('modal').hidden=true;const d=NPC[id],c=d?View.portrait(d.look):View.icon(id);P.talkTo=d?id:'';
 $('talk').replaceChildren(c,h('div',{},d?h('h2',{},d.n+' '):null,d?h('span',{className:'hearts'},hearts(S.npc[id].h)):null,h('p',{},text),h('div',{className:'row'},...(opts||[['Sampai nanti',close]]).map(([t,f],i)=>btn(t,f,{className:i?'':'go'})))));$('talk').hidden=false;$('talk').querySelector('button').focus({preventScroll:true});sfx.talk()}
function bag(){const it=Object.keys(S.inv);panel('Tas',it.length?it.map(k=>{const d=ITEMS[k];return row(k,`${d.n} ×${S.inv[k]}`,[d.sell&&`Jual ${d.sell} G`,d.e&&`Tenaga +${d.e}`,LVC.some(c=>c&&c[1]==k)&&'Bahan alat di bengkel Raka',JIMAT[k]&&'Bahan jimat di bengkel Raka',d.seed&&`Musim ${SE[CROPS[d.seed].s].toLowerCase()}, ${CROPS[d.seed].d} hari`].filter(Boolean).join(', ')||'Barang khusus',d.e?btn('Makan',()=>{add(k,-1);S.st=Math.min(S.maxSt,S.st+d.e);close();swing('eat',()=>{sfx.get();toast(`Tenaga +${d.e}`)},.9)},{disabled:S.st>=S.maxSt}):null,d.seed?btn('Pegang',()=>{S.seed=k;S.tool=4;close()}):null)}):[h('p',{},'Tasmu masih kosong.')])}
function shipP(){const it=Object.keys(S.inv).filter(k=>ITEMS[k].sell),tot=Object.entries(S.ship).reduce((a,[k,n])=>a+ITEMS[k].sell*n,0),put=(k,n)=>{add(k,-n);S.ship[k]=(S.ship[k]||0)+n;sfx.coin();shipP()};
 panel('Kotak kirim',[h('p',{},`Isi kotak: ${tot.toLocaleString('id-ID')} G. Uangnya masuk besok pagi.`),...it.map(k=>row(k,`${ITEMS[k].n} ×${S.inv[k]}`,ITEMS[k].sell+' G per buah',btn('Jual 1',()=>put(k,1)),btn('Semua',()=>put(k,S.inv[k]),{className:'go'}))),...(it.length?[]:[h('p',{},'Belum ada yang bisa dijual. Panen, pancing, atau petik dulu.')])])}
function buy(cost,f,re){if(S.gold<cost){sfx.bad();toast('Uangmu belum cukup');return}S.gold-=cost;f();sfx.coin();re()}
const NAMES=['Mocha','Kunyit','Melati','Bolu','Pipit','Kacang','Dodol','Cendol'];
function shop(){const c=k=>S.animals.filter(a=>a.k==k).length,an=(k,n,p,m)=>row(k,n,`${p} G, punya ${c(k)}/${m}`,btn('Beli',()=>buy(p,()=>{const nm=NAMES.find(n=>!S.animals.some(a=>a.n==n))||'Manis';S.animals.push({k,n:nm,h:0,pet:0,prod:0,x:(14+rnd(6))*T,y:8.5*T});toast(`${nm} sudah ada di kandang`)},shop),{disabled:c(k)>=m,className:'go'}));
 const g=(k,sub)=>row(k,ITEMS[k].n,`${ITEMS[k].buy} G, ${sub}`,btn('Beli 1',()=>buy(ITEMS[k].buy,()=>add(k),shop),{className:'go'}),k=='gelang'?null:btn('Beli 5',()=>buy(ITEMS[k].buy*5,()=>add(k,5),shop)));
 panel('Toko Bu Wati',[h('p',{},`Uangmu ${S.gold.toLocaleString('id-ID')} G`),...inSeason().map(k=>g('b_'+k,`panen ${CROPS[k].d} hari${CROPS[k].r?', berbuah lagi tiap '+CROPS[k].r+' hari':''}, jual ${CROPS[k].sell} G`)),g('pakan','1 per hewan per hari'),g('nasi','tenaga +50'),an('hen','Ayam',800,4),an('cow','Sapi',2500,2),g('gelang','untuk melamar')])}
function smith(){const own=k=>S.inv[k]||0,pay=(g,mats,f,re)=>{for(const [k,n] of mats)if(own(k)<n){sfx.bad();return toast(`Butuh ${n} ${ITEMS[k].n.toLowerCase()}`)}buy(g,()=>{mats.forEach(([k,n])=>add(k,-n));f();sfx.win()},re)};
 const tool=([k,n])=>{const l=S.up[k],c=LVC[l];return h('div',{className:'it'},ic(k,Math.min(5,l+1)),h('div',{},c?`${n} ${LVN[l+1]}`:`${n} ${LVN[l]}`,h('small',{},c?`${TINFO[k][l]}. ${c[0]} G dan ${c[2]} ${ITEMS[c[1]].n.toLowerCase()} (punya ${own(c[1])})`:'Sudah tingkat tertinggi')),btn('Tempa',()=>pay(c[0],[[c[1],c[2]]],()=>{S.up[k]++},smith),{disabled:!c,className:'go'}))};
 const l=S.up.house,hc=[null,[3000,[['kayu',40]],'Kamar lebih luas, kasur besar, tempat perapian dan piano'],[9000,[['kayu',80],['batu',20]],'Ruang paling luas']][l];
 panel('Bengkel Raka',[h('p',{},`Uangmu ${S.gold.toLocaleString('id-ID')} G. Bijih dan permata ada di tambang bukit timur.`),h('h2',{},'Tingkatkan alat'),...TOOLS.filter(t=>t[0]!='seed'&&t[0]!='hand').map(tool),h('h2',{},'Jimat permata'),...Object.entries(JIMAT).map(([k,j])=>row(k,j.n,S.jimat[k]?`${j.d}. Sudah dipakai`:`${j.d}. ${j.g} G dan ${j.c} ${ITEMS[k].n.toLowerCase()} (punya ${own(k)})`,btn('Tempa',()=>pay(j.g,[[k,j.c]],()=>{S.jimat[k]=1},smith),{disabled:!!S.jimat[k],className:'go'}))),h('h2',{},'Rumah'),row('house','Perluas rumah',hc?`${hc[2]}, tenaga +40. ${hc[0]} G, ${hc[1].map(([k,n])=>`${n} ${k} (punya ${own(k)})`).join(', ')}`:'Rumahmu sudah paling luas',btn('Bangun',()=>pay(hc[0],hc[1],()=>{S.up.house++;S.maxSt+=40;S.st=S.maxSt;block()},smith),{disabled:!hc,className:'go'}))])}
/* ---------- Dalam rumah ---------- */
function go(into){mode='fade';P.jp=null;P.jh=0;P.path=P.then=null;const f=$('fade');f.children[0].textContent=f.children[1].textContent='';f.classList.add('on');fx('pintu',.7);setTimeout(()=>{if(into){S.x=(doorX()+.5)*T;S.y=(RY+RD-.4)*T;S.dir=1}else{S.x=5.5*T;S.y=7.7*T;S.dir=0}P.mv=0;f.classList.remove('on');mode='play'},420)}
function cook(){panel('Dapur',[h('p',{},'Masakan memulihkan tenaga lebih banyak dan harganya lebih tinggi daripada bahan mentah.'),...Object.keys(DISH).map(k=>{const d=DISH[k],ok=Object.entries(d.need).every(([i,n])=>has(i,n));return row(k,d.n,`${Object.entries(d.need).map(([i,n])=>`${n} ${ITEMS[i].n.toLowerCase()} (${S.inv[i]||0})`).join(', ')}. Tenaga +${d.e}, jual ${d.sell} G`,btn('Masak',()=>{for(const i in d.need)add(i,-d.need[i]);close();S.dir=1;let n=0;const z=setInterval(()=>{beep(300+rnd(200),.05,'sawtooth',.02);if(++n>9)clearInterval(z)},190);swing('cook',()=>{S.stat.cook++;gain(k,1);sfx.win()},2.1,1)},{disabled:!ok,className:ok?'go':''}))})])}
function chest(){const mv=(a,b,k)=>{const n=a[k];b[k]=(b[k]||0)+n;delete a[k];sfx.get();chest()},L=(a,b,t)=>Object.keys(a).map(k=>row(k,`${ITEMS[k].n} ×${a[k]}`,ITEMS[k].sell?`Jual ${ITEMS[k].sell} G`:'',btn(t,()=>mv(a,b,k))));
 panel('Peti simpanan',[h('h2',{},'Isi peti'),...(Object.keys(S.chest).length?L(S.chest,S.inv,'Ambil'):[h('p',{},'Peti masih kosong.')]),h('h2',{},'Tasmu'),...L(S.inv,S.chest,'Simpan')])}
function closet(){const o=[h('p',{},`Uangmu ${S.gold.toLocaleString('id-ID')} G. Warna yang sudah dibeli bisa dipakai lagi kapan saja.`),h('h2',{},'Baju'),h('div',{className:'row'},...LOOKS.map((l,i)=>{const c=View.full(l);return h('button',{className:'lk'+(S.look==i?' on':''),ariaLabel:'Penampilan '+(i+1),onclick:()=>{S.look=i;sfx.get();closet()}},c)}))];
 for(const k in DECO){const d=DECO[k];o.push(h('h2',{},d.n),h('div',{className:'row'},...d.o.map(([n,a,b,p],i)=>{const own=!p||S.deco.own[k+i],on=S.deco[k]==i,e=btn(on?`${n} (dipakai)`:own?n:`${n}, ${p} G`,()=>{const f=()=>{S.deco[k]=i;S.deco.own[k+i]=1};if(own){f();sfx.get();closet()}else buy(p,f,closet)},{disabled:on});const sw=h('i',{className:'sw'});sw.style.background=a;e.prepend(sw);return e})))}
 o.push(h('h2',{},'Perabot baru'),...Object.entries(FURN).map(([k,f])=>row(k,f.n,S.deco.own[k]?'Sudah ada di rumah':S.up.house<f.h?`${f.p} G, perlu rumah yang lebih luas`:`${f.p} G`,btn('Beli',()=>buy(f.p,()=>{const X=S.x,Y=S.y;S.deco.own[k]=1;block();if(!free(X,Y)){S.x=(doorX()+.5)*T;S.y=(RY+RD-.4)*T}},closet),{className:'go',disabled:!!S.deco.own[k]||S.up.house<f.h}))));panel('Tata rumah',o)}
function books(){panel('Rak buku',[h('h2',{},'Catatan alat'),...TOOLS.filter(t=>t[0]!='seed'&&t[0]!='hand').map(([k,n])=>h('div',{className:'it'},ic(k,S.up[k]),h('div',{},`${n} ${LVN[S.up[k]]}`,h('small',{},{hoe:'Menggemburkan tanah ladang.',can:'Menyiram tanaman.',axe:'Menebang pohon di hutan selatan untuk kayu.',rod:'Pancing di sungai. Tarik saat tanda seru muncul.',sickle:'Memotong gulma jadi pakan, dan memanen beberapa petak sekaligus.',hammer:'Memecah batu untuk batu dan bijih.'}[k])))),h('h2',{},'Almanak tanaman'),...Object.keys(CROPS).map(k=>row(k,CROPS[k].n,`Musim ${SE[CROPS[k].s].toLowerCase()}, ${CROPS[k].d} hari${CROPS[k].r?', berbuah lagi':''}, jual ${CROPS[k].sell} G`))])}
function tune(){const n=[262,330,392,523,494,392,440,349,330,294,330,392,262];n.forEach((f,i)=>{beep(f,.5,'triangle',.12,i*.24);if(i%4==0)beep(f/2,.9,'sine',.09,i*.24)});swing('main',()=>toast('Nada terakhir menggema lembut'),3.2)}
function furn(f){const m={bed:['Tidur',()=>talk('kasur','Tidur sampai besok pagi? Permainan akan tersimpan.',[['Tidur',()=>sleep(0)],['Belum',close]])],lemari:['Tata rumah',closet],dapur:['Masak',cook],rak:['Baca',books],peti:['Buka peti',chest],radio:['Dengar radio',()=>{beep(700,.1,'square',.03);beep(900,.1,'square',.03,.12);toast(`Radio: besok ${S.next?(S.day==SLEN?S.season==2:S.season==3)?'salju turun':'hujan':'cerah'}${S.day==9?', dan ada Festival Panen':''}.`)}],meja:['Makan',bag],tanaman:['Rawat',()=>{View.burst(RX+f.x+.5,1.2,RY+f.y+.5,['#8bd15f','#ffd23f'],10);sfx.get();toast('Daunnya tampak segar')}],akuarium:['Lihat ikan',()=>{sfx.splash();toast('Ikan-ikan mendekat ke kaca')}],piano:['Main piano',tune],perapian:['Hangatkan diri',()=>{if(S.warm)return toast('Hangat dan nyaman');S.warm=1;S.st=Math.min(S.maxSt,S.st+15);sfx.get();toast('Tenaga +15')}]}[f.k];return{t:m[0],fu:f,f:m[1]}}
function mapP(){const [ox,oz,q]=View.GO,c=h('canvas',{id:'map',width:MW*q,height:LH*q}),g=c.getContext('2d');g.drawImage(View.ground(),ox*q,oz*q);TREES.forEach((t,i)=>{if(S.cut[i])return;g.fillStyle=t.k==1?'#2f7a55':['#e58bb0','#4f9e4c','#cf6530','#b9c8e0'][S.season];g.beginPath();g.arc((t.x+.5)*q,(t.y+.5)*q,q*.62,0,7);g.fill()});g.fillStyle='#8d8794';for(const r of S.rocks)g.fillRect((r[0]+.2)*q,(r[1]+.2)*q,q*.6,q*.6);g.fillStyle='#8c8398';for(const [x,y]of CLIFF){g.beginPath();g.arc((x+.5)*q,(y+.5)*q,q*.75,0,7);g.fill()}
 g.textAlign='center';g.font='800 19px Nunito,sans-serif';for(const b of B){g.fillStyle=b.roof;g.beginPath();g.roundRect(b.x*q,b.y*q,b.w*q,3*q,6);g.fill();const n={home:'Rumah',coop:'Ayam',barn:'Sapi',shop:'Toko',smith:'Bengkel',hall:'Balai',lib:'Laras',flower:'Sekar',hut:'Bima',warung:'Warung',klinik:'Klinik',mine:'Tambang',kebun:'Galih',jaka:'Jaka'}[b.k];g.lineWidth=4;g.strokeStyle='#38203f';g.strokeText(n,(b.x+b.w/2)*q,(b.y+1.9)*q);g.fillStyle='#fff';g.fillText(n,(b.x+b.w/2)*q,(b.y+1.9)*q)}
 for(const k in N)if(N[k].on&&N[k].y<LH*T){const p=View.portrait(NPC[k].look);g.drawImage(p,N[k].x/T*q-22,N[k].y/T*q-34,44,44)}const X=mining()?74.5:inside()?5.5:S.x/T,Y=mining()?9.5:inside()?6.5:S.y/T;g.fillStyle='#e4572e';g.beginPath();g.arc(X*q,Y*q,11,0,7);g.fill();g.lineWidth=4;g.strokeStyle='#fff';g.stroke();
 const mw=h('div',{className:'mw'},c);panel('Peta lembah',[mw,h('p',{},'Titik merah adalah kamu. Geser peta untuk melihat semuanya: tambang di timur laut, danau di tenggara, pantai di selatan.'),...Object.keys(NPC).map(k=>h('div',{className:'it'},h('div',{},NPC[k].n,h('small',{},NPC[k].job+(NPC[k].wed?', bisa dinikahi':''))),h('span',{className:'hearts'},hearts(S.npc[k].h))))]);mw.scrollLeft=X/MW*mw.scrollWidth-mw.clientWidth/2}
function menu(){let sure=0;panel('Menu',[h('p',{},'Gerak: WASD, panah, atau klik tempat tujuan. Aksi: spasi atau E. Lompat: J, bisa melewati pagar dan batu. Alat: 1 sampai 7. Simpan alat: Q, atau pilih alat yang sama sekali lagi. Zoom: roda tetikus. Tekan 5 lagi untuk ganti benih. Tas: I. Peta: M. Level: L.'),h('p',{},'Setiap musim 14 hari, dan tanaman musim lama akan layu. Jual hasil lewat kotak kirim di samping rumah. Pulang sebelum tengah malam agar tidak pingsan.'),h('p',{},'Bicara setiap hari dan beri hadiah kesukaan untuk menambah hati. Dengan 8 hati, rumah luas, dan gelang tenun, kamu bisa melamar.'),
 h('p',{className:'mini'},'Foto bahan: ambientCG (CC0) dan OpenGameArt, rumput (CC BY 3.0). Langit: Poly Haven (CC0).'),...[['vm','Musik'],['va','Suara alam dan efek']].map(([k,n])=>h('label',{},n,h('input',{type:'range',min:0,max:1,step:.05,value:S[k],oninput:e=>{S[k]=+e.target.value;mixS()}}))),h('div',{className:'row'},btn(S.snd?'Matikan suara':'Nyalakan suara',()=>{S.snd^=1;mixS();menu()}),btn('Grafik: '+['ringan','sedang','tinggi'][View.tier],()=>{View.setTier((View.tier+2)%3);menu()}),btn('Ubah jarak kamera',()=>{View.zoom=View.zoom>1.2?.75:View.zoom+.25;close()}),btn('Simpan sekarang',()=>{save(1);toast('Tersimpan')}),btn('Ulang dari awal',e=>{if(!sure){sure=1;e.target.textContent='Yakin? Kebun akan dihapus saat mulai baru';return}save(1);playing=false;mode='title';$('modal').hidden=true;$('ui').hidden=true;$('title').hidden=false;S=null;saved=null;offer(local())}))])}

/* ---------- Warga ---------- */
const FP=[[35,14],[40,14],[35,18],[40,18],[36,19],[38,14],[34,16],[41,16],[39,19],[36,15]];
function dest(k,i){const d=NPC[k],hr=S.min/60;if(isFest())return FP[i];if(S.spouse==k){if(hr<6.2||hr>=20.5)return null;return hr<10?[7,8]:hr<15?[6,13]:[10,11]}if(hr<d.out||hr>=d.back)return null;let r=null;for(const s of d.sc)if(hr>=s[0])r=[s[1],s[2]];return r}
const inPos=()=>[(RX+6.5)*T,(RY+2.7)*T];
const homeOf=k=>S.spouse==k?[5,7]:NPC[k].home;
function placeNPC(){Object.keys(NPC).forEach((k,i)=>{const d=dest(k,i),p=d||homeOf(k);N[k]={x:p[0]*T+8,y:p[1]*T+12,on:!!d,dir:0,path:null,to:d?d.join():'',fr:0,ang:0};if(!d&&S.spouse==k)goIn(k)})}
function goIn(k){const n=N[k];[n.x,n.y]=inPos();n.on=true;n.dir=0;n.path=null}
function bfs(sx,sy,goal){if(!inn(sx,sy))return null;const prev=new Int32Array(MW*MH).fill(-1),q=[at(sx,sy)];prev[q[0]]=q[0];for(let i=0;i<q.length;i++){const c=q[i],x=c%MW,y=c/MW|0;if(goal(x,y)){const r=[];let k=c;while(k!=q[0]){r.push([k%MW,k/MW|0]);k=prev[k]}return r.reverse()}for(const [a,b] of[[0,1],[0,-1],[1,0],[-1,0]]){const u=x+a,v=y+b;if(inn(u,v)&&prev[at(u,v)]<0&&!solid[at(u,v)]){prev[at(u,v)]=c;q.push(at(u,v))}}}return null}
function moveNPC(dt){Object.keys(NPC).forEach((k,i)=>{const n=N[k],d=dest(k,i),key=d?d.join():'';if(key!=n.to){n.to=key;const g=d||homeOf(k);if(n.y>=RY*T){n.x=homeOf(k)[0]*T+8;n.y=homeOf(k)[1]*T+12}n.on=true;n.path=bfs(n.x>>4,n.y>>4,(x,y)=>x==g[0]&&y==g[1])||[]}
 if(n.path){if(!n.path.length){n.path=null;n.fr=0;if(!n.to){if(S.spouse==k)goIn(k);else n.on=false}else n.dir=0;return}const [x,y]=n.path[0],tx=x*T+8,ty=y*T+12,dx=tx-n.x,dy=ty-n.y,l=Math.hypot(dx,dy),s=34*dt;if(l<=s){n.x=tx;n.y=ty;n.path.shift()}else{n.x+=dx/l*s;n.y+=dy/l*s;n.ang=Math.atan2(dx,dy);n.dir=Math.abs(dx)>Math.abs(dy)?dx>0?2:3:dy>0?0:1}n.fr+=dt*6}})}
function chat(k){const d=NPC[k],r=S.npc[k],n=N[k];n.dir=[1,0,3,2][S.dir];let t;
 if(!r.met){r.met=1;S.stat.met++;t=`Salam kenal, ${S.name}! Aku ${d.n}, ${d.job} di sini.`}
 else if(S.spouse==k)t=pick(['Selamat pagi, sayang. Sebagian ladang sudah kusiram.','Rumah ini hangat karena ada kamu.','Jangan lupa makan, ya. Aku khawatir kalau kamu kelelahan.','Nanti malam kita lihat bintang dari halaman?']);
 else if(isFest())t='Festival Panen! Aromanya sampai ke balai. Kamu ikut lomba?';
 else if(S.wx&&Math.random()<.4)t=S.season==3?'Dingin sekali. Pulanglah sebelum saljunya tebal.':'Hujan begini, ladangmu tidak perlu disiram.';
 else t=pick(d.l[r.h>=600?2:r.h>=250?1:0]);
 if(!r.talk){r.talk=1;r.h=Math.min(1000,r.h+20)}
 const o=[['Sampai nanti',close]];if(!r.gift)o.push(['Beri hadiah',()=>giftP(k)]);
 if(k=='karta'&&isFest()&&S.fest!=S.year*4+S.season)o.push(['Ikut lomba',contest]);
 if(d.wed&&!S.spouse&&r.h>=800)o.push(['Lamar',()=>propose(k)]);talk(k,t,o)}
const chooser=(title,f,go,empty)=>{const it=Object.keys(S.inv).filter(f);panel(title,it.length?it.map(k=>row(k,`${ITEMS[k].n} ×${S.inv[k]}`,ITEMS[k].sell?`Nilai ${ITEMS[k].sell} G`:'',btn('Pilih',()=>go(k),{className:'go'}))):[h('p',{},empty)])};
function giftP(k){chooser('Hadiah untuk '+NPC[k].n,i=>ITEMS[i].sell,i=>{const d=NPC[k],r=S.npc[k];add(i,-1);r.gift=1;const [v,t]=d.love.includes(i)?[80,'Wah, ini kesukaanku! Terima kasih banyak!']:d.like.includes(i)?[45,'Aku suka ini. Terima kasih, ya!']:i=='kayu'?[-10,'Oh... kayu. Hmm, terima kasih.']:[20,'Untukku? Baik sekali kamu.'];r.h=clamp(r.h+v,0,1000);P.glad=v>40;v>40?sfx.win():sfx.get();talk(k,t)},'Tidak ada yang bisa diberikan. Bunga liar di pinggir jalan juga boleh.')}
function propose(k){if(S.up.house<2)return talk(k,'Aku juga memikirkan masa depan kita. Rumahmu perlu sedikit lebih luas dulu, ya.');if(!has('gelang'))return talk(k,'Di lembah ini orang melamar dengan gelang tenun. Bu Wati menjualnya.');
 add('gelang',-1);S.spouse=k;S.npc[k].h=1000;sfx.win();View.burst(S.x/T,1.6,S.y/T,['#f27aa0','#ffd23f','#fff','#8fd8f5'],110,{v:3,up:6,g:5,t:2.4,s:.08});talk(k,`Ya! Tentu saja ya, ${S.name}! Mulai hari ini, rumahmu rumahku juga.`,[['Kita menikah!',()=>{close();placeNPC();save(1)}]])}
function contest(){chooser('Lomba Festival Panen',i=>ITEMS[i].sell&&i!='kayu'&&i!='nasi',i=>{add(i,-1);S.fest=S.year*4+S.season;S.stat.fest=1;const v=ITEMS[i].sell*(.85+Math.random()*.3),m=S.season*20+(S.year-1)*40,p=v>=170+m?1:v>=85+m/2?2:3,pr=[1500,600,200][p-1];S.gold+=pr;for(const k in S.npc)S.npc[k].h=Math.min(1000,S.npc[k].h+(p==1?50:20));sfx.win();talk('karta',`${ITEMS[i].n} dari kebun ${S.name}... juara ${p}! Hadiahnya ${pr} G. Semua warga bertepuk tangan!`)},'Kamu belum membawa hasil kebun, ikan, atau hasil ternak.')}

/* ---------- Aksi ---------- */
const use=(n,k)=>{if(k)n*=1-.05*(lvl(k)-1);if(S.jimat.safir)n*=.85;if(S.st<n){sfx.bad();toast('Terlalu lelah. Makan sesuatu atau tidurlah.');return false}S.st-=n;return true};
const DUR={hoe:.55,axe:.55,hammer:.6,sickle:.5,can:.75,rod:.6,seed:.45,pick:.4};
// Animasi dulu, akibatnya terjadi saat alat mengenai sasaran (at = bagian animasi)
const swing=(t,cb,d,when)=>{P.hold=3;P.sw=t;P.dur=P.swing=d||DUR[t];P.cb=cb;P.when=when??(t=='can'?.55:t=='pick'?.6:.54)};
const gain=(id,n=1)=>{add(id,n);toast(`+${n} ${ITEMS[id].n}`);P.show={id,t:.95};if(!S.mine.tip&&(LVC.some(c=>c&&c[1]==id)||JIMAT[id])){S.mine.tip=1;toast('Bawa ke bengkel Raka untuk menempa alat dan jimat')}};
const lose=k=>{const i=S.rocks.indexOf(k);S.rocks.splice(i,1);block()};
const area=(x,y,l)=>{if(l==1)return[[x,y]];if(l==3){const r=[];for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)r.push([x+i,y+j]);return r}const [a,b]=DV[S.dir];if(l==2)return[0,1,2].map(i=>[x+a*i,y+b*i]);const r=[];for(let i=0;i<(l>4?7:5);i++)for(let j=-1;j<2;j++)r.push([x+a*i+b*j,y+b*i+a*j]);return r};
const DV=[[0,1],[0,-1],[1,0],[-1,0]],ripe=t=>t.c&&t.g>=CROPS[t.c].d;
const near=(x,y,l,r)=>{let b=null,m=r;for(const e of l){const d=Math.hypot(e.x-x,e.y-4-y);if(d<m){m=d;b=e}}return b};
function resolve(tx,ty,ent){if(!inn(tx,ty))return null;const cx=tx*T+8,cy=ty*T+8,i=at(tx,ty),key=tx+','+ty;
 const nk=ent&&ent.npc||Object.keys(N).find(k=>N[k].on&&Math.hypot(N[k].x-cx,N[k].y-4-cy)<13);if(nk)return{t:'Bicara',f:()=>chat(nk),npc:nk};
 if(ty>=RY&&tx>=MX-2)return mineAct(tx,ty);if(ty>=RY){const f=ROOM(S).find(f=>tx>=RX+f.x&&tx<RX+f.x+f.w&&ty>=RY+f.y&&ty<RY+f.y+f.d);return f?furn(f):null}
 const a=ent&&ent.a||near(cx,cy,S.animals.filter(a=>!a.in),15);if(a&&(a.prod||!a.pet))return{t:a.prod?a.k=='hen'?'Ambil telur':'Perah':'Elus',a,f:()=>swing('pick',()=>tend(a))};
 const b=bAt(tx,ty);if(b)return door(b);
 if(tx==BIN[0]&&ty==BIN[1])return{t:'Jual',f:shipP};
 if(ty==TR[1]&&(tx==TR[0]||tx==TR[0]+1))return{t:'Beri pakan',f:pakani};
 const fo=S.forage.findIndex(f=>f[0]==tx&&f[1]==ty);if(fo>=0)return{t:'Petik',f:()=>swing('pick',()=>{const f=S.forage.splice(fo,1)[0];if(f){gain(f[2],1+bonus('hutan'));xp('hutan',5);sfx.get()}})};
 const t=S.tiles[key];const tool=TOOLS[S.tool][0],tr=treeAt(tx,ty),reap=(q,x,y)=>{const c=CROPS[q.c],id=q.c;S.stat.harvest++;xp('tani',5+c.sell/20);View.burst(x+.5,.35,y+.5,['#8bd15f','#43954a'],6);if(c.r)q.g=c.d-c.r;else{q.c='';q.g=0}return id};
 if(t&&ripe(t)){if(tool=='sickle'&&S.up.sickle>1)return{t:'Panen',f:()=>{if(!use(1,'tani'))return;swing('sickle',()=>{const got={};for(const [x,y]of area(tx,ty,S.up.sickle)){const q=S.tiles[x+','+y];if(q&&ripe(q)){const id=reap(q,x,y);got[id]=(got[id]||0)+1+bonus('tani')}}for(const id in got)gain(id,got[id]);sfx.get()})}};return{t:'Panen',f:()=>swing('pick',()=>{gain(reap(t,tx,ty),1+bonus('tani'));sfx.get()})}}
 const wd=S.weeds.findIndex(w=>w[0]==tx&&w[1]==ty);if(wd>=0)return tool=='sickle'?{t:'Potong',f:()=>{if(!use(1))return;swing('sickle',()=>{let n=0;for(const [x,y]of area(tx,ty,S.up.sickle)){const i=S.weeds.findIndex(w=>w[0]==x&&w[1]==y);if(i>=0){S.weeds.splice(i,1);n++;View.burst(x+.5,.3,y+.5,['#8bd15f','#5fae48','#d6f0a0'],14,{v:1.8})}}add('pakan',n);toast(`+${n} Pakan ternak`);sfx.dig()})}}:null;
 const rk=S.rocks.find(r=>r[0]==tx&&r[1]==ty);if(rk)return tool=='hammer'?{t:'Pecahkan',f:()=>{if(!use(3,'tambang'))return;swing('hammer',()=>{const l=S.up.hammer,ty2=rk[2];rk[3]-=l;View.burst(tx+.5,.5,ty+.4,['#c9c4d0','#97909f',ORE[ty2]||'#fff'],rk[3]>0?9:24,{v:2,up:3});sfx.rock();if(rk[3]<=0){lose(rk);S.stat.rock++;xp('tambang',[4,6,9,14][ty2]);add('batu',1+rnd(2));if(ty2)gain(['','tembaga','perak','emas'][ty2],1+rnd(2)+Math.max(0,l-2));else gain('batu',1);sfx.get()}})}}:null;
 if(tr>=0){const q=TREES[tr];if(q.edge||S.cut[tr])return null;return tool=='axe'?{t:'Tebang',f:()=>{if(!use(3,'hutan'))return;swing('axe',()=>{const l=S.up.axe;sfx.chop();q.hp-=[0,1,1.5,3,3,3][l];q.sh=.3;const fc=[['#ffc4d8','#8fd06a'],['#6cc058','#8fd06a'],['#f2a545','#c9582c'],['#fff','#cfe0f5']][S.season];View.burst(tx+.5,.6,ty+.7,['#e8c495','#8f5d3e'],8,{v:1.6});View.burst(tx+.5,2,ty+.5,fc,q.hp<=0?34:9,{w:1.4,up:.6,g:3,t:1.2,s:.08});if(q.hp<=0){q.hp=3;S.cut[tr]=6;xp('hutan',10);gain('kayu',4+rnd(3)+bonus('hutan')*4+[0,0,0,2,5,9][l]);sfx.get()}})}}:null}
 if(G[i]==2)return tool=='rod'?{t:'Pancing',f:()=>{if(!use(3,'ikan'))return;fish={x:cx,y:cy,t:1.6+Math.random()*3,p:0};swing('rod',()=>{sfx.splash();View.burst(tx+.5,-.1,ty+.7,'#e8fafe',10,{up:2,s:.05})})}}:null;
 if(G[i]!=3)return null;
 if(tool=='hoe'){const l=area(tx,ty,S.up.hoe).filter(([x,y])=>inn(x,y)&&G[at(x,y)]==3&&!S.tiles[x+','+y]);if(!l.length||t)return null;return{t:'Cangkul',f:()=>{if(!use(2,'tani'))return;swing('hoe',()=>{sfx.dig();l.forEach(([x,y])=>{S.tiles[x+','+y]={w:S.wx&&S.season<3?1:0,c:'',g:0};S.stat.hoe++;xp('tani',1);dust(x,y,'#a86f4a')})})}}}
 if(tool=='can'){const l=area(tx,ty,S.up.can).map(p=>[p,S.tiles[p.join()]]).filter(p=>p[1]&&!p[1].w);if(!l.length||!t)return null;return{t:'Siram',f:()=>{if(!use(1,'tani'))return;sfx.water();swing('can',()=>l.forEach(([p,q])=>{q.w=1;if(q.c){S.stat.water++;xp('tani',1)}dust(...p,'#8fd0e8')}))}}}
 if(tool=='seed'&&t&&!t.c)return{t:'Tanam',f:()=>{if(!has(S.seed)){sfx.bad();return toast('Benih habis. Beli di toko Bu Wati.')}const c=ITEMS[S.seed].seed;if(CROPS[c].s!=S.season){sfx.bad();return toast(`${CROPS[c].n} hanya tumbuh di musim ${SE[CROPS[c].s].toLowerCase()}`)}add(S.seed,-1);swing('seed',()=>{t.c=c;t.g=0;S.stat.plant++;xp('tani',2);sfx.dig()})}};
 return null}
// Kandang: hewan berjalan masuk atau keluar lewat pintunya. S.pen = diminta masuk, a.in = sudah di dalam
const GATE={hen:[13.5,7.2],cow:[20.4,7.2]},wetOut=()=>S.wx&&!S.pen&&S.animals.length;
function tend(a){if(a.prod){a.prod=0;gain(a.k=='hen'?'telur':'susu',(a.h>=500?2:1)+bonus('ternak'));xp('ternak',6);sfx.get()}else if(!a.pet){a.pet=1;xp('ternak',4);a.h=Math.min(1000,a.h+30);toast(`${a.n} senang dielus`);fx(a.k=='hen'?'ayam':'sapi',.6);if(!a.in)View.burst(a.x/T,1.1,a.y/T,'#f0506a',7,{g:-1,up:.8,v:.5,s:.07,t:1.1})}}
function setPen(v){S.pen=v;for(const a of S.animals)if(!v&&a.in){a.in=0;[a.x,a.y]=GATE[a.k].map(n=>n*T);a.go=[a.x+(Math.random()*3-1.5)*T,(8.5+Math.random())*T];a.tm=4;a.eat=0}fx('pintu',.6);close();toast(v?'Hewan-hewan masuk ke kandang':'Hewan-hewan keluar ke halaman')}
function pakani(){const n=S.animals.length;if(!n)return toast('Belum ada hewan. Beli di toko Bu Wati.');if(S.fed)return toast('Hewan sudah makan hari ini');if(!has('pakan',n)){sfx.bad();return toast(`Butuh ${n} pakan. Beli di toko, atau potong gulma dengan sabit.`)}add('pakan',-n);S.fed=1;sfx.dig();toast('Hewan-hewan makan dengan lahap')}
function ternak(){const l=S.animals;panel('Kandang ternak',l.length?[h('p',{},S.pen?'Hewan-hewan ada di dalam kandang, hangat dan kering.':S.wx?`Di luar sedang ${S.season==3?'bersalju':'hujan'}. Hewan yang bermalam di luar jadi sedih.`:'Hewan-hewan sedang di halaman.'),h('div',{className:'row'},btn(S.pen?'Keluarkan semua':'Masukkan semua',()=>setPen(S.pen?0:1),{className:'go'}),btn(S.fed?'Sudah makan':`Beri pakan (${l.length})`,()=>{pakani();ternak()},{disabled:!!S.fed||!has('pakan',l.length)})),S.fed?'':h('p',{className:'mini'},`Pakan di tas: ${S.inv.pakan||0}, butuh ${l.length} per hari.${has('pakan',l.length)?'':' Beli di toko Bu Wati, atau potong gulma dengan sabit.'}`),...l.map(a=>row(a.k,a.n,[a.in?'Di kandang':'Di halaman',S.fed?'kenyang':'belum makan hari ini'].join(', '),h('div',{className:'row'},h('span',{className:'hearts'},hearts(a.h)),btn(a.prod?a.k=='hen'?'Ambil telur':'Perah':'Elus',()=>{tend(a);ternak()},{disabled:!a.prod&&!!a.pet}))))]:[h('p',{},'Kandang masih kosong. Bu Wati menjual ayam dan sapi. Isi palung dengan pakan setiap hari agar mereka memberi telur dan susu.')])}
function door(b){const hr=S.min/60;
 if(b.k=='home')return{t:'Masuk rumah',b,f:()=>go(1)};
 if(b.k=='shop'||b.k=='smith')return{t:'Masuk',b,f:()=>{if(hr>=8&&hr<18)(b.k=='shop'?shop:smith)();else{sfx.bad();toast('Buka pukul 08.00 sampai 18.00')}}};
 if(b.k=='mine')return{t:'Masuk tambang',b,f:mineP};
 if(b.k=='warung')return{t:'Masuk',b,f:()=>{if(hr>=7&&hr<21)warung();else{sfx.bad();toast('Buka pukul 07.00 sampai 21.00')}}};
 if(b.k=='klinik'||b.k=='jaka')return{t:'Masuk',b,f:()=>{if(hr>=8&&hr<20)(b.k=='jaka'?jual:klinik)();else{sfx.bad();toast('Buka pukul 08.00 sampai 20.00')}}};
 if(b.k=='coop'||b.k=='barn')return{t:'Kandang',b,f:ternak};
 const w={hall:'karta',lib:'laras',flower:'sekar',hut:'bima',kebun:'galih'}[b.k];return{t:'Ketuk',b,f:()=>toast(S.spouse==w?'Rumah ini kosong':N[w].on?`${NPC[w].n} sedang di luar`:`${NPC[w].n} sedang beristirahat`)}}
const dust=(x,y,c)=>View.burst(x+.5,.12,y+.5,[c,lt(c,.3)],9);
// Lompat: di tempat, sambil berjalan, atau melewati pagar, bangku, dan batu bila di seberangnya ada tempat mendarat
const lowAt=(x,y)=>FEN.some(f=>f[0]==x&&f[1]==y)||BENCH.some(f=>f[0]==x&&f[1]==y)||(BIN[0]==x&&BIN[1]==y)||S.rocks.some(r=>r[0]==x&&r[1]==y)||mining()&&S.mine.rocks.some(r=>r[0]==x&&r[1]==y);
function jump(){if(mode!='play'||P.jp||P.swing>0||fish||P.show)return;const [a,b]=DV[S.dir],x=Math.floor(S.x/T),y=Math.floor((S.y-2)/T);let to=null;
 for(let n=1;n<3&&inn(x+a*n,y+b*n)&&lowAt(x+a*n,y+b*n);n++){const u=(x+a*(n+1))*T+8,v=(y+b*(n+1))*T+11;if(inn(x+a*(n+1),y+b*(n+1))&&free(u,v)){to=[u,v];break}}
 if(to){P.path=P.then=null;P.ang=Math.atan2(a,b)}P.jp={t:0,d:to?.72:.6,x:S.x,y:S.y,to};P.jh=0;beep(260,.16,'sine',.09,0,560)}
function moveJump(dt){const j=P.jp;j.t+=dt;const q=Math.min(1,j.t/j.d),w=clamp((q-.14)/.7,0,1);P.jh=Math.sin(w*Math.PI)*(j.to?.95:.72);if(j.to){S.x=lerpN(j.x,j.to[0],w);S.y=lerpN(j.y,j.to[1],w)}
 if(w>=1&&!j.land){j.land=1;fx('langkah',.9,.8);View.burst(S.x/T,.06,S.y/T,['#eadfc4','#fff6dd'],10,{v:1.3,up:.9,s:.055,t:.45,w:.3})}
 if(q>=1){P.jp=null;P.jh=0}}
const facing=()=>{const [a,b]=DV[S.dir];return[Math.floor((S.x+a*12)/T),Math.floor((S.y-3+b*11)/T)]};
function act(){if(mode!='play'||P.jp)return;if(P.swing>0)return;P.path=null;if(fish)return reel();const r=resolve(...facing());if(r)r.f();else sfx.talk()}
function reel(){if(fish.p==1){const r=Math.random(),l=S.up.rod,a=[0,.04,.05,.07,.14,.22][l],b=a+[0,.21,.24,.4,.42,.44][l],sea=fish.y>44*T,lake=!sea&&fish.y>30*T,id=sea?r<a+.12?'kakap':r<b+.2?'bawal':'tongkol':r<a*(lake?1.6:1)?'arwana':r<b?lake?'gurame':'mas':r<b+.27?'lele':lake?'gurame':'nila';S.stat.fish++;sfx.splash();gain(id,1+bonus('ikan'));xp('ikan',6+ITEMS[id].sell/12);id=='arwana'?sfx.win():sfx.get();View.burst(fish.x/T,-.1,fish.y/T+.2,'#e8fafe',16,{up:3.4,v:1,s:.06})}else{toast('Terlalu cepat, ikannya kabur');sfx.bad()}fish=null}
function face(dx,dy){if(dx||dy)S.dir=Math.abs(dx)>Math.abs(dy)?dx>0?2:3:dy>0?0:1}
function tap(px_,py_){if(P.swing>0||P.jp)return;if(fish)return reel();const k=View.pick(px_,py_,S,N),ent={npc:k.npc,a:k.a};let tx=Math.floor(k.w[0]/T),ty=Math.floor(k.w[1]/T);if(k.b){tx=k.b.d;ty=k.b.y+2}else if(ent.npc){tx=N[ent.npc].x>>4;ty=N[ent.npc].y-4>>4}else if(ent.a){tx=ent.a.x>>4;ty=ent.a.y-4>>4}
 if(!inn(tx,ty))return;const r=resolve(tx,ty,ent),px=S.x>>4,py=S.y-2>>4;
 const run=()=>{const e=ent.npc?N[ent.npc]:ent.a;if(e&&Math.hypot(e.x-S.x,e.y-S.y)>40)return;if(!r?.b)face(tx*T+8-S.x,ty*T+8-(S.y-3));else S.dir=1;const q=resolve(tx,ty,ent);if(q&&!P.swing)q.f()};
 const goal=r?r.b?(x,y)=>Math.abs(x-r.b.d)<(r.b.k=="barn"?2:1)&&y==r.b.y+3:(x,y)=>Math.abs(x-tx)+Math.abs(y-ty)<=1:solid[at(tx,ty)]?(x,y)=>Math.abs(x-tx)+Math.abs(y-ty)==1:(x,y)=>x==tx&&y==ty;
 const p=bfs(px,py,goal);if(!p)return;P.path=p;P.then=r?run:null;if(!p.length){P.path=null;P.then=null;if(r)run()}}

/* ---------- Hari baru ---------- */
function spawnForage(){S.forage=[];const K=[['bunga','bunga','jamur'],['beri','herba','bunga'],['jamur','beri','jamur'],['herba','jamur','herba']][S.season];for(const [n,x0,x1,y0,y1,q]of[[5,1,50,29,40],[4,1,46,13,23],[4,48,82,13,23],[3,52,82,29,40],[5,1,82,42,45,1]])for(let c=0,i=0;i<200&&c<n;i++){const x=x0+rnd(x1-x0+1),y=y0+rnd(y1-y0+1);if((q?G[at(x,y)]==4:!G[at(x,y)])&&!solid[at(x,y)]&&!S.forage.some(f=>f[0]==x&&f[1]==y)){S.forage.push([x,y,q?'kerang':pick(K)]);c++}}}
function spawnWild(){const clear=(x,y)=>inn(x,y)&&!G[at(x,y)]&&!base[at(x,y)]&&!S.rocks.some(r=>r[0]==x&&r[1]==y)&&!S.weeds.some(r=>r[0]==x&&r[1]==y)&&!KEEP.some(k=>k[0]==x&&k[1]==y);
 for(let i=0;i<300&&S.rocks.length<14;i++){const x=2+rnd(48),y=29+rnd(10),r=Math.random(),u=S.up.hammer,t=r<.36?0:r<.72?1:r<.72+.12+u*.04?2:u>1||r>.95?3:1;if(clear(x,y))S.rocks.push([x,y,t,[2,3,5,7][t]])}
 for(let i=0,n=0;i<200&&S.weeds.length<18&&n<(S.stat.days<1?12:4);i++){const x=1+rnd(24),y=[2,8,9,11,13,22,23,24][rnd(8)];if(clear(x,y)){S.weeds.push([x,y]);n++}}S.forage=S.forage.filter(f=>f[2]=='kerang'||clear(f[0],f[1]))}
function sleep(faint){mode='fade';P.jp=null;P.jh=0;P.show=null;P.talkTo='';if(!faint)P.lie=1;$('talk').hidden=$('modal').hidden=true;P.path=fish=null;setTimeout(()=>$('fade').classList.add('on'),faint?0:900);$('fade').children[0].textContent='';$('fade').children[1].textContent=faint?'Kamu tertidur karena kelelahan...':'';
 setTimeout(()=>{const inc=newDay(faint),n=[];if(inc)n.push(`Hasil penjualan: ${inc.toLocaleString('id-ID')} G.`);if(S.day==1&&S.stat.days)n.push('Musim baru tiba. Tanaman musim lama sudah layu.');if(S.day==9)n.push('Besok Festival Panen di alun-alun!');if(S.day==10)n.push('Hari ini Festival Panen, pukul 09.00 sampai 17.00. Temui Pak Karta di alun-alun.');if(S.wx&&S.season<3)n.push('Hujan turun. Ladang sudah basah.');if(wetOut())n.push('Hewan-hewan kedinginan di halaman. Masukkan lewat pintu kandang.');if(S.spouse)n.push(NPC[S.spouse].n+' ikut merawat ladang.');
  $('fade').children[0].textContent=`${SE[S.season]} ${S.day}, tahun ${S.year}`;$('fade').children[1].textContent=n.join(' ')||'Hari yang cerah menanti.';save(1);
  setTimeout(()=>{P.lie=0;$('fade').classList.remove('on');mode='play'},n.length?2600:1500)},faint?700:1700)}
function newDay(faint){let inc=0;for(const k in S.ship)inc+=ITEMS[k].sell*S.ship[k];S.gold+=inc;S.stat.earn+=inc;S.ship={};S.stat.days++;
 let turn=false;if(++S.day>SLEN){S.day=1;turn=true;if(++S.season>3){S.season=0;S.year++}}
 const cold=wetOut(),cozy=S.pen;S.wx=S.next;{const d=S.day%SLEN+1,z=d==1?(S.season+1)%4:S.season;S.next=d==10||S.stat.days<1?0:Math.random()<[.25,.2,.25,.4][z]?1:0}S.warm=0;
 for(const k in S.tiles){const t=S.tiles[k];if(t.c){if(t.w&&!ripe(t))t.g++;if(turn&&CROPS[t.c].s!=S.season){delete S.tiles[k];continue}}else if(Math.random()<.12){delete S.tiles[k];continue}t.w=S.wx&&S.season<3?1:0}
 if(S.spouse){let n=15;for(const k in S.tiles)if(S.tiles[k].c&&!S.tiles[k].w&&n-->0)S.tiles[k].w=1}
 for(const i in S.cut)if(--S.cut[i]<=0)delete S.cut[i];
 for(const a of S.animals){if(S.fed){a.prod=1;a.h=Math.min(1000,a.h+10)}else a.h=Math.max(0,a.h-20);a.h=clamp(a.h+(cold?-15:cozy?5:0),0,1000);if(S.pen)a.in=1;a.pet=0}S.fed=0;
 for(const k in S.npc)S.npc[k].talk=S.npc[k].gift=0;
 S.min=360;S.st=Math.round(S.maxSt*(faint?.6:1));S.x=(RX+(S.up.house>1?2.5:1.5))*T;S.y=(RY+2.6)*T;S.dir=0;paint(S.season);spawnWild();block();spawnForage();placeNPC();return inc}

/* ---------- Gambar ---------- */
const C=$('game');let time=0,lastAct='Aksi',binOpen=false;
addEventListener('resize',()=>View.size());
function draw(dt){const W=playing?S:demo;let hlT=null;
 if(playing&&mode=='play'&&!fish&&!P.path&&P.swing<=0){const [x,y]=facing(),r=resolve(x,y);lastAct=r?r.t:'Aksi';if(r&&!r.b&&!r.npc&&!r.a&&!r.fu&&r.t!='Lift')hlT=[x,y]}else if(fish)lastAct='Tarik!';
 if($('act').textContent!=lastAct)$('act').textContent=lastAct;
 View.frame(W,{playing,P,N,NPC,fish,look:playing?LOOKS[S.look]:null,hl:hlT,hurt:P.hurt>1,calm,sw:P.swing>0?P.sw:'',q:P.swing>0?1-P.swing/P.dur:0,lie:P.lie,talkTo:mode=='talk'?P.talkTo:'',close:mode=='talk'&&P.talkTo,stop:mode!='play',glad:P.glad,bin:mode=='panel'&&$('mt').textContent=='Kotak kirim'},time,dt)}

/* ---------- Putaran utama ---------- */
const keys={},st={x:0,y:0};
const free=(x,y)=>{for(const a of[-4,4])for(const b of[-4,1]){const u=Math.floor((x+a)/T),v=Math.floor((y+b)/T);if(!inn(u,v)||solid[at(u,v)])return false}return true};
function update(dt){S.min+=dt*3.2;if(S.min>=1440)return sleep(1);
 let dx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+st.x,dy=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0)+st.y,l=Math.hypot(dx,dy);P.mv=0;if(P.jp)moveJump(dt);
 if(P.jp?.to){}else if(P.swing>0){P.swing=Math.max(0,P.swing-dt);if(P.cb&&1-P.swing/P.dur>=P.when){const f=P.cb;P.cb=null;f()}}
 else if(l>.2){P.path=null;fish=null;dx/=l;dy/=l;face(dx,dy);P.ang=Math.atan2(dx,dy);P.sp=Math.min(1,(P.sp||.25)+dt*6);const v=72*dt*P.sp*(S.jimat.ametis?1.15:1),ox=S.x,oy=S.y;if(free(S.x+dx*v,S.y))S.x+=dx*v;if(free(S.x,S.y+dy*v))S.y+=dy*v;P.mv=1;
  if(S.x==ox&&S.y==oy){const c=(Math.floor(S.x/T)+.5)*T,r=(Math.floor(S.y/T)+.7)*T;if(Math.abs(dy)>.9&&Math.abs(c-S.x)>1&&free(S.x+Math.sign(c-S.x)*v,S.y))S.x+=Math.sign(c-S.x)*v;else if(Math.abs(dx)>.9&&Math.abs(r-S.y)>1&&free(S.x,S.y+Math.sign(r-S.y)*v))S.y+=Math.sign(r-S.y)*v}}
 else if(P.path){if(P.path?.length){const [x,y]=P.path[0],tx=x*T+8,ty=y*T+11,ax=tx-S.x,ay=ty-S.y,q=Math.hypot(ax,ay),v=(P.sp=Math.min(1,(P.sp||.25)+dt*6))*74*dt*(S.jimat.ametis?1.15:1);face(ax,ay);P.ang=Math.atan2(ax,ay);P.mv=1;if(q<=v){S.x=tx;S.y=ty;P.path.shift()}else{S.x+=ax/q*v;S.y+=ay/q*v}}if(!P.path.length&&!P.jp){const f=P.then;P.path=P.then=null;f&&f()}}
 P.hold=Math.max(0,P.hold-dt);
 if(!P.mv)P.sp=.25;
 if(P.mv){const o=P.fr;P.fr+=dt*10.5*Math.max(.6,P.path?1:P.sp);const st=Math.floor(P.fr/3.14)!=Math.floor(o/3.14);if(st&&!P.jp){const g=G[at(clamp(S.x>>4,0,MW-1),clamp(S.y-2>>4,0,MH-1))];fx('langkah',g==4?.22:.32,g==6||g==8?1.3:g==7||g==5?.75:g==4?.9:1.05,.12)}if(!P.jp&&!inside()&&st&&!calm)View.burst(S.x/T,.05,S.y/T,['#eadfc4'],2,{v:.4,up:.7,s:.05,t:.4,w:.2})}else P.fr=0;if(P.show&&(P.show.t-=dt)<=0)P.show=null;
 if(mining())moveFoes(dt);if(inside()&&!mining()&&S.y/T>=RY+RD+.05&&mode=='play')return go(0);
 if(mode!='play')return;
 moveNPC(dt);
 for(const a of S.animals){if(a.in)continue;if(S.pen){const g=GATE[a.k],x=g[0]*T,y=g[1]*T,s=dt*30;a.eat=0;const up=Math.abs(a.x-x)<2;a.go=up?[x,y]:[x,Math.max(a.y,8.4*T)];const q=Math.hypot(a.go[0]-a.x,a.go[1]-a.y);if(up&&q<1.5){a.in=1;a.go=null;if(near(S.x,S.y,[a],160))fx('pintu',.3)}else if(q){const k=Math.min(1,s/q);a.x+=(a.go[0]-a.x)*k;a.y+=(a.go[1]-a.y)*k}continue}a.tm=(a.tm||0)-dt;if(a.tm<=0){a.tm=1+Math.random()*3;const r=Math.random();a.go=r<.45&&S.min<1140?[(12.7+Math.random()*8.6)*T,(8.4+Math.random()*1.3)*T]:null;a.eat=!a.go&&r<.75}if(a.go){const x=a.go[0]-a.x,y=a.go[1]-a.y,q=Math.hypot(x,y);if(q<1)a.go=null;else{a.fl=x<0;a.x+=x/q*14*dt;a.y+=y/q*14*dt}}}
 if(fish&&P.swing<=0){fish.t-=dt;if(fish.t<=0){if(fish.p==0){fish.p=1;fish.t=.8+S.up.rod*.2;beep(1200,.12,'square',.06)}else{fish=null;toast('Ikannya lepas')}}}
 for(const t of TREES)if(t.sh>0)t.sh-=dt;
 const q=GOALS[S.goal];if(q&&q[1](S)>=q[2]){S.goal++;if(S.goal==11&&S.skip){S.goal+=S.skip;S.skip=0}S.gold+=q[3];sfx.win();toast(`Tujuan tercapai: ${q[0]}. +${q[3]} G`)}
 if(time-lastSave>15){lastSave=time;save(0)}}
let lastSave=0,last=0;
function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000||0);last=t;time+=dt;
 if(playing&&mode=='play')update(dt);if(!playing)demo.x=(16+(calm?0:Math.sin(time*.07)*5))*T;draw(dt);if(playing)hud()}
// latar layar judul
const demo={...fresh('',0),min:1010,season:0,x:16*T,y:12.5*T,fest_:1};for(let y=14;y<22;y++)for(let x=3;x<21;x++)if(y%4!=1&&x%7!=2)demo.tiles[x+','+y]={w:1,c:pickRow(y),g:9};
function pickRow(y){return['lobak','stroberi','kentang','tomat','labu','jagung','semangka','sawi'][y-14]}
demo.animals=[{k:'hen',x:14*T,y:9*T},{k:'hen',x:15.4*T,y:9.6*T,eat:1},{k:'cow',x:18*T,y:9.5*T}];

function begin(s){S=upg(s);paint(S.season);if(!S.rocks.length&&!S.weeds.length)spawnWild();block();if(!S.forage.length&&!S.stat.days)spawnForage();if(!free(S.x,S.y)||mining()&&!S.mine.f){S.x=5.5*T;S.y=8*T}placeNPC();playing=true;mode='play';hudKey='';$('title').hidden=true;$('ui').hidden=false;document.activeElement?.blur?.()}
let look=0,saved=null;
const looks=()=>$('looks').replaceChildren(...LOOKS.map((l,i)=>{const c=View.full(l);return h('button',{type:'button',ariaLabel:'Penampilan '+(i+1),className:i==look?'on':'',onclick:()=>{look=i;looks()}},c)}));
const offer=s=>{if(s&&(!saved||s.t>saved.t)){saved=s;$('cont').hidden=false;$('cont').textContent=`Lanjutkan: ${s.name}, ${SE[s.season]} ${s.day} tahun ${s.year}`}};
$('cont').onclick=()=>{snd();begin(saved)};
$('form').onsubmit=e=>{e.preventDefault();snd();begin(fresh($('name').value.trim()||'Tani',look));talk('karta',`Selamat datang di Lembah Senja, ${S.name}! Kebun tua ini kini milikmu. Ini 8 benih lobak: cangkul tanah di selatan rumah, tanam, lalu siram setiap hari. Di dalam rumah ada dapur dan kasur.`,[['Siap, Pak!',()=>{close();save(1)}]])};
$('mx').onclick=close;$('bBag').onclick=()=>mode=='play'&&bag();$('bMap').onclick=()=>mode=='play'&&mapP();$('bLv').onclick=()=>mode=='play'&&skills();$('bMenu').onclick=()=>mode=='play'&&menu();
$('jump').onpointerdown=e=>{e.preventDefault();snd();jump()};$('jump').onclick=e=>{if(e.detail==0)jump()};$('act').onpointerdown=e=>{e.preventDefault();act()};$('act').onclick=e=>{if(e.detail==0)act()};
$('modal').onpointerdown=e=>{if(e.target==$('modal'))close()};
C.onpointerdown=e=>{snd();if(mode=='play')tap(e.clientX,e.clientY)};
addEventListener('keydown',e=>{if(e.target.tagName=='INPUT'||!playing)return;const k=e.key.toLowerCase();if(k=='escape')return close();if(mode!='play'){if(k=='i'&&mode=='panel')close();return}
 if(k.startsWith('arrow')||k==' ')e.preventDefault();keys[k]=1;if(e.repeat&&k!=' '&&k!='e')return;if(k==' '||k=='e'||k=='enter'&&e.target==document.body){e.preventDefault();act()}else if(k>='1'&&k<='8')setTool(k-1);else if(k=='0'||k=='q')setTool(7);else if(k=='i')bag();else if(k=='m')mapP();else if(k=='l')skills();else if(k=='j')jump()});
addEventListener('wheel',e=>{if(mode=='play')View.zoom=View.zoom*(e.deltaY>0?1.08:.93)},{passive:true});
addEventListener('keyup',e=>{delete keys[e.key.toLowerCase()]});addEventListener('blur',()=>{for(const k in keys)delete keys[k]});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)save(1)});
const sk=$('stick'),kn=sk.firstElementChild,mvS=e=>{const r=sk.getBoundingClientRect();let x=(e.clientX-r.left-60)/45,y=(e.clientY-r.top-60)/45,l=Math.hypot(x,y);if(l>1){x/=l;y/=l}st.x=x;st.y=y;kn.style.transform=`translate(${x*36}px,${y*36}px)`},end=()=>{st.x=st.y=0;kn.style.transform=''};
sk.onpointerdown=e=>{e.preventDefault();snd();sk.setPointerCapture(e.pointerId);mvS(e)};sk.onpointermove=e=>{if(sk.hasPointerCapture(e.pointerId))mvS(e)};sk.onpointerup=sk.onpointercancel=end;

let ok3d=true;try{View.init(C,{G,B,TREES,FEN,LAMPS,BIN,TR,FT,MW,solid:base,WAT,CLIFF,BENCH})}catch(e){ok3d=false;console.error(e);$('title').append(h('p',{className:'box'},'Perangkat atau peramban ini tidak mendukung grafis 3D (WebGL), jadi game tidak bisa dijalankan.'));$('form').hidden=true}
if(ok3d){looks();offer(local());
function boot(d){if(d&&d.S)begin(d.S);else if(d&&d.name){$('name').value=d.name;look=d.look|0;looks()}requestAnimationFrame(loop)}
const hot=window.claude?.hot;hot?.snapshot?.(()=>playing?{S:JSON.parse(JSON.stringify(S))}:{name:$('name').value,look});
hot?.ready?hot.ready(boot):boot(hot?.data);
(async()=>{try{const c=window.claude;if(!c?.use)return;const [d,u]=await Promise.all([c.use('db'),c.use('user')]);if(!d||!u)return;uid=await u.id();if(!uid)return;db=d;const s=await d.doc('data/users/'+uid+'/save').get();if(s.exists&&!playing)offer(JSON.parse(s.data().json))}catch{}})();
}
window.__t={fx,mix:mixS,layers,scape,menu,get AC(){return AC},get bus(){return bus},jump,goMine,outMine,mineP,makeFloor,skills,warung,klinik,jual,mapP,xp,free,save,begin,upg,B,go,cook,chest,closet,books,smith,furn,block,gain,swing,get S(){return S},N,P,newDay,resolve,act,tap,solid,G,bfs,TREES,NPC,get mode(){return mode},get fish(){return fish},shop,smith,sleep,close,placeNPC,propose,contest,dest,upd:update};
}
