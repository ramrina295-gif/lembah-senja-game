// Grafis: bahan foto (warna, normal, kekasaran, AO), langit HDR, bayangan lembut, tembus cahaya,
// dan lapisan akhir (oklusi layar, pantulan layar, bloom, motion blur, gradasi warna).
const GFX=(()=>{
const TH=THREE,N=512,NL=11,v3=(...a)=>new TH.Vector3(...a);
const LAYER={leaf:0,dirt:1,sand:2,stone:3,rock:4,cobble:5,wood:6,plaster:7,roof:8,brick:9,floor:10,none:-1,thin:-2,metal:-3,gem:-4};
// Lebar dan tinggi satu ulangan foto dalam petak
const SIZE=[[.9,.9],[1.6,1.6],[2,2],[1.7,.85],[1.5,1.5],[2.6,2.6],[.55,1.1],[1.4,1.4],[1.1,1.1],[1.1,.55],[2,2]];
const arr=(n,d,srgb)=>{const t=new TH.DataArrayTexture(d,n,n,n==1?1:NL);t.format=TH.RGBAFormat;t.type=TH.UnsignedByteType;if(srgb)t.colorSpace=TH.SRGBColorSpace;t.wrapS=t.wrapT=TH.RepeatWrapping;t.magFilter=TH.LinearFilter;t.minFilter=n==1?TH.LinearFilter:TH.LinearMipmapLinearFilter;t.generateMipmaps=n>1;t.anisotropy=n>1?4:1;t.needsUpdate=true;return t};
const DA=arr(1,new Uint8Array([188,188,188,255]),true),DM=arr(1,new Uint8Array([128,128,200,255]));
const U={fA:{value:DA},fM:{value:DM},fAvg:{value:Array.from({length:NL},()=>v3(.5,.5,.5))},fOn:{value:0},fT:{value:0},fWet:{value:0},fSnow:{value:0},fTrans:{value:1},fShN:{value:12},fSun:{value:v3(0,1,0)}};
const MATS=[];

/* Bayangan lembut: tepi makin kabur makin jauh dari benda yang menghalangi */
TH.ShaderChunk.shadowmap_pars_fragment='#ifdef USE_SHADOWMAP\nuniform int fShN;\n#endif\n'+TH.ShaderChunk.shadowmap_pars_fragment.replace(/if \( frustumTest \) \{\s*#if defined\( SHADOWMAP_TYPE_PCF \)/,`if ( frustumTest ) {
 #if defined( SHADOWMAP_TYPE_PCF_SOFT )
 float nz=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float zb=0.,nb=0.;
 for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.)*.0095,a=float(i)*2.39996+nz;float d=unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+vec2(cos(a),sin(a))*r));if(d<shadowCoord.z){zb+=d;nb+=1.;}}
 if(nb<.5)return 1.;
 float w=clamp((shadowCoord.z-zb/nb)*.13,.0011,.0095),s=0.;
 for(int i=0;i<16;i++){if(i>=fShN)break;float r=sqrt((float(i)+.5)/float(fShN))*w,a=float(i)*2.39996+nz;s+=step(shadowCoord.z-w*.12,unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+vec2(cos(a),sin(a))*r)));}
 return s/float(fShN);
 #endif
 #if defined( SHADOWMAP_TYPE_PCF )`);

