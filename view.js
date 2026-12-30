// Tampilan 3D (three.js). Logika permainan tetap memakai koordinat peta (16 = satu petak).
const View=(()=>{
let R3,sc,cam,E,out,inn,ground,gtex,season=-1,water,wgt,sun,hemi,pts=[],lite=false,zoom=1;
const chars={},anim=new Map(),V=new TH.Vector3(),M4=new TH.Matrix4(),QT=new TH.Quaternion(),UP=new TH.Vector3(0,1,0),COL=new TH.Color(),ray=new TH.Raycaster();
const OX=-12,OZ=-10,OW=108,OH=74,PX=15,GC=document.createElement('canvas');GC.width=OW*PX;GC.height=OH*PX;
let mn,cliff,near='',tuftL=[],cave,caveKey='',cinst={},foes=[],blds,winMat,lampMat,trees=[],inst={},soil,hl,parts,sky,bob,line,bang,showM=null,showId='',lid,fountDrops,troughFill,bunting,roomKey='',roomG,fire,fishes=[],pan,ghostM;
const G=(x,y)=>E.G[Math.max(0,Math.min(LH-1,y))*E.MW+Math.max(0,Math.min(E.MW-1,x))];
const vn=(x,y)=>{const a=Math.floor(x),b=Math.floor(y),u=ease(x-a),v=ease(y-b);return lerp(lerp(hash(a,b),hash(a+1,b),u),lerp(hash(a,b+1),hash(a+1,b+1),u),v)};
const wat=(x,z)=>E.WAT[Math.max(0,Math.min(LH-1,Math.floor(z)))*E.MW+Math.max(0,Math.min(E.MW-1,Math.floor(x)))]==1;
// kedalaman 0..1: makin jauh dari tepi makin dalam
const depth=(x,z)=>{if(!wat(x,z))return 0;const X=Math.floor(x),Z=Math.floor(z);let m=.6;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)if(!wat(X+i,Z+j))m=Math.min(m,Math.hypot(i<0?x-X:i?X+1-x:0,j<0?z-Z:j?Z+1-z:0));return ease(m/.6)};
const GRS=[['#7fae52','#6a9a42','#98bd62'],['#6da047','#55893a','#86b356'],['#c09a50','#a88242','#d2b068'],['#edf3fd','#d9e5f6','#ffffff']];
function paint(s){const g=GC.getContext('2d'),W=GC.width,H=GC.height,im=g.createImageData(W,H),D=im.data,K={},c=x=>K[x]||(K[x]=rgb(x));
 const T=new Uint8Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const u=x/PX+OX,v=y/PX+OZ,wx=u+(vn(u*1.7,v*1.7)-.5)*.5+(vn(u*5,v*5)-.5)*.16,wz=v+(vn(u*1.7+9,v*1.7+4)-.5)*.5+(vn(u*5+3,v*5)-.5)*.16;
  T[y*W+x]=wat(wx,wz)?2:u<1||u>=E.MW-1||v<1||v>=LH-1?(G(Math.floor(wx),Math.floor(wz))==4?4:0):G(Math.floor(wx),Math.floor(wz))}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,t=T[i],u=x/PX+OX,v=y/PX+OZ,n=hash(x,y),m=vn(u*.9,v*.9)*.65+vn(u*3,v*3)*.35;let a,b,k=m;
  if(t==0||t==5){a=c(GRS[s][1]);b=c(GRS[s][2])}else if(t==3){a=c(['#8c6c47','#856842','#8f6a48','#d3d1d6'][s]);b=c(['#a78358','#9d7c50','#a98157','#e4e2e8'][s])}
  else if(t==1){a=c(s==3?'#d8cfcb':'#d9b581');b=c(s==3?'#f1edf0':'#f0d6a6')}else if(t==4){a=c(s==3?'#e6dfd8':'#e6cf96');b=c(s==3?'#f8f5f2':'#f8e8bc')}else if(t==2){a=c('#a08a5e');b=c('#bfa878')}
  else{const r=(Math.floor(v*1.6)%2)*.31,fx=((u*1.6+r)%1+1)%1,fz=((v*1.6)%1+1)%1,e=Math.min(fx,1-fx,fz,1-fz);if(e<.05)a=b=c('#8f877e');else{a=c('#b8b0a6');b=c('#d6cdbf');k=hash(Math.floor(u*1.6+r),Math.floor(v*1.6))}}
  // tepi lembut
  let q=0;const d=3;if(t!=T[i-d]||t!=T[i+d]||t!=T[i-W*d]||t!=T[i+W*d])q=t==2?.0:t==0?.1:-.12;
  if(t!=2&&(T[i+W*5]==2||T[i-W*5]==2||T[i+5]==2||T[i-5]==2)){a=c('#e2cf9a');b=c('#f0e2b4')}
  const z=(n-.5)*5;for(let j=0;j<3;j++)D[i*4+j]=(a[j]+(b[j]-a[j])*k)*(1+q)+z;D[i*4+3]=255}
 g.putImageData(im,0,0);gtex.needsUpdate=true;
 const Q=wgt.image.data,ch=t=>t==0||t==5?-1:t==1||t==3?0:t==4||t==2?1:2;Q.fill(0);for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;for(const j of[i,i,i-1,i+1,i-W,i+W]){const c=ch(T[j]);if(c>=0)Q[i*4+c]+=42}}wgt.needsUpdate=true}
const im=(geo,mat,n,cast=true)=>{const m=new TH.InstancedMesh(geo,mat,n);m.castShadow=cast;m.receiveShadow=true;m.frustumCulled=false;m.count=0;return m};
const put=(m,i,x,y,z,ry=0,s=1,sy)=>{M4.compose(V.set(x,y,z),QT.setFromAxisAngle(UP,ry),new TH.Vector3(s,sy??s,s));m.setMatrixAt(i,M4)};
const swap=(g,...k)=>{for(const c of[...g.children])g.remove(c),c.traverse?.(o=>o.geometry&&!Object.values(GEO).includes(o.geometry)&&o.geometry.dispose());if(k.length)g.add(...k)};

