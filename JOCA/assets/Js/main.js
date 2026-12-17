const ICON=["<path d=\"M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12\"/>", "<circle cx=\"12\" cy=\"5\" r=\"2\"/><circle cx=\"5\" cy=\"19\" r=\"2\"/><circle cx=\"19\" cy=\"19\" r=\"2\"/><path d=\"M12 7v5M12 12l-6 5M12 12l6 5\"/>", "<rect x=\"3\" y=\"8\" width=\"14\" height=\"8\" rx=\"2\"/><path d=\"M17 11l4-2v6l-4-2\"/>", "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M10 9l5 3-5 3z\"/>", "<path d=\"M4 20V10M10 20V4M16 20v-8M2 20h20\"/>", "<circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "<path d=\"M4 14v-2a8 8 0 0116 0v2M4 14h3v5H4zM17 14h3v5h-3z\"/>", "<path d=\"M3 9l9-4 9 4-9 4zM7 11v5c3 2 7 2 10 0v-5\"/>", "<path d=\"M5 5h14v10H9l-4 4z\"/>"];
document.addEventListener("DOMContentLoaded",()=>{
const T=window.JOCA_TRANSLATIONS,N=window.JOCA_NEW,$=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
Object.keys(N).forEach(l=>Object.assign(T[l],N[l]));
const CFG={email:"jocatechnologie@gmail.com",phones:["+257 62 63 25 59","+257 76 27 87 51"],slots:true};
const EMAIL=CFG.email,WA=CFG.phones.map(p=>p.replace(/\D/g,""));
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
let lang="fr",ch=store.get("joca-cookies");
$$(".service-icon").forEach((e,i)=>e.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+ICON[i]+'</svg>');
const t=k=>T[lang][k]||T.fr[k]||"";
const mb=$(".menu-toggle"),nav=$(".nav");
function setMenu(o){nav.classList.toggle("open",o);mb.setAttribute("aria-expanded",String(o));mb.setAttribute("aria-label",t(o?"menu_close":"menu_open"));mb.firstElementChild.innerHTML=o?'<path d="M6 6l12 12M18 6L6 18"/>':'<path d="M4 7h16M4 12h16M4 17h16"/>'}
mb.onclick=()=>setMenu(!nav.classList.contains("open"));
$$(".nav a").forEach(a=>a.addEventListener("click",()=>setMenu(false)));
function setLang(l){lang=T[l]?l:"fr";document.documentElement.lang=lang;$$("[data-i18n]").forEach(e=>{const v=t(e.dataset.i18n);if(v)e.textContent=v});setMenu(nav.classList.contains("open"));store.set("joca-language",lang)}
const sel=$("#language-select");sel.value=T[store.get("joca-language")]?store.get("joca-language"):"fr";setLang(sel.value);sel.onchange=e=>setLang(e.target.value);
$("#year").textContent=new Date().getFullYear();
$$(".mail").forEach(a=>{a.textContent=EMAIL;a.href="mailto:"+EMAIL});
$$(".wa").forEach(a=>{const i=+a.dataset.n;a.textContent=CFG.phones[i];a.href="https://wa.me/"+WA[i]});
const f=$("#cf");
function send(via){if(!f.reportValidity())return;const d=new FormData(f),txt=d.get("nom")+"\n"+d.get("contact")+"\n\n"+d.get("msg"),a=document.createElement("a");
a.href=via==="wa"?"https://wa.me/"+WA[0]+"?text="+encodeURIComponent("JOCA\n"+txt):"mailto:"+EMAIL+"?subject="+encodeURIComponent("JOCA")+"&body="+encodeURIComponent(txt);
a.target="_blank";a.rel="noopener";document.body.append(a);a.click();a.remove();$("#cs").textContent=via==="wa"?t("f_status_wa"):t("f_status")+EMAIL+"."}
f.onsubmit=e=>{e.preventDefault();send("mail")};
$$("#cf [data-via]").forEach(b=>b.onclick=()=>send(b.dataset.via));
const bn=$("#bn");
function st(){$("#cstate").textContent=ch?"Votre choix actuel : "+(ch==="ok"?"accepté":"refusé")+".":"Vous n'avez pas encore fait de choix."}
function setC(v){store.set("joca-cookies",v);ch=v;bn.classList.remove("on");st()}
$("#c-ok").onclick=()=>setC("ok");$("#c-no").onclick=()=>setC("no");
$("#c-chg").onclick=()=>{bn.classList.add("on");$("#c-ok").focus()};
if(!ch)bn.classList.add("on");st();
const EXT=["jpg","jpeg","png","webp","JPG","JPEG","PNG","WEBP"];
$$(".slot").forEach(s=>{const img=s.querySelector("img"),src=img.getAttribute("src"),base=src.replace(/\.\w+$/,""),list=[src].concat(EXT.map(e=>base+"."+e).filter(u=>u!==src)),code=s.querySelector("code");let k=0;
if(code)code.textContent=src;
const fin=()=>{const bad=!img.naturalWidth;s.classList.toggle("empty",bad);s.hidden=bad&&!CFG.slots};
const next=()=>{if(k<list.length)img.src=list[k++];else fin()};
img.onload=fin;img.onerror=next;next()});
const LEG=["contact","confidentialite","conditions","cookies","remboursement"];let was=false;
function route(){const h=location.hash.slice(1),on=LEG.includes(h);document.body.classList.toggle("legal-view",on);$$(".legal").forEach(s=>s.classList.toggle("on",s.id===h));if(on)scrollTo(0,0);else if(was)(document.getElementById(h)||document.body).scrollIntoView();was=on}
addEventListener("hashchange",route);route();
});
