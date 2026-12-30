// Semua model 3D dirakit dari bentuk dasar lewat kode. Satuan: 1 = satu petak.
const TH=THREE;
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{a=rgb(a);b=rgb(b);return '#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')};
// Bahan ditentukan dari warna dasarnya; warna turunan (dk, lt) mewarisi bahan yang sama
const LY=GFX.LAYER,BHN={},bahan=(l,...c)=>c.forEach(q=>BHN[q]=LY[l]),turun=(c,r)=>{if(BHN[c]!=null&&BHN[r]==null)BHN[r]=BHN[c];return r};
bahan('wood','#8f5d3e','#6d4333','#c78a52','#b9793f','#d99a58','#a8703f','#7d4c35','#e8c495','#874a30','#a35d3a','#9c4f38','#6d3f45','#c58a4e','#9c6a48','#c99762','#5a3038');
bahan('leaf','#4f9e4c','#8fd06a','#2f8445','#6cc058','#3f9450','#86cf60','#c9582c','#f2a545','#a83f35','#ea8a3c','#e98bb0','#ffd3e2','#2d7a57','#4b8577','#5fae48','#4a9c3f','#b59340','#8fa3a0');
bahan('thin','#43954a','#8bd15f','#7cc35c','#5fae49','#c79b4c','#dbe6f7','#4a9c4b','#c4ec8a','#eaffb8');
bahan('rock','#a5a1ad','#97909f','#8b91a3','#8d8794','#7d7690','#7d7488','#a89fb2','#8c8398','#7a5a50','#6480b0','#62384a');
bahan('stone','#9a93a3');bahan('brick','#a3909a','#b06a55','#a86050','#c27c64','#98533f');bahan('roof','#b7b0bf','#c3bccb','#ddd6e2','#d5cedb','#d9774a');
bahan('metal','#a3abb8','#d9864a','#e3edf8','#ffcd3a','#8ff0ff','#8d9aac','#4b4866','#4d4a5c','#38334a','#b9c4d3','#5d5a80');
bahan('gem','#e0894a','#e8f0fa','#ffd045','#b97af5','#3f8ff0','#f0365a','#c8fbff');
const dk=(c,t=.3)=>turun(c,mix(c,'#2a1640',t)),lt=(c,t=.3)=>turun(c,mix(c,'#fff4c8',t));
const hash=(x,y)=>{let n=Math.imul(x*374761393+y*668265263|0,1274126177);n^=n>>>13;n=Math.imul(n,1103515245);return((n^n>>>16)>>>0)/4294967296};
const lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),cl01=t=>Math.max(0,Math.min(1,t));

const GEO={},gk=(k,f)=>GEO[k]||(GEO[k]=f());
const SPH=()=>gk('sph',()=>new TH.SphereGeometry(1,14,10)),ICO=()=>gk('ico',()=>new TH.IcosahedronGeometry(1,1)),ROCK=()=>gk('rock',()=>new TH.DodecahedronGeometry(1,0));
const CYL=(a,b,h,n=12)=>gk(['c',a,b,h,n].join(),()=>new TH.CylinderGeometry(a,b,h,n)),CAP=(r,l)=>gk('cap'+r+l,()=>new TH.CapsuleGeometry(r,l,4,10)),TOR=(r,t,a=6.2832)=>gk('t'+r+t+a,()=>new TH.TorusGeometry(r,t,8,20,a));
const DOME=()=>gk('dome',()=>new TH.SphereGeometry(1,16,10,0,6.2832,0,1.75));
// kotak bersudut bulat
const BOX=(w,h,d,r=.04)=>gk(['b',w,h,d,r].join(),()=>{const g=new TH.BoxGeometry(1,1,1,5,5,5),p=g.attributes.position,n=g.attributes.normal,H=[w/2,h/2,d/2];r=Math.min(r,...H);
 for(let i=0;i<p.count;i++){const v=[p.getX(i),p.getY(i),p.getZ(i)].map((q,k)=>{const j=Math.round((q+.5)*5),o=H[k];return[-o,-o+r*.3,-o+r,o-r,o-r*.3,o][j]}),c=v.map((q,k)=>Math.max(-H[k]+r,Math.min(H[k]-r,q))),e=v.map((q,k)=>q-c[k]),l=Math.hypot(...e)||1;p.setXYZ(i,...c.map((q,k)=>q+e[k]/l*r));n.setXYZ(i,...e.map(q=>q/l))}return g});