function init(canvas,env){E=env;lite=matchMedia('(pointer:coarse)').matches;if(lite)GFX.tier=1;R3=new TH.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'});GFX.init(R3);GFX.load(R3).catch(()=>{});R3.shadowMap.enabled=true;R3.shadowMap.type=TH.PCFSoftShadowMap;
 sc=new TH.Scene();cam=new TH.PerspectiveCamera(34,1,1,90);out=new TH.Group();inn=new TH.Group();mn=new TH.Group();sc.add(out,inn,mn);sc.fog=new TH.Fog('#bfe3d0',26,52);
 hemi=new TH.HemisphereLight('#fff','#8fae7a',1.5);sun=new TH.DirectionalLight('#fff',2.6);sun.castShadow=true;sun.shadow.mapSize.set(lite?1024:2048,lite?1024:2048);const q=sun.shadow.camera;q.left=-17;q.right=17;q.top=17;q.bottom=-17;q.near=1;q.far=60;sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sc.add(hemi,sun,sun.target);
 for(let i=0;i<3;i++){const p=new TH.PointLight('#ffb45e',0,9,1.4);sc.add(p);pts.push(p)}
 gtex=new TH.CanvasTexture(GC);gtex.colorSpace=TH.SRGBColorSpace;gtex.anisotropy=8;
 const pg=new TH.PlaneGeometry(OW,OH,OW*2,OH*3);pg.rotateX(-1.5708);pg.translate(OX+OW/2,0,OZ+OH/2);const p=pg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),f=depth(x+(vn(x*1.7,z*1.7)-.5)*.6,z+(vn(x*1.7+9,z*1.7+4)-.5)*.6);p.setY(i,-.75*f+(z<0||x<0||x>E.MW?vn(x*.4,z*.4)*.5:0)*(1-f))}pg.computeVertexNormals();
 wgt=new TH.DataTexture(new Uint8Array(GC.width*GC.height*4),GC.width,GC.height,TH.RGBAFormat);wgt.magFilter=TH.LinearFilter;wgt.minFilter=TH.LinearMipmapLinearFilter;wgt.generateMipmaps=true;wgt.flipY=true;const gm=GFX.mat({map:gtex},'g');gm.userData.u={fW:{value:wgt}};gm.userData.p='uniform sampler2D fW;';ground=new TH.Mesh(pg,gm);ground.receiveShadow=true;out.add(ground);
 water=new TH.Mesh(new TH.PlaneGeometry(OW,OH),GFX.water());water.rotation.x=-1.5708;water.position.set(OX+OW/2,-.2,OZ+OH/2);water.receiveShadow=true;out.add(water);
 // jembatan dan dermaga
 const dk1=new K();for(const [x0,z0,wd,ln,rl]of[[23,24.6,2,3.8,1],[63,24.6,2,3.8,1],[9,24.3,2,2.6],[63,32.2,2,3.8],[23,45.4,2,3.6]]){for(let i=0;i<ln/.3;i++)dk1.a(BOX(wd+.1,.1,.27,.03),i%3?PLANK:lt(PLANK,.15),x0+wd/2,.02,z0+.15+i*.3);for(const x of[x0,x0+wd])for(let i=0;i<=ln;i+=1.2)dk1.a(CYL(.08,.08,rl?1.5:1.1,7),WOODD,x,-.15,z0+.1+i);if(rl)for(const x of[x0,x0+wd])dk1.a(BOX(.09,.09,ln,.03),PLANK,x,.5,z0+ln/2)}out.add(dk1.mesh());
 winMat=GFX.mat({color:'#5f93aa',roughness:.12,emissive:'#ffb347',emissiveIntensity:0},null);lampMat=GFX.mat({color:'#e6eef0',emissive:'#ffc35a',emissiveIntensity:0},null);
 blds=new TH.Group();out.add(blds);
 const st=new K();for(const f of E.FEN)st.k(mFence(f[2]),f[0]+.5,0,f[1]+.5);for(const l of E.LAMPS)st.k(mLamp(),l[0]+.5,0,l[1]+.5);for(const b of E.BENCH)st.k(mBench(),b[0]+.5,0,b[1]+.5);st.k(mBin(),E.BIN[0]+.5,0,E.BIN[1]+.5).k(mTrough(),E.TR[0]+1,0,E.TR[1]+.5).k(mFount(),E.FT[0]+1,0,E.FT[1]+1);out.add(st.mesh());
 const lm=im(CYL(.21,.14,.36,8),lampMat,20,false);E.LAMPS.forEach((l,i)=>put(lm,i,l[0]+.5,1.9,l[1]+.5));lm.count=E.LAMPS.length;out.add(lm);
 lid=mLid().mesh();lid.position.set(E.BIN[0]+.5,.56,E.BIN[1]+.12);out.add(lid);
 troughFill=new K().a(BOX(1.7,.12,.45,.05),'#ffd23f',0,.34,0).mesh();troughFill.position.set(E.TR[0]+1,0,E.TR[1]+.5);out.add(troughFill);
 const wm=GFX.mat({color:'#8fd6f0',transparent:true,opacity:.75,roughness:.1},null),fw=new TH.Mesh(CYL(.9,.9,.04,20),wm);fw.position.set(E.FT[0]+1,.38,E.FT[1]+1);fountDrops=im(SPH(),wm,48,false);fountDrops.count=48;out.add(fw,fountDrops);
 const bt=new K();for(const z of[13,20.4])for(let i=0;i<25;i++)bt.a(CYL(0,.13,.26,3),['#e4572e','#ffd23f','#4f93cf','#f27aa0','#5cab54'][i%5],33.6+i*.37,2.1-Math.sin(i/24*3.14)*.6,z,{r:[3.14,0,0],flat:1});bunting=bt.mesh();out.add(bunting);
 soil=im(mSoil().geo(),GFX.mat(),160,false);out.add(soil);
 parts=im(ICO(),GFX.mat({},null),260,false);sky=im(SPH(),new TH.MeshBasicMaterial({transparent:true,opacity:.8}),500,false);sky.receiveShadow=false;sc.add(parts,sky,GFX.pts);
 const h=new K();for(const [a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]])h.a(BOX(.26,.03,.06,.01),'#ffffff',a*.34,0,b*.45).a(BOX(.06,.03,.26,.01),'#ffffff',a*.45,0,b*.34);hl=h.mesh(new TH.MeshBasicMaterial({color:'#fffbe0',transparent:true,opacity:.95}));hl.castShadow=false;sc.add(hl);
 bob=new K().a(SPH(),'#e4432e',0,.05,0,{s:.08}).a(SPH(),'#fff',0,0,0,{s:.082}).mesh();line=new TH.Line(new TH.BufferGeometry().setAttribute('position',new TH.BufferAttribute(new Float32Array(36),3)),new TH.LineBasicMaterial({color:'#ffffff'}));line.frustumCulled=false;
 bang=new K().a(CAP(.07,.26),'#e4432e',0,.26,0).a(SPH(),'#e4432e',0,-.06,0,{s:.08}).mesh();out.add(bob,line,bang);
 // hutan dekorasi di luar batas
 for(let i=0;i<430;i++){const x=OX+hash(i,31)*OW,z=OZ+hash(i,32)*OH;if((x>-1&&x<E.MW+1&&z>-1.2)||wat(x,z+1)||wat(x,z-1)||G(Math.floor(x),Math.floor(z))==4)continue;trees.push({x:x-.5,y:z-.5,k:hash(i,33)<.45?1:0,s:.9+hash(i,34)*.5,deco:1})}
 size()}

function setSeason(s){if(season==s)return;season=s;paint(s);swap(blds);for(const b of E.B){const [o,g]=(b.k=='mine'?mMine:mHouse)(b,s),m=o.mesh(),w=g.mesh(winMat);w.castShadow=false;const q=new TH.Group();q.add(m,w);q.position.set(b.x+b.w/2,0,b.y+1.5);q.userData.b=b;blds.add(q)}
 if(cliff){out.remove(cliff);cliff.geometry.dispose()}cliff=mCliff(E.CLIFF,s).mesh();out.add(cliff);
 for(const k in inst){out.remove(inst[k]);inst[k].geometry.dispose()}inst={};const mk=(k,g,mt,n,c)=>{const m=im(g.geo(),mt,n,c);inst[k]=m;out.add(m);return m};
 for(let k=0;k<3;k++)mk('t'+k,mTree(s,k),WIND,420);mk('stump',mStump(),VM,60);mk('weed',mWeed(s),WIND,40);for(let k=0;k<4;k++)mk('r'+k,mRock(k),VM,30);
 const tf=mk('tuft',mTuft(s),WIND,900,false),fl=[['#ffffff','#f58ab0','#ffd84a'],['#fff','#ffd23f','#ff6b4a'],['#e07a3a','#c9502f','#f2c14a'],['#fff','#cfe0f5','#fff']][s].map((c,i)=>mk('f'+i,s==3?new K().a(ICO(),'#fff',0,.03,0,{s:[.14,.06,.12]}):mFlower(c),WIND,120,false));
 tuftL=[];for(let i=0;i<5200;i++){const x=hash(i,3)*(E.MW+2)-1,z=hash(i,4)*(LH+2)-1;if(G(Math.floor(x),Math.floor(z))||wat(x,z+.4)||wat(x,z-.4)||E.solid[Math.floor(z)*E.MW+Math.floor(x)])continue;if([[.25,0],[-.25,0],[0,.25],[0,-.25]].some(([a,b])=>G(Math.floor(x+a),Math.floor(z+b))))continue;tuftL.push([x,z,i])}
 near='';treeKey='';cropKey=''}
