// Web del cuadernillo de repaso: la teoría poco a poco y las soluciones
// explicadas de cada ejercicio. Los textos llegan en datos.js (CUADERNILLO),
// que publicar_alumnado.py saca de los mismos datos que el PDF del
// cuadernillo, escritos con un marcado de Typst restringido: texto, $fórmulas$,
// *negrita* y ~. Direcciones: # (índice), #tema, #tema/soluciones y
// #tema/soluciones/7 (el ejercicio 7).
"use strict";

// ------------------------------------------------------------ marcado → HTML
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Fórmula de Typst (lo que se usa en los datos) → HTML. Lanza un error con
// lo que no conoce, para que el test lo detecte.
const SIMBOLOS = { dot: "·", times: "×", "arrow.r": "→", "arrow.b": "↓", approx: "≈", thin: "\u2009" };
const BINARIOS = new Set(["+", "-", "=", "<", ">", "≤", "≥", ":", "·", "×", "→", "≈"]);
function formula(s) {
  const fichas = s.match(/\s+|\d+(?:,\d+)?|[a-zA-Z]+(?:\.[a-z]+)*|<=|>=|[^\s]/gu) || [];
  let i = 0;
  const ver = () => { while (i < fichas.length && /^\s+$/.test(fichas[i])) i++; return fichas[i]; };
  const toma = () => { ver(); return fichas[i++]; };
  // Una lista de piezas hasta `fin` (")" o ","). Cada pieza: { html, op?, grupo? }.
  function secuencia(fin) {
    const piezas = [];
    while (ver() !== undefined && !fin.includes(ver())) piezas.push(postfijo());
    return piezas;
  }
  function postfijo() {
    let p = primario();
    for (;;) {
      if (ver() === "^") { toma(); const e = primario(); p = { html: `${p.html}<sup>${e.grupo ?? e.html}</sup>` }; }
      else if (ver() === "/") { toma(); const d = postfijo(); p = { html: F(p.grupo ?? p.html, d.grupo ?? d.html) }; }
      else return p;
    }
  }
  function primario() {
    const t = toma();
    if (t === undefined) throw new Error(`fórmula incompleta: ${s}`);
    if (t === "(") { const dentro = unir(secuencia([")"])); if (toma() !== ")") throw new Error(`falta «)»: ${s}`); return { html: `(${dentro})`, grupo: dentro }; }
    if (/^\d/.test(t)) return { html: t };
    if (t === "frac" || t === "sqrt") {
      if (toma() !== "(") throw new Error(`${t} sin paréntesis: ${s}`);
      const a = unir(secuencia([",", ")"]));
      if (t === "sqrt") { toma(); return { html: `√<span class="radicando">${a}</span>` }; }
      if (toma() !== ",") throw new Error(`frac con un solo argumento: ${s}`);
      const b = unir(secuencia([")"])); toma();
      return { html: F(a, b) };
    }
    if (/^[a-zA-Z]$/.test(t)) return { html: `<i>${t}</i>` };
    if (t in SIMBOLOS) return { html: SIMBOLOS[t], op: BINARIOS.has(SIMBOLOS[t]) };
    if (/^[a-zA-Z]/.test(t)) throw new Error(`símbolo desconocido «${t}» en: ${s}`);
    if (t === "<=" || t === ">=") return { html: t === "<=" ? "≤" : "≥", op: true };
    if (t === "-") return { html: "−", op: true, menos: true };
    if (t === "%") return { html: "\u202f%" };
    if (t === "," || t === ";") return { html: t + " " };
    return { html: esc(t), op: BINARIOS.has(t) };
  }
  // Los operadores, con espacio a los lados; el menos de un número negativo, pegado.
  function unir(piezas) {
    return piezas.map((p, k) => {
      if (!p.op) return p.html;
      const antes = piezas[k - 1];
      if (p.menos && (!antes || antes.op || /[,;] $/.test(antes.html))) return p.html;
      if (k === 0) return p.menos || p.html === "+" ? p.html : `${p.html} `;   // la operación de un paso: −5, +4, : 2
      return ` ${p.html} `;
    }).join("");
  }
  const html = unir(secuencia([]));
  if (i < fichas.length && ver() !== undefined) throw new Error(`sobra «${ver()}» en: ${s}`);
  return `<span class="m">${html}</span>`;
}

