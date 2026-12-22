/* Společné 3D nástroje: jeviště, zlato, vlasy, kadeřnické nástroje, formulář. */
(function(){
const T=THREE,K=window.K={};
K.reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
K.small=innerWidth<760;
K.lerp=(a,b,t)=>a+(b-a)*t;K.clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
K.smooth=(a,b,v)=>{v=K.clamp((v-a)/(b-a));return v*v*(3-2*v)};
K.damp=(a,b,k,dt)=>K.lerp(a,b,1-Math.exp(-k*dt));

/* Obsah společný všem návrhům */
K.services=[
 ['Střih','Podle tvaru obličeje a toho, kolik času chcete vlasům ráno dávat.'],
 ['Barva','Celé délky, odrosty i návrat k přirozenému tónu.'],
 ['Melír a balayage','Světlo v délkách, od jemných pramínků po výrazný přechod.'],
 ['Regenerace','Péče pro vlasy unavené barvením, teplem nebo sluncem.'],
 ['Foukaná a styling','Objem, hladké délky nebo vlny na běžný den i na večer.'],
 ['Společenský účes','Svatba, ples nebo focení. Když chcete, i se zkouškou předem.']];
const list=document.querySelector('[data-services]');
if(list)list.innerHTML=K.services.map(s=>`<li><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('');
const form=document.querySelector('[data-book]');
if(form){form.className='book';form.innerHTML=`<fieldset><legend>Co pro vás můžeme udělat?</legend><div class="chips">${K.services.map((s,i)=>`<label><input type="radio" name="sluzba" id="s${i}" value="${s[0]}" ${i?'':'checked'}><span>${s[0]}</span></label>`).join('')}</div></fieldset>
<div class="two"><label class="f" for="jmeno">Jméno<input id="jmeno" name="jmeno" autocomplete="name" required></label><label class="f" for="tel">Telefon<input id="tel" name="tel" type="tel" autocomplete="tel" required></label></div>
<button class="btn">Poslat poptávku termínu</button><output aria-live="polite"></output>`;
form.addEventListener('submit',e=>{e.preventDefault();form.querySelector('output').textContent='Toto je návrh webu, formulář zatím nic neodesílá. Napojíme ho po výběru.'})}
const end=document.querySelector('footer.end');
if(end)end.innerHTML=`<div><strong>Tiamo</strong><span>Dámský kadeřnický salon, Hradec Králové</span></div><div><strong>Kde nás najdete</strong><span>Adresu a otevírací dobu doplníme</span></div><div><strong>Kontakt</strong><span>Telefon a Instagram doplníme</span></div><small>Pracovní návrh. Služby a texty jsou ukázkové, skutečný ceník, kontakty a fotografie dodá salon.</small>`;

/* Studio: tmavá místnost s měkkými světly, díky ní zlato vypadá jako zlato */
K.env=(r,o={})=>{const s=new T.Scene();s.background=new T.Color(o.bg||0x1c140a);
 const l=(w,h,x,y,z,i,c='#fff1d6')=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 const b=o.power||1;l(7,2.2,0,8,2,9*b);l(1.6,9,-8,1,3,7*b);l(.7,9,8,0,2,10*b);l(5,1,3,-6,5,1.6*b,'#ffb04a');l(9,3,0,2,9,1.1*b,'#ffd9a0');l(3,6,-3,2,-9,3*b,'#ffcf87');
 const p=new T.PMREMGenerator(r),t=p.fromScene(s,.025).texture;p.dispose();return t};
K.gold=(o={})=>new T.MeshPhysicalMaterial(Object.assign({color:'#e9b250',metalness:1,roughness:.2,clearcoat:.4,clearcoatRoughness:.15},o));
K.black=(o={})=>new T.MeshPhysicalMaterial(Object.assign({color:'#0b0a09',metalness:.25,roughness:.28,clearcoat:1,clearcoatRoughness:.12},o));

K.stage=(o={})=>{
 const canvas=document.querySelector(o.canvas||'#gl');let r;
 try{r=new T.WebGLRenderer({canvas,antialias:true,alpha:!!o.alpha,powerPreference:'high-performance'})}catch(e){document.documentElement.classList.add('no-gl');return null}
 r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=o.exposure||1;
 const scene=new T.Scene();if(!o.alpha)scene.background=new T.Color(o.bg||'#080706');
 scene.environment=K.env(r,o.env);
 const cam=new T.PerspectiveCamera(o.fov||35,1,.05,200);cam.position.set(0,0,o.z||8);
 const S={r,scene,cam,canvas,w:1,h:1,time:0,scroll:0,vh:0,frames:[],sizes:[],p:{x:0,y:0,tx:0,ty:0,down:false,moved:false,vx:0,vy:0}};
 const P=S.p;
 addEventListener('pointermove',e=>{const b=canvas.getBoundingClientRect();P.tx=(e.clientX-b.left)/b.width*2-1;P.ty=1-(e.clientY-b.top)/b.height*2;P.moved=true},{passive:true});
 addEventListener('pointerdown',e=>{const b=canvas.getBoundingClientRect();P.down=true;P.tx=(e.clientX-b.left)/b.width*2-1;P.ty=1-(e.clientY-b.top)/b.height*2;P.moved=true},{passive:true});
 for(const n of['pointerup','pointercancel'])addEventListener(n,()=>P.down=false,{passive:true});
 S.frame=f=>S.frames.push(f);S.onSize=f=>{S.sizes.push(f);f(S)};
 S.half=(z=0)=>{const h=Math.tan(cam.fov*Math.PI/360)*(cam.position.z-z);return[h*cam.aspect,h]};
 const size=()=>{const w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight;S.w=w;S.h=h;r.setPixelRatio(Math.min(devicePixelRatio,K.small?1.5:o.dpr||1.75));r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();S.sizes.forEach(f=>f(S))};
 size();new ResizeObserver(size).observe(canvas);
 let last=0,seen=true;new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(canvas);
 const tick=now=>{requestAnimationFrame(tick);if(!seen)return;const dt=Math.min(.05,(now-last)/1000||.016);last=now;S.time+=K.reduced?dt*.15:dt;
  const ox=P.x,oy=P.y;P.x=K.damp(P.x,P.tx,9,dt);P.y=K.damp(P.y,P.ty,9,dt);P.vx=(P.x-ox)/dt;P.vy=(P.y-oy)/dt;
  const m=document.documentElement.scrollHeight-innerHeight;S.scroll=m>0?scrollY/m:0;S.vh=scrollY/innerHeight;
  for(const f of S.frames)f(dt,S.time,S);if(!S.custom)r.render(scene,cam)};
 requestAnimationFrame(tick);return S};

/* Tažení prstem nebo myší, jen vodorovně, aby šla stránka dál rolovat */
K.drag=(el,fn)=>{let x=null;el.style.touchAction='pan-y';el.addEventListener('pointerdown',e=>{if(e.target.closest('a,button,input,label'))return;x=e.clientX});addEventListener('pointermove',e=>{if(x===null)return;fn(e.clientX-x);x=e.clientX});for(const n of['pointerup','pointercancel'])addEventListener(n,()=>x=null)};

/* Vlasy: tisíce stuh, tvar určuje GLSL funkce curve(t, r, id). Lesk podle Kajiya-Kay. */
K.hair=o=>{
 const n=o.count,sg=o.segs||44,g=new T.InstancedBufferGeometry(),v=[],ix=[];
 for(let i=0;i<=sg;i++)v.push(-1,i/sg,0,1,i/sg,0);
 for(let i=0;i<sg;i++){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);
 const R=new Float32Array(n*4),I=new Float32Array(n);let seed=o.seed||7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
 for(let i=0;i<n;i++){for(let k=0;k<4;k++)R[i*4+k]=rnd();I[i]=(i+.5)/n}
 g.setAttribute('aR',new T.InstancedBufferAttribute(R,4));g.setAttribute('aId',new T.InstancedBufferAttribute(I,1));g.instanceCount=n;
 const u=Object.assign({uTime:{value:0},uW:{value:o.width||.008},uCol:{value:new T.Color(o.color||'#c98a2b')},uDark:{value:new T.Color(o.dark||'#1d0f03')},uSpec:{value:new T.Color(o.spec||'#ffe3a6')},uGloss:{value:o.gloss??1},uL:{value:new T.Vector3(.3,.9,.7)}},o.uniforms||{});
 const m=new T.ShaderMaterial({uniforms:u,side:2,vertexShader:`
 attribute vec4 aR;attribute float aId;uniform float uTime,uW;varying vec3 vT,vP;varying float vS,vR,vSh,vt;float gShade=1.,gW=1.;
 ${o.decl||''}
 vec3 curve(float t,vec4 r,float id){${o.curve}}
 void main(){float t=position.y;vec3 b=curve(min(t+.01,1.01),aR,aId);vec3 a=curve(max(t-.01,-.01),aR,aId);vec3 p=curve(t,aR,aId);
 vec4 mv=modelViewMatrix*vec4(p,1.);vec3 tv=normalize((modelViewMatrix*vec4(b-a,0.)).xyz+1e-6);vec3 e=normalize(-mv.xyz);
 vec3 s=normalize(cross(tv,e)+1e-6);mv.xyz+=s*position.x*uW*gW*(.55+aR.w*.9)*(1.-.75*smoothstep(.82,1.,t));
 vT=tv;vP=mv.xyz;vS=position.x;vR=aR.x*.6+aR.w*.4;vSh=gShade;vt=t;gl_Position=projectionMatrix*mv;}`,
 fragmentShader:`uniform vec3 uCol,uDark,uSpec,uL;uniform float uGloss;varying vec3 vT,vP;varying float vS,vR,vSh,vt;
 float kk(vec3 t,vec3 h,float e){float d=dot(t,h);return pow(max(0.,sqrt(max(0.,1.-d*d))),e);}
 void main(){vec3 e=normalize(-vP),side=normalize(cross(vT,e)),n=normalize(e+side*vS*.9);vec3 t=normalize(vT+n*(vR-.5)*.34);
 vec3 l=normalize(uL),l2=normalize(vec3(-.8,.15,.5));
 float d=.25+.75*sqrt(max(0.,1.-pow(dot(t,l),2.)));d*=.55+.45*max(0.,dot(n,l));
 float s1=kk(t,normalize(l+e),70.),s2=kk(t,normalize(l+e),14.),s3=kk(t,normalize(l2+e),40.);
 vec3 c=mix(uDark,uCol,(.35+.75*vR)*d);c+=uCol*s2*.55*uGloss+uSpec*s1*.75*uGloss*(.4+vR)+uSpec*s3*.22*uGloss;
 c*=vSh*(1.-.35*vS*vS);gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});
 const mesh=new T.Mesh(g,m);mesh.frustumCulled=false;mesh.u=u;return mesh};

K.glyph=(c,o={})=>{const p=new T.ShapePath();for(const k of GLYPHS[c].c){if(k[0]=='M')p.moveTo(k[1],k[2]);if(k[0]=='L')p.lineTo(k[1],k[2]);if(k[0]=='Q')p.quadraticCurveTo(k[1],k[2],k[3],k[4]);if(k[0]=='C')p.bezierCurveTo(k[1],k[2],k[3],k[4],k[5],k[6])}
 const sh=p.toShapes(false);
 const g=new T.ExtrudeGeometry(sh,Object.assign({depth:.2,bevelEnabled:true,bevelThickness:.018,bevelSize:.009,bevelSegments:5,curveSegments:28},o));g.center();return g};

/* Nástroje */
const add=(g,geo,m,x=0,y=0,z=0)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;g.add(q);return q};
K.add=add;
const lathe=(pts,m,s=64)=>new T.Mesh(new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),s),m);K.lathe=lathe;
K.scissors=(m,m2)=>{const G=new T.Group(),halves=[];
 for(const s of[-1,1]){const h=new T.Group(),sh=new T.Shape();sh.moveTo(.045,-.22);sh.lineTo(.05,.1);sh.quadraticCurveTo(.03,1.4,.005,2.62);sh.quadraticCurveTo(-.09,1.7,-.17,.55);sh.quadraticCurveTo(-.2,.1,-.1,-.22);
  add(h,new T.ExtrudeGeometry(sh,{depth:.035,bevelEnabled:true,bevelThickness:.014,bevelSize:.014,bevelSegments:4,curveSegments:24}),m,0,0,s*.045-.018);
  const c=new T.CatmullRomCurve3([[-.03,-.12,0],[.07,-.42,0],[.13,-.8,0],[.17,-1.14,0]].map(a=>new T.Vector3(...a)));
  const tb=add(h,new T.TubeGeometry(c,30,.075,14),m,0,0,s*.03);tb.scale.z=.7;
  const ring=add(h,new T.TorusGeometry(.33,.062,20,64),m2||m,.4,-1.5,s*.02);ring.scale.y=1.22;ring.rotation.z=.16;
  if(s>0)h.scale.x=-1;halves.push(h);G.add(h)}
 const pin=add(G,new T.CylinderGeometry(.075,.075,.19,32),m2||m);pin.rotation.x=Math.PI/2;
 G.open=a=>{halves[0].rotation.z=a;halves[1].rotation.z=-a};G.open(.25);return G};
