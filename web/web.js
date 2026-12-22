const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// Služby
$('.sv ul')?.addEventListener('click',e=>{const h=e.target.closest('.h');if(!h)return;const l=h.parentNode,o=!l.classList.contains('o');$$('.sv ul>li').forEach(x=>{x.classList.toggle('o',x===l&&o);$('.h',x).setAttribute('aria-expanded',x===l&&o)})});
// Odkrývání barvy
const sl=$('.sl');if(sl){const r=$('input',sl),set=()=>sl.style.setProperty('--x',r.value+'%');r.oninput=set;$$('.tn button').forEach(b=>b.onclick=()=>{$$('img',sl).forEach(m=>m.src='foto/'+b.dataset.f+'-velka.webp');$('.c',sl).alt=$('b',b).textContent+' barva vlasů';$$('.tn button').forEach(x=>x.setAttribute('aria-pressed',x===b));r.value=72;set()})}
// Galerie
const gl=$('.gl'),dl=$('dialog');if(gl){let cur;const all=$$('button',gl);$('.fl').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('.fl button').forEach(x=>x.setAttribute('aria-pressed',x===b));all.forEach(p=>p.hidden=b.textContent!=='Vše'&&!p.dataset.t.includes(b.textContent))};
const show=b=>{cur=b;const m=$('img',b),d=$('img',dl);d.src=m.getAttribute('src');d.alt=$('p',dl).textContent=m.alt},step=d=>{const v=all.filter(b=>!b.hidden);show(v[(v.indexOf(cur)+d+v.length)%v.length])};
gl.onclick=e=>{const b=e.target.closest('button');if(b){show(b);dl.showModal()}};dl.onclick=e=>{const b=e.target.closest('button');if(b)+b.dataset.n?step(+b.dataset.n):dl.close()};dl.onkeydown=e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}}
// Videa: přehraje se jen po kliknutí a vždy jen jedno
$$('.v button').forEach(b=>b.onclick=()=>{const v=b.previousElementSibling;$$('.v video').forEach(x=>x!==v&&x.pause());b.parentNode.classList.add('on');v.controls=true;v.focus();v.play()});
$$('.v video').forEach(v=>v.onended=()=>{v.parentNode.classList.remove('on');v.controls=false;v.load()});
// Poptávka
const f=$('form');if(f){const o=$('output',f),b=$('.btn',f),S=$$('[name="sluzba[]"]',f),K=$$('[name="kdy[]"]',f),syn=()=>{const v=S.filter(x=>x.checked);S[0].setCustomValidity(v.length?'':'Vyberte prosím aspoň jednu možnost.');$$('.len',f).forEach(x=>x.disabled=x.hidden=v.length===1&&v[0].value==='Dárkový poukaz')};
// „Kdykoliv“ se vylučuje s konkrétními časy
f.onchange=e=>{const i=K.indexOf(e.target);if(i===0&&K[0].checked)K.slice(1).forEach(x=>x.checked=false);else if(i>=0)K[0].checked=!K.slice(1).some(x=>x.checked);syn()};syn();
document.addEventListener('click',e=>{const a=e.target.closest('[data-pick]');if(a){S.forEach(x=>{if(x.value===a.dataset.pick)x.checked=true});syn()}});
f.onsubmit=async e=>{e.preventDefault();if(!f.getAttribute('action')){o.textContent='Pracovní verze webu, formulář zatím nic neodesílá.';return}if(f.web.value)return;b.disabled=true;o.textContent='Odesíláme…';
try{const r=await fetch(f.action,{method:'POST',headers:{Accept:'application/json'},body:new FormData(f)});if(!r.ok)throw 0;f.reset();syn();o.textContent='Děkujeme, poptávka dorazila. Ozveme se vám s volným termínem.'}catch{o.textContent='Poptávku se nepodařilo odeslat. Zkuste to prosím znovu, nebo nám zavolejte.'}b.disabled=false}}
// Neon v patičce se rozsvítí, až k němu návštěvnice dojde
const nn=$('.neon');if(nn&&!matchMedia('(prefers-reduced-motion:reduce)').matches){nn.classList.add('ceka');new IntersectionObserver((E,o)=>{if(E[0].isIntersecting){nn.classList.replace('ceka','sviti');o.disconnect()}},{threshold:.45}).observe(nn)}
// Menu na mobilu
const mb=$('.mb'),mn=$('#m'),tg=o=>{mn.classList.toggle('on',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Zavřít':'Menu'};mb.onclick=()=>tg(!mn.classList.contains('on'));mn.onclick=e=>{if(e.target.closest('a'))tg(false)};addEventListener('keydown',e=>{if(e.key==='Escape')tg(false)});
// Na dotykových displejích se fotka obarví uprostřed obrazovky
if(matchMedia('(hover:none)').matches){const io=new IntersectionObserver(E=>E.forEach(e=>e.target.classList.toggle('in',e.isIntersecting)),{rootMargin:'-35% 0px -35% 0px'});$$('.bw .ph').forEach(p=>io.observe(p))}
