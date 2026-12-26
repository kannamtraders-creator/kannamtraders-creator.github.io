/* Owner page. The database itself only lets the owner's sign-in change anything. */
const URL0="https://kpvpybhhrzktcpbapelm.supabase.co",KEY="sb_publishable_hU-2VW_suX8TMIZC_hemYQ_DKktV3AK",BUCKET="product-photos";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const dlg=$("#d");let ses=null,cats=[],prods=[],openCats=new Set(),q="";
try{ses=JSON.parse(localStorage.getItem("kt-owner"))}catch{}
function keep(s){ses=s&&{a:s.access_token,r:s.refresh_token,t:Date.now()+s.expires_in*1000};try{ses?localStorage.setItem("kt-owner",JSON.stringify(ses)):localStorage.removeItem("kt-owner")}catch{}}
function toast(t,bad){const e=$("#toast");e.textContent=t;e.className="on"+(bad?" bad":"");clearTimeout(toast.t);toast.t=setTimeout(()=>e.className="",bad?6000:2500)}

async function auth(kind,body){
 const r=await fetch(`${URL0}/auth/v1/token?grant_type=${kind}`,{method:"POST",headers:{apikey:KEY,"Content-Type":"application/json"},body:JSON.stringify(body)});
 const j=await r.json().catch(()=>({}));if(!r.ok){const e=Error(j.msg||j.error_description||"Sign in failed");e.status=r.status;throw e}keep(j)}
let renewing;
async function token(){
 if(!ses)throw Error("Please sign in again.");
 if(Date.now()>ses.t-60000){renewing??=auth("refresh_token",{refresh_token:ses.r}).finally(()=>renewing=null);
  try{await renewing}catch(e){if(e.status>=400&&e.status<500){keep(null);gate();throw Error("Please sign in again.")}throw e}}
 return ses.a}
async function api(path,method="GET",body,extra={}){
 const h={apikey:KEY,Authorization:"Bearer "+await token(),...extra};if(body&&!(body instanceof Blob))h["Content-Type"]="application/json";
 const r=await fetch(URL0+path,{method,headers:h,body:body?(body instanceof Blob?body:JSON.stringify(body)):undefined});
 const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch{}
 if(!r.ok)throw Error(j?.message||"The change was not saved. Check your internet and try again.");
 return j}
const back={Prefer:"return=representation"};
/* Row rules hide refused changes, so an empty answer means nothing was saved */
async function write(path,method,body){const j=await api("/rest/v1/"+path,method,body,back);if(!j?.length)throw Error("Not saved. This sign-in is not allowed to change products.");return j}

async function load(){
 [cats,prods]=await Promise.all([api("/rest/v1/categories?select=*&order=sort"),api("/rest/v1/products?select=id,category_id,name_en,name_ta,desc_en,desc_ta,size,in_stock,is_active,sort,designs(*)&order=sort&designs.order=sort,created_at")]);draw()}
const small=v=>{const[f]=String(v||"").split("|");return /^https:/.test(f)?f.replace(/(\.(?:webp|jpg))$/,f.includes("/"+BUCKET+"/")?"-s$1":"$1"):f?`images/${f.replace(/[^\w-]/g,"")}-s.webp`:"images/icon.png"};
const sw=(on,data)=>`<button type="button" class="sw" ${data} aria-pressed="${on}">${on?"In stock":"Out of stock"}</button>`;
function draw(){
 const w=q.toLowerCase();
 $("#cats").innerHTML=cats.map((c,i)=>{const all=prods.filter(p=>p.category_id==c.id),ps=all.filter(p=>!w||(p.name_en+" "+p.name_ta+" "+c.name_en).toLowerCase().includes(w));if(w&&!ps.length)return"";
  const no=all.filter(p=>!p.in_stock||p.designs.length&&p.designs.every(d=>!d.in_stock)).length;
  return`<details class="cat" data-c="${esc(c.id)}" ${w||openCats.has(c.id)?"open":""}><summary>${esc(c.name_en)}<small>${all.length} ${all.length==1?"variety":"varieties"}${no?`, ${no} out of stock`:""}</small></summary>
  <div class="acts"><button type="button" class="btn gold sm" data-do="newp">Add variety</button><button type="button" class="btn line sm" data-do="editc">Edit category</button></div>
  ${ps.map(p=>{const o=p.designs.filter(d=>!d.in_stock).length;return`<div class="row" data-p="${esc(p.id)}"><img src="${esc(small(p.designs[0]?.image))}" alt="" loading="lazy"><div><b>${esc(p.name_en)}</b><small>${p.designs.length} ${p.designs.length==1?"photo":"photos"}${p.in_stock&&o?`, ${o} out of stock`:""}${p.is_active?"":", hidden from website"}</small></div><div class="rb">${sw(p.in_stock,'data-do="stock"')}<label class="btn line sm addp"><span>Add photos</span><input type="file" accept="image/*" multiple data-add aria-label="Add photos to ${esc(p.name_en)}"></label></div><button type="button" class="quiet" data-do="editp">Edit</button></div>`}).join("")}</details>`}).join("")||`<p>No variety matches that search.</p>`}
