/* Used by every customer page: phone menu and the Google rating */
(()=>{const m=document.querySelector(".menu"),n=document.querySelector("#nav");
const set=o=>{m.setAttribute("aria-expanded",o);n.classList.toggle("open",o)};
m.addEventListener("click",()=>set(m.getAttribute("aria-expanded")!="true"));
document.addEventListener("click",e=>{if(!e.target.closest(".menu")&&(e.target.closest("#nav a")||!e.target.closest("#nav")))set(false)});
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&n.classList.contains("open")){set(false);m.focus()}});
/* The rating is kept in the database, so it can be updated from the owner page */
fetch("https://kpvpybhhrzktcpbapelm.supabase.co/rest/v1/shop_info?select=google_rating,google_reviews",{headers:{apikey:"sb_publishable_hU-2VW_suX8TMIZC_hemYQ_DKktV3AK"}}).then(r=>r.ok?r.json():[]).then(([d])=>{if(!d)return;
document.querySelectorAll("[data-rv]").forEach(e=>e.textContent=e.dataset.rv=="google_rating"?Number(d.google_rating).toFixed(1):d.google_reviews);
document.querySelectorAll("[data-rv-w]").forEach(e=>e.style.width=d.google_rating*20+"%")}).catch(()=>{})})();