const PARS=`uniform sampler2DArray fA,fM;uniform vec3 fAvg[${NL}];uniform float fOn,fT,fWet,fSnow,fTrans;
vec3 fN;float fR,fO,fMe,fThin,fRefl;vec3 fSeen;
float fh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float fv(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(fh(i),fh(i+vec2(1,0)),f.x),mix(fh(i+vec2(0,1)),fh(i+1.),f.x),f.y);}
vec3 ratio(vec3 c,int l){vec3 r=c/max(fAvg[l],vec3(.004));float k=dot(c,vec3(.3,.6,.1))/dot(fAvg[l],vec3(.3,.6,.1));return clamp(mix(vec3(k),r,.4),0.,3.);}
// Menggeser arah permukaan dengan peta normal tanpa tangen tersimpan
vec3 bend(vec3 n,vec3 p,vec2 uv,vec2 t){vec3 a=dFdx(p),b=dFdy(p);vec2 c=dFdx(uv),d=dFdy(uv);vec3 q=cross(b,n),r=cross(n,a),T=q*c.x+r*d.x,B=q*c.y+r*d.y;float m=max(dot(T,T),dot(B,B));return m==0.?n:normalize((T*t.x+B*t.y)*inversesqrt(m)+n);}
`;
// Bahan foto. mode: 'v' lapisan per titik, 'g' tanah, angka = satu lapisan untuk bidang datar, null = polos
function mat(o={},mode='v',pre){const m=new TH.MeshStandardMaterial({roughness:.82,metalness:0,...o});if(mode=='v')m.vertexColors=true;
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,m.userData.u||{});pre&&pre(s);const pl=typeof mode=='number',any=mode!=null;
  s.vertexShader=(mode=='v'?'attribute vec3 uvl;varying vec3 vL;':'')+'varying vec3 vW;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
 {vec4 q=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 q=instanceMatrix*q;
 #endif
 vW=(modelMatrix*q).xyz;}`+(mode=='v'?'vL=uvl;':''));
  let f=PARS+(mode=='v'?'varying vec3 vL;':'')+'varying vec3 vW;\n'+(m.userData.p||'')+'\n'+s.fragmentShader;
  const body=mode=='v'?`{fN=vec3(0);fR=.8;fO=1.;fMe=0.;fThin=0.;int l=int(floor(vL.z+.5));if(l==0||l==-2)fThin=1.;if(l==-3){fR=.32;fMe=.55;}if(l==-4)fR=.12;
 if(l>=0){vec4 a=texture(fA,vec3(vL.xy,float(l))),b=texture(fM,vec3(vL.xy,float(l)));float k=fOn*(l==0?.62:.92);diffuseColor.rgb*=mix(vec3(1),ratio(a.rgb,l),k);fN=vec3(b.xy*2.-1.,1.)*k*(l==0?.7:1.15);fR=mix(.8,clamp(b.z+.12,.2,1.),fOn);fO=mix(1.,a.a,fOn);}}`
  :pl?`{fThin=0.;fMe=0.;vec2 u=vW.xz;vec4 a=texture(fA,vec3(vL2,${mode}.)),b=texture(fM,vec3(vL2,${mode}.));diffuseColor.rgb*=mix(vec3(1),ratio(a.rgb,${mode}),fOn*.9);fN=vec3(b.xy*2.-1.,1.)*fOn;fR=mix(.8,clamp(b.z,.2,1.),fOn);fO=mix(1.,a.a,fOn);}`
  :mode=='g'?`{fThin=0.;fMe=0.;vec4 w=texture2D(fW,vMapUv);w.a=max(0.,1.-w.r-w.g-w.b);vec2 p=vW.xz;vec3 c=vec3(0),n=vec3(0);fR=0.;fO=0.;float br=.82+.36*fv(p*.23);
 vec2 dx=dFdx(p),dy=dFdy(p);
 #define LAP(W,L,S,G) if(W>.004){vec2 q=p/(S);vec3 e=vec3(q,float(L));vec4 a=textureGrad(fA,e,dx/(S),dy/(S)),b=textureGrad(fM,e,dx/(S),dy/(S));c+=W*ratio(a.rgb,L);n+=W*G*vec3(b.xy*2.-1.,1.);fR+=W*b.z;fO+=W*a.a;}
 LAP(w.a,0,2.9,1.1) LAP(w.r,1,2.6,1.2) LAP(w.g,2,3.1,1.) LAP(w.b,5,3.4,1.3)
 if(w.a>.004){vec2 q=mat2(.8,.6,-.6,.8)*p/7.3;c=mix(c,c*ratio(textureGrad(fA,vec3(q,0.),dx/7.3,dy/7.3).rgb,0),.45*w.a);}
 float k=fOn*mix(1.,.45,fSnow*(1.-w.b));diffuseColor.rgb*=mix(vec3(1),c,k)*mix(1.,br,fOn*.7);fN=n*k;fR=mix(.85,clamp(fR+.1,.3,1.),fOn);fO=mix(1.,fO,k);
 float pud=smoothstep(.5,.72,fv(p*.55+7.)*.75+fv(p*2.1)*.25)*(w.r*.8+w.b+w.a*.25);diffuseColor.rgb*=1.-fWet*(.22+.25*pud);fR=mix(fR,.16,fWet*pud);fN*=1.-fWet*pud*.9;fRefl=fWet*(.12*(w.b+w.r)+.75*pud);}`
  :`{fN=vec3(0);fR=roughness;fO=1.;fMe=metalness;fThin=0.;}`;
  if(pl){s.vertexShader='varying vec2 vL2;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>\nvL2=(abs(normal.z)>.5&&abs((modelMatrix*vec4(normal,0.)).y)<.5?uv*vec2(${m.userData.w||'1.'},2.6):(modelMatrix*vec4(position,1.)).xz)/${SIZE[mode][0].toFixed(2)};`);f='varying vec2 vL2;\n'+f}
  f=f.replace('#include <color_fragment>','#include <color_fragment>\nfRefl=0.;'+body)
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=fR;').replace('#include <metalnessmap_fragment>','float metalnessFactor=fMe;')
   .replace('#include <normal_fragment_maps>',mode=='w'?'':any?`if(fN.z>0.)normal=bend(normal,-vViewPosition,${mode=='v'?'vL.xy':pl?'vL2':'vW.xz*vec2(1.,-1.)'},fN.xy*${mode=='g'?'vec2(1.,-1.)':'1.'});`:'')
   .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
 #if NUM_DIR_LIGHTS > 0
 {vec3 L=directionalLights[0].direction;float b=max(0.,-dot(normal,L))*.5+pow(max(0.,dot(normalize(vViewPosition),-L)),3.)*.7+max(0.,.35-abs(dot(normal,L)))*.5;reflectedLight.directDiffuse+=fThin*fTrans*b*diffuseColor.rgb*vec3(1.05,1.,.5)*directionalLights[0].color*.24;}
 #endif`)
   .replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse*=fO;reflectedLight.indirectSpecular*=fO;reflectedLight.directDiffuse*=mix(1.,fO,.45);')
   .replace('#include <opaque_fragment>','#include <opaque_fragment>\n'+(mode=='g'?'gl_FragColor.a=1.-fRefl;':''));
  s.fragmentShader=f};
 m.customProgramCacheKey=()=>'f'+mode+(m.userData.w||'')+(pre?'p':'')+(m.userData.k||'');MATS.push(m);return m}