$("#cats").addEventListener("toggle",e=>{const c=e.target.dataset.c;if(c&&!q)e.target.open?openCats.add(c):openCats.delete(c)},true);
$("#q").addEventListener("input",e=>{q=e.target.value.trim();draw()});
$("#addcat").onclick=()=>editCat();
$("#cats").addEventListener("click",async e=>{const b=e.target.closest("[data-do]");if(!b)return;const c=b.closest("[data-c]").dataset.c,p=prods.find(p=>p.id==b.closest("[data-p]")?.dataset.p);
 if(b.dataset.do=="newp")return editProd(null,c);if(b.dataset.do=="editc")return editCat(cats.find(x=>x.id==c));if(b.dataset.do=="editp")return editProd(p);
 b.disabled=true;try{await write("products?id=eq."+encodeURIComponent(p.id),"PATCH",{in_stock:!p.in_stock});p.in_stock=!p.in_stock;toast(p.name_en+(p.in_stock?" is in stock":" is out of stock"))}catch(x){toast(x.message,1)}draw()});

/* "Add photos" on a row: choose one or many, each is saved as a new design of that variety */
$("#cats").addEventListener("change",async e=>{const i=e.target;if(!("add"in i.dataset))return;const files=[...i.files],l=i.closest("label"),t=$("span",l),p=prods.find(p=>p.id==i.closest("[data-p]").dataset.p);if(!files.length)return;
 l.classList.add("busy");i.disabled=true;let n=0,bad=[],sort=Math.max(-1,...p.designs.map(d=>d.sort))+1;
 for(const f of files){t.textContent=`Saving ${n+bad.length+1} of ${files.length}`;let d;
  try{d=await shrink(f)}catch{bad.push(`"${f.name}" could not be opened. Use a JPG or PNG photo.`);continue}
  try{const image=await upload(d);await write("designs","POST",{product_id:p.id,image,sort:sort++});n++}catch(x){bad.push(x.message);break}}
 /* Real photos replace the drawn sample picture */
 if(n)for(const d of p.designs.filter(d=>/^art-.*\|sample$/.test(d.image)))try{await write("designs?id=eq."+d.id,"DELETE")}catch{}
 try{await load()}catch{}
 bad.length?toast((n?`${n} saved. `:"")+bad[0],1):toast(`${n} ${n==1?"photo":"photos"} added to ${p.name_en}`)});

function slug(n,used){const b=n.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,60)||"item";let s=b,i=2;while(used.includes(s))s=b+"-"+i++;return s}
const val=(f,n)=>f.elements[n].value.trim();
/* The first press on Delete asks, the second press deletes */
function sure(b,fn){b.onclick=async()=>{if(!b.dataset.sure){b.dataset.sure=1;b.dataset.t=b.textContent;b.textContent="Press again to delete";setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.textContent=b.dataset.t}},4000);return}b.disabled=true;try{await fn()}catch(x){b.disabled=false;$(".err",dlg).textContent=x.message}}}
async function run(f,fn){const b=$(".save",f),t=b.textContent;b.disabled=true;b.textContent="Saving";$(".err",f).textContent="";try{await fn();dlg.close();toast("Saved. The website shows it now.");await load()}catch(x){$(".err",f).textContent=x.message;b.disabled=false;b.textContent=t}}

