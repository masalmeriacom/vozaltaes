const d=document,R=matchMedia('(prefers-reduced-motion:reduce)').matches,$=s=>d.querySelector(s),$$=s=>[...d.querySelectorAll(s)];
d.documentElement.classList.add('js');
const it=$('#intro');let seen=R||!it;try{seen=seen||sessionStorage.vz;sessionStorage.vz=1}catch(e){}
if(!it||seen){it&&it.remove();d.body.classList.add('go')}else{setTimeout(()=>it.classList.add('out'),1400);setTimeout(()=>{d.body.classList.add('go');it.remove()},1900)}
$$('[data-split]').forEach(h=>{let i=0;h.innerHTML=h.textContent.split(' ').map(w=>`<span class="w"><span style="--i:${i++}">${w}</span></span>`).join(' ')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});const ob=()=>$$('.rv:not(.in)').forEach(e=>io.observe(e));ob();
const bg=$('#bg');bg.onclick=()=>{const o=d.body.classList.toggle('mo');bg.setAttribute('aria-expanded',o)};$$('nav a').forEach(a=>a.onclick=()=>{d.body.classList.remove('mo');bg.setAttribute('aria-expanded',false)});
$$('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}));
const cv=$('#wave');
if(cv){const cx=cv.getContext('2d'),box=cv.parentElement;let W,H,N,px=-1,t=0,vis=true;
function rs(){const r=cv.getBoundingClientRect(),p=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*p;cv.height=H*p;cx.setTransform(p,0,0,p,0,0);N=Math.floor(W/(W<600?13:17))}
function draw(){t+=.016;cx.clearRect(0,0,W,H);const g=cx.createLinearGradient(0,0,W,0);g.addColorStop(0,'#E32E00');g.addColorStop(1,'#DC2B43');cx.fillStyle=g;
const s=W/N,sc=scrollY/innerHeight,a=W*(.5+.45*Math.sin(t*.55));
for(let i=0;i<N;i++){const x=i*s+s/2;let h=.3+.2*Math.sin(t*1.3+i*.32)+.12*Math.sin(t*2.1+i*.7+sc*5),q=(x-a)/(W*.12);h+=.22*Math.exp(-q*q);
if(px>=0){q=(x-px)/(W*.15);h+=.5*Math.exp(-q*q)}
h=Math.max(.05,Math.min(1,h))*H*.94;cx.beginPath();(cx.roundRect||cx.rect).call(cx,x-s*.28,H-h,s*.56,h,s*.28);cx.fill()}
if(!R&&vis)requestAnimationFrame(draw)}
rs();addEventListener('resize',rs);draw();
box.addEventListener('pointermove',e=>px=e.clientX-cv.getBoundingClientRect().left);box.addEventListener('pointerleave',()=>px=-1);box.addEventListener('pointerup',()=>px=-1);
new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!vis&&!R){vis=true;draw()}vis=v}).observe(box)}
const B=$('#bars');
if(B){const FB={
a:{titulo:'Intención de compra por tramo de edad',unidad:'Índice 0–100',etiquetas:['18–24','25–34','35–44','45–54','55–64','65+'],valores:[58,81,74,62,44,31],pie:'Modelo de informe Vozalta · intención de compra por tramo de edad.'},
b:{titulo:'Conversación digital: volumen semanal',unidad:'Índice 0–100',etiquetas:['S1','S2','S3','S4','S5','S6','S7','S8','S9','S10','S11','S12'],valores:[22,28,35,31,48,66,91,77,63,55,46,41],pie:'Modelo de informe Vozalta · volumen semanal de conversación sobre un producto.'},
c:{titulo:'Adopción prevista de un producto nuevo',unidad:'Índice 0–100',etiquetas:['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'],valores:[12,18,25,33,41,50,58,67,74,80,85,90],proyeccion_desde:8,pie:'Modelo de informe Vozalta · adopción prevista; la zona rayada es proyección.'}};
let T=FB;const q=s=>String(s).replace(/[<>&"]/g,'');
const set=k=>{const m=T[k]||FB[k];$$('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.k==k));
$('#pt').textContent=m.titulo||'';$('#pu').textContent=m.unidad||'';$('#cap').textContent=m.pie||'';
B.innerHTML=m.valores.map((v,i)=>`<div class="col${m.proyeccion_desde!=null&&i>=m.proyeccion_desde?' pj':''}" tabindex="0" style="--h:${+v}%;--i:${i}" data-v="${+v}"><b></b><span>${q(m.etiquetas[i]||'')}</span></div>`).join('');
requestAnimationFrame(()=>requestAnimationFrame(()=>$$('#bars .col b').forEach((b,i)=>b.style.height=+m.valores[i]+'%')))};
/* Los datos se editan en assets/casos.json (ver LEEME.txt) */
const ready=fetch('assets/casos.json').then(r=>r.ok?r.json():[]).catch(()=>[]).then(j=>{if(Array.isArray(j))j.forEach(x=>{if(x&&x.clave&&Array.isArray(x.valores)&&Array.isArray(x.etiquetas)&&x.valores.length==x.etiquetas.length)T={...T,[x.clave]:x}})});
$$('.tabs button').forEach(b=>b.onclick=()=>set(b.dataset.k));
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();ready.then(()=>set('a'))}},{threshold:.3}).observe(B)}
const S=$('#steps'),st=$$('.st');
function sc(){const h=d.documentElement.scrollHeight-innerHeight;$('#bar').style.transform=`scaleX(${h>0?scrollY/h:0})`;
if(S){const r=S.getBoundingClientRect();S.style.setProperty('--p',Math.min(1,Math.max(0,(innerHeight*.6-r.top)/r.height)));st.forEach(s=>s.classList.toggle('on',s.getBoundingClientRect().top<innerHeight*.62))}}
addEventListener('scroll',sc,{passive:true});sc();
const F=$('#f');
if(F)F.onsubmit=e=>{e.preventDefault();const MAIL='info@vozalta.es';/* CAMBIAR si el correo real es otro */
location.href=`mailto:${MAIL}?subject=${encodeURIComponent('Solicitud de propuesta · '+$('#n').value)}&body=${encodeURIComponent($('#m').value+'\n\nTipo: '+$('#t').value+'\nContacto: '+$('#e').value)}`};
/* BLOG: lee blog/posts.json y blog/posts/*.md */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),fd=s=>new Date(s+'T12:00:00').toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'});
const L=$('#posts');
if(L)fetch('blog/posts.json').then(r=>r.json()).then(p=>{p.sort((a,b)=>b.fecha.localeCompare(a.fecha));
L.innerHTML=p.slice(0,+L.dataset.n||99).map((x,i)=>`<a class="post rv" style="--d:${i}" href="articulo?p=${esc(x.slug)}"><time datetime="${esc(x.fecha)}">${fd(x.fecha)}</time><h3>${esc(x.titulo)}</h3><p>${esc(x.resumen)}</p><span>Leer artículo</span></a>`).join('')||'<p>Pronto publicaremos nuestros primeros artículos.</p>';ob()}).catch(()=>L.innerHTML='<p>No se han podido cargar los artículos.</p>');
const A=$('#art');
if(A){const s=new URLSearchParams(location.search).get('p')||'';
if(!/^[a-z0-9-]+$/.test(s))A.textContent='Artículo no encontrado.';
else Promise.all([fetch('blog/posts.json').then(r=>r.json()),fetch('blog/posts/'+s+'.md').then(r=>{if(!r.ok)throw 0;return r.text()})]).then(([p,md])=>{const m=p.find(x=>x.slug==s)||{};d.title=(m.titulo||'Artículo')+' · Vozalta Comms.';$('#at').textContent=m.titulo||'';$('#ad').textContent=m.fecha?fd(m.fecha):'';A.innerHTML=marked.parse(md)}).catch(()=>A.textContent='Artículo no encontrado.')}