const VM=GFX.mat();
const uT={value:0};
const WIND=GFX.mat({},'v',s=>{s.uniforms.uT=uT;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 float ph=0.;
 #ifdef USE_INSTANCING
 ph=instanceMatrix[3][0]*1.3+instanceMatrix[3][2]*.8;
 #endif
 transformed.x+=sin(uT*1.7+ph)*.03*max(0.,transformed.y);transformed.z+=cos(uT*1.2+ph)*.015*max(0.,transformed.y);`)});
const GLOW=c=>new TH.MeshBasicMaterial({color:c});

// K: perakit. Menggabungkan banyak bentuk menjadi satu mesh berwarna.
// Koordinat foto tiap segitiga, dari sisi yang paling tegak lurus; serat mengikuti sumbu terpanjang
function foto(q,s,l,seed){const p=q.attributes.position,n=p.count,U=new Float32Array(n*3);if(l<0){for(let i=0;i<n;i++)U[i*3+2]=l;return U}
 q.computeBoundingBox();const b=q.boundingBox,D=[b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z].map((v,i)=>v*Math.abs(s[i])),up=l==LY.wood?D.indexOf(Math.max(...D)):1,[su,sv]=GFX.SIZE[l],ou=hash(seed,7),ov=hash(seed,8),v=[[0,0,0],[0,0,0],[0,0,0]];
 for(let i=0;i<n;i+=3){for(let j=0;j<3;j++){v[j][0]=p.getX(i+j)*s[0];v[j][1]=p.getY(i+j)*s[1];v[j][2]=p.getZ(i+j)*s[2]}const a=v[1].map((q,k)=>q-v[0][k]),c=v[2].map((q,k)=>q-v[0][k]),m=[a[1]*c[2]-a[2]*c[1],a[2]*c[0]-a[0]*c[2],a[0]*c[1]-a[1]*c[0]].map(Math.abs),x=m[0]>m[1]&&m[0]>=m[2]?0:m[1]>=m[2]?1:2,w=x==up?(up+1)%3:up,u=3-x-w;for(let j=0;j<3;j++)U.set([v[j][u]/su+ou,v[j][w]/sv+ov,l],(i+j)*3)}return U}
class K{constructor(){this.p=[]}
 a(g,c,x=0,y=0,z=0,o={}){const q=g.index?g.toNonIndexed():g.clone();if(o.flat)q.computeVertexNormals();
  const s=o.s==null?[1,1,1]:Array.isArray(o.s)?o.s:[o.s,o.s,o.s],r=o.r||[0,0,0],n=q.attributes.position.count,C=new Float32Array(n*3),A=new TH.Color(c),B=o.c2&&new TH.Color(o.c2),t=new TH.Color();
  if(B)q.computeBoundingBox();for(let i=0;i<n;i++){t.copy(A);if(B){const b=q.boundingBox;t.lerp(B,cl01((q.attributes.position.getY(i)-b.min.y)/(b.max.y-b.min.y)))}t.toArray(C,i*3)}
  q.setAttribute('color',new TH.BufferAttribute(C,3));q.setAttribute('uvl',new TH.BufferAttribute(foto(q,s,o.m!=null?LY[o.m]:BHN[c]??-1,this.p.length),3));q.applyMatrix4(new TH.Matrix4().compose(new TH.Vector3(x,y,z),new TH.Quaternion().setFromEuler(new TH.Euler(...r)),new TH.Vector3(...s)));this.p.push(q);return this}
 k(o,x=0,y=0,z=0,s=1,r=[0,0,0]){const m=new TH.Matrix4().compose(new TH.Vector3(x,y,z),new TH.Quaternion().setFromEuler(new TH.Euler(...r)),new TH.Vector3(s,s,s));for(const q of o.p)this.p.push(q.clone().applyMatrix4(m));return this}
 geo(){const g=new TH.BufferGeometry();for(const k of['position','normal','color','uvl']){let n=0;for(const q of this.p)n+=q.attributes[k].array.length;const a=new Float32Array(n);n=0;for(const q of this.p){a.set(q.attributes[k].array,n);n+=q.attributes[k].array.length}g.setAttribute(k,new TH.BufferAttribute(a,3))}return g}
 mesh(m=VM){const e=new TH.Mesh(this.geo(),m);e.castShadow=e.receiveShadow=true;return e}}

/* ---------- Alam ---------- */
const LEAFC=[['#4f9e4c','#8fd06a','#e98bb0','#ffd3e2'],['#2f8445','#6cc058','#3f9450','#86cf60'],['#c9582c','#f2a545','#a83f35','#ea8a3c'],['','','','']];
const WOOD='#8f5d3e',WOODD='#6d4333',PLANK='#c78a52',CREAM='#fff6e6';
function mTree(s,k){const o=new K();
 if(k==1){o.a(CYL(.11,.16,.7,7),WOODD,0,.35,0);const c=s==3?'#4b8577':'#2d7a57';[[.82,.95,.75],[.66,.85,1.3],[.46,.8,1.85]].forEach(([r,h,y])=>{o.a(CYL(0,r,h,9),dk(c,.18),0,y,0,{flat:1,c2:lt(c,.18)});if(s==3)o.a(CYL(0,r*.62,h*.6,9),'#f6f9ff',0,y+h*.215,0,{flat:1})});return o}
 o.a(CYL(.12,.2,1.1,7),WOOD,0,.55,0,{c2:dk(WOOD,.1)}).a(CYL(.05,.08,.6,6),WOOD,.22,1.05,0,{r:[0,0,-.8]}).a(CYL(.05,.08,.6,6),WOOD,-.22,1.1,.05,{r:[0,0,.8]});
 if(s==3){for(const [x,z,r]of[[.45,0,-.5],[-.45,.1,.5],[.05,-.2,0],[.1,.3,.2]])o.a(CYL(.03,.07,.9,6),WOOD,x*.7,1.5,z,{r:[z,0,r]}).a(ICO(),'#f6f9ff',x*1.2,1.85,z*1.5,{s:[.28,.13,.24]});return o}
 const [a,b,c,d]=LEAFC[s],u=k==2?[c,d]:[a,b];[[0,1.95,0,.72],[.52,1.55,.12,.52],[-.52,1.6,.05,.54],[.05,1.5,.45,.5],[0,1.55,-.45,.5]].forEach(([x,y,z,r])=>o.a(ICO(),u[0],x,y,z,{s:[r,r*.9,r],flat:1,c2:u[1]}));
 if(s==2&&k==0||s==1&&k==0)[[.5,1.6,.6],[-.4,1.9,.55],[.1,1.45,.95]].forEach(p=>o.a(SPH(),'#e4432e',...p,{s:.08}));return o}
const mStump=()=>new K().a(CYL(.2,.25,.32,9),WOOD,0,.16,0,{flat:1}).a(CYL(.18,.18,.02,9),'#e8c495',0,.33,0).a(CYL(.09,.09,.025,9),'#c99762',0,.335,0);
const ORE=['','#e0894a','#e8f0fa','#ffd045','#b97af5','#3f8ff0','#f0365a','#c8fbff'];
const mRock=t=>{const c=['#a5a1ad','#97909f','#8b91a3','#8d8794'][t]||'#7d7690',o=new K().a(ROCK(),dk(c,.15),0,.24,0,{s:[.4,.32,.36],flat:1,c2:lt(c,.25),r:[.2,.4,0]}).a(ROCK(),dk(c,.1),.27,.13,.16,{s:.18,flat:1,c2:c});if(t)[[.1,.42,.25],[-.2,.35,.24],[-.05,.52,.06],[.28,.34,.05],[-.3,.22,.12]].forEach((p,i)=>o.a(ROCK(),ORE[t],...p,{s:.075+i%2*.02,flat:1,r:[i,i,0]}));return o};
const mWeed=s=>{const o=new K(),c=['#5fae48','#4a9c3f','#b59340','#8fa3a0'][s];for(let i=0;i<9;i++)o.a(CYL(0,.05,.5+hash(i,2)*.2,4),dk(c,.15),(hash(i,3)-.5)*.5,.25,(hash(i,4)-.5)*.5,{c2:lt(c,.3),r:[(hash(i,5)-.5)*.8,0,(hash(i,6)-.5)*.8]});return o};
const mTuft=s=>{const o=new K(),c=['#7cc35c','#5fae49','#c79b4c','#dbe6f7'][s];for(let i=0;i<4;i++)o.a(CYL(0,.028,.2+i%2*.07,3),dk(c,.1),(i-1.5)*.055,.1,(i%2)*.05,{c2:lt(c,.3),r:[0,i,(i-1.5)*-.25]});return o};
const LOW=()=>gk('low',()=>new TH.OctahedronGeometry(1,0));
const mFlower=(c)=>{const o=new K().a(CYL(.012,.012,.2,3),'#4a9c4b',0,.1,0);for(let i=0;i<5;i++)o.a(LOW(),c,Math.cos(i*1.257)*.055,.22,Math.sin(i*1.257)*.055,{s:[.045,.02,.045]});return o.a(LOW(),'#ffd23f',0,.23,0,{s:.035})};
const mFence=v=>{const o=new K(),z=v?[0,1.5708,0]:[0,0,0];o.a(BOX(.14,.72,.14,.03),lt(PLANK,.15),0,.36,0);for(const y of[.28,.54])o.a(BOX(1.02,.1,.06,.02),PLANK,0,y,0,{r:z});return o};
const mLamp=()=>new K().a(CYL(.05,.07,1.7,8),'#4b4866',0,.85,0).a(CYL(.14,.17,.12,8),'#4b4866',0,.06,0).a(CYL(.2,.1,.1,4),'#4b4866',0,1.7,0,{flat:1}).a(CYL(.02,.2,.14,4),'#4b4866',0,2.16,0,{flat:1});
const mBin=()=>{const o=new K().a(BOX(.86,.55,.7,.05),'#b9793f',0,.28,0);for(const y of[.16,.4])o.a(BOX(.9,.05,.74,.02),WOODD,0,y,0);return o};
const mLid=()=>new K().a(BOX(.92,.12,.76,.05),'#d99a58',0,.04,.38).a(SPH(),'#ffd35a',0,.02,.78,{s:.07});
const mTrough=()=>new K().a(BOX(1.8,.1,.55,.03),WOODD,0,.12,0).a(BOX(1.85,.32,.08,.03),'#b9793f',0,.26,.27).a(BOX(1.85,.32,.08,.03),'#b9793f',0,.26,-.27).a(BOX(.08,.32,.55,.03),'#b9793f',.89,.26,0).a(BOX(.08,.32,.55,.03),'#b9793f',-.89,.26,0);
const mFount=()=>new K().a(CYL(.98,1.05,.42,20),'#c3bccb',0,.21,0).a(TOR(.95,.09),'#ddd6e2',0,.43,0,{r:[1.5708,0,0]}).a(CYL(.12,.2,1.1,10),'#d5cedb',0,.7,0).a(CYL(.42,.12,.18,16),'#ddd6e2',0,1.2,0).a(SPH(),'#ddd6e2',0,1.42,0,{s:.11});
const mSoil=()=>{const o=new K().a(BOX(.98,.1,.98,.05),'#ffffff',0,.0,0,{m:'dirt'});for(const z of[-.32,0,.32])o.a(BOX(.92,.16,.22,.08),'#ffffff',0,.04,z,{m:'dirt'});return o};

/* ---------- Tanaman ---------- */
const FORM={lobak:['akar','#fff3fa','#d96a9c'],kentang:['akar','#d9a65c','#d9a65c'],stroberi:['semak','#ef3550'],tomat:['rambat','#ee4530'],jagung:['tinggi','#ffd23f'],semangka:['besar','#3f9450'],ubi:['akar','#a83f78','#a83f78'],terong:['rambat','#6b3fa0'],labu:['besar','#f5862a'],sawi:['daun','#c4ec8a'],bawang:['akar','#fbf3e0','#e6d4b0']};
const LF='#43954a',LL='#8bd15f';
function leaf(o,x,y,z,ry,l=.3,t=.7){o.a(SPH(),LF,x+Math.sin(ry)*l*.55*Math.sin(t),y+l*.5*Math.cos(t),z+Math.cos(ry)*l*.55*Math.sin(t),{s:[l*.26,l*.55,l*.09],r:[t,ry,0,'YXZ'],c2:LL})}
function mCrop(id,st){const [k,c,c2]=FORM[id],o=new K();
 if(st==0){for(let i=0;i<5;i++)o.a(SPH(),'#f3dfa8',(hash(i,1)-.5)*.5,.13,(hash(i,2)-.5)*.5,{s:.035});return o}
 if(st==1){o.a(CYL(.02,.025,.2,5),LL,0,.18,0);leaf(o,0,.24,0,1.57,.22,1);leaf(o,0,.24,0,-1.57,.22,1);return o}
 const m=st==3,z=m?1:.72;
 if(k=='akar'){if(m)o.a(SPH(),c,0,.17,0,{s:[.19,.17,.19],c2});for(let i=0;i<7;i++)leaf(o,0,m?.28:.1,0,i*.9,.5*z,.3+i%3*.25)}
 if(k=='daun'){for(let i=0;i<9;i++)leaf(o,0,.1,0,i*.7,.55*z,1-i*.06);if(m)o.a(ICO(),c,0,.27,0,{s:[.2,.18,.2],flat:1,c2:'#eaffb8'})}
 if(k=='semak'){for(let i=0;i<9;i++)leaf(o,Math.sin(i*2)*.1,.1,Math.cos(i*2)*.1,i*.7,.42*z,.5+i%3*.25);if(m)[[.22,.2,.2],[-.24,.22,.14],[.02,.26,.3],[.1,.34,-.05],[-.1,.36,.08]].forEach(p=>o.a(CYL(.075,.02,.15,8),c,...p).a(SPH(),LF,p[0],p[1]+.08,p[2],{s:[.07,.02,.07]}))}
 if(k=='rambat'){o.a(CYL(.025,.03,1,5),PLANK,0,.5,0);for(let i=0;i<11;i++)leaf(o,0,.12+i*.07*z,0,i*1.4,.4*z,1.1);if(m)[[.2,.3,.16],[-.2,.42,.14],[.12,.62,.17],[-.1,.74,.1],[.02,.24,.24]].forEach(p=>o.a(SPH(),c,...p,{s:id=='terong'?[.07,.15,.07]:.095,c2:lt(c,.25)}).a(SPH(),LF,p[0],p[1]+(id=='terong'?.13:.08),p[2],{s:[.06,.03,.06]}))}
 if(k=='tinggi'){const h=1.25*z;o.a(CYL(.03,.045,h,6),LF,0,h/2,0,{c2:LL});for(let i=0;i<8;i++)leaf(o,0,.15+i*.12*z,0,i*2.4,.55*z,.95);if(m)[[.13,.6,.08],[-.12,.8,.08]].forEach((p,i)=>o.a(CAP(.07,.2),c,...p,{r:[0,0,i?.3:-.3]}).a(SPH(),LL,p[0],p[1]-.1,p[2],{s:[.09,.12,.09]}));o.a(CYL(0,.05,.25,5),'#e6c46a',0,h+.1,0)}
 if(k=='besar'){for(let i=0;i<8;i++)leaf(o,Math.sin(i)*.18,.06,Math.cos(i)*.18,i*.8,.42*z,1);if(m)o.k(mItem(id),0,.3,0,1.15)}
 return o}

/* ---------- Barang dan alat ---------- */
const METAL=['#a3abb8','#d9864a','#e3edf8','#ffcd3a','#8ff0ff'];
function mTool(id,l=1){const o=new K(),m=METAL[l-1],mm=dk(m,.25),h=()=>o.a(CYL(.032,.038,1,8),'#a8703f',0,.32,0).a(CYL(.042,.042,.16,8),l>1?mm:'#7d4c35',0,-.12,0);
 if(id=='hoe'){h();o.a(CYL(.05,.05,.12,8),mm,0,.8,0).a(BOX(.3,.05,.3,.02),m,0,.76,.2,{r:[.35,0,0]})}
 if(id=='axe'){h();o.a(BOX(.09,.2,.14,.02),mm,0,.74,0).a(BOX(.045,.36,.16,.02),m,0,.74,.22).a(BOX(.06,.24,.14,.02),mm,0,.74,.1)}
 if(id=='hammer'){h();o.a(BOX(.22,.24,.46,.04),m,0,.8,0).a(BOX(.26,.28,.07,.02),mm,0,.8,.21).a(BOX(.26,.28,.07,.02),mm,0,.8,-.21)}
 if(id=='sickle'){o.a(CYL(.035,.04,.34,8),'#a8703f',0,.04,0);for(let i=0;i<8;i++){const t=i/7*2.9;o.a(BOX(.03,.11,.1-i*.008,.012),i%2?m:lt(m,.12),0,.42-Math.cos(t)*.22,Math.sin(t)*.22+.02,{r:[-t+1.57,0,0]})}}
 if(id=='rod')o.a(CYL(.035,.045,.4,8),'#7d4c35',0,.02,0).a(CYL(.009,.028,1.25,6),l>1?m:'#c58a4e',0,.8,0).a(CYL(.07,.07,.06,10),mm,.05,.12,0,{r:[0,0,1.57]}).a(SPH(),'#e4572e',0,1.42,0,{s:.025});
 if(id=='can'){const c=l>1?m:'#4f93cf',d=dk(c,.25);o.a(CYL(.2,.23,.34,14),d,0,-.28,0,{c2:c}).a(TOR(.21,.025),d,0,-.11,0,{r:[1.57,0,0]}).a(TOR(.17,.03,3.14),d,0,-.13,0,{r:[0,1.57,0]}).a(CYL(.035,.055,.42,8),c,0,-.2,.34,{r:[.9,0,0]}).a(CYL(.11,.05,.08,10),d,0,-.05,.52,{r:[.9,0,0]})}
 return o}
const bowl=(c,f,t)=>{const o=new K().a(CYL(.27,.15,.17,16),c,0,-.05,0).a(CYL(.24,.24,.03,16),f,0,.04,0);t.forEach(([q,x,z,s],i)=>o.a(i%2?ICO():SPH(),q,x,.07,z,{s:s||.06}));return o};
const plate=(t)=>{const o=new K().a(CYL(.33,.22,.05,18),'#fffaf2',0,-.12,0).a(TOR(.3,.018),'#6aa9d8',0,-.095,0,{r:[1.57,0,0]});t(o);return o};
function fishM(c,l=1){const o=new K().a(SPH(),c,0,0,0,{s:[.3*l,.14,.09],c2:dk(c,.25)}).a(CYL(0,.14,.18,4),dk(c,.1),-.32*l,0,0,{r:[0,0,-1.57],s:[1,1,.25]}).a(CYL(0,.1,.16,4),dk(c,.2),0,.14,0,{s:[1,1,.2]});for(const z of[.075,-.075])o.a(SPH(),'#fff',.19*l,.035,z*.9,{s:.03}).a(SPH(),'#2a2035',.2*l,.035,z*1.15,{s:.017});return o}
function mItem(id){const o=new K();if(id.startsWith('b_')){const f=FORM[id.slice(2)];return o.a(BOX(.38,.46,.16,.06),'#f0dcaa',0,0,0,{c2:'#fff3d0'}).a(BOX(.4,.08,.18,.03),'#c78a52',0,.2,0).a(SPH(),f[1],0,-.05,.08,{s:[.1,.1,.03]}).a(SPH(),LF,0,.07,.085,{s:[.03,.05,.02]})}
 if(['hoe','can','axe','rod','sickle','hammer'].includes(id))return mTool(id);
 if(FORM[id]){const [k,c,c2]=FORM[id];
  if(k=='akar'){o.a(SPH(),c,0,-.03,0,{s:id=='ubi'||id=='kentang'?[.25,.17,.17]:[.19,.2,.19],c2});if(id=='lobak')o.a(CYL(.04,0,.16,6),c,0,-.25,0);if(id!='kentang')for(let i=0;i<4;i++)leaf(o,0,.12,0,i*1.57,.28,.4);else[[.1,.05,.15],[-.1,0,.16]].forEach(p=>o.a(SPH(),'#b07d3c',...p,{s:.02}));return o}
  if(k=='daun'){for(let i=0;i<9;i++)leaf(o,0,-.2,0,i*.7,.5,.7-i*.05);return o.a(ICO(),c,0,0,0,{s:.19,flat:1})}
  if(k=='tinggi'){o.a(CAP(.1,.3),'#ffe27a',0,.03,0);for(let i=0;i<40;i++){const a=i*2.4,y=-.14+i*.009;o.a(SPH(),c,Math.cos(a)*.095,y+.05,Math.sin(a)*.095,{s:.03})}for(const s of[1,-1])o.a(SPH(),LL,s*.09,-.14,0,{s:[.06,.2,.1],r:[0,0,-s*.35]});return o}
  if(id=='semangka'){o.a(SPH(),c,0,0,0,{s:.24});for(let i=0;i<5;i++)o.a(TOR(.235,.014),'#1f5c39',0,0,0,{r:[0,i*.628,0]});return o.a(CYL(.015,.02,.09,5),'#6b8f3f',0,.26,0)}
  if(id=='labu'){for(let i=0;i<7;i++){const a=i*.898;o.a(SPH(),dk(c,.08),Math.cos(a)*.11,0,Math.sin(a)*.11,{s:[.14,.18,.14],c2:lt(c,.2)})}return o.a(CYL(.03,.045,.13,6),'#4a7a3b',0,.2,0,{r:[0,0,.2]})}
  if(id=='terong')return o.a(CAP(.11,.2),c,0,-.05,0,{c2:lt(c,.2)}).a(CYL(.03,.12,.09,8),LF,0,.18,0).a(CYL(.02,.025,.1,5),LF,0,.26,0);
  if(id=='stroberi'){o.a(SPH(),c,0,0,0,{s:[.17,.13,.17]}).a(CYL(.165,.02,.24,12),c,0,-.12,0);for(let i=0;i<10;i++)o.a(SPH(),'#ffe08a',Math.cos(i*2.4)*.155,.03-i%3*.06,Math.sin(i*2.4)*.155,{s:.012});for(let i=0;i<5;i++)o.a(SPH(),LF,Math.cos(i*1.257)*.08,.12,Math.sin(i*1.257)*.08,{s:[.06,.02,.06]});return o}
  o.a(SPH(),c,0,0,0,{s:[.21,.18,.21],c2:lt(c,.2)});for(let i=0;i<5;i++)o.a(SPH(),LF,Math.cos(i*1.257)*.07,.17,Math.sin(i*1.257)*.07,{s:[.07,.015,.035],r:[0,-i*1.257,0]});return o.a(CYL(.015,.015,.08,5),LF,0,.21,0)}
 switch(id){
 case'hand':{o.a(BOX(.26,.26,.12,.06),'#f2c49b',0,0,0).a(CAP(.04,.12),'#f2c49b',.17,.02,.02,{r:[0,0,-.7]}).a(BOX(.24,.14,.15,.04),'#e4572e',0,-.19,0);for(let i=0;i<4;i++)o.a(CAP(.034,.14+(i%3?.04:0)),'#f2c49b',-.095+i*.063,.19,0);return o}
 case'telur':return o.a(SPH(),'#fff1de',0,0,0,{s:[.15,.2,.15],c2:'#fffaf0'});
 case'susu':return o.a(CYL(.13,.13,.3,14),'#fffaf2',0,-.05,0).a(CYL(.07,.13,.12,14),'#fffaf2',0,.16,0).a(CYL(.075,.075,.06,14),'#4f93cf',0,.24,0).a(CYL(.133,.133,.1,14),'#9fd0f0',0,-.05,0);
 case'kayu':for(const [x,y]of[[-.12,-.09],[.12,-.09],[0,.1]])o.a(CYL(.11,.11,.5,9),WOOD,x,y,0,{r:[1.57,0,0]}).a(CYL(.09,.09,.505,9),'#e8c495',x,y,0,{r:[1.57,0,0]});return o;
 case'batu':return o.k(mRock(0),0,-.2,0,.75);
 case'tembaga':case'perak':case'emas':{const c=ORE[['tembaga','perak','emas'].indexOf(id)+1];return o.a(ROCK(),c,0,0,0,{s:.17,flat:1,c2:lt(c,.4)}).a(ROCK(),c,.15,-.08,.08,{s:.1,flat:1}).a(ROCK(),dk(c,.1),-.14,-.08,.06,{s:.11,flat:1})}
 case'ametis':case'safir':case'rubi':case'berlian':case'kristal':{const k=id=='kristal',c=k?'#ff8a5c':ORE[ORES.indexOf(id)],q=k?'#ffd9a0':lt(c,.45);for(const [x,h,r]of k?[[0,.5,0],[-.13,.34,.35],[.14,.38,-.35],[.02,.3,.1]]:[[0,.34,0]])o.a(CYL(0,k?.1:.19,h*.55,6),q,x-r*.2*h,h*.1,0,{flat:1,r:[0,0,r]}).a(CYL(k?.1:.19,k?.06:0,h*.6,6),c,x,-h*.38,0,{flat:1,r:[0,0,r]});return o}
 case'jamu':return o.a(CYL(.12,.14,.3,12),'#6b9a3f',0,-.06,0,{c2:'#a9cf5a'}).a(CYL(.05,.1,.12,10),'#cfe6bd',0,.15,0).a(CYL(.055,.055,.08,8),'#a8703f',0,.24,0).a(BOX(.2,.12,.27,.02),'#fffaf2',0,-.05,.01);
 case'kerang':for(let i=0;i<7;i++){const a=(i-3)*.33;o.a(SPH(),i%2?'#ffd9c4':'#f79a8a',Math.sin(a)*.12,Math.cos(a)*.12-.04,0,{s:[.045,.17,.05],r:[0,0,-a]})}return o.a(SPH(),'#f79a8a',0,-.12,0,{s:[.08,.05,.05]});
 case'gurame':return fishM('#b59a62');case'tongkol':return fishM('#4a6fa5',1.15);case'bawal':return fishM('#b9c6d6');case'kakap':return fishM('#e8523f',1.2);
 case'pakan':return o.a(SPH(),'#e2b884',0,-.05,0,{s:[.22,.24,.18]}).a(CYL(.13,.07,.12,10),'#d1a06a',0,.2,0).a(TOR(.075,.02),'#e4572e',0,.14,0,{r:[1.57,0,0]});
 case'bunga':for(const [x,y,c]of[[-.12,.1,'#f27aa0'],[.12,.12,'#ffd23f'],[0,.2,'#fff']]){o.a(CYL(.012,.012,.4,4),LF,x*.5,-.1,0,{r:[0,0,-x*1.5]});for(let i=0;i<6;i++)o.a(SPH(),c,x+Math.cos(i*1.05)*.065,y+Math.sin(i*1.05)*.065,.02,{s:[.045,.045,.02]});o.a(SPH(),'#f0a030',x,y,.035,{s:.035})}return o;
 case'jamur':return o.a(CYL(.07,.09,.22,10),'#fff1de',0,-.1,0).a(DOME(),'#e0492f',0,-.02,0,{s:[.22,.2,.22]}).a(SPH(),'#fff',.08,.12,.12,{s:.035}).a(SPH(),'#fff',-.1,.08,.12,{s:.03}).a(SPH(),'#fff',0,.17,.03,{s:.03});
 case'beri':for(const p of[[-.1,-.05,0],[.1,-.05,0],[0,-.05,.12],[0,.09,.03],[0,-.05,-.1]])o.a(SPH(),'#4f5fd9',...p,{s:.105,c2:'#8794f5'});leaf(o,0,.15,0,1.2,.25,1);return o;
 case'herba':for(let i=0;i<8;i++)leaf(o,0,-.18+i*.03,0,i*2.4,.4,.6);return o;
 case'nila':return fishM('#7fa9c4');case'lele':{fishM('#6b6476',1.2).p.forEach(q=>o.p.push(q));return o.a(CYL(.005,.008,.2,4),'#6b6476',.42,-.04,.06,{r:[0,0,1.2]}).a(CYL(.005,.008,.2,4),'#6b6476',.42,-.04,-.06,{r:[0,0,1.2]})}
 case'mas':return fishM('#f5862a');case'arwana':return fishM('#f2bd30',1.3);
 case'nasi':return bowl('#4f93cf','#fffaf2',[['#fffaf2',0,0,.17],['#e8432e',.1,.1],['#4a9c4b',-.1,.08]]);
 case'gelang':{o.a(TOR(.2,.045),'#e4572e',0,0,0);for(let i=0;i<9;i++)o.a(SPH(),'#ffd23f',Math.cos(i*.698)*.2,Math.sin(i*.698)*.2,.04,{s:.032});return o}
 case'hen':return hen3().merged;case'cow':return cow3().merged;
 case'supL':return bowl('#d9573a','#f6d98a',[['#fff3fa',.08,.05,.07],['#4a9c4b',-.08,.07],['#fff3fa',-.05,-.08,.07],['#4a9c4b',.1,-.07]]);
 case'dadar':return plate(o=>o.a(SPH(),'#fff6e0',0,-.08,0,{s:[.24,.03,.2]}).a(SPH(),'#ffbf2e',.02,-.05,0,{s:[.08,.05,.08]}));
 case'bakarI':return plate(o=>{o.k(fishM('#b5713c'),.02,-.05,0,.85,[1.4,0,0]);o.a(SPH(),'#ffe14a',.14,-.06,.15,{s:.05});leaf(o,-.1,-.1,.12,1.5,.2,1.4)});
 case'supJ':return bowl('#7a5fc0','#f7ead2',[['#e0492f',.07,.06,.07],['#fff1de',-.09,.04],['#e0492f',-.03,-.09,.06]]);
 case'bakarJ':return plate(o=>o.k(mItem('jagung'),0,-.02,0,.9,[0,0,1.4]).a(CYL(.015,.015,.25,5),'#a8703f',.3,-.02,0,{r:[0,0,1.5]}));
 case'puding':return plate(o=>o.a(CYL(.13,.18,.2,14),'#ffd98a',0,0,0).a(CYL(.135,.135,.04,14),'#a8552e',0,.11,0).k(mItem('stroberi'),0,.22,0,.45));
 case'sambal':return bowl('#3f8f5c','#d8402a',[['#6b3fa0',.08,.06,.07],['#6b3fa0',-.08,-.02,.07],['#ee4530',.02,-.1,.06],['#4a9c4b',-.04,.1]]);
 case'kolak':return bowl('#e0a040','#f6e3bd',[['#f5862a',.08,.05,.07],['#f5862a',-.07,.07,.07],['#f5862a',0,-.09,.07]]);
 case'house':return o.a(BOX(.44,.3,.34,.02),'#fff1de',0,-.1,0).a(CYL(0,.38,.26,4),'#e4572e',0,.17,0,{r:[0,.785,0],flat:1}).a(BOX(.1,.18,.03,.01),WOOD,0,-.16,.17);
 case'balai':return o.a(CYL(.02,.02,.6,6),WOOD,-.14,0,0).a(BOX(.32,.2,.02,.01),'#e4572e',.04,.18,0).a(SPH(),'#ffd35a',-.14,.31,0,{s:.04});
 case'buku':return o.a(BOX(.34,.42,.1,.02),'#7a5fc0',0,0,0).a(BOX(.32,.38,.11,.01),'#fffaf2',.02,0,0,{s:[1,1,.8]}).a(BOX(.18,.05,.12,.01),'#ffd35a',0,.08,0);
 case'kasur':return o.k(F3.bed(0,'#e4572e',1),0,-.2,0,.28);
 case'perapian':case'akuarium':case'piano':case'tanaman':return o.k(F3[id](),0,-.25,0,.35)}
 return o.a(SPH(),'#ccc',0,0,0,{s:.15})}

/* ---------- Bangunan ---------- */
function mHouse(b,s){const o=new K(),g=new K(),W=b.w,w=b.wall,r=b.roof,H=b.k=='barn'?2:1.7,snow=s==3; // pusat di tengah tapak, depan +z
 o.a(BOX(W+.06,.3,2.86,.05),'#9a93a3',0,.15,0).a(BOX(W-.1,H,2.7,.04),dk(w,.06),0,H/2+.1,0,{c2:w,m:b.k=='barn'||b.k=='coop'?'wood':'plaster'});
 for(let y=.45;y<H;y+=.24)o.a(BOX(W-.06,.025,2.74,.01),dk(w,.13),0,y,0);
 for(const x of[-1,1])o.a(BOX(.14,H,.14,.03),dk(r,.45),x*(W/2-.08),H/2+.15,1.33);
 const sh=new TH.Shape();sh.moveTo(-1.4,0);sh.lineTo(1.4,0);sh.lineTo(0,1.25);const tri=new TH.ExtrudeGeometry(sh,{depth:W-.12,bevelEnabled:false});o.a(tri,w,-(W-.12)/2,H+.08,0,{r:[0,1.5708,0],m:'plaster'});
 const A=Math.atan2(1.25,1.45);for(const z of[1,-1])for(let i=0;i<6;i++){const t=(i+.5)/6,c=i%2?r:dk(r,.12);o.a(BOX(W+.44,.11,.44,.04),snow&&i>1?'#eef4ff':c,0,H+.12+1.3*t+.05,z*(1.66*(1-t)),{r:[z*A,0,0],m:snow&&i>1?'none':'roof'})}
 o.a(CYL(.1,.1,W+.5,8),snow?'#ffffff':dk(r,.25),0,H+1.47,0,{r:[0,0,1.5708],m:'roof'});
 const dx=(b.w>>1)+.5-W/2,door=b.k=='barn'||b.k=='coop';
 if(door){const dw=b.k=='barn'?1.3:.75;o.a(BOX(dw+.16,1.28,.08,.02),CREAM,dx,.72,1.36).a(BOX(dw,1.18,.1,.02),'#9c4f38',dx,.7,1.38);for(const q of[1,-1])o.a(BOX(.09,1.45,.05,.01),CREAM,dx,.7,1.44,{r:[0,0,q*.7*(dw/1.3+.2)]})}
 else{o.a(BOX(.9,1.32,.1,.03),dk(r,.4),dx,.74,1.36).a(BOX(.7,1.2,.12,.05),'#a35d3a',dx,.7,1.38);for(const x of[-.17,.17])o.a(BOX(.26,.42,.04,.03),'#874a30',dx+x,.45,1.44);o.a(SPH(),'#ffd35a',dx+.25,.68,1.47,{s:.045});o.a(BOX(1.1,.1,.4,.03),'#b7b0bf',dx,.06,1.55)
  .a(BOX(1.25,.08,.6,.03),snow?'#eef4ff':r,dx,1.55,1.6,{r:[.35,0,0]})}
 const win=(x,y,z)=>{o.a(BOX(.68,.7,.07,.02),CREAM,x,y,z);g.a(BOX(.54,.56,.06,.01),'#ffffff',x,y,z+.03);o.a(BOX(.04,.56,.05,.01),CREAM,x,y,z+.06).a(BOX(.54,.04,.05,.01),CREAM,x,y,z+.06).a(BOX(.72,.13,.18,.03),WOOD,x,y-.42,z+.1);if(!snow)for(let i=0;i<5;i++)o.a(SPH(),['#f26b8a','#ffd23f','#fff'][i%3],x-.26+i*.13,y-.31,z+.12,{s:.06}).a(SPH(),LF,x-.2+i*.1,y-.35,z+.14,{s:.05})};
 for(let i=0;i<b.w;i++){const x=i+.5-W/2;if(Math.abs(x-dx)<(b.k=='barn'?1.3:.9))continue;win(x,1.05,1.35)}
 if(b.k=='home'||b.k=='smith')o.a(BOX(.42,1.3,.42,.03),'#a3909a',W/2-.9,H+1.1,-.5).a(BOX(.52,.12,.52,.03),dk('#a3909a',.25),W/2-.9,H+1.75,-.5);
 if(b.k=='shop'){for(let i=0;i<8;i++)o.a(BOX(.3,.05,.8,.02),i%2?CREAM:'#e4572e',-W/2+.45+i*.0+i*.3-.1,1.52,1.65,{r:[.4,0,0]});o.k(mCrate('#ee4530'),-W/2+.6,0,1.85,.8).k(mCrate('#ffd23f'),-W/2+1.4,0,1.85,.8)}
 if(b.k=='smith')o.a(BOX(.5,.3,.25,.05),'#4d4a5c',W/2-.8,.6,1.9).a(CYL(.14,.2,.45,8),WOODD,W/2-.8,.22,1.9);
 o.a(BOX(.95,.5,.08,.04),'#e8c495',dx,H+.45,1.55).a(BOX(1.02,.57,.06,.04),WOODD,dx,H+.45,1.53).k(mItem(b.sign),dx,H+.45,1.66,b.sign=='hoe'?.42:.8,b.sign=='hoe'?[0,0,1.2]:[0,b.sign=='cow'||b.sign=='hen'?1.2:0,0]);
 return[o,g]}
// Mulut tambang di kaki bukit
function mMine(b,s){const o=new K(),g=new K(),sn=s==3;for(let i=0;i<34;i++){const x=(hash(i,51)-.5)*5.2,z=-1.5+hash(i,52)*1.7,r=.7+hash(i,53)*.5,y=.3+hash(i,54)*2.3;if(Math.abs(x)<1&&y<1.7&&z>-.6)continue;o.a(ROCK(),'#7d7488',x,y,z-.3,{s:[r,r*.9,r],r:[i,i*2,0],flat:1,c2:sn&&y>1.4?'#f3f7ff':'#a89fb2'})}
 o.a(BOX(1.7,1.9,.5,.05),'#17101f',0,.95,.75).a(BOX(.24,2.1,.3,.04),WOODD,-.92,1.05,1.12).a(BOX(.24,2.1,.3,.04),WOODD,.92,1.05,1.12).a(BOX(2.4,.28,.36,.04),WOOD,0,2.15,1.14).a(BOX(.95,.4,.08,.04),'#e8c495',0,2.55,1.2).k(mTool('hammer',2),-.12,2.45,1.28,.42,[0,0,-.9]);
 for(const x of[-.28,.28])o.a(BOX(.06,.05,1.6,.01),'#8d9aac',x,.05,1.7);for(let i=0;i<5;i++)o.a(BOX(.85,.04,.14,.02),WOODD,0,.02,1.05+i*.33);
 o.a(BOX(.62,.4,.7,.05),'#5d5a80',1.75,.42,1.5).a(BOX(.68,.08,.76,.03),'#8d9aac',1.75,.62,1.5);[[1.6,1.4,1],[1.9,1.55,2],[1.75,1.7,3],[1.85,1.3,1]].forEach(([x,z,t])=>o.a(ROCK(),ORE[t],x,.68,z,{s:.13,flat:1}));for(const x of[1.52,1.98])for(const z of[1.3,1.72])o.a(CYL(.12,.12,.06,10),'#38334a',x,.14,z,{r:[0,0,1.57]});
 g.a(BOX(.2,.28,.2,.04),'#ffffff',-1.25,1.55,1.25);o.a(BOX(.26,.06,.26,.02),'#38334a',-1.25,1.72,1.25);return[o,g]}
// Tebing: gundukan batu besar pada petak-petak bukit
function mCliff(L,s){const o=new K();L.forEach(([x,y],i)=>{const h=1.1+(5-Math.min(5,y))*.45+hash(x,y)*.9,r=.85+hash(y,x)*.3;o.a(ROCK(),dk('#8c8398',.12),x+.5,h*.42,y+.5,{s:[r,h*.72,r],r:[0,i*1.7,0],flat:1,c2:s==3?'#f6f9ff':lt('#a89fb2',.15)});if(i%4==0&&s<3)o.a(ICO(),LEAFC[s][0],x+.3,h*1.02,y+.7,{s:[.35,.22,.3],flat:1,c2:LEAFC[s][1]})});return o}
const mBench=()=>{const o=new K().a(BOX(.95,.08,.36,.03),PLANK,0,.36,0).a(BOX(.95,.26,.07,.03),PLANK,0,.62,-.17);for(const x of[-.38,.38])o.a(BOX(.08,.36,.34,.02),'#4b4866',x,.18,0);return o};
// Isi tambang
const CAVE=[{f:['#8a6248','#6d4b3b'],w:'#7a5a50',g:'#ffb45e',c:'#f2a545',m:'#8bd15f',n:'Gua Tanah'},{f:['#7f9fc4','#5f7da8'],w:'#6480b0',g:'#7fd8ff',c:'#a5ecff',m:'#b98af5',n:'Gua Es'},{f:['#5b3a48','#432a3c'],w:'#62384a',g:'#ff6a3c',c:'#ff8a4a',m:'#ffb23f',n:'Gua Bara'}];
const mLad=()=>{const o=new K();for(const x of[-.24,.24])o.a(BOX(.09,2.2,.09,.02),PLANK,x,1.1,0);for(let i=0;i<7;i++)o.a(BOX(.5,.07,.07,.02),lt(PLANK,.2),0,.2+i*.3,0);return o};
const mHole=()=>new K().a(CYL(.46,.46,.05,18),'#120b18',0,.03,0).a(TOR(.46,.08),'#8d8794',0,.05,0,{r:[1.57,0,0]}).k(mLad(),0,-1.55,-.2,1,[-.18,0,0]);
function lumpi(c){const g=new TH.Group(),b=new K().a(DOME(),c,0,0,0,{s:[.36,.42,.34],c2:lt(c,.4)}).a(SPH(),'#ffffff',-.12,.27,.24,{s:.07}).a(SPH(),'#ffffff',.12,.27,.24,{s:.07}).a(SPH(),'#2a2035',-.12,.27,.3,{s:.035}).a(SPH(),'#2a2035',.12,.27,.3,{s:.035}).a(SPH(),'#2a2035',0,.15,.31,{s:[.05,.025,.02]}).a(SPH(),'#ffffff',-.16,.36,.05,{s:.05}).mesh();g.add(b);g.b=b;return g}
const mCrate=c=>{const o=new K().a(BOX(.7,.36,.5,.03),'#b9793f',0,.18,0);for(let i=0;i<8;i++)o.a(SPH(),c,-.22+i%4*.15,.38,-.1+(i>>2)*.2,{s:.1});return o};

/* ---------- Perabot ---------- */
const F3={
 bed(d,c,sm){const w=d?1.8:1.1,o=new K().a(BOX(w,.3,1.9,.06),WOOD,0,.2,0).a(BOX(w,.95,.12,.06),dk(WOOD,.1),0,.5,-.95).a(BOX(w,.5,.1,.05),WOOD,0,.32,.95).a(BOX(w-.1,.24,1.8,.09),'#fffaf2',0,.42,0).a(BOX(w-.04,.2,1.2,.09),c,0,.5,.3).a(BOX(w-.02,.06,.22,.03),lt(c,.5),0,.6,-.25);for(const x of d?[-.42,.42]:[0])o.a(BOX(.7,.16,.4,.08),'#eaf2fb',x,.6,-.66);return o},
 lemari:()=>new K().a(BOX(.95,1.9,.6,.05),'#a8703f',0,.98,0).a(BOX(.41,1.55,.05,.03),'#c78a52',-.22,1.02,.3).a(BOX(.41,1.55,.05,.03),'#c78a52',.22,1.02,.3).a(SPH(),'#ffd35a',-.05,1,.35,{s:.035}).a(SPH(),'#ffd35a',.05,1,.35,{s:.035}).a(BOX(1.05,.1,.7,.03),WOODD,0,1.95,0),
 dapur(){const o=new K();for(let i=0;i<3;i++)o.a(BOX(.98,.8,.8,.03),i==1?'#e9e4ea':'#5f9ea0',i-1,.42,0);o.a(BOX(3.02,.08,.86,.03),'#f4e6cf',0,.86,0);for(const x of[-1.23,-.77,.77,1.23])o.a(BOX(.4,.6,.04,.02),'#7dbab8',x,.42,.41).a(SPH(),'#ffd35a',x,.62,.45,{s:.025});
  o.a(BOX(.7,.4,.04,.03),'#4d4a5c',0,.38,.41).a(BOX(.55,.24,.03,.02),'#f5a04a',0,.38,.43).a(BOX(.9,.03,.75,.02),'#4d4a5c',0,.91,0).a(TOR(.13,.02),'#e4572e',-.2,.93,.1,{r:[1.57,0,0]}).a(TOR(.13,.02),'#8d8794',.22,.93,.1,{r:[1.57,0,0]});
  o.a(BOX(.6,.04,.45,.02),'#b9c4d3',-1,.89,.02).a(CYL(.02,.02,.3,6),'#8d9aac',-1,1.02,-.2).a(CYL(.02,.02,.2,6),'#8d9aac',-1,1.16,-.11,{r:[1.57,0,0]});o.a(BOX(.4,.05,.28,.02),'#c78a52',1,.92,.05).k(mItem('tomat'),.95,1,.05,.35).k(mItem('lobak'),1.12,1,.1,.35);
  for(let i=0;i<3;i++)o.a(BOX(.9,.6,.35,.03),'#5f9ea0',i-1,2,-.2);for(let i=0;i<5;i++)o.a(CYL(.05,.05,.12,8),['#e4572e','#ffd23f','#fffaf2','#8bd15f','#a83f78'][i],-.4+i*.2+1,1.6,-.25);return o},
 panci:()=>new K().a(CYL(.17,.15,.17,14),'#c84f3a',0,.09,0).a(CYL(.15,.15,.02,14),'#f6d98a',0,.17,0).a(CYL(.02,.02,.24,6),'#4d4a5c',.27,.13,0,{r:[0,0,1.57]}),
 rak(){const o=new K().a(BOX(.98,2,.12,.03),WOODD,0,1,-.24);for(const x of[-.46,.46])o.a(BOX(.08,2,.45,.02),'#a8703f',x,1,0);for(let j=0;j<5;j++)o.a(BOX(.95,.06,.45,.02),'#a8703f',0,.04+j*.48,0);const C=['#e4572e','#4f93cf','#ffd23f','#7a5fc0','#4a9c4b','#f27aa0'];for(let j=0;j<4;j++)for(let i=0;i<8-j%2;i++)o.a(BOX(.085,.27+hash(i,j)*.1,.26,.01),C[(i*5+j)%6],-.36+i*.1,.24+j*.48,.03,{r:[0,0,i==7?.15:0]});return o},
 peti:()=>new K().a(BOX(.86,.45,.6,.05),'#b9793f',0,.24,0).a(CYL(.3,.3,.86,14),'#c78a52',0,.46,0,{r:[0,0,1.57],s:[.7,1,1]}).a(BOX(.09,.62,.64,.02),'#ffcd3a',-.3,.34,0).a(BOX(.09,.62,.64,.02),'#ffcd3a',.3,.34,0).a(BOX(.14,.18,.06,.02),'#ffcd3a',0,.42,.31),
 radio:()=>new K().a(CYL(.42,.42,.06,16),'#c78a52',0,.62,0).a(CYL(.06,.1,.6,8),WOODD,0,.3,0).a(BOX(.55,.34,.24,.07),'#e4572e',0,.83,0).a(CYL(.1,.1,.03,14),'#fff1de',-.13,.83,.13,{r:[1.57,0,0]}).a(BOX(.17,.1,.02,.01),'#ffe9a8',.13,.88,.125).a(SPH(),'#fffaf2',.08,.75,.13,{s:.03}).a(SPH(),'#fffaf2',.19,.75,.13,{s:.03}).a(CYL(.008,.008,.4,4),'#8d8794',.2,1.18,0,{r:[0,0,-.35]}),
 meja(){const o=new K().a(BOX(1.9,.09,.95,.04),'#d99a58',0,.62,0);for(const x of[-.8,.8])for(const z of[-.35,.35])o.a(CYL(.05,.04,.6,8),WOOD,x,.3,z);o.a(BOX(.6,.02,.97,.005),'#fffaf2',0,.675,0).a(CYL(.07,.09,.18,10),'#4f93cf',0,.76,0).k(mItem('bunga'),0,1,0,.7).k(mItem('nasi'),-.55,.76,.1,.6).k(mItem('susu'),.55,.8,-.05,.5);return o},
 kursi:()=>new K().a(BOX(.44,.07,.42,.03),'#c78a52',0,.36,0).a(BOX(.44,.5,.06,.03),'#c78a52',0,.62,-.19).a(BOX(.38,.06,.36,.03),'#e4572e',0,.41,0).a(CYL(.03,.03,.36,6),WOOD,-.17,.18,-.15).a(CYL(.03,.03,.36,6),WOOD,.17,.18,-.15).a(CYL(.03,.03,.36,6),WOOD,-.17,.18,.15).a(CYL(.03,.03,.36,6),WOOD,.17,.18,.15),
 perapian(){const o=new K().a(BOX(1.9,1.3,.55,.05),'#b06a55',0,.65,0).a(BOX(1.1,1.4,.45,.04),'#a86050',0,1.9,-.05).a(BOX(2.05,.12,.7,.03),WOODD,0,1.32,.03).a(BOX(1.05,.8,.1,.05),'#2d2030',0,.45,.25);for(let i=0;i<14;i++)o.a(BOX(.3,.13,.04,.02),i%2?'#c27c64':'#98533f',(i%7-3)*.27*(1),i<7?1.05:1.2,.28);for(const x of[-.2,.2])o.a(CYL(.07,.07,.6,7),WOOD,x*.4,.14+Math.abs(x)*.2,.33,{r:[0,0,1.57+x]});return o.k(mItem('labu'),-.7,1.5,.05,.7).k(mItem('buku'),.65,1.6,.05,.7)},
 akuarium:()=>new K().a(BOX(.96,.6,.6,.04),WOOD,0,.32,0).a(BOX(.96,.05,.06,.01),'#4d4a5c',0,1.3,.27).a(BOX(.96,.05,.06,.01),'#4d4a5c',0,1.3,-.27).a(BOX(.92,.06,.56,.02),'#f0dca8',0,.66,0).a(CYL(0,.05,.4,5),LF,-.28,.86,-.1).a(CYL(0,.05,.3,5),LL,.3,.8,-.12).a(ROCK(),'#8d8794',.12,.72,-.05,{s:.09,flat:1}),
 piano(){const o=new K().a(BOX(1.7,1.15,.5,.05),'#6d3f45',0,.6,-.12).a(BOX(1.7,.1,.4,.03),'#6d3f45',0,.68,.25).a(BOX(1.5,.05,.24,.01),'#fffaf2',0,.74,.3).a(BOX(.6,.35,.03,.01),'#fffaf2',0,1.0,.15,{r:[-.2,0,0]});for(let i=0;i<14;i++)if(i%7!=2&&i%7!=6)o.a(BOX(.05,.04,.13,.005),'#2d2030',-.65+i*.1,.77,.25);for(const x of[-.75,.75])o.a(BOX(.09,.65,.09,.02),'#5a3038',x,.33,.38);return o},
 tanaman(){const o=new K().a(CYL(.25,.17,.36,12),'#d9774a',0,.18,0).a(CYL(.22,.22,.03,12),'#5a3b35',0,.36,0);for(let i=0;i<11;i++)leaf(o,0,.34,0,i*2.4,.95-i*.03,.25+i%4*.22);return o}};

/* ---------- Tokoh ---------- */
function human(o){const g=new TH.Group(),body=new TH.Group(),head=new TH.Group(),{skin,hair,shirt,pants,long,hat,apron,beard}=o;body.position.y=.42;g.add(body);head.position.y=.44;
 const t=new K().a(BOX(.36,.42,.25,.11),dk(shirt,.12),0,.21,0,{c2:lt(shirt,.08)}).a(BOX(.35,.13,.25,.06),pants,0,.02,0).a(TOR(.09,.03),lt(shirt,.45),0,.42,0,{r:[1.57,0,0]});if(apron)t.a(BOX(.25,.34,.03,.02),'#fffaf2',0,.16,.125).a(BOX(.12,.09,.02,.01),lt(shirt,.6),0,.12,.145);else t.a(SPH(),CREAM,0,.3,.12,{s:.02}).a(SPH(),CREAM,0,.2,.128,{s:.02});body.add(t.mesh(),head);
 const h=new K().a(SPH(),skin,0,.27,0,{s:[.3,.285,.28]}).a(SPH(),skin,-.29,.25,0,{s:.06}).a(SPH(),skin,.29,.25,0,{s:.06}).a(DOME(),hair,0,.29,-.025,{s:[.325,.315,.31],r:[-.42,0,0]});
 for(const x of[-.18,-.03,.13])h.a(SPH(),hair,x,.47,.2,{s:[.12,.08,.08],r:[.5,0,x*2]});
 const hb=new TH.Group();hb.position.set(0,.3,-.16);head.add(hb);if(long){const q=new K().a(BOX(.54,.52,.17,.085),hair,0,-.2,-.05,{c2:lt(hair,.1)}).a(BOX(.4,.2,.13,.06),dk(hair,.12),0,-.44,-.05);hb.add(q.mesh())}else hb.add(new K().a(CYL(0,.035,.17,5),hair,0,.34,.14,{r:[-.5,0,.25]}).mesh());
 if(long)h.a(SPH(),hair,-.28,.14,-.02,{s:[.07,.2,.1]}).a(SPH(),hair,.28,.14,-.02,{s:[.07,.2,.1]});
 h.a(SPH(),mix(skin,'#f0705e',.45),-.17,.185,.225,{s:[.05,.03,.02]}).a(SPH(),mix(skin,'#f0705e',.45),.17,.185,.225,{s:[.05,.03,.02]}).a(SPH(),dk(skin,.12),0,.225,.285,{s:[.022,.018,.018]});
 if(beard)h.a(SPH(),beard,0,.1,.17,{s:[.2,.14,.13]}).a(SPH(),beard,-.07,.17,.265,{s:[.07,.025,.03]}).a(SPH(),beard,.07,.17,.265,{s:[.07,.025,.03]});
 head.add(h.mesh());let hm=null;if(hat){hm=new K().a(CYL(.4,.43,.035,20),dk(hat,.08),0,.45,-.05,{r:[-.24,0,0]}).a(DOME(),hat,0,.44,-.06,{s:[.3,.25,.29],r:[-.24,0,0]}).a(TOR(.295,.026),'#e4572e',0,.485,-.065,{r:[1.33,0,0]}).mesh();head.add(hm)}
 const eyes=new K();for(const x of[-.115,.115])eyes.a(SPH(),'#33203c',x,0,0,{s:[.034,.052,.02]}).a(SPH(),'#fff',x+.01,.02,.016,{s:.013});const em=eyes.mesh();em.position.set(0,.26,.262);em.castShadow=false;head.add(em);
 // bagian wajah yang berganti sesuai suasana hati
 const fc=(k,x,y,z)=>{const m=k.mesh();m.position.set(x,y,z);m.castShadow=false;head.add(m);return m},joy=new K();for(const x of[-.115,.115])joy.a(TOR(.036,.012,3.14),'#33203c',x,0,0);
 const face={joy:fc(joy,0,.245,.272),smile:fc(new K().a(TOR(.045,.011,3.14),'#a8493d',0,0,0,{r:[-.25,0,3.14]}),0,.165,.272),open:fc(new K().a(SPH(),'#8c2f3a',0,0,0,{s:[.048,.045,.014]}).a(SPH(),'#f08a86',0,-.02,.007,{s:[.028,.016,.01]}),0,beard?.12:.145,beard?.3:.266),flat:fc(new K().a(BOX(.06,.012,.012,.004),'#a8493d'),0,.15,.274)};
 const br=[-1,1].map(q=>fc(new K().a(BOX(.085,.02,.02,.008),dk(hair,.1)),q*.115,.345,.268));face.joy.visible=face.open.visible=face.flat.visible=false;if(beard)face.smile.visible=false;
 const limb=(x,y,k,p)=>{const q=new TH.Group();q.position.set(x,y,0);q.add(k.mesh());p.add(q);return q},arm=()=>new K().a(CAP(.07,.08),shirt,0,-.06,0),leg=()=>new K().a(CAP(.088,.07),pants,0,-.07,0),fore=()=>new K().a(CAP(.062,.07),shirt,0,-.055,0).a(TOR(.055,.016),lt(shirt,.35),0,-.105,0,{r:[1.57,0,0]}).a(SPH(),skin,0,-.16,0,{s:.075}),shin=()=>new K().a(CAP(.08,.07),pants,0,-.05,0).a(BOX(.16,.12,.24,.05),'#6b4335',0,-.185,.03);
 const R=limb(-.23,.36,arm(),body),L=limb(.23,.36,arm(),body),A=limb(-.1,.42,leg(),g),B=limb(.1,.42,leg(),g),hand=new TH.Group(),RE=limb(0,-.135,fore(),R),LE=limb(0,-.135,fore(),L),AK=limb(0,-.175,shin(),A),BK=limb(0,-.175,shin(),B);hand.position.y=-.16;RE.add(hand);
 return{g,body,head,hat:hm,eyes:em,R,L,A,B,RE,LE,AK,BK,hb,face,br,beard,hand,ang:0,av:0,hx:0,hv:0,hz:0,hw:0,by:0,bv:0,tk:0,seed:Math.random()*9}}
function hen3(){const g=new TH.Group(),b=new K().a(SPH(),'#fffaf2',0,.3,0,{s:[.2,.19,.27],c2:'#fff'}).a(SPH(),'#f3e6da',.19,.31,-.02,{s:[.04,.11,.16]}).a(SPH(),'#f3e6da',-.19,.31,-.02,{s:[.04,.11,.16]}).a(CYL(0,.13,.26,6),'#f3e6da',0,.42,-.26,{r:[-.7,0,0]});for(const x of[-.08,.08])b.a(CYL(.016,.016,.16,5),'#f09a30',x,.08,0).a(BOX(.08,.02,.1,.01),'#f09a30',x,.01,.02);
 const h=new K().a(SPH(),'#fffaf2',0,.1,.05,{s:[.12,.17,.12]}).a(CYL(0,.045,.11,6),'#f0a030',0,.13,.2,{r:[1.57,0,0]}).a(SPH(),'#e4432e',0,.04,.17,{s:[.03,.05,.03]});for(let i=0;i<3;i++)h.a(SPH(),'#e4432e',0,.27-i*.01,.1-i*.06,{s:[.025,.05,.04]});for(const x of[-.09,.09])h.a(SPH(),'#2a2035',x,.15,.11,{s:.022});
 const hd=new TH.Group();hd.position.set(0,.38,.16);hd.add(h.mesh());g.add(b.mesh(),hd);return{g,hd,merged:new K().k(b,0,-.3,0).k(h,0,.08,.16),legs:[]}}
function cow3(){const g=new TH.Group(),b=new K().a(BOX(.72,.66,1.2,.26),'#fffaf2',0,.72,0).a(SPH(),'#5b4657',.28,.86,.2,{s:[.13,.2,.24]}).a(SPH(),'#5b4657',-.27,.78,-.25,{s:[.13,.22,.26]}).a(SPH(),'#5b4657',.1,.99,-.3,{s:[.24,.08,.2]}).a(SPH(),'#f3a9b4',0,.42,-.25,{s:[.18,.1,.18]}).a(CYL(.02,.03,.5,5),'#fffaf2',0,.75,-.64,{r:[.25,0,0]}).a(SPH(),'#5b4657',0,.5,-.7,{s:.07});
 const h=new K().a(BOX(.42,.42,.4,.16),'#fffaf2',0,0,.1).a(BOX(.36,.22,.2,.09),'#f3a9b4',0,-.12,.3).a(SPH(),'#5b4657',.15,.07,.2,{s:[.1,.12,.12]});for(const x of[-1,1])h.a(SPH(),'#2a2035',x*.14,.06,.3,{s:[.03,.045,.02]}).a(SPH(),'#a85f70',x*.08,-.1,.4,{s:.025}).a(SPH(),'#5b4657',x*.27,.1,.05,{s:[.12,.06,.05],r:[0,0,x*-.3]}).a(CYL(0,.045,.16,6),'#f0dcaa',x*.12,.25,.08);h.a(SPH(),'#ffcd3a',0,-.3,.12,{s:.07}).a(TOR(.2,.025),'#e4432e',0,-.16,.0,{r:[.9,0,0]});
 const hd=new TH.Group();hd.position.set(0,1,.68);hd.add(h.mesh());g.add(b.mesh(),hd);const legs=[],m=new K().k(b,0,-.7,0).k(h,0,.3,.68);for(const [x,z]of[[-.22,.4],[.22,.4],[-.22,-.4],[.22,-.4]]){const l=new K().a(CYL(.09,.08,.42,8),'#fffaf2',0,-.2,0).a(CYL(.09,.095,.1,8),'#5b4657',0,-.39,0);m.k(l,x,-.26,z);const q=new TH.Group();q.position.set(x,.44,z);q.add(l.mesh());g.add(q);legs.push(q)}return{g,hd,merged:m,legs}}

// Pose tokoh. s:{mv,fr,sw,q,tool,show,fish,bite,lie,talk,mood,look}
// Sudut sasaran dihitung dulu, lalu tiap sendi mengejarnya dengan halus sehingga pergantian gerakan tidak patah.
const J=['rx','ry','rz','lx','lz','re','le','ax','bx','ak','bk','tx','ty','tz','hx','hy','hz','ha','y','up'];
function pose(c,s,time,dt=9){const t=time+c.seed,q=s.q||0,f=s.fr||0,k=Math.sin(f),m=Math.cos(f),P=Math.PI;
 const o={rx:0,ry:0,rz:-.1,lx:0,lz:.1,re:-.22,le:-.22,ax:0,bx:0,ak:.05,bk:.05,tx:0,ty:0,tz:0,hx:0,hy:0,hz:0,ha:.45,y:.42,up:0};
 if(s.mv){// kaki menekuk saat diayun ke depan, badan naik turun, bahu melawan pinggul
  o.ax=k*.78;o.bx=-k*.78;o.ak=.12+Math.max(0,-m)*1.05;o.bk=.12+Math.max(0,m)*1.05;o.rx=-k*.72;o.lx=k*.72;o.re=-.55-Math.max(0,k)*.5;o.le=-.55-Math.max(0,-k)*.5;
  o.y=.4+Math.abs(m)*.05;o.tx=.1+Math.abs(k)*.03;o.ty=k*.13;o.tz=m*.045;o.hx=-.07;o.hy=-o.ty*.9;o.hz=-o.tz*.8}
 else{// diam: bernapas, memindahkan berat badan, sesekali meregangkan badan
  const b=Math.sin(t*2),w=Math.sin(t*.55);o.y=.413+b*.006;o.tz=w*.035;o.ax=.03;o.bx=-.03;o.hz=-w*.05;o.rx=.03+b*.03;o.lx=.03-b*.03;o.rz-=.02*b;o.lz+=.02*b;o.hy=Math.sin(t*.43)*.22*(Math.sin(t*.19)>0?1:.2);o.tx=b*.012;
  const z=t%17;if(!s.tool&&!s.talk&&!s.sw&&z<2.2){const e=Math.sin(z/2.2*P);o.rx=lerp(o.rx,-2.9,e);o.lx=lerp(o.lx,-2.9,e);o.rz=lerp(o.rz,.25,e);o.lz=lerp(o.lz,-.25,e);o.tx=-.14*e;o.y+=.015*e;o.hx=-.15*e}}
 if(s.look!=null&&!s.sw)o.hy=lerp(o.hy,s.look,.85);
 if(s.tool){o.rx=s.mv?-.4-k*.22:-.32;o.re=-.35;o.ha=s.tool=='can'?-o.rx:s.tool=='rod'?.3:.5}
 if(s.talk){const a=Math.sin(t*3.1),b=Math.sin(t*2.3+1);o.lx=-.75+a*.28;o.le=-1.05+b*.35;o.lz=.25+a*.12;o.rx=-.25+b*.2;o.re=-.6-a*.3;o.hx=Math.sin(t*4.2)*.06;o.hz=b*.07;o.tz=a*.03}
 const up=ease(cl01(q/.42)),hit=cl01((q-.42)/.14),rec=ease(cl01((q-.66)/.34)),im=cl01((q-.56)/.1)*(1-rec);let fast=0;
 switch(s.sw){
 case'hoe':case'axe':case'hammer':{const th=rec?lerp(-.7,-.35,rec):hit?lerp(-2.8,-.7,hit*hit):lerp(-.35,-2.8,up);o.rx=o.lx=th;o.rz=.2;o.lz=-.2;o.re=o.le=rec?lerp(-.1,-.3,rec):hit?lerp(-1,-.08,hit):lerp(-.3,-1,up);o.ha=rec?lerp(2.65,.5,rec):lerp(.5,2.55,up);
  o.tx=rec?lerp(.45,0,rec):hit?lerp(-.24,.45,hit):-.24*up;o.hx=-o.tx*.6;if(s.sw=='axe')o.ty=rec?lerp(.4,0,rec):hit?lerp(-.6,.4,hit):-.6*up;o.ax=-.38;o.bx=.36;o.ak=.25+hit*.3*(1-rec);o.bk=.15+up*.2;o.y=.4+up*.03-hit*.08*(1-rec)+Math.sin(im*9)*.008;fast=1;break}
 case'sickle':o.ty=rec?lerp(1.2,0,rec):hit?lerp(-1.2,1.2,ease(hit)):-1.2*up;o.rx=-1.2;o.re=hit&&!rec?-.1:-.6;o.ha=2.75;o.lx=.35;o.lz=.4;o.tx=.34;o.hy=-o.ty*.7;o.y=.35;o.ax=-.5;o.bx=.45;o.ak=.6;o.bk=.45;fast=1;break;
 case'can':{const p=ease(cl01(q/.25))*(1-ease(cl01((q-.8)/.2)));o.rx=lerp(-.32,-.95,p);o.re=lerp(-.35,-.45,p);o.ha=-o.rx+p*.78;o.lx=-.5*p;o.le=-.9*p;o.ty=Math.sin(q*9)*.2*p;o.tx=p*.16;o.tz=-.06*p;o.hx=.1*p;break}
 case'rod':o.rx=q<.4?lerp(-.32,-2.6,up):lerp(-2.6,-1.05,hit);o.re=q<.4?-.9*up:lerp(-.9,-.25,hit);o.ha=q<.4?lerp(.3,1.6,up):lerp(1.6,1.8,hit);o.ty=-.4*up+.45*hit;o.tx=-.15*up+.28*hit;o.ax=-.3;o.bx=.25;o.lx=.3*up;o.lz=.4;fast=1;break;
 case'seed':{const e=ease(q);o.rx=-1.15;o.re=-.7+Math.sin(q*P)*.6;o.ha=0;o.ty=lerp(-.65,.75,e);o.tx=.22;o.lx=-.75;o.le=-1.1;o.hy=-o.ty*.4;o.ax=-.2;o.bx=.2;break}
 case'pick':{const p=Math.sin(q*P);o.tx=p*.75;o.rx=o.lx=-1.15*p-.05;o.re=o.le=-.25;o.ax=-.95*p;o.bx=-.35*p;o.ak=1.35*p;o.bk=1.15*p;o.y=.42-.14*p;o.hx=-.2*p;fast=1;break}
 case'cook':o.rx=-.85+Math.sin(t*9)*.14;o.ry=Math.cos(t*9)*.16;o.re=-.75+Math.cos(t*9)*.12;o.lx=-.7;o.le=-.95;o.ty=Math.sin(t*4.5)*.06;o.tz=Math.sin(t*4.5)*.04;o.tx=.08;o.hx=.2;o.hz=Math.sin(t*4.5)*.08;break;
 case'main':o.rx=-.8+Math.sin(t*13)*.12;o.lx=-.8+Math.sin(t*11+2)*.12;o.re=-.6+Math.cos(t*13)*.12;o.le=-.6+Math.cos(t*11+2)*.12;o.ry=Math.sin(t*2)*.18;o.ty=Math.sin(t*3)*.1;o.tz=Math.sin(t*3)*.07;o.hz=Math.sin(t*3)*.16;o.hx=.08;break;
 case'eat':o.rx=-1.15;o.re=-1.9+Math.sin(q*25)*.22;o.rz=.35;o.hx=.12+Math.sin(q*25)*.05;break}
 if(s.fish){o.rx=-.95+Math.sin(t*2)*.03;o.re=-.35;o.ha=1.85;o.lx=-.85;o.le=-.6;o.lz=-.3;o.ax=-.2;o.bx=.18;if(s.bite){o.rx-=.35+Math.sin(t*40)*.06;o.tx=-.24;o.ak=.4;o.bk=.4;o.y=.38;fast=1}}
 if(s.show){const j=Math.abs(Math.sin(t*7));o.rx=o.lx=-2.9;o.re=o.le=-.12;o.rz=.14;o.lz=-.14;o.hx=-.22;o.hy=0;o.hz=Math.sin(t*7)*.07;o.up=j*.1;o.ak=o.bk=.1+(1-j)*.35;o.ax=o.bx=-(1-j)*.2;o.y-=(1-j)*.03;o.ty=0}
 if(s.jump!=null){const j=s.jump;fast=1;if(j<.14||j>.84){o.y=.31;o.ax=o.bx=-.75;o.ak=o.bk=1.35;o.tx=.3;o.rx=o.lx=.75;o.re=o.le=-.3;o.hx=-.2}else{const w=Math.sin((j-.14)/.7*P);o.y=.44;o.ax=-.95*w;o.bx=.3*w;o.ak=1.25*w+.1;o.bk=.95*w+.1;o.rx=-1.5*w-.2;o.lx=-1.5*w-.2;o.rz=-.55*w-.1;o.lz=.55*w+.1;o.re=o.le=-.35;o.tx=.08;o.ty=o.tz=0;o.hx=-.1}}
 if(s.lie){for(const a of J)o[a]=0;o.y=.42;o.rz=-.15;o.lz=.15;o.ha=.4}
 // mengejar sasaran
 const e=1-Math.exp(-dt*(fast?38:s.mv?20:11)),u=c.cur||(c.cur={...o});for(const a of J)u[a]+=(o[a]-u[a])*e;
 // pegas untuk rambut dan ayunan badan saat berbelok
 const d=Math.min(dt,.05);if(dt<9){c.av+=(0-c.av)*Math.min(1,d*9);c.hv+=(((s.mv?.42:0)+Math.abs(m)*(s.mv?.16:0)+Math.sin(t*1.6)*.03-u.tx*.5-c.hx)*110-c.hv*8)*d;c.hx+=c.hv*d;c.hw+=((-c.av*.5+Math.sin(t*1.1)*.02-c.hz)*90-c.hw*7)*d;c.hz+=c.hw*d;c.hx=Math.max(-.2,Math.min(.9,c.hx));c.hz=Math.max(-.5,Math.min(.5,c.hz))}
 c.hb.rotation.set(c.hx,0,c.hz);if(c.hat){c.hat.position.y=Math.abs(c.hv)*.006;c.hat.rotation.z=c.hz*.18}
 c.R.rotation.set(u.rx,u.ry,u.rz);c.L.rotation.set(u.lx,0,u.lz);c.RE.rotation.x=u.re;c.LE.rotation.x=u.le;c.hand.rotation.x=u.ha-u.re;c.A.rotation.x=u.ax;c.B.rotation.x=u.bx;c.AK.rotation.x=u.ak;c.BK.rotation.x=u.bk;
 const lean=Math.max(-.16,Math.min(.16,c.av*(s.mv?.16:.04)));c.body.rotation.set(u.tx,u.ty,u.tz+lean);c.body.position.y=u.y+u.up;c.A.position.y=c.B.position.y=u.y+u.up;const br=1+Math.sin(t*2)*.008;c.body.scale.set(br,1,br);c.head.rotation.set(u.hx-.12,u.hy,u.hz-lean*.6);
 // wajah
 c.tk=s.talk?c.tk+Math.min(dt,.1):0;const M=s.lie?'tidur':s.jump>.14&&s.jump<.84?'senang':s.show?'senang':s.bite?'kaget':s.sw=='pick'?'':s.sw&&fast?'usaha':s.sw=='eat'?'makan':s.mood||'',F=c.face,joy=M=='senang'||M=='usaha'&&hit>0&&!rec,blink=(t%3.7)<.13||(t%11.3)<.12,bic=s.talk&&c.tk<2.6;
 F.joy.visible=joy;c.eyes.visible=!joy;const ew=M=='kaget'?1.35:1,eh=M=='tidur'||blink&&!joy?.1:M=='lelah'?.45:M=='kaget'?1.4:1;c.eyes.scale.set(1,lerp(c.eyes.scale.y,eh,Math.min(1,dt*30)),1);
 const op=bic?.35+.65*Math.abs(Math.sin(t*11)*Math.sin(t*4.7)):M=='senang'?1:M=='kaget'?1.15:M=='makan'?.3+.5*Math.abs(Math.sin(t*14)):0;F.open.visible=op>.3;F.open.scale.set(M=='kaget'?.75:1,op,1);F.flat.visible=!op&&(M=='lelah'||M=='usaha')&&!c.beard;F.smile.visible=!F.open.visible&&!F.flat.visible&&!c.beard;
 const bh=M=='kaget'?.05:M=='senang'?.03:M=='usaha'?-.02:bic?Math.sin(t*3)*.015:0,bt=M=='lelah'?.35:M=='usaha'?-.35:0;c.br.forEach((q,i)=>{const w=i?1:-1;q.position.y=lerp(q.position.y,.345+bh,Math.min(1,dt*14));q.rotation.z=lerp(q.rotation.z,-w*bt,Math.min(1,dt*14))})}