K.comb=(m,m2)=>{const G=new T.Group();const sh=new T.Shape();sh.moveTo(-1.5,.12);sh.quadraticCurveTo(0,.34,1.5,.12);sh.lineTo(1.5,-.02);sh.lineTo(-1.5,-.02);
 const e={depth:.09,bevelEnabled:true,bevelThickness:.02,bevelSize:.02,bevelSegments:4,curveSegments:30};add(G,new T.ExtrudeGeometry(sh,e),m,0,.4,-.045);
 const t=new T.ConeGeometry(.026,.95,8),im=new T.InstancedMesh(t,m2||m,44),M=new T.Matrix4();for(let i=0;i<44;i++)im.setMatrixAt(i,M.makeRotationX(Math.PI).setPosition(-1.42+i*2.84/43,-.06,0));im.castShadow=true;G.add(im);
 for(const x of[-1.48,1.48])add(G,new T.BoxGeometry(.09,.95,.09),m,x,-.06,0);return G};
K.dryer=(m,m2)=>{const G=new T.Group();
 const b=lathe([[0,-1.02],[.3,-1.02],[.44,-.95],[.5,-.7],[.5,.1],[.44,.42],[.3,.72],[.29,.8]],m);b.rotation.z=-Math.PI/2;b.position.y=.5;G.add(b);
 const n=lathe([[.31,0],[.33,.05],[.33,.22],[.3,.5],[.27,.52],[.24,.2]],m2);n.rotation.z=-Math.PI/2;n.position.set(.76,.5,0);G.add(n);
 for(let i=0;i<5;i++){const t=add(G,new T.TorusGeometry(.1+i*.075,.012,8,48),m2,-1.03,.5,0);t.rotation.y=Math.PI/2}
 const h=lathe([[0,-.02],[.17,-.02],[.2,.05],[.18,.7],[.22,1.35],[.2,1.4]],m);h.position.set(-.3,-1.15,0);h.rotation.z=-.12;G.add(h);
 add(G,new T.BoxGeometry(.07,.3,.06),m2,-.13,-.25,0).rotation.z=-.12;
 for(const x of[-.72,.12]){const t=add(G,new T.TorusGeometry(.503,.018,10,64),m2,x,.5,0);t.rotation.y=Math.PI/2}
 G.traverse(o=>o.castShadow=true);return G};