/* PDF corporativo: copia el archivo a assets/presentacion-corporativa-vozalta.pdf. Mientras no exista, el botón lleva al formulario. */
$$('[data-pdf]').forEach(a=>fetch(a.href,{method:'HEAD'}).then(r=>{if(!r.ok)throw 0}).catch(()=>{a.href='contacto?asunto=presentacion';a.removeAttribute('download');a.textContent='Solicitar la presentación'}));
{const ap=new URLSearchParams(location.search).get('asunto'),M={presentacion:'Me gustaría recibir la presentación corporativa de Vozalta.',productos:'Quiero que me avisen cuando se presente la cámara 4K con seguimiento con IA de Vozalta.',smartplayer:'Quiero el Smartplayer mp4 al precio de lanzamiento de 119 €.','bathing-music':'Quiero el reproductor Bathing Music al precio de lanzamiento de 119 €.'};if($('#m')&&M[ap])$('#m').value=M[ap]}

/* Imágenes y vídeos opcionales: si existe el archivo indicado en data-img o data-video, sustituye a la ilustración */
$$('.vis[data-img],.vis[data-video]').forEach(f=>{const v=f.dataset.video;
if(v&&!R){const e=d.createElement('video');e.muted=true;e.loop=true;e.playsInline=true;e.preload='metadata';e.setAttribute('aria-hidden','true');e.oncanplay=()=>{f.append(e);f.classList.add('has');e.play&&e.play().catch(()=>{})};e.src=v}
else if(f.dataset.img){const i=new Image();i.alt='';i.loading='lazy';i.onload=()=>{f.append(i);f.classList.add('has')};i.src=f.dataset.img}});