/* Air: riak normal, pantulan ditandai lewat alpha supaya lapisan akhir tahu */
const RIAK=`vec2 riak(vec2 p,float t){vec2 g=vec2(0);float a=1.;for(int i=0;i<5;i++){float f=float(i),c=cos(f*2.1+.4),s=sin(f*2.1+.4),k=1.7+f*1.45;vec2 d=vec2(c,s);g+=d*cos(dot(p,d)*k+t*(1.1+f*.33)+sin(dot(p,vec2(-s,c))*k*.45+f)*1.3)*a;a*=.78;}return g;}\n`;
function water(){const m=mat({color:'#1f8090',transparent:true,opacity:.74,roughness:.12},null);m.userData.p=RIAK;m.userData.k='air';const b=m.onBeforeCompile;m.onBeforeCompile=s=>{b(s);s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\n{vec2 g=riak(vW.xz,fT);normal=normalize(normal+mat3(viewMatrix)*vec3(-g.x,0.,-g.y)*.11);}').replace('#include <opaque_fragment>','#include <opaque_fragment>\nfloat bh=smoothstep(.62,.8,fv(vW.xz*1.7+vec2(fT*.25,fT*.1))*fv(vW.xz*4.-fT*.3)*1.7);gl_FragColor.rgb+=bh*.014;')};
 m.blending=TH.CustomBlending;m.blendSrc=TH.SrcAlphaFactor;m.blendDst=TH.OneMinusSrcAlphaFactor;m.blendSrcAlpha=TH.ZeroFactor;m.blendDstAlpha=TH.ZeroFactor;return m}

/* ---------- Memuat foto ---------- */
let sky=null,env=null,sunMax=0;
const img=u=>new Promise((y,n)=>{const i=new Image();i.onload=()=>y(i);i.onerror=n;i.src=u});
async function load(R){const F=window.FOTO;if(!F)return false;
 {const W=512,H=256,s=atob(F.hdr),d=new Uint16Array(W*H*4),h=TH.DataUtils.toHalfFloat,sh=((Math.round(.984*W)-F.sunX)%W+W)%W;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4,j=((H-1-y)*W+(x+sh)%W)*4,e=2**(s.charCodeAt(i+3)-128)/255;for(let k=0;k<3;k++)d[j+k]=h(Math.min(60,s.charCodeAt(i+k)*e));d[j+3]=h(1)}
  sky=new TH.DataTexture(d,W,H,TH.RGBAFormat,TH.HalfFloatType);sky.mapping=TH.EquirectangularReflectionMapping;sky.magFilter=sky.minFilter=TH.LinearFilter;sky.wrapS=TH.RepeatWrapping;sky.needsUpdate=true;const g=new TH.PMREMGenerator(R);env=g.fromEquirectangular(sky).texture;g.dispose()}
 const A=new Uint8Array(N*N*4*NL),M=new Uint8Array(N*N*4*NL),c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d',{willReadFrequently:true});
 const px=i=>{g.drawImage(i,0,0,N,N);return g.getImageData(0,0,N,N).data};
 for(let l=0;l<NL;l++){const q=F.L[l],[a,b,o]=await Promise.all([img(q.c),img(q.m),img(q.o)]),off=l*N*N*4;A.set(px(a),off);M.set(px(b),off);const d=px(o);for(let i=0;i<N*N*4;i+=4)A[off+i+3]=d[i];U.fAvg.value[l].set(...q.a);await 0}
 U.fA.value=arr(N,A,true);U.fM.value=arr(N,M);U.fOn.value=1;delete window.FOTO;return true}