let treeKey='',cropKey='';
// Hanya benda di sekitar kamera yang digambar, supaya peta luas tetap ringan
const vis=(x,z)=>{const D=foc?foc.D:18;return Math.abs(x-near.x)<D*Math.max(.75,cam.aspect*.62)+6&&z<near.z+D*.55+5&&z>near.z-D*1.5-8};
const done=m=>{m.instanceMatrix.needsUpdate=true;m.boundingSphere=null};
function sync(W){const nx=Math.round(W.x/48)*3,nz=Math.round(W.y/48)*3,nd=foc?Math.round(foc.D/3):0;if(near.x!=nx||near.z!=nz||near.d!=nd){near={x:nx,z:nz,d:nd};treeKey='';for(const k of['tuft','f0','f1','f2'])inst[k].count=0;for(const [x,z,i]of tuftL){if(!vis(x,z))continue;const m=i%6<2?inst['f'+i%3]:inst.tuft;if(m.count<(i%6<2?120:900))put(m,m.count++,x,0,z,i,.8+hash(i,5)*.7)}for(const k of['tuft','f0','f1','f2'])done(inst[k])}
// pohon, batu, gulma, hasil hutan
 let k=Object.keys(W.cut).join()+'|'+W.rocks.map(r=>r.join()).join(';')+'|'+W.weeds.map(r=>r.join()).join(';')+'|'+E.TREES.some(t=>t.sh>0);if(k!=treeKey||k.endsWith('true')){treeKey=k;const c=[0,0,0];let st=0;
  E.TREES.forEach((t,i)=>{if(!vis(t.x,t.y))return;if(W.cut[i]){put(inst.stump,st++,t.x+.5,0,t.y+.5,i);return}const s=t.big?1.4:.86+hash(t.x,t.y+7)*.26,sh=t.sh>0?Math.sin(t.sh*55)*.07*t.sh/.3:0;const m=inst['t'+t.k];M4.compose(V.set(t.x+.5,0,t.y+.5),new TH.Quaternion().setFromEuler(new TH.Euler(sh*.6,i*1.3,sh)),new TH.Vector3(s,s,s));m.setMatrixAt(c[t.k]++,M4)});
  trees.forEach((t,i)=>vis(t.x,t.y)&&put(inst['t'+t.k],c[t.k]++,t.x+.5,0,t.y+.5,i,t.s));for(let q=0;q<3;q++){inst['t'+q].count=c[q];done(inst['t'+q])}inst.stump.count=st;inst.stump.instanceMatrix.needsUpdate=true;
  const r=[0,0,0,0];W.rocks.forEach(([x,y,t])=>put(inst['r'+t],r[t]++,x+.5,0,y+.5,x*y,1));for(let q=0;q<4;q++){inst['r'+q].count=r[q];inst['r'+q].instanceMatrix.needsUpdate=true}
  W.weeds.forEach(([x,y],i)=>put(inst.weed,i,x+.5,0,y+.5,x+y,1.1));inst.weed.count=W.weeds.length;inst.weed.instanceMatrix.needsUpdate=true}
 k='';for(const a in W.tiles){const t=W.tiles[a];k+=a+t.w+t.c+t.g+';'}k+=W.forage.join();if(k!=cropKey){cropKey=k;let n=0;const cnt={};for(const a in inst)if(a[0]=='c'||a[0]=='i')cnt[a]=0;
  const add=(id,g,x,y,z,r,s=1)=>{if(!inst[id]){inst[id]=im(g().geo(),WIND,160);out.add(inst[id])}cnt[id]=cnt[id]||0;put(inst[id],cnt[id]++,x,y,z,r,s)};
  for(const a in W.tiles){const [x,y]=a.split(',').map(Number),t=W.tiles[a];if(n<160){put(soil,n,x+.5,.02,y+.5);soil.setColorAt(n++,COL.set(t.w?'#6d4238':'#b07a50'))}if(t.c){const d=CROPS[t.c].d,s=t.g>=d?3:t.g==0?0:t.g<d/2?1:2;add('c'+t.c+s,()=>mCrop(t.c,s),x+.5,.06,y+.5,hash(x,y)*6)}}
  W.forage.forEach(([x,y,id])=>add('i'+id,()=>mItem(id),x+.5,.25,y+.5,x));soil.count=n;soil.instanceMatrix.needsUpdate=true;if(soil.instanceColor)soil.instanceColor.needsUpdate=true;for(const a in cnt){inst[a].count=cnt[a];inst[a].instanceMatrix.needsUpdate=true}}}

