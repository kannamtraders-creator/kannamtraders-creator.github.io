const DB="https://kpvpybhhrzktcpbapelm.supabase.co/rest/v1/",KEY="sb_publishable_hU-2VW_suX8TMIZC_hemYQ_DKktV3AK";
const WA="918489321217",$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const T={en:{all:"All",search:"Search products",photos:n=>n+" photos",none:"No product matches that search. Send us the name or a photo on WhatsApp and we will check for you.",ask:"Ask price on WhatsApp",call:"Call 84893 21217",size:"Size",hint:"Tell us the quantity, size and your town. We reply with the price and delivery charge.",msg:(n,u)=>`Hello Kannam Traders, I am interested in: ${n}\n${u}\nPlease send me the price, sizes and colours.`,hello:"Hello Kannam Traders, I would like to order.",close:"Close",sample:"Sample image",note:"This picture is a sample. Ask us on WhatsApp for photos of the real designs."},
ta:{all:"அனைத்தும்",search:"பொருட்களைத் தேடுங்கள்",photos:n=>n+" படங்கள்",none:"இந்தத் தேடலுக்குப் பொருள் இல்லை. பெயர் அல்லது படத்தை வாட்ஸ்அப்பில் அனுப்புங்கள்.",ask:"வாட்ஸ்அப்பில் விலை கேளுங்கள்",call:"அழைக்க 84893 21217",size:"அளவு",hint:"எண்ணிக்கை, அளவு மற்றும் உங்கள் ஊரைச் சொல்லுங்கள். விலையும் டெலிவரி கட்டணமும் அனுப்புகிறோம்.",msg:(n,u)=>`வணக்கம் கண்ணம் டிரேடர்ஸ், எனக்கு இந்தப் பொருள் வேண்டும்: ${n}\n${u}\nவிலை, அளவு மற்றும் வண்ணங்களை அனுப்பவும்.`,hello:"வணக்கம் கண்ணம் டிரேடர்ஸ், ஆர்டர் செய்ய விரும்புகிறேன்.",close:"மூடு",sample:"மாதிரி படம்",note:"இது மாதிரி படம். உண்மையான டிசைன் படங்களை வாட்ஸ்அப்பில் கேளுங்கள்."}};
let data=JSON.parse($("#data").textContent),lang="en",cat="all",q="";
try{lang=localStorage.getItem("kt-lang")||"en"}catch{}
if(!T[lang])lang="en";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const nm=o=>(lang=="ta"&&o.name_ta)||o.name_en,ds=o=>(lang=="ta"&&o.desc_ta)||o.desc_en||"";
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const icon='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.200-1.400A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.200-1.200l-.3-.2-2.700.7.7-2.600-.2-.3A8 8 0 1 1 12 20Zm4.500-6c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.600 6.600 0 0 1-3.300-2.900c-.2-.4.2-.4.7-1.300a.5.5 0 0 0 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300A3 3 0 0 0 6.800 9.500c0 1.300 1 2.600 1.100 2.800a10 10 0 0 0 4 3.500c1.500.6 2 .7 2.800.5a2.400 2.400 0 0 0 1.600-1.100 2 2 0 0 0 .1-1.100c0-.1-.2-.1-.4-.2Z"/></svg>';
/* A photo is "site-photo-name|width/height" or a full https link. Add "|sample" at the end when it is not a photo of the real item. */
function pic(v){v=String(v);const x=/\|sample$/.test(v);v=v.replace(/\|sample$/,"");const[f,r]=v.split("|");if(/^https:\/\//.test(v))return{s:f,b:f,x,r:Math.min(2.2,Math.max(.5,+r||1))};const n=f.replace(/[^\w-]/g,"");return{s:`images/${n}-s.webp`,b:`images/${n}.webp`,x,r:Math.min(2.2,Math.max(.5,+r||1))}}
function draw(){
 const t=T[lang];document.documentElement.lang=lang;
 $$("[data-ta]").forEach(e=>{e.dataset.en??=e.innerHTML;e.innerHTML=lang=="ta"?e.dataset.ta:e.dataset.en});
 $(".lang").textContent=lang=="ta"?"English":"தமிழ்";$(".lang").lang=lang=="ta"?"en":"ta";
 $(".search").placeholder=t.search;$(".search").setAttribute("aria-label",t.search);
 $$("[data-wa]").forEach(a=>a.href=wa(t.hello));
 $$(".fold").forEach(a=>{const c=data.categories.find(c=>c.id==a.dataset.cat);if(c)$(".tag",a).textContent=nm(c)});
 const used=data.categories.filter(c=>data.products.some(p=>p.category_id==c.id));
 $(".cats").innerHTML=[{id:"all",name_en:t.all,name_ta:t.all},...used].map(c=>`<button type="button" data-cat="${esc(c.id)}" aria-pressed="${c.id==cat}">${esc(nm(c))}</button>`).join("");
 const w=q.toLowerCase().split(/\s+/).filter(Boolean);
 const hit=p=>{const c=used.find(c=>c.id==p.category_id)||{};const s=[p.name_en,p.name_ta,p.desc_en,p.desc_ta,p.size,c.name_en,c.name_ta].join(" ").toLowerCase();return w.every(x=>s.includes(x))};
 let h="";
 for(const c of used){if(cat!="all"&&cat!=c.id)continue;const ps=data.products.filter(p=>p.category_id==c.id&&hit(p));if(!ps.length)continue;
  h+=`<div class="group" id="${esc(c.id)}"><h2>${esc(nm(c))}</h2><div class="shelf">`+ps.map(p=>{const i=pic(p.images[0]||"");return`<button type="button" class="item" data-id="${esc(p.id)}" style="--r:${i.r}"><span class="pic"><img src="${esc(i.s)}" alt="${esc(nm(p))}" loading="lazy">${p.images.length>1?`<span class="more">${t.photos(p.images.length)}</span>`:""}${i.x?`<span class="more smp">${t.sample}</span>`:""}</span><span class="name">${esc(nm(p))}</span><span class="sub">${esc(p.size||ds(p))}</span></button>`}).join("")+"</div></div>"}
 $("#list").innerHTML=h||`<div class="none"><p>${t.none}</p><p style="margin-top:18px"><a class="btn wa" href="${wa(t.hello)}">${icon}WhatsApp</a></p></div>`;
}
const dlg=$("dialog");
function open(id){const p=data.products.find(p=>p.id==id);if(!p)return;const t=T[lang],im=p.images.map(pic),u=location.origin+location.pathname+"#"+p.id;
 dlg.innerHTML=`<button class="x" type="button" aria-label="${t.close}">&times;</button><div class="view"><div class="shots"><div class="big"><img src="${esc(im[0]?.b)}" alt="${esc(nm(p))}"></div>${im.length>1?`<div class="thumbs">${im.map((i,k)=>`<button type="button" data-b="${esc(i.b)}" aria-pressed="${!k}" aria-label="${k+1}"><img src="${esc(i.s)}" alt=""></button>`).join("")}</div>`:""}</div><div class="info"><h2>${esc(nm(p))}</h2><p>${esc(ds(p))}</p>${im.some(i=>i.x)?`<p class="hint">${t.note}</p>`:""}${p.size?`<p><b>${t.size}:</b> ${esc(p.size)}</p>`:""}<a class="btn wa" target="_blank" rel="noopener" href="${esc(wa(t.msg(nm(p),u)))}">${icon}${t.ask}</a><a class="btn line" href="tel:+918489321217">${t.call}</a><p class="hint">${t.hint}</p></div></div>`;
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;history.replaceState(null,"","#"+p.id)}
dlg.addEventListener("click",e=>{if(e.target==dlg||e.target.closest(".x"))dlg.close();const b=e.target.closest("[data-b]");if(b){$(".big img",dlg).src=b.dataset.b;$$("[data-b]",dlg).forEach(x=>x.setAttribute("aria-pressed",x==b))}});
dlg.addEventListener("close",()=>history.replaceState(null,"",location.pathname));
function pick(c){cat=c;q="";$(".search").value="";draw();const y=$("#products").getBoundingClientRect().top+scrollY-$("header").offsetHeight+1;scrollTo({top:y})}
document.addEventListener("click",e=>{const i=e.target.closest(".item");if(i)return open(i.dataset.id);const c=e.target.closest("[data-cat]");if(c){e.preventDefault();pick(c.dataset.cat)}});
$(".search").addEventListener("input",e=>{q=e.target.value;cat="all";draw()});
$(".lang").addEventListener("click",()=>{lang=lang=="ta"?"en":"ta";try{localStorage.setItem("kt-lang",lang)}catch{}draw()});
$$("[data-ic]").forEach(e=>e.insertAdjacentHTML("afterbegin",icon));
draw();if(location.hash.length>1)open(decodeURIComponent(location.hash.slice(1)));
/* Latest products from the database. If it cannot be reached, the built-in list above stays. */
(async()=>{try{const g=async p=>{const r=await fetch(DB+p,{headers:{apikey:KEY}});if(!r.ok)throw 0;return r.json()};
 const[c,p]=await Promise.all([g("categories?select=id,name_en,name_ta,sort&order=sort"),g("products?select=id,category_id,name_en,name_ta,desc_en,desc_ta,size,images,sort&order=sort")]);
 if(c.length&&p.length&&JSON.stringify(p.map(x=>[x.id,x.name_en,x.name_ta,x.desc_en,x.desc_ta,x.size,x.images,x.category_id]))+JSON.stringify(c.map(x=>[x.id,x.name_en,x.name_ta]))!=JSON.stringify(data.products.map(x=>[x.id,x.name_en,x.name_ta,x.desc_en,x.desc_ta,x.size,x.images,x.category_id]))+JSON.stringify(data.categories.map(x=>[x.id,x.name_en,x.name_ta]))){data={categories:c,products:p};draw();if(!dlg.open&&location.hash.length>1)open(decodeURIComponent(location.hash.slice(1)))}}catch{}})();
addEventListener("hashchange",()=>open(decodeURIComponent(location.hash.slice(1))));
