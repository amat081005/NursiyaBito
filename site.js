(()=>{
const R=matchMedia("(prefers-reduced-motion: reduce)").matches,M=matchMedia("(max-width:820px)").matches,T=matchMedia("(pointer:coarse)").matches;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const FOLD=window.FOLDERS||{},slug=document.body.dataset.course;
let lenis=null;

const CFG=window.PENGATURAN||{},TZ=CFG.zona||"Asia/Makassar",TZL=CFG.zonaLabel||"",KT=window.KONTAK||{};
const esc=v=>String(v).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* Materi dari folder Google Drive */
const fid=v=>{if(!v)return"";const m=String(v).match(/folders\/([\w-]+)/)||String(v).match(/[?&]id=([\w-]+)/);return m?m[1]:String(v).trim()};
$$(".course[data-c]").forEach(a=>{$(".cnt",a).textContent=(fid(FOLD[a.dataset.c])?"Buka halaman":"Belum ada materi")+" \u2192"});
const fmtT=s=>{try{return new Date(s).toLocaleString("id-ID",{timeZone:TZ,day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"})+(TZL?" "+TZL:"")}catch(e){return""}};
const fmtS=n=>{n=+n;if(!n)return"";return n>=1048576?(n/1048576).toFixed(1)+" MB":Math.max(1,Math.round(n/1024))+" KB"};
const kind=f=>{if(f.mimeType==="application/vnd.google-apps.folder")return"Folder";const m=f.name.match(/\.([a-z0-9]{2,5})$/i);if(m)return m[1].toUpperCase();const t=f.mimeType;return/video/.test(t)?"Video":/document/.test(t)?"Dokumen":/presentation/.test(t)?"Slide":/spreadsheet/.test(t)?"Sheet":"Berkas"};
const box=$("#mats");
const emptyBox='<div class="empty"><b>Belum ada materi</b>Dosen belum mengunggah berkas untuk mata kuliah ini. Cek lagi nanti.</div>';
function embed(id){box.innerHTML=`<iframe class="drive" title="Daftar materi" loading="lazy" src="https://drive.google.com/embeddedfolderview?id=${id}#list"></iframe><a class="btn open" href="https://drive.google.com/drive/folders/${id}" target="_blank" rel="noopener">Buka di Google Drive</a>`}
async function loadDrive(id,key){
  box.innerHTML='<div class="load">Memuat materi...</div>';
  const u="https://www.googleapis.com/drive/v3/files?"+new URLSearchParams({q:`'${id}' in parents and trashed=false`,fields:"files(id,name,mimeType,modifiedTime,size)",orderBy:"modifiedTime desc",pageSize:"100",key});
  const r=await fetch(u);if(!r.ok)throw new Error(r.status);
  const files=(await r.json()).files||[];
  const st=$("#st");if(st)st.textContent=files.length?files.length+" berkas":"Kosong";
  if(!files.length){box.innerHTML=emptyBox;return}
  box.innerHTML='<ul class="flist">'+files.map(f=>{
    const native=/^application\/vnd\.google-apps\./.test(f.mimeType),view=`https://drive.google.com/${f.mimeType==="application/vnd.google-apps.folder"?"drive/folders/":"file/d/"}${f.id}${native&&f.mimeType!=="application/vnd.google-apps.folder"?"/view":"/view"}`;
    const dl=native?"":`<a href="https://drive.google.com/uc?export=download&id=${f.id}">Unduh</a>`;
    const vw=f.mimeType==="application/vnd.google-apps.folder"?`https://drive.google.com/drive/folders/${f.id}`:`https://drive.google.com/file/d/${f.id}/view`;
    return `<li class="fi"><span class="tp">${esc(kind(f))}</span><div class="tt"><b>${esc(f.name)}</b><small>${[fmtT(f.modifiedTime),fmtS(f.size)].filter(Boolean).join(" | ")}</small></div><div class="ac"><a href="${vw}" target="_blank" rel="noopener">Buka</a>${dl}</div></li>`}).join("")+"</ul>";
  if(window.Motion&&!R)Motion.animate($$(".fi",box),{opacity:[0,1],y:[10,0]},{duration:.35,delay:Motion.stagger(.04)});
}
if(box){
  const id=fid(FOLD[slug]),st=$("#st");
  if(!id){box.innerHTML=emptyBox;if(st)st.textContent="Kosong"}
  else if(CFG.apiKey){if(st)st.textContent="Memuat";loadDrive(id,CFG.apiKey).catch(()=>{embed(id);if(st)st.textContent="Terhubung"})}
  else{embed(id);if(st)st.textContent="Terhubung"}
}

/* Kontak */
const cg=$("#cgrid");
if(cg){
  const ic={instagram:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg>',
   tiktok:'<svg viewBox="0 0 24 24"><path d="M14 3v11.2a3.6 3.6 0 1 1-3.6-3.6"/><path d="M14 3c.3 2.4 1.9 4.1 4.5 4.3"/></svg>',
   email:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3.5 7.5l8.5 6 8.5-6"/></svg>'};
  const h=v=>String(v).replace(/^@/,"").trim(),C=[];
  if(KT.instagram)C.push(["instagram","Instagram","@"+h(KT.instagram),"https://instagram.com/"+h(KT.instagram)]);
  if(KT.tiktok)C.push(["tiktok","TikTok","@"+h(KT.tiktok),"https://www.tiktok.com/@"+h(KT.tiktok)]);
  if(KT.email)C.push(["email","Email",KT.email,"mailto:"+KT.email]);
  cg.innerHTML=C.map(c=>`<a class="cc" href="${esc(c[3])}"${c[0]==="email"?"":' target="_blank" rel="noopener"'}><span class="ic">${ic[c[0]]}</span><span class="tx"><small>${c[1]}</small><b>${esc(c[2])}</b></span><span class="go" aria-hidden="true">\u2197</span></a>`).join("");
}


/* Menu HP */
const mb=$(".menu"),nav=$("#nav");
if(mb){
  const set=o=>{mb.setAttribute("aria-expanded",o);nav.classList.toggle("open",o);mb.setAttribute("aria-label",o?"Tutup menu":"Buka menu");
    if(o&&window.Motion&&!R)Motion.animate($$("a",nav),{opacity:[0,1],y:[-8,0]},{duration:.25,delay:Motion.stagger(.04)})};
  mb.onclick=()=>set(mb.getAttribute("aria-expanded")!=="true");
  nav.addEventListener("click",e=>{if(e.target.closest("a"))set(false)});
  addEventListener("keydown",e=>{if(e.key==="Escape")set(false)});
}

/* Judul: pecah huruf per kata */
const t=$("#title"),lb=t.textContent.trim(),chars=[];t.textContent="";t.setAttribute("aria-label",lb);
lb.split(" ").forEach(w=>{const s=document.createElement("span");s.className="w";[...w].forEach(c=>{const e=document.createElement("span");e.className="ch";e.dataset.c=c;e.textContent=c;s.appendChild(e);chars.push(e)});t.appendChild(s)});

/* Animasi: GSAP */
const showAll=()=>{$$(".rv").forEach(e=>{e.style.opacity=1;e.style.transform="none"});$$("[data-n]").forEach(e=>e.textContent=e.dataset.n)};
if(window.gsap&&!R){
  gsap.from(chars,{opacity:0,y:40,duration:.8,ease:"power3.out",stagger:.03,delay:.1});
  gsap.fromTo(".hero .rv",{opacity:0,y:24},{opacity:1,y:0,duration:.7,stagger:.12,delay:.5,ease:"power3.out"});
  $$("[data-n]").forEach(el=>{const e=+el.dataset.n,o={v:0};gsap.to(o,{v:e,duration:1.4,delay:.8,ease:"power2.out",onUpdate:()=>el.textContent=Math.round(o.v)})});
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){gsap.to(x.target,{opacity:1,y:0,duration:.7,ease:"power3.out"});io.unobserve(x.target)}}),{rootMargin:"0px 0px -8% 0px"});
  $$("section .rv").forEach(e=>io.observe(e));
  setInterval(()=>{if(document.hidden)return;const c=chars[Math.random()*chars.length|0];c.classList.add("g");setTimeout(()=>c.classList.remove("g"),130)},1400);
}else showAll();

/* Lenis (smooth scroll, hanya desktop) + progress bar */
const hd=$("header"),bar=$(".progress");
function onScroll(){const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${h>0?y/h:0})`;hd.classList.toggle("scrolled",y>10)}
let tick=false;addEventListener("scroll",()=>{if(!tick){tick=true;requestAnimationFrame(()=>{onScroll();tick=false})}},{passive:true});onScroll();
if(window.Lenis&&!R&&!T){
  lenis=new Lenis({lerp:.12});(function r(x){lenis.raf(x);requestAnimationFrame(r)})(0);
  document.addEventListener("click",e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.getAttribute("href").length<2)return;const el=$(a.getAttribute("href"));if(el){e.preventDefault();lenis.scrollTo(el,{offset:-64})}});
}

/* Wireframe 3D (canvas ringan). Permukaan berbeda per mata kuliah via data-s */
(function(){
  const cv=$("#cv");if(!cv)return;const ctx=cv.getContext("2d"),S=+(document.body.dataset.s||0);
  const F=[(x,y)=>(x*x-y*y)*.9,(x,y)=>Math.sin(3*x)*Math.cos(3*y)*.5,(x,y)=>Math.sin(4*Math.hypot(x,y))*.45,(x,y)=>Math.exp(-3*(x*x+y*y))*1.1-.4+x*.2,(x,y)=>(Math.abs(x)+Math.abs(y)-1)*.7][S];
  const N=M?12:16,K=N+1,X=[],Y=[],Z=[];
  for(let i=0;i<K;i++)for(let j=0;j<K;j++){const x=i/N*2-1,y=j/N*2-1;X.push(x);Y.push(y);Z.push(F(x,y))}
  const px=new Float32Array(K*K),py=new Float32Array(K*K),pz=new Float32Array(K*K);
  let W,H;const size=()=>{const d=Math.min(devicePixelRatio||1,1.5);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0)};
  size();let rt;addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(size,150)});
  let a=0,vis=true,mx=0,tx=0,last=0;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);
  if(!T)addEventListener("pointermove",e=>tx=(e.clientX/innerWidth-.5)*.6,{passive:true});
  const ct=Math.cos(-1),st=Math.sin(-1),col=["rgba(200,165,255,.28)","rgba(200,165,255,.55)","rgba(225,200,255,.9)"];
  function frame(now){requestAnimationFrame(frame);if(!vis||document.hidden)return;const dt=now-last;if(dt<30)return;last=now;
    if(!R)a+=Math.min(dt,100)/1000*.3;mx+=(tx-mx)*.08;
    const c=Math.cos(a+mx),s=Math.sin(a+mx),sc=W*.3;
    for(let i=0;i<K*K;i++){const x=X[i]*c-Y[i]*s,y=X[i]*s+Y[i]*c,y2=y*ct-Z[i]*st,z2=y*st+Z[i]*ct,k=sc/(1+z2*.12);px[i]=W/2+x*k;py[i]=H/2+y2*k*.95;pz[i]=z2}
    const P=[new Path2D(),new Path2D(),new Path2D()];
    const seg=(p,q)=>{const d=(pz[p]+pz[q])/2,b=d<-.15?0:d<.3?1:2;P[b].moveTo(px[p],py[p]);P[b].lineTo(px[q],py[q])};
    for(let i=0;i<K;i++)for(let j=0;j<K;j++){const p=i*K+j;if(i<N)seg(p,p+K);if(j<N)seg(p,p+1)}
    ctx.clearRect(0,0,W,H);ctx.lineWidth=1.2;
    for(let b=0;b<3;b++){ctx.strokeStyle=col[b];ctx.stroke(P[b])}
  }
  requestAnimationFrame(frame);
})();
})();