// Ikon digambar perender lain; pakai tekstur kosong supaya foto tidak dimuat dua kali
function bare(f){const a=U.fA.value,b=U.fM.value,o=U.fOn.value,e=MATS.map(m=>m.envMapIntensity);U.fA.value=DA;U.fM.value=DM;U.fOn.value=0;try{return f()}finally{U.fA.value=a;U.fM.value=b;U.fOn.value=o}}

/* ---------- Lapisan akhir ---------- */
const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',cam0=new TH.OrthographicCamera(-1,1,1,-1,0,1),quad=new TH.Mesh(new TH.PlaneGeometry(2,2)),qs=new TH.Scene();quad.frustumCulled=false;qs.add(quad);
const P={tC:{value:null},tD:{value:null},tAO:{value:null},tSky:{value:null},tB0:{value:null},tB1:{value:null},tB2:{value:null},IVP:{value:new TH.Matrix4()},VP:{value:new TH.Matrix4()},PVP:{value:new TH.Matrix4()},eye:{value:v3()},px:{value:new TH.Vector2()},t:U.fT,me:{value:v3()},hasSky:{value:0},skyC:{value:v3(1,1,1)},bg:{value:v3()},steps:{value:26},ns:{value:10},mb:{value:0},dir:{value:new TH.Vector2()},gold:{value:0},night:{value:0},exp:{value:1},cave:{value:0},title:{value:0},aoK:{value:1},blK:{value:1},wet:U.fWet};
const COM=`varying vec2 v;uniform sampler2D tC,tD,tAO,tSky,tB0,tB1,tB2;uniform mat4 IVP,VP,PVP;uniform vec3 eye,me,skyC,bg;uniform vec2 px,dir;uniform float t,hasSky,mb,gold,night,exp,cave,title,aoK,blK,wet;uniform int steps,ns;
vec3 pos(vec2 u){vec4 p=IVP*vec4(vec3(u,texture2D(tD,u).r)*2.-1.,1.);return p.xyz/p.w;}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 langit(vec3 d){vec2 u=vec2(atan(d.z,d.x)*.15915494+.5,asin(clamp(d.y,-1.,1.))*.31830989+.5);return mix(vec3(.45,.6,.75),min(textureLod(tSky,u,0.).rgb,vec3(6.)),hasSky)*skyC;}
`;
const sh=(f,out)=>new TH.ShaderMaterial({uniforms:P,vertexShader:VS,fragmentShader:COM+f,depthTest:false,depthWrite:false,toneMapped:false,blending:TH.NoBlending});
// Oklusi lingkungan dari kedalaman layar
const mAO=sh(`void main(){float d=texture2D(tD,v).r;if(d>.99999){gl_FragColor=vec4(1);return;}vec3 p=pos(v),a=dFdx(p),b=dFdy(p),n=normalize(cross(a,b));if(dot(n,eye-p)<0.)n=-n;float z=distance(eye,p),r=.75/z*1.6,o=0.,nz=ign(gl_FragCoord.xy)*6.2832;
 for(int i=0;i<12;i++){if(i>=ns)break;float q=(float(i)+.5)/float(ns),an=float(i)*2.39996+nz;vec2 u=v+vec2(cos(an)*px.y/px.x,sin(an))*r*q;vec3 w=pos(u)-p;float l=length(w);o+=max(0.,dot(w,n)/max(l,.001)-.12)*smoothstep(1.1,.15,l);}
 gl_FragColor=vec4(vec3(clamp(1.-o/float(ns)*1.9,0.,1.)),1.);}`);
