const PASOS = SECCIONES.flatMap((s, i) => s.pasos.map(p => ({ ...p, s: i })));
const $ = q => document.querySelector(q);
// Quien abre el enlace con #clave=... es el presentador: sus botones mueven todas las pantallas.
const enlace = location.hash.match(/^#clave=(\w+)/);
if (enlace) localStorage.setItem("clave", enlace[1]);
const CLAVE = localStorage.getItem("clave");
// La web de GitHub escucha al servidor del HP; si se abre desde un servidor propio, usa ese.
const SERVIDOR = location.hostname.endsWith("github.io") ? "https://nova-hp.tail8fa919.ts.net:8443" : "";
let actual = Math.min(Math.max(parseInt(location.hash.slice(1)) || 0, 0), PASOS.length - 1);
let panelAbierto = null;

// estrellas fijas para la noche
$(".estrellas").innerHTML = Array.from({ length: 70 }, (_, i) =>
  `<circle cx="${(i * 233) % 1600}" cy="${(i * 97) % 420}" r="${1 + (i % 3)}" style="animation-delay:${(i % 9) / 4}s"/>`).join("");

SECCIONES.forEach((s, i) => {
  const b = document.createElement("button");
  b.textContent = s.nombre;
  b.onclick = () => ir(PASOS.findIndex(p => p.s === i));
  $("#secciones").append(b);
});

function pintar() {
  const p = PASOS[actual], s = SECCIONES[p.s];
  document.body.dataset.cielo = s.cielo;
  document.body.classList.toggle("hay-dibujo", !!p.dibujo);
  $("#dibujo").innerHTML = p.dibujo ? DIBUJOS[p.dibujo] : "";

  const visibles = new Set(PASOS.slice(0, actual + 1).flatMap(x => x.capas || []));
  document.querySelectorAll("[data-capa]").forEach(g => g.classList.toggle("visible", visibles.has(g.dataset.capa)));
  document.querySelectorAll("#secciones button").forEach((b, i) => b.classList.toggle("activo", i === p.s));

  let etiqueta = p.etiqueta || s.nombre, titulo = p.titulo;
  if (p.tipo === "portada") etiqueta = `${p.etiqueta || s.nombre} · ${s.persona}`;
  if (p.tipo === "cita") etiqueta = "Base bíblica";
  if (p.tipo === "reflexion") { etiqueta = "Para reflexionar"; titulo = s.reflexion; }
  if (p.tipo === "cierre") etiqueta = "Frase de cierre";

  let html = `<p class="etiqueta">${etiqueta}</p>`;
  if (p.tipo === "cita") html += `<h1 class="ref">${p.ref}</h1><p class="sub">${titulo}</p>`;
  else html += `<h1 class="${titulo.length > 70 ? "largo" : ""}">${titulo}</h1>`;
  if (p.sub && p.tipo !== "cita") html += `<p class="sub">${p.sub}</p>`;
  const tachar = actual === 2; // lo que "creemos" se tacha después de mostrarlo
  if (p.fichas) html += `<ul class="fichas ${tachar ? "tachadas" : ""}">${p.fichas.map(([icono, texto], i) =>
    `<li style="--entra:${.4 + i * .7}s; --tacha:${6.5 + i * .35}s"><svg viewBox="0 0 100 100">${ICONOS[icono]}</svg><span>${texto}</span></li>`).join("")}</ul>`;
  document.body.classList.toggle("hay-fichas", !!p.fichas);
  $("#texto").innerHTML = html;

  $("#cuenta").textContent = `${actual + 1} / ${PASOS.length}`;
  history.replaceState(null, "", "#" + actual);
}

function mostrar(n) {
  if (n < 0 || n >= PASOS.length || n === actual) return;
  actual = n;
  cerrarPanel();
  pintar();
}
function ir(n) {
  if (n < 0 || n >= PASOS.length) return;
  mostrar(n);
  if (CLAVE) fetch(`${SERVIDOR}/mando/ir/${n}`, { method: "POST", body: CLAVE }).catch(() => {});
}

function abrirPanel(cual) {
  if (panelAbierto === cual) return cerrarPanel();
  panelAbierto = cual;
  const i = PASOS[actual].s, s = SECCIONES[i];
  const caja = $("#panel div");
  if (cual === "explicar") {
    $("#panel h3").textContent = `${s.nombre} · ${s.persona}`;
    caja.innerHTML = s.explicar.map(x => `<p>${x}</p>`).join("");
  } else if (cual === "reflexion") {
    $("#panel h3").textContent = "Reflexión";
    caja.innerHTML = `<p><em>${s.reflexion}</em></p>`;
  } else {
    $("#panel h3").textContent = "Citas de esta parte";
    caja.innerHTML = "<ul>" + PASOS.map((p, n) => p.s === i && p.tipo === "cita"
      ? `<li><button data-ir="${n}"><b>${p.ref}</b><br>${p.titulo}</button></li>` : "").join("") + "</ul>";
    caja.querySelectorAll("[data-ir]").forEach(b => b.onclick = () => ir(+b.dataset.ir));
  }
  const panel = $("#panel");
  panel.hidden = false;
  marcar();
}
function cerrarPanel() { panelAbierto = null; $("#panel").hidden = true; marcar(); }
function marcar() {
  document.querySelectorAll("[data-panel]").forEach(b => b.classList.toggle("activo", b.dataset.panel === panelAbierto));
}

$("#adelante").onclick = () => ir(actual + 1);
$("#atras").onclick = () => ir(actual - 1);
$("#cerrar").onclick = cerrarPanel;
$("#completa").onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
document.querySelectorAll("[data-panel]").forEach(b => b.onclick = () => abrirPanel(b.dataset.panel));

addEventListener("keydown", e => {
  if (["ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); ir(actual + 1); }
  else if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); ir(actual - 1); }
  else if (e.key === "Escape") cerrarPanel();
  else if (e.key === "e") abrirPanel("explicar");
  else if (e.key === "c") abrirPanel("citas");
  else if (e.key === "r") abrirPanel("reflexion");
});
// quita el foco para que la barra espaciadora no repita el último botón
addEventListener("click", () => document.activeElement?.blur());

// los botones se atenúan si no se mueve el ratón
let reloj;
function despertar() {
  document.body.classList.remove("quieto");
  clearTimeout(reloj);
  reloj = setTimeout(() => document.body.classList.add("quieto"), 4000);
}
addEventListener("mousemove", despertar);
addEventListener("touchstart", despertar);

// Órdenes del servidor: todas las pantallas abiertas se mueven a la vez
if (location.protocol.startsWith("http")) {
  new EventSource(`${SERVIDOR}/eventos`).onmessage = e => mostrar(Number(e.data));
}

pintar();
despertar();