K.brush=(m,m2)=>{const G=new T.Group();G.add(lathe([[0,-1.75],[.1,-1.74],[.14,-1.6],[.1,-1.2],[.12,-.8],[.09,-.45],[.16,-.3],[.27,-.26],[.27,1.05],[.2,1.12],[0,1.13]],m));
 const N=420,im=new T.InstancedMesh(new T.CylinderGeometry(.006,.009,.26,5),m2,N),d=new T.Object3D();for(let i=0;i<N;i++){const row=i%20,a=Math.floor(i/20)/21*Math.PI*2+(row%2)*.15;d.position.set(Math.cos(a)*.38,-.18+row*.061,Math.sin(a)*.38);d.rotation.set(0,-a,-Math.PI/2);d.updateMatrix();im.setMatrixAt(i,d.matrix)}G.add(im);
 for(const y of[-.26,1.06]){const t=add(G,new T.TorusGeometry(.275,.02,10,60),m2,0,y,0);t.rotation.x=Math.PI/2}return G};
K.bottle=(m,m2)=>{const G=new T.Group();G.add(lathe([[0,-1.2],[.44,-1.2],[.5,-1.14],[.5,.3],[.44,.5],[.2,.62],[.18,.75],[0,.75]],m));
 G.add(lathe([[.505,-.75],[.507,-.75],[.507,-.05],[.505,-.05]],m2));G.add(lathe([[0,.72],[.21,.72],[.21,.9],[.06,.92],[.06,1.2],[0,1.2]],m2));
 add(G,new T.CylinderGeometry(.045,.05,.46,16),m2,.14,1.22,0).rotation.z=Math.PI/2+.08;add(G,new T.CylinderGeometry(.16,.16,.09,32),m2,0,1.24,0);return G};
K.go=f=>{try{f()}catch(e){console.error(e);document.documentElement.classList.add('no-gl')}};
})();