// Langit, oklusi, dan pantulan ruang layar
const mSSR=sh(RIAK+`void main(){vec4 c=texture2D(tC,v);float d=texture2D(tD,v).r;vec3 p=pos(v),V=normalize(p-eye);
 if(d>.99999){gl_FragColor=vec4(title>.5?langit(normalize(vec3(V.z*.55-V.x*.8,V.y*2.2+.3,V.z*.8+V.x*.55))):c.rgb,1.);return;}
 vec2 q=.75/px;float ao=(texture2D(tAO,v+q*vec2(-1.5,-.5)).r+texture2D(tAO,v+q*vec2(.5,-1.5)).r+texture2D(tAO,v+q*vec2(1.5,.5)).r+texture2D(tAO,v+q*vec2(-.5,1.5)).r)*.25;c.rgb*=mix(1.,ao,aoK*clamp(c.a,0.,1.));
 float k=clamp(1.-c.a,0.,1.);
 if(k>.01&&steps>0){vec2 g=riak(p.xz*(p.y<-.1?1.:2.5),t)*(p.y<-.1?.045:.006+.02*wet);vec3 n=normalize(vec3(-g.x,1.,-g.y)),R=reflect(V,n);R.y=abs(R.y)+.02;
  vec3 s=langit(R);float hit=0.,l=.12+.2*ign(gl_FragCoord.xy),pl=0.;vec3 hc=vec3(0);
  for(int i=0;i<32;i++){if(i>=steps)break;vec3 w=p+R*l;vec4 e=VP*vec4(w,1.);vec3 u=e.xyz/e.w*.5+.5;if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)break;
   float ds=distance(eye,pos(u.xy)),dw=distance(eye,w);if(ds<dw-.03&&dw-ds<.35+l*.35){float lo=pl,hi=l;for(int j=0;j<4;j++){float m=(lo+hi)*.5;vec3 ww=p+R*m;vec4 ee=VP*vec4(ww,1.);vec2 uu=ee.xy/ee.w*.5+.5;if(distance(eye,pos(uu))<distance(eye,ww)-.02)hi=m;else lo=m;}
    vec4 z=VP*vec4(p+R*hi,1.);vec2 h=z.xy/z.w*.5+.5;vec4 hh=texture2D(tC,h);if(hh.a>.6){hc=hh.rgb;vec2 ed=smoothstep(vec2(0),vec2(.08),h)*smoothstep(vec2(0),vec2(.08),1.-h);hit=ed.x*ed.y*smoothstep(11.,6.,hi);}break;}
   pl=l;l*=1.17;l+=.05;}
  s=mix(s,hc,hit);float F=(p.y<-.1?.42:.3)+.58*pow(1.-max(0.,dot(-V,n)),4.);c.rgb=mix(c.rgb,s,k*F);}
 gl_FragColor=vec4(max(c.rgb,0.),1.);}`);