// La negrita puede llevar fórmulas dentro: se pone al final (las fórmulas ya
// traducidas no tienen asteriscos).
function md(s) {
  return s.split("$").map((p, k) => k % 2 ? formula(p) :
    esc(p).replace(/(\d)~(\d)/g, "$1\u202f$2").replace(/~/g, "\u00a0").replace(/✓/g, '<span class="bien">✔</span>')).join("").replace(/\*([^*]+)\*/g, "<strong>$1</strong>");
}

// Resolución en vertical: ecuación, operación en los dos lados, ecuación…
// Flecha curva de una ecuación a la siguiente, en su propia columna (todas en
// la misma vertical, por fuera de la ecuación más ancha), como en clase:
// `izq` abombada hacia la izquierda; la derecha, su reflejo.
const curva = izq => `<span class="flecha"><svg viewBox="0 0 20 40" aria-hidden="true"><g${izq ? "" : ' transform="matrix(-1 0 0 1 20 0)"'} fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3 Q2 20 14 36"/><path d="M13.2 29 L14 36 L7.6 33.3"/></g></svg></span>`;

// Siete columnas: operación | flecha | izquierda | = | derecha | flecha | operación.
function vertical(l) {
  const lados = e => e.split("=").map(x => formula(x.trim()));
  const vacias = n => "<span></span>".repeat(n);
  const fila = e => { const [a, b] = lados(e); return `${vacias(2)}<span class="izq">${a}</span><span class="igual">=</span><span>${b}</span>${vacias(2)}`; };
  let html = fila(l[0]);
  for (let k = 1; k < l.length; k += 2) {
    const op = l[k] ? formula(l[k]) : "";
    html += l[k] ? `<span class="op i">${op}</span>${curva(true)}${vacias(3)}${curva(false)}<span class="op d">${op}</span>` : vacias(7);
    html += fila(l[k + 1]);
  }
  return `<div class="vertical">${html}</div>`;
}

const paso = p => typeof p === "string" ? `<p>${md(p)}</p>` : vertical(p.vertical);
// El dibujo de un ejemplo o de un cálculo: la balanza (cajas, pesas, cajas,
// pesas), el diagrama de un átomo o su símbolo completo (z, a, carga, sim).
const particula = ({ z, a, carga, sim }) => ({ p: z, n: a - z, e: z - carga, q: carga, sim });
const dibujo = x => x.balanza ? `<div class="balanza">${balanzaSVG({ a: x.balanza[0], b: x.balanza[1], c: x.balanza[2], d: x.balanza[3] })}</div>`
  : x.atomo ? `<div class="atomo">${atomoSVG(particula(x.atomo))}${LEYENDA_ATOMO}</div>`
  : x.simbolo ? `<p class="simbolo">${notacion(particula(x.simbolo))}</p>` : "";

// ------------------------------------------------------------ herramientas
// Botón que abre la herramienta paso a paso con este mismo ejercicio.
function enlaceVer(ver, enunciado) {
  if (!ver) return "";
  const q = new URLSearchParams(Object.entries(ver.datos).map(([x, y]) => [x, String(y)]));
  if (ver.modo && enunciado) q.set("texto", textoPlano(md(enunciado)));
  const href = `../herramientas/${ver.pagina}#${ver.modo ? ver.modo + "?" : ""}${q}`;
  return `<a class="ver" href="${href}" target="_blank" rel="noopener">${icono("dibujo")}Verlo paso a paso</a>`;
}
const TRAZOS = {
  atras: '<path d="M15 5l-7 7 7 7"/>',
  dibujo: '<rect x="3" y="7" width="18" height="10" rx="1.5"/><path d="M9 7v10M15 7v10"/>',
  cerrar: '<path d="M6 6l12 12M18 6L6 18"/>',
};
const icono = n => `<svg class="icono" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TRAZOS[n]}</svg>`;

// ------------------------------------------------------------ vistas
const $ = s => document.querySelector(s);
const vista = () => $("#vista");
const temas = () => CUADERNILLO.temas;
// Número de cada ejercicio, seguido en todo el cuadernillo (como en el PDF).
function numeros() {
  let n = 0;
  return Object.fromEntries(temas().map(t => [t.id, t.ejercicios.map(() => ++n)]));
}
const rango = l => l.length === 1 ? `Ejercicio ${l[0]}` : `Ejercicios ${l[0]}–${l[l.length - 1]}`;