function editCat(c){
 const has=c&&prods.some(p=>p.category_id==c.id),at=c?cats.indexOf(c):cats.length;
 dlg.innerHTML=`<form><h2>${c?"Edit category":"Add category"}</h2><label>Name in English<input name="en" required maxlength="80" value="${esc(c?.name_en)}" placeholder="Curtains"></label><label>Name in Tamil (optional)<input name="ta" maxlength="80" value="${esc(c?.name_ta)}"></label>
 <label>Place on the website<select name="at">${Array.from({length:cats.length+(c?0:1)},(_,i)=>`<option value="${i}" ${i==at?"selected":""}>${i+1}</option>`).join("")}</select></label><p class="err" role="alert"></p>
 <div class="end"><button class="btn gold save">Save category</button><button type="button" class="btn line" data-x>Cancel</button>${c&&!has?'<button type="button" class="quiet del">Delete category</button>':""}</div>${has?'<p class="note">To delete this category, first move or delete its varieties.</p>':""}</form>`;
 const f=$("form",dlg);
 f.onsubmit=e=>{e.preventDefault();run(f,async()=>{const row={name_en:val(f,"en"),name_ta:val(f,"ta")};if(!row.name_en)throw Error("Type the category name.");let id=c?.id;
  if(c)await write("categories?id=eq."+encodeURIComponent(id),"PATCH",row);else{id=slug(row.name_en,cats.map(c=>c.id));await write("categories","POST",{id,...row,sort:cats.length})}
  const o=cats.map(c=>c.id).filter(x=>x!=id);o.splice(+f.elements.at.value,0,id);openCats.add(id);
  await Promise.all(o.map((x,i)=>cats.find(c=>c.id==x)?.sort===i?0:write("categories?id=eq."+encodeURIComponent(x),"PATCH",{sort:i})))})};
 const d=$(".del",f);if(d)sure(d,async()=>{await write("categories?id=eq."+encodeURIComponent(c.id),"DELETE");dlg.close();toast("Category deleted");await load()});
 dlg.showModal()}

$("#rating").onclick=async()=>{let r;try{[r]=await api("/rest/v1/shop_info?select=*")}catch(x){return toast(x.message,1)}
 dlg.innerHTML=`<form><h2>Google rating</h2><p class="note">Google does not send this by itself. When your rating changes, type the new numbers from your Google page here.</p><div class="two"><label>Rating<input name="a" type="number" min="1" max="5" step="0.1" required value="${esc(r.google_rating)}"></label><label>Number of reviews<input name="b" type="number" min="0" step="1" required value="${esc(r.google_reviews)}"></label></div><p class="err" role="alert"></p><div class="end"><button class="btn gold save">Save rating</button><button type="button" class="btn line" data-x>Cancel</button></div></form>`;
 const f=$("form",dlg);f.onsubmit=e=>{e.preventDefault();run(f,()=>write("shop_info?id=eq.1","PATCH",{google_rating:+val(f,"a"),google_reviews:+val(f,"b")}))};dlg.showModal()};