/* Vídeo de Nosotros: botón de pausa y respeto de «reducir movimiento» */
const nv=$('#nv');
if(nv){const b=$('.vctl'),st=p=>{b.setAttribute('aria-pressed',p);b.setAttribute('aria-label',p?'Reproducir vídeo':'Pausar vídeo')};let man=false;
if(R){nv.pause();nv.removeAttribute('autoplay');st(true)}
b.onclick=()=>{if(nv.paused){man=false;nv.play();st(false)}else{man=true;nv.pause();st(true)}};
new IntersectionObserver(e=>{if(!e[0].isIntersecting)nv.pause();else if(!man&&!R)nv.play().catch(()=>{})}).observe(nv)}
/* Formularios de Canal ético y Trabaja con nosotros: envío a un servicio (data-endpoint) o por correo (data-mail) */
$$('form[data-mail]').forEach(f=>{const ep=(f.dataset.endpoint||'').trim(),est=f.querySelector('.estado');
f.querySelectorAll(ep?'[data-solo-correo]':'[data-solo-servicio]').forEach(e=>e.hidden=true);
f.onsubmit=async e=>{e.preventDefault();
if(ep){try{const r=await fetch(ep,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});if(!r.ok)throw 0;f.reset();est.textContent='Gracias. Hemos recibido tu envío.'}catch(x){est.textContent='No hemos podido enviarlo. Inténtalo de nuevo o escríbenos por correo.'}return}
const body=[...f.elements].filter(x=>x.name&&x.type!='file'&&x.type!='checkbox'&&x.value).map(x=>(x.labels&&x.labels[0]?x.labels[0].textContent:x.name)+': '+x.value).join('\n');
location.href='mailto:'+f.dataset.mail+'?subject='+encodeURIComponent(f.dataset.asunto)+'&body='+encodeURIComponent(body)}});

/* Efecto de luz en tarjetas y mosaicos, y pestañas de Servicios con indicador de sección */
$$('.bt,.svc,.hub-c').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}));
const tb=$$('.subnav a');
if(tb.length){const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)tb.forEach(a=>{a.getAttribute('href')=='#'+e.target.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})}),{rootMargin:'-35% 0px -60% 0px'});tb.forEach(a=>{const t=$(a.getAttribute('href'));t&&io2.observe(t)})}