function indice() {
  document.title = "Cuadernillo de repaso";
  const nums = numeros();
  let html = `<h1>Cuadernillo de repaso</h1>`, parte = null;
  for (const t of temas()) {
    if (t.parte !== parte) { html += `${parte ? "</ol>" : ""}<h2 class="parte">${esc(t.parte)}</h2><ol class="temas">`; parte = t.parte; }
    html += `<li><a href="#${t.id}"><span class="nombre">${esc(t.titulo)}</span><span class="nums">${rango(nums[t.id])}</span></a></li>`;
  }
  html += `</ol><h2 class="parte">Ir a un ejercicio</h2><nav class="numeros" aria-label="Ejercicios">${
    temas().flatMap(t => nums[t.id].map(n => `<a href="#${t.id}/soluciones/${n}">${n}</a>`)).join("")}</nav>`;
  vista().innerHTML = html;
}

function cabeceraTema(t, pestaña) {
  document.title = t.titulo;
  const pest = (id, texto, href) => `<a href="${href}"${pestaña === id ? ' aria-current="page"' : ""}>${texto}</a>`;
  return `<a class="atras" href="#">${icono("atras")}Índice</a><h1>${esc(t.titulo)}</h1>
    <nav class="pestañas">${pest("aprende", "Aprende", `#${t.id}`)}${pest("soluciones", "Soluciones", `#${t.id}/soluciones`)}</nav>`;
}

// Teoría poco a poco: una idea con su primer ejemplo, y cada ejemplo paso a
// paso. Lo ya visto se queda en la página; abajo, el botón de lo siguiente.
function aprende(t) {
  const estado = { idea: 0, ejemplo: 0, paso: 1 };
  vista().innerHTML = cabeceraTema(t, "aprende") + `<div id="teoria" class="teoria"></div><div class="acciones" id="seguir"></div>`;
  const teoria = $("#teoria");
  const ejemploHTML = (e, k) => `<div class="ejemplo" id="ej-${k}"><p class="enunciado-ej">${md(e.enunciado)}</p>${dibujo(e)}<div class="pasos"></div><div class="ver-fila"></div></div>`;
  function nuevaIdea() {
    const idea = t.teoria[estado.idea];
    teoria.insertAdjacentHTML("beforeend", `<section class="idea"><p class="texto-idea">${md(idea.idea)}</p></section>`);
    nuevoEjemplo();
  }
  function nuevoEjemplo() {
    const idea = t.teoria[estado.idea], e = idea.ejemplos[estado.ejemplo];
    teoria.lastElementChild.insertAdjacentHTML("beforeend", ejemploHTML(e, `${estado.idea}-${estado.ejemplo}`));
    estado.paso = 0;
    siguientePaso();
  }
  function siguientePaso() {
    const e = t.teoria[estado.idea].ejemplos[estado.ejemplo], caja = teoria.lastElementChild.lastElementChild;
    caja.querySelector(".pasos").insertAdjacentHTML("beforeend", paso(e.pasos[estado.paso]));
    estado.paso++;
    if (estado.paso === e.pasos.length && e.ver) {
      caja.querySelector(".ver-fila").innerHTML = enlaceVer(e.ver, e.enunciado);
      caja.querySelector(".ver").addEventListener("click", abrir(t));
    }
    botones();
  }
  function botones() {
    const idea = t.teoria[estado.idea], e = idea.ejemplos[estado.ejemplo];
    const b = [];
    if (estado.paso < e.pasos.length) b.push(["paso", "Siguiente paso"]);
    else {
      if (estado.ejemplo + 1 < idea.ejemplos.length) b.push(["ejemplo", "Otro ejemplo"]);
      b.push(estado.idea + 1 < t.teoria.length ? ["idea", "Seguir"] : ["fin", "A las soluciones"]);
    }
    $("#seguir").innerHTML = b.map(([id, texto], k) => `<button type="button" class="${k === b.length - 1 ? "principal" : "secundario"}" data-b="${id}">${texto}</button>`).join("");
    $("#seguir").querySelectorAll("button").forEach(x => x.addEventListener("click", () => {
      const q = x.dataset.b;
      if (q === "paso") siguientePaso();
      else if (q === "ejemplo") { estado.ejemplo++; nuevoEjemplo(); }
      else if (q === "idea") { estado.idea++; estado.ejemplo = 0; nuevaIdea(); }
      else { location.hash = `#${t.id}/soluciones`; return; }
      $("#seguir").scrollIntoView?.({ block: "nearest", behavior: "smooth" });
    }));
  }
  nuevaIdea();
}