/* ---------- Rumah ---------- */
function tex(w,h,f,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new TH.CanvasTexture(c);t.wrapS=t.wrapT=TH.RepeatWrapping;t.repeat.set(rx,ry);t.colorSpace=TH.SRGBColorSpace;t.anisotropy=8;return t}
let skyWin;
function room(W){const d=W.deco,k=JSON.stringify([W.up.house,d,W.spouse]);if(k==roomKey)return;roomKey=k;if(roomG)inn.remove(roomG);roomG=new TH.Group();inn.add(roomG);const w=RW[W.up.house-1],[,wa,wb]=DECO.wall.o[d.wall],[,fa,fb]=DECO.floor.o[d.floor],[,ra,rb]=DECO.rug.o[d.rug],bc=DECO.bed.o[d.bed][1];roomG.position.set(RX,0,RY);
 const fl=new TH.Mesh(new TH.PlaneGeometry(w,RD),GFX.mat({map:tex(256,256,(g,W,H)=>{for(let i=0;i<4;i++){g.fillStyle=mix(fa,fb,i%2?.35:.65);g.fillRect(0,i*64,W,64);g.fillStyle='#2a164033';g.fillRect(0,i*64,W,3);g.fillRect((i*97)%256,i*64,3,64);g.strokeStyle='#2a164018';for(let j=0;j<4;j++){g.beginPath();g.moveTo(0,i*64+12+j*13);g.bezierCurveTo(80,i*64+6+j*14,170,i*64+20+j*11,256,i*64+12+j*13);g.stroke()}}},w/2.5,RD/2.5)},GFX.LAYER.floor));fl.rotation.x=-1.5708;fl.position.set(w/2,0,RD/2);fl.receiveShadow=true;
 const wt=()=>tex(128,128,(g,W,H)=>{g.fillStyle=wa;g.fillRect(0,0,W,H);g.fillStyle=wb;for(let i=0;i<4;i++)g.fillRect(i*32,0,14,H);g.fillStyle='#ffffff88';for(let i=0;i<4;i++)for(let j=0;j<3;j++){g.beginPath();g.arc(i*32+23,j*42+20,3,0,7);g.fill()}},1,1);
 const wallM=(t,l)=>{const m=GFX.mat({map:t},GFX.LAYER.plaster);m.userData.w=l.toFixed(1);return m},wall=(l,x,z,ry)=>{const t=wt();t.repeat.set(l/1.6,1.6);const m=new TH.Mesh(new TH.PlaneGeometry(l,2.6),wallM(t,l));m.position.set(x,1.3,z);m.rotation.y=ry;m.receiveShadow=true;return m};
 roomG.add(fl,wall(w,w/2,0,0),wall(RD,0,RD/2,1.5708),wall(RD,w,RD/2,-1.5708));
 const o=new K(),T='#9c6a48',dx=(w>>1)+.5;o.a(BOX(w+.3,.18,.16,.03),T,w/2,2.6,0).a(BOX(w,.16,.06,.02),T,w/2,.08,.03);for(const x of[0,w])o.a(BOX(.16,.18,RD,.03),T,x,2.6,RD/2).a(BOX(.06,.16,RD,.02),T,x?x-.03:.03,.08,RD/2);
 o.a(BOX(dx-.5,.22,.16,.03),T,(dx-.5)/2,.1,RD).a(BOX(w-dx-.5,.22,.16,.03),T,(w+dx+.5)/2,.1,RD).a(BOX(1.1,.05,.8,.03),'#8fae5a',dx,.02,RD+.3);
 const mx=4,mz=3.5;o.a(CYL(1.75,1.75,.03,32),ra,mx,.02,mz,{s:[1.15,1,.95]}).a(CYL(1.45,1.45,.03,32),rb,mx,.03,mz,{s:[1.15,1,.95]}).a(CYL(1.3,1.3,.03,32),ra,mx,.04,mz,{s:[1.15,1,.95]});
 const win=[1.5,7.55,...(w>9?[11.35]:[])];skyWin=skyWin||GLOW('#bfe6f5');for(const x of win){o.a(BOX(1.02,1,.08,.03),CREAM,x,1.65,.03);const s=new TH.Mesh(BOX(.86,.84,.04,.01),skyWin);s.position.set(x,1.65,.07);roomG.add(s);o.a(BOX(.05,.86,.05,.01),CREAM,x,1.65,.1).a(BOX(.86,.05,.05,.01),CREAM,x,1.65,.1);for(const q of[-1,1])o.a(BOX(.2,1.15,.1,.05),bc,x+q*.56,1.62,.13);o.a(CYL(.025,.025,1.5,6),WOODD,x,2.22,.15,{r:[0,0,1.57]})}
 o.a(BOX(.5,.4,.04,.02),WOODD,3.45,1.75,.04).a(BOX(.42,.32,.05,.01),W.spouse?'#ffd9e2':'#bfe3d0',3.45,1.75,.05);if(W.spouse)o.a(SPH(),'#e4432e',3.4,1.78,.08,{s:[.07,.07,.02]}).a(SPH(),'#e4432e',3.5,1.78,.08,{s:[.07,.07,.02]}).a(CYL(.11,0,.12,4),'#e4432e',3.45,1.69,.08,{s:[1,1,.2]});else o.a(CYL(0,.12,.2,4),'#4a9c4b',3.45,1.72,.08,{s:[1,1,.1]});
 for(const f of ROOM(W)){const x=f.x+f.w/2,z=f.y+f.d/2;if(f.k=='bed')o.k(F3.bed(f.w>1,bc),x,0,z);else if(f.k=='radio'||f.k=='tanaman'||f.k=='akuarium')o.k(F3[f.k](),x,0,z);else o.k(F3[f.k](),x,0,z-(f.k=='piano'?0:.05));if(f.k=='meja')for(const [a,b,r]of[[-.5,.62,3.14],[.5,.62,3.14],[-.5,-.62,0],[.5,-.62,0]])o.k(F3.kursi(),x+a,0,z+b,1,[0,r,0])}
 roomG.add(o.mesh());
 pan=F3.panci().mesh();pan.position.set(5.3,.93,.55);roomG.add(pan);
 fire=null;if(d.own.perapian){fire=new TH.Group();for(let i=0;i<5;i++){const f=new TH.Mesh(CYL(0,.11,.42,6),GLOW(['#ff8a2e','#ffc93f','#ff6a2e'][i%3]));f.position.set(-.24+i*.12,.32,.34);fire.add(f)}fire.position.set(10,0,.45);roomG.add(fire)}
 fishes=[];if(d.own.akuarium){const g=new TH.Mesh(BOX(.88,.62,.52,.02),GFX.mat({color:'#8fd8f0',transparent:true,opacity:.38,depthWrite:false,roughness:.08},null));g.position.set(8.5,.98,4.5);g.renderOrder=3;roomG.add(g);['#f5862a','#f2bd30','#7fa9c4'].forEach((c,i)=>{const f=fishM(c).mesh();f.scale.setScalar(.36);roomG.add(f);fishes.push(f)})}}

/* ---------- Tambang ---------- */
const VMC=GFX.mat();
function mine(W,t,dt){const m=W.mine,th=CAVE[Math.min(2,(m.f-1)/10|0)],k=m.f+m.open;if(k!=caveKey){caveKey=k;if(cave)mn.remove(cave),cave.traverse(o=>o.isMesh&&!Object.values(GEO).includes(o.geometry)&&o.geometry.dispose());cave=new TH.Group();cave.position.set(MX,0,MY);mn.add(cave);const op=(x,y)=>x>=0&&y>=0&&x<CW&&y<CH&&m.open[y*CW+x]=='1';
  const fl=new TH.Mesh(new TH.PlaneGeometry(CW+6,CH+6),GFX.mat({map:tex(256,256,(g,W,H)=>{g.fillStyle=th.f[0];g.fillRect(0,0,W,H);for(let i=0;i<260;i++){g.fillStyle=i%3?th.f[1]+'66':lt(th.f[0],.35)+'55';g.beginPath();g.ellipse(hash(i,m.f)*W,hash(i,7)*H,3+hash(i,8)*13,2+hash(i,9)*8,hash(i,6)*3,0,7);g.fill()}},(CW+6)/4,(CH+6)/4)},GFX.LAYER.dirt));fl.rotation.x=-1.5708;fl.position.set(CW/2,0,CH/2);fl.receiveShadow=true;cave.add(fl);
  const o=new K(),g=new K();for(let y=-1;y<=CH;y++)for(let x=-1;x<=CW;x++){if(op(x,y))continue;const n=op(x,y-1)||op(x,y-2),a=n||op(x,y+1)||op(x-1,y)||op(x+1,y),r=hash(x+m.f*31,y+9),h=n?.38+r*.15:a?.85+r*.4:1.5+r*.5;o.a(ROCK(),dk(th.w,a?.2:.6),x+.5,h*.32,y+.5,{s:[.72,h*.82,.7],r:[0,r*6,0],flat:1,c2:a?lt(th.w,.22):dk(th.w,.5)});
   if(a&&r>.72&&!(x==8&&y<1))for(let i=0;i<3;i++)g.a(CYL(0,.09,.5-i*.1,5),i%2?lt(th.c,.4):th.c,x+.5+(i-1)*.17,h*.95+.08,y+.75,{r:[.25,0,(1-i)*.4],flat:1})}
  o.k(mLad(),8.5,0,.75,1,[-.12,0,0]).a(BOX(1.5,.12,.9,.03),WOODD,8.5,2.15,.35);const q=o.mesh();cave.add(q);if(g.p.length){const e=g.mesh(new TH.MeshBasicMaterial({vertexColors:true}));e.castShadow=false;cave.add(e)}
  const hole=mHole().mesh();cave.add(hole);cave.hole=hole;const bx=mItem('kristal').mesh(new TH.MeshBasicMaterial({vertexColors:true}));bx.scale.setScalar(1.7);cave.add(bx);cave.box=bx;foes.forEach(f=>mn.remove(f));foes=[]}
 for(let i=0;i<8;i++){if(!cinst[i]){cinst[i]=im(mRock(i).geo(),VMC,120);mn.add(cinst[i])}cinst[i].count=0}for(const [x,y,ty]of m.rocks){const q=cinst[ty];put(q,q.count++,x+.5,0,y+.5,x*y,1.05)}for(let i=0;i<8;i++)done(cinst[i]);
 cave.hole.visible=!!m.dn;if(m.dn)cave.hole.position.set(m.dn[0]-MX+.5,.02,m.dn[1]-MY+.5);cave.box.visible=!!m.box;if(m.box){cave.box.position.set(m.box[0]-MX+.5,.65+Math.sin(t*2)*.08,m.box[1]-MY+.5);cave.box.rotation.y=t}
 m.foes.forEach((e,i)=>{const f=foes[i]||(foes[i]=lumpi(th.m),mn.add(foes[i]),foes[i]);f.visible=true;const j=(t*1.6+i*.37)%1,h=Math.sin(j*3.14),q=e.hit>0?.6:.88+h*.24;f.position.set(e.x/16,h*.16,e.y/16);f.b.scale.set(2-q-.05,q,2-q-.05);f.rotation.y=Math.atan2(W.x-e.x,W.y-e.y)});for(let i=m.foes.length;i<foes.length;i++)foes[i].visible=false;
 return th}

