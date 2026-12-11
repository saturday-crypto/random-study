const WHATSAPP = "5493810000000"; // Cambiá por tu número: 549 + código de área + número
const DEFAULTS = [
 {id:1,nombre:"Esencial",categoria:"Web",precio:120000,ventas:6,destacado:false,items:["Página de 1 sección","Botón de WhatsApp y mapa","Diseño para celular","Entrega en 5 días"]},
 {id:2,nombre:"Negocio",categoria:"Web",precio:250000,ventas:9,destacado:true,items:["Hasta 5 secciones","Galería y reservas de turnos","Posicionamiento en Google local","Dominio .com.ar por 1 año","Panel de administración"]},
 {id:3,nombre:"Tienda",categoria:"Tienda",precio:450000,ventas:4,destacado:false,items:["Catálogo con carrito","Pedidos a WhatsApp","Pago con Mercado Pago","Panel de ventas y stock"]},
 {id:4,nombre:"Mantenimiento",categoria:"Mensual",precio:25000,ventas:11,destacado:false,items:["Cambios de textos y fotos","Hosting incluido","Soporte por WhatsApp"]}
];
function cargar(){try{const d=JSON.parse(localStorage.getItem("rs_planes"));if(Array.isArray(d)&&d.length)return d}catch(e){}return DEFAULTS}
const money=n=>"$"+Number(n).toLocaleString("es-AR");
const planes=cargar();
const box=document.getElementById("plans"), sel=document.getElementById("planSel");
planes.forEach(p=>{
  const el=document.createElement("article");
  el.className="plan"+(p.destacado?" star":"");
  const lis=(p.items||[]).map(i=>`<li>${i.replace(/</g,"&lt;")}</li>`).join("");
  el.innerHTML=`${p.destacado?'<span class="tag">El más elegido</span>':''}<h3>${p.nombre.replace(/</g,"&lt;")}</h3><div class="price">${money(p.precio)}</div><div class="per">${p.categoria==="Mensual"?"por mes":"pago único"}</div><ul>${lis}</ul><a class="btn" href="#contacto" data-plan="${p.nombre.replace(/"/g,"")}">Elegir ${p.nombre.replace(/</g,"&lt;")}</a>`;
  box.appendChild(el);
  sel.add(new Option(`${p.nombre} · ${money(p.precio)}`,p.nombre));
});
box.addEventListener("click",e=>{const a=e.target.closest("[data-plan]");if(a)sel.value=a.dataset.plan});
document.getElementById("f").addEventListener("submit",e=>{
  e.preventDefault();const d=new FormData(e.target);
  const t=`Hola, soy ${d.get("nombre")}. Tengo un negocio de ${d.get("rubro")} y me interesa el plan ${d.get("plan")}. ${d.get("msg")||""}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`,"_blank");
});

// Intro de bienvenida (se muestra una vez por sesión)
(function(){
  const intro=document.getElementById("intro"),b=document.body;
  const fin=()=>{b.classList.remove("intro-on");b.classList.add("ready");intro.classList.add("out");setTimeout(()=>intro.remove(),1000)};
  let visto=false;try{visto=sessionStorage.getItem("rs_intro")}catch(e){}
  if(visto||matchMedia("(prefers-reduced-motion: reduce)").matches){intro.remove();b.classList.remove("intro-on");b.classList.add("ready");return}
  try{sessionStorage.setItem("rs_intro","1")}catch(e){}
  const t=setTimeout(fin,2900);
  document.getElementById("skip").onclick=()=>{clearTimeout(t);fin()};
})();