// Soluciones: cada apartado (o cada cálculo) con su botón y, al lado, la
// herramienta paso a paso si la tiene; la solución se despliega debajo.
function soluciones(t, enfoque) {
  const nums = numeros()[t.id];
  let k = 0;
  const desplegable = (x, enunciado) => {
    const id = `s${k++}`;
    return `<div class="botones"><button type="button" class="mostrar" aria-expanded="false" aria-controls="${id}">Ver solución</button>${enlaceVer(x.ver, enunciado)}</div>
      <div class="solucion" id="${id}" hidden><p class="resultado">${md(x.solucion)}</p>${(x.pasos || []).map(paso).join("")}</div>`;
  };
  const item = (it, marca, contexto) => `<div class="item">${marca ? `<span class="marca">${marca}</span>` : ""}<div class="cuerpo">${it.q ? `<p class="q">${md(it.q)}</p>` : ""}${dibujo(it)}${desplegable(it, it.q || contexto)}</div></div>`;
  const ejercicios = t.ejercicios.map((e, i) => {
    const soloItems = e.apartados.length === 1 && e.apartados[0].pide === "";
    const apartados = soloItems
      ? e.apartados[0].items.map((it, j) => item(it, String.fromCharCode(97 + j) + ")", e.enunciado)).join("")
      : e.apartados.map((a, j) => `<div class="apartado"><span class="marca">${String.fromCharCode(97 + j)})</span><div class="cuerpo">${a.pide ? `<p class="pide">${md(a.pide)}</p>` : ""}${
          a.items ? `<div class="items">${a.items.map(it => item(it, "", a.pide)).join("")}</div>` : desplegable(a, `${e.enunciado} ${a.pide}`)}</div></div>`).join("");
    return `<article class="ejercicio" id="e${nums[i]}"><h2><span class="num">${nums[i]}</span>${e.enunciado ? md(e.enunciado) : ""}</h2>${apartados}</article>`;
  }).join("");
  vista().innerHTML = cabeceraTema(t, "soluciones") + ejercicios + navegacion(t);
  vista().querySelectorAll(".mostrar").forEach(b => b.addEventListener("click", () => {
    const s = document.getElementById(b.getAttribute("aria-controls")), abierto = b.getAttribute("aria-expanded") === "true";
    s.hidden = abierto;
    b.setAttribute("aria-expanded", String(!abierto));
    b.textContent = abierto ? "Ver solución" : "Ocultar";
  }));
  vista().querySelectorAll(".ver").forEach(a => a.addEventListener("click", abrir(t)));
  if (enfoque) document.getElementById(`e${enfoque}`)?.scrollIntoView?.();
}

function navegacion(t) {
  const i = temas().indexOf(t), ant = temas()[i - 1], sig = temas()[i + 1];
  return `<nav class="vecinos">${ant ? `<a href="#${ant.id}">← ${esc(ant.titulo)}</a>` : "<span></span>"}${sig ? `<a href="#${sig.id}">${esc(sig.titulo)} →</a>` : ""}</nav>`;
}

// La herramienta, en la ventana (se cierra con la ✕, con Esc o pulsando fuera).
const abrir = t => ev => {
  const v = $("#ventana");
  if (!v.showModal) return;   // sin <dialog>, el enlace se abre en otra pestaña
  ev.preventDefault();
  $("#ventana-titulo").textContent = t.titulo;
  $("#ventana-marco").title = t.titulo;
  $("#ventana-marco").src = ev.currentTarget.href;
  v.showModal();
  $("#ventana-cerrar").focus();
};

function mostrar() {
  const [id, pestaña, n] = decodeURIComponent(location.hash.slice(1)).split("/");
  const t = temas().find(x => x.id === id);
  if (!t) indice();
  else if (pestaña === "soluciones") soluciones(t, n);
  else aprende(t);
  if (!n) window.scrollTo(0, 0);
}

document.addEventListener("DOMContentLoaded", () => {
  const v = $("#ventana");
  $("#ventana-cerrar").innerHTML = icono("cerrar");
  $("#ventana-cerrar").addEventListener("click", () => v.close());
  v.addEventListener("click", ev => { if (ev.target === v) v.close(); });
  v.addEventListener("close", () => { $("#ventana-marco").src = "about:blank"; });
  $("#ventana-marco").addEventListener("load", () => { try { if (v.open) $("#ventana-marco").contentWindow.focus(); } catch (e) {} });
  mostrar();
});
window.addEventListener("hashchange", mostrar);