/* ---------- Tokoh ---------- */
function char(k,look){const id=JSON.stringify(look);let c=chars[k];if(c&&c.id==id)return c;if(c)sc.remove(c.g);c=human(look);c.id=id;c.tools={};if(k=='me'){ghostM=ghostM||new TH.MeshBasicMaterial({color:'#5b3a78',transparent:true,opacity:.38,depthFunc:TH.GreaterDepth,depthWrite:false});const L=[];c.g.traverse(m=>m.isMesh&&L.push(m));c.mt=c.mt||GFX.mat({transparent:true});for(const m of L){m.material=c.mt;m.renderOrder=2;const g=new TH.Mesh(m.geometry,ghostM);g.renderOrder=1;m.add(g)}}sc.add(c.g);return chars[k]=c}
const turn=(c,a,dt)=>{let d=(a-c.ang)%6.2832;if(d>3.1416)d-=6.2832;if(d<-3.1416)d+=6.2832;c.av=lerp(c.av||0,Math.max(-3,Math.min(3,d*2.2)),Math.min(1,dt*12));c.ang+=d*(1-Math.exp(-dt*11));c.g.rotation.y=c.ang};
// Menoleh ke tokoh terdekat selama masih di depan mata
const look1=(ang,dx,dz,r)=>{if(Math.hypot(dx,dz)>r)return null;let a=(Math.atan2(dx,dz)-ang)%6.2832;if(a>3.1416)a-=6.2832;if(a<-3.1416)a+=6.2832;return Math.abs(a)<1.9?Math.max(-.95,Math.min(.95,a)):null};
function gaze(ang,x,z,N,ind){let b=null,m=2.8;for(const k in N){const n=N[k];if(!n.on||zone(n.x,n.y)!=ind)continue;const d=Math.hypot(n.x/16-x,n.y/16-z);if(d<m){m=d;b=look1(ang,n.x/16-x,n.y/16-z,2.8)}}return b}
const DA=[0,3.1416,1.5708,-1.5708];
const P3=[];let calm=false;
// Ledakan partikel: x,z petak
function burst(x,y,z,c,n=8,o={}){for(let i=0;i<n&&P3.length<250;i++){const a=Math.random()*6.28,s=(o.v??1.2)*(.4+Math.random()*.6);P3.push({x:x+(Math.random()-.5)*(o.w??.5),y:y+Math.random()*.1,z:z+(Math.random()-.5)*(o.w??.5),vx:Math.cos(a)*s+(o.dx||0),vz:Math.sin(a)*s+(o.dz||0),vy:(o.up??2.2)*(.6+Math.random()*.6),g:o.g??8,c:Array.isArray(c)?c[i%c.length]:c,s:(o.s??.06)*(.6+Math.random()*.7),t:o.t??.7,T:o.t??.7,h:o.h})}}
function animal(a,W,i,t,dt){let c=anim.get(a);if(!c){c=a.k=='hen'?hen3():cow3();c.ang=0;c.tag=mItem(a.k=='hen'?'telur':'susu').mesh();c.tag.scale.setScalar(a.k=='hen'?1:1.2);sc.add(c.g,c.tag);anim.set(a,c)}c.seen=t;c.g.position.set(a.x/16,a.go?Math.abs(Math.sin(t*9))*(a.k=='hen'?.05:.02):0,a.y/16);if(a.go)turn(c,Math.atan2(a.go[0]-a.x,a.go[1]-a.y),dt*.4);else c.g.rotation.y=c.ang;c.hd.rotation.x=lerp(c.hd.rotation.x,a.eat?(a.k=='hen'?1.5+Math.sin(t*12)*.35:.75+Math.sin(t*4)*.06):Math.sin(t*1.3+i)*.08,Math.min(1,dt*7));c.legs.forEach((l,j)=>l.rotation.x=a.go?Math.sin(t*7+(j%3?3.14:0))*.45:0);c.tag.visible=!!a.prod;if(a.prod){c.tag.position.set(a.x/16,(a.k=='hen'?1.05:1.75)+Math.sin(t*3+i)*.07,a.y/16);c.tag.rotation.y=t*2}}

