const $$=s=>[...document.querySelectorAll(s)],L=document.querySelector(".lang");let lang="en";
try{lang=localStorage.getItem("kt-lang")=="ta"?"ta":"en"}catch{}
const icon='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.200-1.400A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.200-1.200l-.3-.2-2.700.7.7-2.600-.2-.3A8 8 0 1 1 12 20Zm4.500-6c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.600 6.600 0 0 1-3.300-2.900c-.2-.4.2-.4.7-1.300a.5.5 0 0 0 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300A3 3 0 0 0 6.800 9.500c0 1.300 1 2.600 1.100 2.800a10 10 0 0 0 4 3.500c1.500.6 2 .7 2.800.5a2.400 2.400 0 0 0 1.600-1.100 2 2 0 0 0 .1-1.100c0-.1-.2-.1-.4-.2Z"/></svg>';
function draw(){const ta=lang=="ta";document.documentElement.lang=lang;
 $$("[data-ta]").forEach(e=>{e.dataset.en??=e.innerHTML;e.innerHTML=ta?e.dataset.ta:e.dataset.en});
 L.textContent=ta?"English":"தமிழ்";L.lang=ta?"en":"ta";
 $$("[data-wa]").forEach(a=>a.href="https://wa.me/918489321217?text="+encodeURIComponent(ta?"வணக்கம் கண்ணம் டிரேடர்ஸ், ஆர்டர் செய்ய விரும்புகிறேன்.":"Hello Kannam Traders, I would like to order."))}
$$("[data-ic]").forEach(e=>e.insertAdjacentHTML("afterbegin",icon));
L.addEventListener("click",()=>{lang=lang=="ta"?"en":"ta";try{localStorage.setItem("kt-lang",lang)}catch{}draw()});draw();