let list=[];
function photoRows(){$("#phs").innerHTML=list.map((d,i)=>`<div class="ph" data-i="${i}"><img src="${esc(d.url||small(d.image))}" alt=""><div class="f"><label>Design or colour<input data-f="name_en" maxlength="80" value="${esc(d.name_en)}" placeholder="Maroon"></label><label>Name in Tamil (optional)<input data-f="name_ta" maxlength="80" value="${esc(d.name_ta)}"></label><label>Size, if different<input data-f="size" maxlength="60" value="${esc(d.size)}"></label><label class="tick"><input type="checkbox" data-s ${d.sample?"checked":""}>Sample image, not the real item</label><div class="b">${sw(d.in_stock,'data-st')}${i?'<button type="button" class="quiet" data-up>Show first</button>':""}<button type="button" class="quiet del" data-rm>Remove photo</button></div></div></div>`).join("")||'<p class="note">No photos yet.</p>'}
function editProd(p,cat){
 list=(p?.designs||[]).map(d=>({...d,sample:/\|sample$/.test(d.image)}));
 dlg.innerHTML=`<form><h2>${p?"Edit variety":"Add variety"}</h2><div class="two"><label>Name in English<input name="en" required maxlength="120" value="${esc(p?.name_en)}" placeholder="Jacquard bedsheets"></label><label>Name in Tamil (optional)<input name="ta" maxlength="120" value="${esc(p?.name_ta)}"></label>
 <label>Category<select name="cat">${cats.map(c=>`<option value="${esc(c.id)}" ${c.id==(p?.category_id||cat)?"selected":""}>${esc(c.name_en)}</option>`).join("")}</select></label><label>Size (optional)<input name="size" maxlength="60" value="${esc(p?.size)}" placeholder="6 x 6.5 ft"></label></div>
 <label>Description in English (optional)<textarea name="den" maxlength="400">${esc(p?.desc_en)}</textarea></label><label>Description in Tamil (optional)<textarea name="dta" maxlength="400">${esc(p?.desc_ta)}</textarea></label>
 <label class="tick"><input type="checkbox" name="stock" ${p&&!p.in_stock?"":"checked"}>In stock (untick when the whole variety is out of stock)</label><label class="tick"><input type="checkbox" name="live" ${p&&!p.is_active?"":"checked"}>Show on the website</label>
 <div><h3>Photos and designs</h3><p class="note">Add one photo for each design or colour. Each one has its own stock button.</p></div><div id="phs"></div><label class="pick">Add photos<input type="file" accept="image/*" multiple></label><p class="err" role="alert"></p>
 <div class="end"><button class="btn gold save">Save variety</button><button type="button" class="btn line" data-x>Cancel</button>${p?'<button type="button" class="quiet del">Delete variety</button>':""}</div></form>`;
 photoRows();const f=$("form",dlg);
 $(".pick input",f).onchange=async e=>{const files=[...e.target.files];e.target.value="";for(const x of files){try{list.push(await shrink(x))}catch{$(".err",f).textContent=`"${x.name}" could not be opened. Use a JPG or PNG photo.`}}photoRows()};
 $("#phs").oninput=e=>{const d=list[e.target.closest(".ph").dataset.i];if(e.target.dataset.f)d[e.target.dataset.f]=e.target.value;else if("s"in e.target.dataset)d.sample=e.target.checked};
 $("#phs").onclick=e=>{const b=e.target.closest("button");if(!b)return;const i=+b.closest(".ph").dataset.i,d=list[i];if("st"in b.dataset)d.in_stock=!d.in_stock;else if("rm"in b.dataset)list.splice(i,1);else{list.splice(i,1);list.unshift(d)}photoRows()};
 f.onsubmit=e=>{e.preventDefault();run(f,async()=>{
  const row={name_en:val(f,"en"),name_ta:val(f,"ta"),category_id:f.elements.cat.value,size:val(f,"size"),desc_en:val(f,"den"),desc_ta:val(f,"dta"),in_stock:f.elements.stock.checked,is_active:f.elements.live.checked};
  if(!row.name_en)throw Error("Type the name of the variety.");
  for(const d of list)if(d.big&&!d.image)d.image=await upload(d);
  if(p)await write("products?id=eq."+encodeURIComponent(p.id),"PATCH",row);
  else{const id=slug(row.name_en,prods.map(p=>p.id));await write("products","POST",{id,...row,sort:Math.max(-1,...prods.map(p=>p.sort))+1});p={id,designs:[]};prods.push({...row,...p,sort:0})}
  openCats.add(row.category_id);
  for(const[i,d]of list.entries()){const r={name_en:(d.name_en||"").trim(),name_ta:(d.name_ta||"").trim(),size:(d.size||"").trim(),in_stock:d.in_stock,sort:i,image:d.image.replace(/\|sample$/,"")+(d.sample?"|sample":"")};
   if(d.id)await write("designs?id=eq."+d.id,"PATCH",r);else d.id=(await write("designs","POST",{product_id:p.id,...r}))[0].id}
  const gone=p.designs.filter(d=>!list.some(x=>x.id==d.id));for(const d of gone)await write("designs?id=eq."+d.id,"DELETE");await drop(gone)})};
 const d=$(".end .del",f);if(d)sure(d,async()=>{await write("products?id=eq."+encodeURIComponent(p.id),"DELETE");await drop(p.designs);dlg.close();toast("Variety deleted");await load()});
 dlg.showModal();dlg.scrollTop=0}