const SKY=[[300,120,130,190],[360,255,214,196],[450,255,238,212],[840,255,244,222],[960,255,214,162],[1020,255,192,118],[1060,255,170,104],[1125,214,128,140],[1200,98,104,178],[1440,62,72,150]];
function light(m){let i=0;while(i<SKY.length-2&&SKY[i+1][0]<m)i++;const a=SKY[i],b=SKY[i+1],t=cl01((m-a[0])/(b[0]-a[0]));return[1,2,3].map(k=>lerp(a[k],b[k],t)/255)}
let foc=null,slow=0,ft=0,pr=1;
function size(){const w=innerWidth,h=innerHeight;pr=Math.min(devicePixelRatio||1,lite?1.6:2);R3.setPixelRatio(pr);R3.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()}
function frame(W,s,t,dt){uT.value=s.calm?0:t;calm=s.calm;setSeason(W.season);const me=s.playing,zn=me?zone(W.x,W.y):0,ind=zn==1,mi=zn==2,x=W.x/16,z=W.y/16;out.visible=!zn;inn.visible=ind;mn.visible=mi;let th=null;if(ind)room(W);else if(mi)th=mine(W,t,dt);else sync(W);
 if(!s.calm&&!GFX.fixed&&dt<.2&&!document.hidden){ft=lerp(ft||dt,dt,.03);if(ft>1/26&&pr>.75&&(slow+=dt)>2){slow=0;pr*=.8;R3.setPixelRatio(pr);if(pr<1&&GFX.tier){GFX.tier=GFX.tier-1;pr=Math.min(devicePixelRatio||1,lite?1.4:1.6);R3.setPixelRatio(pr);sun.shadow.mapSize.set(1024,1024);sun.shadow.map?.dispose();sun.shadow.map=null}}else if(ft<=1/26)slow=0}
 // kamera
 const nar=Math.max(1,1.15/cam.aspect),w=ind?RW[W.up.house-1]:0;let D=(zn?11.5:15.5)*Math.min(1.5,nar)*zoom,tx=x,tz=z-.3;if(ind){const half=D*.3*cam.aspect;tx=half*2>w?RX+w/2:Math.max(RX+half-.4,Math.min(RX+w-half+.4,x));if(cam.aspect<.8)tx=lerp(RX+w/2,x,.75);tz=RY+RD/2-.1}else if(mi){tx=Math.max(MX+4,Math.min(MX+CW-4,x));tz=Math.max(MY+2,Math.min(MY+CH-2,z))}else{tx=Math.max(3,Math.min(E.MW-3,x));tz=Math.max(3.4,Math.min(LH-3,tz))}
 if(!me)D=17*Math.min(1.35,nar);if(!foc||Math.hypot(foc.x-tx,foc.z-tz)>8||foc.i!=zn)foc={x:tx,z:tz,i:zn,D,nw:1};const e=Math.min(1,dt*6);foc.x=lerp(foc.x,tx,e);foc.z=lerp(foc.z,tz,e);foc.D=lerp(foc.D,D*(s.close?.72:1),Math.min(1,dt*4));const el=mi?.95:ind?.78:me?.77:.2;cam.position.set(foc.x,foc.D*Math.sin(el)+.5,foc.z+foc.D*Math.cos(el));cam.lookAt(foc.x,.5,foc.z);
 // cahaya
 if(!mi)for(const p of pts)p.color.set('#ffb45e');let c=light(W.min);if(W.wx)c=c.map((v,i)=>v*[.74,.82,.92][i]);const nt=cl01((W.min-1080)/110)+cl01((340-W.min)/40),day=1-nt,lum=(c[0]+c[1]+c[2])/3;
 if(ind){hemi.color.setRGB(1,.95,.88);hemi.groundColor.set('#a8806a');hemi.intensity=1.75-nt*.75;sun.color.setRGB(1,.93,.82);sun.intensity=1.5-nt*.9;sun.position.set(foc.x-3,14,foc.z+7);sc.background=COL.set('#2a2038').clone();sc.fog.near=60;sc.fog.far=90;pts[0].position.set(RX+4,2.1,RY+3.4);pts[0].intensity=2.2+nt*7;pts[1].intensity=fire?6+Math.sin(t*11)+Math.sin(t*17):0;pts[1].position.set(RX+10,.8,RY+1.2);pts[2].intensity=0;skyWin.color.setRGB(c[0]*.75,c[1]*.9,c[2]);
  if(fire)fire.children.forEach((f,i)=>{f.scale.y=1+Math.sin(t*9+i*2)*.3;f.rotation.z=Math.sin(t*7+i)*.12});fishes.forEach((f,i)=>{const a=t*(.6+i*.2)+i*2;f.position.set(8.5+Math.sin(a)*.24,.85+i*.13+Math.sin(t+i)*.02,4.5+Math.cos(a*.7)*.08);f.rotation.y=Math.cos(a)>0?0:3.14});pan.rotation.z=s.sw=='cook'?Math.sin(t*18)*.07:0;pan.position.y=.93+(s.sw=='cook'?Math.abs(Math.sin(t*9))*.03:0)}
 else if(mi){const g=new TH.Color(th.g);hemi.color.set('#cfc4ea').lerp(g,.25);hemi.groundColor.set(th.f[1]);hemi.intensity=1.15;sun.color.set('#d8d0ff');sun.intensity=.7;sun.position.set(foc.x-3,15,foc.z+5);sc.background=COL.set(dk(th.w,.72)).clone();sc.fog.near=60;sc.fog.far=90;pts[0].color.set('#ffcf8a');pts[0].position.set(x,3.3,z+2);pts[0].intensity=9.5+Math.sin(t*9)*.7;pts[1].color.copy(g);pts[1].position.set(MX+8.5,1.8,MY+1.6);pts[1].intensity=8;const d=W.mine.dn||W.mine.box;pts[2].color.copy(g);pts[2].intensity=d?9:0;if(d)pts[2].position.set(d[0]+.5,1.1,d[1]+.8)}
 else{hemi.color.setRGB(c[0],c[1],c[2]);hemi.groundColor.setRGB(.5*c[0],.62*c[1],.5*c[2]);hemi.intensity=(W.wx?1.5:.8)*(GFX.sky?1:1.6);sun.color.setRGB(c[0],c[1]*.95,c[2]*.86);sun.intensity=(W.wx?.8:3.5)*(.22+.78*day);const a=Math.max(-.9,Math.min(.9,(W.min-780)/420));sun.position.set(foc.x-a*13-2,17-Math.abs(a)*8,foc.z+6);const f=COL.set(GRS[W.season][0]).lerp(new TH.Color('#d5eef5'),.45).clone();f.r*=c[0];f.g*=c[1];f.b*=c[2];f.multiplyScalar(lerp(.35,1,day));sc.background=f;sc.fog.color.copy(f);sc.fog.near=foc.D+13;sc.fog.far=foc.D+34;
  const L=[...E.LAMPS.map(l=>[l[0]+.5,1.8,l[1]+.95]),...E.B.map(b=>[b.d+.5,1.4,b.y+3.7])].sort((p,q)=>Math.hypot(p[0]-foc.x,p[2]-foc.z)-Math.hypot(q[0]-foc.x,q[2]-foc.z));pts.forEach((p,i)=>{p.position.set(...L[i]);p.intensity=nt*11})}
 sun.target.position.set(foc.x,0,foc.z);winMat.emissiveIntensity=nt*2.6;lampMat.emissiveIntensity=nt*4;
 // dunia
 if(!zn){lid.rotation.x=lerp(lid.rotation.x,s.bin?-1.5:0,Math.min(1,dt*9));troughFill.visible=!!W.fed;bunting.visible=W.day==10||!!W.fest_;for(let i=0;i<48;i++){const q=(t*.75+i/48*3)%1,a=i*2.4;put(fountDrops,i,E.FT[0]+1+Math.cos(a)*q*.72,1.45+q*.75-q*q*1.85,E.FT[1]+1+Math.sin(a)*q*.72,0,.045)}fountDrops.instanceMatrix.needsUpdate=true}
 // pemain
 for(const k in chars)chars[k].g.visible=false;
 if(me){const m=char('me',s.look),P=s.P;m.g.visible=true;m.hat.visible=!ind;m.g.position.set(x,P.jh||0,z);m.g.rotation.x=0;if(s.lie){m.g.position.set(RX+(W.up.house>1?.6:.55),.58,RY+.42);m.g.rotation.set(-1.5708,0,0);m.ang=0}else turn(m,P.mv&&P.ang!=null&&P.swing<=0?P.ang:DA[W.dir],dt);
  const T=s.lie||ind||!(P.hold>0||s.sw||s.fish)?'':['hoe','can','axe','rod','seed','sickle','hammer'][W.tool],tl=T&&T!='seed'&&!P.show&&s.sw!='pick'&&s.sw!='eat'?T:'';const key=tl+(W.up[tl]||'');for(const k in m.tools)m.tools[k].visible=k==key;if(tl&&!m.tools[key]){const q=mTool(tl,W.up[tl]).mesh(m.mt);q.renderOrder=2;m.hand.add(m.tools[key]=q)}
  pose(m,{jump:P.jp?P.jp.t/P.jp.d:null,mv:P.mv&&!P.jp,fr:P.fr*.95,sw:s.sw,q:s.q,tool:tl,show:!!P.show,fish:!!s.fish,bite:s.fish&&s.fish.p==1,lie:s.lie,mood:s.hurt?'kaget':W.st<W.maxSt*.2?'lelah':'',look:s.lie?null:gaze(m.ang,x,z,s.N,zn)},t,dt);
  if(s.sw=='can'&&s.q>.2&&s.q<.85&&P3.length<200){const d=m.ang;burst(x+Math.sin(d)*.75,.55,z+Math.cos(d)*.75,['#8fd8f5','#d2f2fd'],3,{v:.5,up:.2,w:.3,s:.04,dx:Math.sin(d)*.9,dz:Math.cos(d)*.9,t:.5})}
  if(s.sw=='seed'&&s.q>.2&&s.q<.6)burst(x+Math.sin(m.ang)*.5,.75,z+Math.cos(m.ang)*.5,'#f3dfa8',1,{v:.5,up:.8,w:.2,s:.03});
  if(s.sw=='cook'&&Math.random()<dt*22)burst(RX+5.3,1.15,RY+.55,'#fffaf2',1,{v:.12,up:.7,g:-.3,s:.09,t:1.1,w:.15});
  if(P.show&&showId!=P.show.id){showId=P.show.id;if(showM)sc.remove(showM);showM=mItem(showId).mesh(m.mt);showM.renderOrder=2;sc.add(showM)}if(showM){showM.visible=!!P.show;if(P.show){showM.position.set(x,1.98+Math.sin(t*8)*.04,z);showM.rotation.y=t*3}}
  for(const k in s.N){const n=s.N[k];if(!n.on||zone(n.x,n.y)!=zn||Math.abs(n.x/16-x)>28||Math.abs(n.y/16-z)>30)continue;const h=char(k,s.NPC[k].look);h.g.visible=true;h.g.position.set(n.x/16,0,n.y/16);const tk=s.talkTo==k;turn(h,tk?Math.atan2(W.x-n.x,W.y-n.y):n.path?n.ang||0:DA[n.dir],dt);pose(h,{mv:!!n.path&&!s.stop,fr:n.fr*1.3,talk:tk,mood:tk&&s.glad?'senang':'',look:tk?0:look1(h.ang,x-n.x/16,z-n.y/16,3.2)},t,dt)}
  const f=s.fish;bob.visible=line.visible=!!f&&s.sw!='rod'||!!f&&s.q>.55;bang.visible=!!f&&f.p==1;if(bob.visible){const bx=f.x/16,bz=f.y/16+.2,by=-.17+(f.p==1?Math.sin(t*30)*.06-.05:Math.sin(t*2.5)*.025);bob.position.set(bx,by,bz);V.set(0,1.42,0);const r=m.tools[key];m.g.updateMatrixWorld(true);r?r.localToWorld(V):V.set(x,1.5,z);const a=line.geometry.attributes.position;for(let i=0;i<12;i++){const q=i/11;a.setXYZ(i,lerp(V.x,bx,q),lerp(V.y,by+.08,q)-Math.sin(q*3.14)*(f.p==1?.03:.28),lerp(V.z,bz,q))}a.needsUpdate=true;bang.position.set(x,1.75+Math.abs(Math.sin(t*12))*.12,z);if(f.p==1&&Math.random()<.3)burst(bx,-.1,bz,'#e8fafe',2,{v:.8,up:1.2,s:.04,w:.1})}}
 else bob.visible=line.visible=bang.visible=false;
 if(!zn&&x<50)W.animals.forEach((a,i)=>a.in||animal(a,W,i,t,dt));for(const [a,q]of anim){const v=q.seen==t;q.g.visible=v;if(!v)q.tag.visible=false;if(!W.animals.includes(a)){sc.remove(q.g,q.tag);anim.delete(a)}}
 hl.visible=!!s.hl;if(s.hl){hl.position.set(s.hl[0]+.5,.16+Math.sin(t*5)*.02,s.hl[1]+.5);const q=1+Math.sin(t*5)*.03;hl.scale.set(q,1,q)}
 // partikel
 let n=0;for(let i=P3.length;i--;){const p=P3[i];p.t-=dt;if(p.t<=0){P3.splice(i,1);continue}p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.y<.03&&p.g>0){p.y=.03;p.vy*=-.3;p.vx*=.6;p.vz*=.6}put(parts,n,p.x,p.y,p.z,p.t*6,p.s*Math.min(1,p.t/p.T*2));parts.setColorAt(n++,COL.set(p.c))}parts.count=n;parts.instanceMatrix.needsUpdate=true;if(parts.instanceColor)parts.instanceColor.needsUpdate=true;
 // cuaca
 const rain=W.wx&&W.season<3,snow=W.wx&&!rain;let N=zn||s.calm?0:rain?lite?260:460:snow?300:[34,16,40,30][W.season];sky.material.color.set(rain?'#cfeaff':snow||W.season==3?'#ffffff':['#ffc4d8','#fff3a0','#e88a3a'][W.season]);sky.material.opacity=rain?.55:.95;for(let i=0;i<N;i++){const sp=rain?15:snow?1.6:.7,H=11,y=H-((t*sp*(1+hash(i,3)*.4)+hash(i,4)*H)%H),dr=rain?y*-.12:Math.sin(t+i)*.6+t*.5,x0=foc.x-13+(((hash(i,1)*26+dr-foc.x)%26)+26)%26,z0=foc.z-13+(((hash(i,2)*24-foc.z)%24)+24)%24;if(rain){M4.compose(V.set(x0,y,z0),QT.identity(),new TH.Vector3(.013,.3,.013))}else M4.compose(V.set(x0,y,z0),new TH.Quaternion().setFromEuler(new TH.Euler(t+i,t*.7+i,0)),snow||W.season==3?new TH.Vector3(.04,.04,.04):new TH.Vector3(.07,.012,.045));sky.setMatrixAt(i,M4)}sky.count=N;sky.instanceMatrix.needsUpdate=true;
 gold=zn?.25:W.wx?.15:cl01(.5+cl01((W.min-840)/170)*.5+cl01((520-W.min)/160)*.35)*day;motes(W,t,dt,zn,nt,rain,snow,th);GFX.U.fT.value=s.calm?0:t;GFX.U.fSnow.value=W.season==3?1:0;GFX.U.fWet.value=lerp(GFX.U.fWet.value,rain&&!zn?1:0,Math.min(1,dt*.6));GFX.U.fTrans.value=zn?0:1;const sk=ind?.35:mi?.16:.3+.7*day;GFX.render(R3,sc,cam,{dt,me:[x,P0(s),z],env:ind?.34:mi?.14:W.wx?.75*(.15+.85*day):.95*(.12+.88*day),gold,night:zn?0:nt,exp:ind?1:mi?.92:lerp(1.05,1,nt)*(W.season==3?lerp(.66,1,nt):1),cave:zn?1:0,title:me?0:1,sky:[sk*lerp(c[0],1,.4),sk*lerp(c[1],1,.4),sk*lerp(c[2],1,.3)].map(v=>v*(W.wx?.7:1)),refl:!zn,blur:!s.calm,cut:foc.nw});foc.nw=0}