const mBr=sh(`void main(){vec3 s=vec3(0);for(int i=0;i<4;i++){vec2 o=vec2(float(i%2)*2.-1.,float(i/2)*2.-1.)/px;vec3 c=min(texture2D(tC,v+o).rgb,vec3(8.));float l=max(c.r,max(c.g,c.b));s+=c*smoothstep(.95,2.1,l);}gl_FragColor=vec4(s*.25,1.);}`);
const mBl=sh(`void main(){vec3 s=texture2D(tC,v).rgb*.227;s+=(texture2D(tC,v+dir*1.385).rgb+texture2D(tC,v-dir*1.385).rgb)*.316;s+=(texture2D(tC,v+dir*3.231).rgb+texture2D(tC,v-dir*3.231).rgb)*.0703;gl_FragColor=vec4(s,1.);}`);
// Motion blur kamera, bloom, dan gradasi warna sore
const mFin=sh(`vec3 film(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec3 c=texture2D(tC,v).rgb;
 if(mb>0.){vec3 p=pos(v);float free=smoothstep(.45,.8,length((p-me).xz))+step(me.y+2.1,p.y);vec4 q=PVP*vec4(p,1.);vec2 w=(v-(q.xy/q.w*.5+.5))*mb*min(free,1.);float l=length(w);if(l>.022)w*=.022/l;if(l>.0007){float j=ign(gl_FragCoord.xy)-.5,k=1.;for(int i=1;i<7;i++){vec2 u=v+w*((float(i)+j)/6.-.5);c+=texture2D(tC,u).rgb;k+=1.;}c/=k;}}
 c+=(texture2D(tB0,v).rgb*.22+texture2D(tB1,v).rgb*.2+texture2D(tB2,v).rgb*.22)*mix(1.,.5,cave)*blK;
 c*=exp;c=film(c*.78);float l=dot(c,vec3(.2126,.7152,.0722));
 vec3 sha=mix(vec3(.97,1.,1.05),vec3(.9,.95,1.14),max(gold*.6,night)),hi=mix(vec3(1.02,1.,.97),vec3(1.13,1.,.8),gold);sha=mix(sha,vec3(1.),cave);
 c*=mix(sha,hi,smoothstep(.08,.75,l));c=mix(vec3(l),c,1.1);c=mix(c,c*c*(3.-2.*c),.22);
 vec2 e=v-.5;c*=1.-dot(e,e)*.42;
 c=mix(c*12.92,1.055*pow(max(c,vec3(.0031)),vec3(.41667))-.055,step(.0031,c));gl_FragColor=vec4(c+(ign(gl_FragCoord.xy)-.5)/255.,1.);}`);
let rt=null,tier=2,ok=true,dim='';
function build(R,w,h){const k=[w,h,tier].join();if(k==dim)return;dim=k;if(rt)for(const q in rt)rt[q].dispose?.();const T=(a,b,o={})=>new TH.WebGLRenderTarget(Math.max(2,a|0),Math.max(2,b|0),{type:TH.HalfFloatType,depthBuffer:false,...o});
 rt={s:T(w,h,{depthBuffer:true,samples:tier>1?4:2}),ao:T(w/2,h/2,{type:TH.UnsignedByteType}),c:T(w,h)};rt.s.depthTexture=new TH.DepthTexture(w,h,TH.UnsignedIntType);for(let i=0;i<3;i++){const d=4<<i;rt['b'+i]=T(w/d,h/d);rt['x'+i]=T(w/d,h/d)}P.px.value.set(w,h)}
