const DB="https://kpvpybhhrzktcpbapelm.supabase.co/rest/v1/",KEY="sb_publishable_hU-2VW_suX8TMIZC_hemYQ_DKktV3AK";
const WA="918489321217",$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const T={en:{all:"All",search:"Search products",photos:n=>n+" photos",none:"No product matches that search. Send us the name or a photo on WhatsApp and we will check for you.",ask:"Ask price on WhatsApp",call:"Call 84893 21217",size:"Size",hint:"Tell us the quantity, size and your town or country. We reply with the price and delivery charge.",msg:(n,u)=>`Hello Kannam Traders, I am interested in: ${n}\n${u}\nPlease send me the price, sizes and colours.`,hello:"Hello Kannam Traders, I would like to order.",close:"Close",sample:"Sample image",ins:"In stock",out:"Out of stock",back:"Ask when it is back in stock",design:"Design",designs:"Designs",outhint:"This one is out of stock now. Ask us on WhatsApp and we will tell you when it is back, with the price.",msgb:(n,u)=>`Hello Kannam Traders, this is out of stock on your website: ${n}\n${u}\nWhen will it be back in stock? Please send me the price also.`,note:"This picture is a sample. Ask us on WhatsApp for photos of the real designs."},
ta:{all:"அனைத்தும்",search:"பொருட்களைத் தேடுங்கள்",photos:n=>n+" படங்கள்",none:"இந்தத் தேடலுக்குப் பொருள் இல்லை. பெயர் அல்லது படத்தை வாட்ஸ்அப்பில் அனுப்புங்கள்.",ask:"வாட்ஸ்அப்பில் விலை கேளுங்கள்",call:"அழைக்க 84893 21217",size:"அளவு",hint:"எண்ணிக்கை, அளவு மற்றும் உங்கள் ஊர் அல்லது நாட்டைச் சொல்லுங்கள். விலையும் டெலிவரி கட்டணமும் அனுப்புகிறோம்.",msg:(n,u)=>`வணக்கம் கண்ணம் டிரேடர்ஸ், எனக்கு இந்தப் பொருள் வேண்டும்: ${n}\n${u}\nவிலை, அளவு மற்றும் வண்ணங்களை அனுப்பவும்.`,hello:"வணக்கம் கண்ணம் டிரேடர்ஸ், ஆர்டர் செய்ய விரும்புகிறேன்.",close:"மூடு",sample:"மாதிரி படம்",ins:"ஸ்டாக் உள்ளது",out:"ஸ்டாக் இல்லை",back:"மீண்டும் எப்போது வரும் என்று கேளுங்கள்",design:"டிசைன்",designs:"டிசைன்கள்",outhint:"இது இப்போது ஸ்டாக்கில் இல்லை. வாட்ஸ்அப்பில் கேளுங்கள், மீண்டும் வரும் நாளையும் விலையையும் சொல்கிறோம்.",msgb:(n,u)=>`வணக்கம் கண்ணம் டிரேடர்ஸ், இந்தப் பொருள் ஸ்டாக்கில் இல்லை: ${n}\n${u}\nமீண்டும் எப்போது வரும்? விலையையும் அனுப்பவும்.`,note:"இது மாதிரி படம். உண்மையான டிசைன் படங்களை வாட்ஸ்அப்பில் கேளுங்கள்."}};
let data=JSON.parse($("#data").textContent),lang="en",cat="all",q="",only=false;
try{lang=localStorage.getItem("kt-lang")||"en"}catch{}
if(!T[lang])lang="en";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const nm=o=>(lang=="ta"&&o.name_ta)||o.name_en,ds=o=>(lang=="ta"&&o.desc_ta)||o.desc_en||"";
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const icon='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.200-1.400A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.200-1.200l-.3-.2-2.700.7.7-2.600-.2-.3A8 8 0 1 1 12 20Zm4.500-6c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.600 6.600 0 0 1-3.300-2.900c-.2-.4.2-.4.7-1.300a.5.5 0 0 0 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300A3 3 0 0 0 6.800 9.500c0 1.300 1 2.600 1.100 2.800a10 10 0 0 0 4 3.500c1.500.6 2 .7 2.800.5a2.400 2.400 0 0 0 1.600-1.100 2 2 0 0 0 .1-1.100c0-.1-.2-.1-.4-.2Z"/></svg>';
/* A photo is "site-photo-name|width/height" or a full https link. Uploaded photos have a small copy ending in "-s". Add "|sample" at the end when it is not a photo of the real item. */
function pic(v){v=String(v);const x=/\|sample$/.test(v);v=v.replace(/\|sample$/,"");const[f,r]=v.split("|");if(/^https:\/\//.test(v))return{s:f.replace(/(\.(?:webp|jpg))$/,f.includes("/product-photos/")?"-s$1":"$1"),b:f,x,r:Math.min(2.2,Math.max(.5,+r||1))};const n=f.replace(/[^\w-]/g,"");return{s:`images/${n}-s.webp`,b:`images/${n}.webp`,x,r:Math.min(2.2,Math.max(.5,+r||1))}}
/* A design is in stock when both the product and the design are in stock */
const ok=(p,d)=>p.in_stock!==false&&(!d||d.in_stock!==false),has=p=>p.in_stock!==false&&(!p.designs.length||p.designs.some(d=>ok(p,d)));
const stock=(y,t)=>`<span class="stock${y?"":" no"}">${y?t.ins:t.out}</span>`;
function draw(){
 const t=T[lang];document.documentElement.lang=lang;
 $$("[data-ta]").forEach(e=>{e.dataset.en??=e.innerHTML;e.innerHTML=lang=="ta"?e.dataset.ta:e.dataset.en});
 $(".lang").textContent=lang=="ta"?"English":"தமிழ்";$(".lang").lang=lang=="ta"?"en":"ta";
 $(".search").placeholder=t.search;$(".search").setAttribute("aria-label",t.search);
 $$("[data-wa]").forEach(a=>a.href=wa(t.hello));
 $$(".tile").forEach(a=>{const c=data.categories.find(c=>c.id==a.dataset.cat);if(c)$("span",a).textContent=nm(c)});
 $$("[data-room]").forEach(b=>{const p=data.products.find(p=>p.id==b.dataset.pid);b.hidden=!p;if(p){b.setAttribute("aria-label",nm(p));if(b.getAttribute("aria-pressed")=="true"){$(".now").textContent=nm(p);$(".now").dataset.id=p.id}}});
 const used=data.categories.filter(c=>data.products.some(p=>p.category_id==c.id));
 $(".cats").innerHTML=[{id:"all",name_en:t.all,name_ta:t.all},...used].map(c=>`<button type="button" data-cat="${esc(c.id)}" aria-pressed="${c.id==cat}">${esc(nm(c))}</button>`).join("");
 const w=q.toLowerCase().split(/\s+/).filter(Boolean);
 const hit=p=>{const c=used.find(c=>c.id==p.category_id)||{};const s=[p.name_en,p.name_ta,p.desc_en,p.desc_ta,p.size,c.name_en,c.name_ta,...p.designs.flatMap(d=>[d.name_en,d.name_ta,d.size])].join(" ").toLowerCase();return w.every(x=>s.includes(x))};
 let h="";
 for(const c of used){if(cat!="all"&&cat!=c.id)continue;const ps=data.products.filter(p=>p.category_id==c.id&&hit(p)&&(!only||has(p)));if(!ps.length)continue;
  h+=`<div class="group" id="${esc(c.id)}"><h2>${esc(nm(c))}</h2><div class="shelf">`+ps.map(p=>{const y=has(p),i=pic((p.designs.find(d=>ok(p,d))||p.designs[0]||{}).image||"");return`<button type="button" class="item${y?"":" gone"}" data-id="${esc(p.id)}" style="--r:${i.r}"><span class="pic"><img src="${esc(i.s)}" alt="${esc(nm(p))}" loading="lazy">${p.designs.length>1?`<span class="more">${t.photos(p.designs.length)}</span>`:""}${i.x?`<span class="more smp">${t.sample}</span>`:""}</span><span class="name">${esc(nm(p))}</span><span class="sub">${esc(p.size||ds(p))}</span>${stock(y,t)}</button>`}).join("")+"</div></div>"}
 $("#list").innerHTML=h||`<div class="none"><p>${t.none}</p><p style="margin-top:18px"><a class="btn wa" href="${wa(t.hello)}">${icon}WhatsApp</a></p></div>`;
}
const dlg=$("dialog");
let cur,sel=0;
function open(id){const p=data.products.find(p=>p.id==id);if(!p)return;cur=p;sel=Math.max(0,p.designs.findIndex(d=>ok(p,d)));
 const t=T[lang],im=p.designs.map(d=>pic(d.image));
 dlg.innerHTML=`<button class="x" type="button" aria-label="${t.close}">&times;</button><div class="view"><div class="shots"><div class="big"><img alt="${esc(nm(p))}"></div>${im.length>1?`<div class="thumbs" role="group" aria-label="${t.designs}">${p.designs.map((d,k)=>`<button type="button" data-k="${k}" class="${ok(p,d)?"":"gone"}"><img src="${esc(im[k].s)}" alt=""><span>${esc(nm(d)||t.design+" "+(k+1))}</span>${ok(p,d)?"":`<small>${t.out}</small>`}</button>`).join("")}</div>`:""}</div><div class="info"></div></div>`;
 show();if(!dlg.open)dlg.showModal();dlg.scrollTop=0;history.replaceState(null,"","#"+p.id)}
function show(){const p=cur,t=T[lang],d=p.designs[sel],y=ok(p,d),i=pic(d?.image||""),z=d?.size||p.size,many=p.designs.length>1;
 const dn=d?(nm(d)||(many?t.design+" "+(sel+1):"")):"",full=[nm(p),dn,z].filter(Boolean).join(", "),u=location.origin+location.pathname+"#"+p.id;
 $(".big img",dlg).src=i.b;$$("[data-k]",dlg).forEach((b,k)=>b.setAttribute("aria-pressed",k==sel));
 $(".info",dlg).innerHTML=`<h2>${esc(nm(p))}</h2><p>${stock(y,t)}</p>${dn?`<p><b>${t.design}:</b> ${esc(dn)}</p>`:""}${z?`<p><b>${t.size}:</b> ${esc(z)}</p>`:""}<p>${esc(ds(p))}</p>${i.x?`<p class="hint">${t.note}</p>`:""}<a class="btn wa" target="_blank" rel="noopener" href="${esc(wa((y?t.msg:t.msgb)(full,u)))}">${icon}${y?t.ask:t.back}</a><a class="btn line" href="tel:+918489321217">${t.call}</a><p class="hint">${y?t.hint:t.outhint}</p>`}
dlg.addEventListener("click",e=>{if(e.target==dlg||e.target.closest(".x"))dlg.close();const b=e.target.closest("[data-k]");if(b){sel=+b.dataset.k;show()}});
dlg.addEventListener("close",()=>history.replaceState(null,"",location.pathname));
function pick(c){cat=c;q="";$(".search").value="";draw();const b=$(".cats [aria-pressed=true]"),r=$(".cats");r.scrollLeft=b.offsetLeft-r.offsetLeft-r.clientWidth/2+b.offsetWidth/2;const y=$("#products").getBoundingClientRect().top+scrollY-$("header").offsetHeight+1;scrollTo({top:y})}
document.addEventListener("click",e=>{const i=e.target.closest(".item");if(i)return open(i.dataset.id);const c=e.target.closest("[data-cat]");if(c){e.preventDefault();pick(c.dataset.cat)}});
/* Bedroom picture at the top: tap a cloth to change the bedspread */
const roomPic=n=>{const p=document.createElement("picture");p.innerHTML=`<source media="(max-width:820px)" srcset="images/hero-${n}-m.webp"><img src="images/hero-${n}.webp" alt="">`;return p};
let roomAsk=0;
$(".swatches").addEventListener("click",async e=>{const b=e.target.closest("[data-room]");if(!b)return;$$("[data-room]").forEach(x=>x.setAttribute("aria-pressed",x==b));draw();
 const k=++roomAsk,p=roomPic(b.dataset.room);try{await $("img",p).decode()}catch{return}if(k!=roomAsk)return;const r=$(".room");p.className="in";r.append(p);setTimeout(()=>{while(r.firstElementChild!=p&&p.isConnected)r.firstElementChild.remove()},700)});
$(".search").addEventListener("input",e=>{q=e.target.value;cat="all";draw()});
$("#only").addEventListener("change",e=>{only=e.target.checked;draw()});
$(".lang").addEventListener("click",()=>{lang=lang=="ta"?"en":"ta";try{localStorage.setItem("kt-lang",lang)}catch{}draw()});
$$("[data-ic]").forEach(e=>e.insertAdjacentHTML("afterbegin",icon));
draw();if(location.hash.length>1)open(decodeURIComponent(location.hash.slice(1)));
/* Latest products from the database. If it cannot be reached, the built-in list above stays. */
(async()=>{try{const g=async p=>{const r=await fetch(DB+p,{headers:{apikey:KEY}});if(!r.ok)throw 0;return r.json()};
 const[c,p]=await Promise.all([g("categories?select=id,name_en,name_ta,sort&order=sort"),g("products?select=id,category_id,name_en,name_ta,desc_en,desc_ta,size,in_stock,sort,designs(name_en,name_ta,size,image,in_stock,sort)&order=sort&designs.order=sort,created_at")]);
 const key=x=>JSON.stringify([x.categories.map(c=>[c.id,c.name_en,c.name_ta]),x.products.map(p=>[p.id,p.category_id,p.name_en,p.name_ta,p.desc_en,p.desc_ta,p.size,p.in_stock,p.designs.map(d=>[d.name_en,d.name_ta,d.size,d.image,d.in_stock])])]);
 if(c.length&&p.length&&key({categories:c,products:p})!=key(data)){data={categories:c,products:p};draw();if(!dlg.open&&location.hash.length>1)open(decodeURIComponent(location.hash.slice(1)))}}catch{}})();
addEventListener("hashchange",()=>open(decodeURIComponent(location.hash.slice(1))));