let gold=0;const P0=s=>s.P&&s.P.jh||0;
// Butir halus: serbuk cahaya, kunang-kunang, asap cerobong, percik hujan, debu tambang
function motes(W,t,dt,zn,nt,rain,snow,th){const f=foc,wrap=(v,c,r)=>c-r/2+(((v-c+r/2)%r)+r)%r;if(!calm){
 if(!zn){const day=(1-nt)*(rain||snow?0:1);if(day>.05)for(let i=0;i<70;i++){const x=wrap(hash(i,71)*30+t*.22+Math.sin(t*.5+i)*.5,f.x,26),z=wrap(hash(i,72)*30+Math.cos(t*.4+i*2)*.6,f.z,24),y=.5+hash(i,73)*3.2+Math.sin(t*.7+i*3)*.3,b=.35+.65*Math.abs(Math.sin(t*.9+i*1.7));GFX.dot(x,y,z,.07+hash(i,74)*.06,1.5,1.2,.62,.55*b*day)}
  if(nt>.1&&!rain&&W.season!=3)for(let i=0;i<46;i++){const x=wrap(hash(i,75)*30+Math.sin(t*.3+i*2.1)*1.6,f.x,26),z=wrap(hash(i,76)*30+Math.cos(t*.27+i*1.3)*1.6,f.z,24),b=Math.max(0,Math.sin(t*1.3+i*2.4));GFX.dot(x,.5+hash(i,77)*1.5+Math.sin(t+i)*.3,z,.2,1.6,2.1,.5,b*nt)}
  for(const b of E.B)if(b.k=='home'||b.k=='smith'){const X=b.x+b.w-.9,Z=b.y+1;if(Math.abs(X-f.x)<18&&Math.abs(Z-f.z)<20)for(let i=0;i<14;i++){const q=(t*.14+i/14)%1;GFX.dot(X+Math.sin(t*.6+i)*.12*q+q*1.3,3.6+q*2.6,Z-q*.3,.35+q*1.25,.8,.78,.78,.2*(1-q)*Math.min(1,q*8)*(1-nt*.6))}}
  if(rain)for(let i=0;i<90;i++){const k=t*2.6+hash(i,81),n=Math.floor(k),q=k-n,x=f.x-12+hash(i,n)*24,z=f.z-11+hash(i+99,n)*20,w=wat(x,z);GFX.dot(x,(w?-.15:.04)+Math.sin(q*3.14)*.14,z,.07+q*.12,.85,.95,1.05,.5*(1-q))}
 }else if(zn==2){const g=new TH.Color(th.g);for(let i=0;i<60;i++){const x=MX+wrap(hash(i,82)*CW+Math.sin(t*.3+i)*.8,CW/2,CW),z=MY+hash(i,83)*CH,q=(t*.09*(1+hash(i,85))+hash(i,84))%1;GFX.dot(x,.2+q*2.6,z,.08,g.r*2,g.g*2,g.b*2,.7*Math.sin(q*3.14))}}
 else for(let i=0;i<26;i++){const q=hash(i,86);GFX.dot(RX+1+q*RW[W.up.house-1]*.9,.6+hash(i,87)*1.6+Math.sin(t*.4+i)*.2,RY+.5+hash(i,88)*4.6+Math.cos(t*.3+i)*.3,.05,1.2,1,.7,.35*(1-nt*.6))}
}GFX.flush(R3.domElement.height/(2*Math.tan(cam.fov*.00872665)))}
/* ---------- Memilih dengan klik ---------- */
const scr=(x,y,z)=>{V.set(x,y,z).project(cam);return[(V.x+1)/2*innerWidth,(1-V.y)/2*innerHeight]};
function pick(cx,cy,W,N){const r={},ind=zone(W.x,W.y),U=innerHeight/foc.D*1.6;let m=U*.55;const near=(x,z,h,f)=>{const [a,b]=scr(x/16,h,z/16),d=Math.hypot(a-cx,b-cy);if(d<m){m=d;f()}};for(const k in N)if(N[k].on&&zone(N[k].x,N[k].y)==ind)near(N[k].x,N[k].y,.7,()=>{r.npc=k;r.a=null});if(!ind)for(const a of W.animals)if(!a.in)near(a.x,a.y,.45,()=>{r.a=a;r.npc=null});
 ray.setFromCamera(new TH.Vector2(cx/innerWidth*2-1,1-cy/innerHeight*2),cam);if(!ind&&!r.npc&&!r.a){const L=[...blds.children.map(g=>g.children[0]),inst.t0,inst.t1,inst.t2],h=ray.intersectObjects(L,false)[0];if(h){const b=h.object.parent.userData.b;if(b)r.b=b;else{h.object.getMatrixAt(h.instanceId,M4);V.setFromMatrixPosition(M4);r.w=[V.x*16,V.z*16]}}}
 if(!r.w){const o=ray.ray.origin,d=ray.ray.direction,k=((ind==2?.25:ind?.35:.05)-o.y)/d.y;r.w=[(o.x+d.x*k)*16,(o.z+d.z*k)*16];if(ind==1&&r.w[1]<RY*16)r.w[1]=RY*16+4}return r}