const pass=(R,m,to)=>{quad.material=m;R.setRenderTarget(to);R.render(qs,cam0)};
function render(R,sc,cam,o){MATS.forEach(m=>{m.envMapIntensity=o.env});sc.environment=env;U.fShN.value=tier>1?16:tier?10:6;
 if(!tier||!ok){if(R.toneMapping!=TH.ACESFilmicToneMapping){R.toneMapping=TH.ACESFilmicToneMapping}R.toneMappingExposure=1.02*o.exp;R.domElement.style.filter='saturate(1.3) contrast(1.06)';R.render(sc,cam);return}
 R.toneMapping=TH.NoToneMapping;R.domElement.style.filter='';const v=R.getDrawingBufferSize(new TH.Vector2());build(R,v.x,v.y);
 R.setRenderTarget(rt.s);R.render(sc,cam);const au=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;
 cam.updateMatrixWorld();P.VP.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);if(o.cut||!P.ada){P.PVP.value.copy(P.VP.value);P.ada=1}P.IVP.value.copy(P.VP.value).invert();P.eye.value.copy(cam.position);
 P.tD.value=rt.s.depthTexture;P.tSky.value=sky;P.hasSky.value=sky?1:0;P.steps.value=o.refl?tier>1?28:15:0;P.ns.value=tier>1?12:7;P.mb.value=o.blur&&tier>1?Math.min(1.2,.016/Math.max(.004,o.dt)*.9):0;P.me.value.set(...o.me);P.gold.value=o.gold;P.night.value=o.night;P.exp.value=o.exp;P.cave.value=o.cave;P.title.value=o.title;P.skyC.value.set(...o.sky);
 pass(R,mAO,rt.ao);P.tAO.value=rt.ao.texture;P.tC.value=rt.s.texture;pass(R,mSSR,rt.c);
 P.tC.value=rt.c.texture;const pw=P.px.value.x,ph=P.px.value.y;P.px.value.set(pw/2,ph/2);pass(R,mBr,rt.b0);P.px.value.set(pw,ph);
 for(let i=0;i<3;i++){const w=rt['b'+i].width,h=rt['b'+i].height;if(i){P.tC.value=rt['b'+(i-1)].texture;P.dir.value.set(.8/w,0);pass(R,mBl,rt['b'+i])}for(const [a,b,x,y]of[['b','x',1.3/w,0],['x','b',0,1.3/h]]){P.tC.value=rt[a+i].texture;P.dir.value.set(x,y);pass(R,mBl,rt[b+i])}P['tB'+i].value=rt['b'+i].texture}
 P.tC.value=rt.c.texture;pass(R,mFin,null);P.PVP.value.copy(P.VP.value);R.shadowMap.autoUpdate=au}
function init(R){ok=!!(R.capabilities.isWebGL2&&(R.extensions.has('EXT_color_buffer_float')||R.extensions.has('EXT_color_buffer_half_float')));try{const q=localStorage.getItem('lembah-senja-grafik');if(q!=null&&q!==''){tier=+q;api.fixed=true}}catch{}}

/* ---------- Partikel lembut ---------- */
const MAX=320,pg=new TH.BufferGeometry(),pp=new Float32Array(MAX*3),pc=new Float32Array(MAX*4),ps=new Float32Array(MAX);pg.setAttribute('position',new TH.BufferAttribute(pp,3));pg.setAttribute('col',new TH.BufferAttribute(pc,4));pg.setAttribute('siz',new TH.BufferAttribute(ps,1));
const pm=new TH.ShaderMaterial({uniforms:{h:{value:800}},vertexShader:'attribute vec4 col;attribute float siz;varying vec4 c;uniform float h;void main(){c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(180.,siz*h/-p.z);}',fragmentShader:'varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,0.,d);gl_FragColor=vec4(c.rgb*(1.+a*c.a),a*a*min(c.a,1.));\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',transparent:true,depthWrite:false});
const pts=new TH.Points(pg,pm);pts.frustumCulled=false;pts.renderOrder=4;let np=0;
const dot=(x,y,z,s,r,g,b,a)=>{if(np>=MAX)return;pp.set([x,y,z],np*3);pc.set([r,g,b,a],np*4);ps[np++]=s};
const flush=h=>{pm.uniforms.h.value=h;pg.setDrawRange(0,np);for(const k in pg.attributes)pg.attributes[k].needsUpdate=true;np=0};
const api={P,LAYER,SIZE,U,mat,water,load,bare,render,init,pts,dot,flush,get sky(){return sky},get tier(){return ok?tier:0},set tier(v){tier=v},save(){try{localStorage.setItem('lembah-senja-grafik',tier)}catch{}},rt:()=>rt};return api})();