dlg.addEventListener("click",e=>{if(e.target.closest("[data-x]"))dlg.close()});

/* Phone photos are made smaller before upload so the website stays fast */
async function shrink(file){
 const url=URL.createObjectURL(file),im=new Image();im.src=url;try{await im.decode()}finally{setTimeout(()=>URL.revokeObjectURL(url),1000)}
 const mk=async m=>{const k=Math.min(1,m/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement("canvas");c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);
  const b=t=>new Promise(r=>c.toBlob(r,t,.82));let o=await b("image/webp");if(o?.type!="image/webp")o=await b("image/jpeg");return o};
 const big=await mk(1200),sm=await mk(640);return{name_en:"",name_ta:"",size:"",in_stock:true,sample:false,big,sm,r:(im.naturalWidth/im.naturalHeight).toFixed(3),url:URL.createObjectURL(sm)}}
async function upload(d){
 const x=d.big.type=="image/webp"?"webp":"jpg",n=Date.now().toString(36)+Math.random().toString(36).slice(2,8);
 for(const[b,s]of[[d.big,""],[d.sm,"-s"]])await api(`/storage/v1/object/${BUCKET}/${n}${s}.${x}`,"POST",b,{"Content-Type":b.type,"Cache-Control":"max-age=31536000"});
 return`${URL0}/storage/v1/object/public/${BUCKET}/${n}.${x}|${d.r}`}
async function drop(ds){const names=ds.map(d=>d.image.split("|")[0]).filter(u=>u.startsWith(URL0)).map(u=>u.split("/").pop());if(names.length)try{await api("/storage/v1/object/"+BUCKET,"DELETE",{prefixes:names.flatMap(n=>[n,n.replace(/(\.\w+)$/,"-s$1")])})}catch{}}

/* A one-time link (#setup=...) opens the "Create your password" form */
const setupToken=()=>(location.hash.match(/^#setup=([\w-]+)$/)||[])[1];
$("#see").onchange=e=>$$("#setup [name^=p]").forEach(i=>i.type=e.target.checked?"text":"password");
$("#setup").onsubmit=async e=>{e.preventDefault();const f=e.target,b=$("button",f),p=f.elements.p1.value,er=$(".err",f);er.textContent="";
 if(p!==f.elements.p2.value){er.textContent="The two passwords are not the same.";return}
 b.disabled=true;try{const r=await fetch(URL0+"/functions/v1/owner-password",{method:"POST",headers:{apikey:KEY,"Content-Type":"application/json"},body:JSON.stringify({token:setupToken(),password:p})});
  const j=await r.json().catch(()=>({}));if(!r.ok)throw Error(j.message||"The password was not saved. Please try again.");
  history.replaceState(null,"",location.pathname);f.reset();toast("Password saved");
  try{await auth("password",{email:j.email,password:p})}catch{}await gate()}
 catch(x){er.textContent=x instanceof TypeError?"No connection. Check your internet and try again.":x.message}b.disabled=false};
addEventListener("hashchange",()=>gate());
async function gate(){const s=!!setupToken();$("#setup").hidden=!s;if(s){$("#login").hidden=$("#shop").hidden=$("#out").hidden=true;return}$("#login").hidden=!!ses;$("#shop").hidden=$("#out").hidden=!ses;if(ses)try{await load()}catch(x){toast(x.message,1)}else if(dlg.open)dlg.close()}
$("#login").onsubmit=async e=>{e.preventDefault();const f=e.target,b=$("button",f);b.disabled=true;$(".err",f).textContent="";
 try{await auth("password",{email:val(f,"email"),password:f.elements.password.value});f.elements.password.value="";
  if(!await api("/rest/v1/rpc/am_i_owner","POST",{})){keep(null);throw Error("This account cannot change products.")}await gate()}
 catch(x){$(".err",f).textContent=/invalid login/i.test(x.message)?"The email or password is not correct.":x.message}b.disabled=false};
$("#out").onclick=async()=>{try{await api("/auth/v1/logout?scope=local","POST")}catch{}keep(null);gate()};
gate();