/* ---------- Ikon dan potret 3D ---------- */
let R2,s2,c2;const IC={};
function shot(key,make,fit,fitK){if(!IC[key]){if(!R2){const c=document.createElement('canvas');R2=new TH.WebGLRenderer({canvas:c,alpha:true,antialias:true,preserveDrawingBuffer:true});R2.setPixelRatio(1);R2.setSize(144,144);s2=new TH.Scene();s2.add(new TH.HemisphereLight('#fff','#d8b8a8',2.1));const l=new TH.DirectionalLight('#fff',2.4);l.position.set(-2,4,4);s2.add(l);c2=new TH.PerspectiveCamera(24,1,.1,40)}
 const m=make();s2.add(m);m.updateMatrixWorld(true);const b=new TH.Box3().setFromObject(m),sp=b.getBoundingSphere(new TH.Sphere());if(fit)fit(c2,m);else{c2.position.copy(sp.center).add(V.set(.15,.45,1).normalize().multiplyScalar(sp.radius*(fitK||4.1)));c2.lookAt(sp.center)}GFX.bare(()=>R2.render(s2,c2));s2.remove(m);const c=document.createElement('canvas');c.width=c.height=144;c.getContext('2d').drawImage(R2.domElement,0,0);IC[key]=c}
 const o=document.createElement('canvas');o.width=o.height=144;o.getContext('2d').drawImage(IC[key],0,0);return o}
const icon=(id,l)=>shot(id+(l||''),()=>{const T=['hoe','axe','rod','sickle','hammer'].includes(id),m=(T||id=='can'?mTool(id,l||1):mItem(id)).mesh();m.rotation.set(0,T?1.25:id=='can'?1.1:id=='cow'||id=='hen'?.8:.25,0);if(T){const g=new TH.Group();g.add(m);g.rotation.z=-.7;return g}return m},null,['hoe','axe','rod','sickle','hammer'].includes(id)?3.1:3.7);
const portrait=look=>shot('p'+JSON.stringify(look),()=>human(look).g,(c,m)=>{c.position.set(.25,1.22,2.75);c.lookAt(0,1.08,0)});
const full=look=>shot('f'+JSON.stringify(look),()=>{const h=human(look);pose(h,{},4,9);h.g.rotation.y=.3;return h.g},(c,m)=>{c.position.set(0,1.1,4.6);c.lookAt(0,.74,0)});
return{init,frame,size,pick,burst,icon,portrait,full,setSeason,ground:()=>GC,GO:[OX,OZ,PX],get zoom(){return zoom},set zoom(v){zoom=Math.max(.65,Math.min(1.45,v))},get tier(){return GFX.tier},setTier(v){GFX.tier=v;GFX.fixed=true;GFX.save();slow=ft=0;size()},info:()=>R3.info.render}})();
