// Ecuaciones de primer grado, paso a paso: la balanza (ax + b = cx + d con
// cajas iguales y pesas de 1 kg), el diagrama de barras con una incógnita
// (dos cantidades, una en función de la otra, y su total) y cualquier
// ecuación resuelta en vertical, como en clase (con negativos, paréntesis y x/k). Los cálculos
// están separados del dibujo para poder probarlos con Node; el dibujo
// (ecuaciones.html) usa Pasos (pasos.js).
"use strict";

const Ecuaciones = (() => {
  const entero = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;

  // Un miembro de la ecuación: a cajas (x) y b unidades.
  function miembro(a, b) {
    const cajas = a === 0 ? "" : a === 1 ? "x" : `${a}x`;
    if (!cajas) return String(b);
    return b === 0 ? cajas : `${cajas} + ${b}`;
  }

  // ------------------------------------------------------------- cálculos
  // Balanza: a cajas y b pesas en el platillo izquierdo; c cajas y d pesas
  // en el derecho. Se quitan las cajas comunes, después las pesas comunes y
  // se reparte entre las cajas que quedan.
  function balanza({ a, b, c, d }) {
    if (!(entero(a, 0, 6) && entero(c, 0, 6))) return { error: "En cada platillo caben de 0 a 6 cajas (números enteros)." };
    if (!(entero(b, 0, 20) && entero(d, 0, 20))) return { error: "En cada platillo caben de 0 a 20 pesas de 1 kg (números enteros)." };
    if (a === c) return { error: b === d
      ? "Los dos platillos tienen lo mismo: la balanza está equilibrada pesen lo que pesen las cajas."
      : "Hay las mismas cajas en los dos platillos y distintas pesas: esa balanza no puede estar equilibrada." };
    const x = (d - b) / (a - c);
    if (!(x > 0)) return { error: "Con esos datos, cada caja tendría que pesar 0 kg o menos: en una balanza de verdad no puede ser." };
    const cajas = Math.min(a, c), pesas = Math.min(b, d);
    const lado = a > c ? "izq" : "der";            // el platillo donde quedan las cajas
    return { a, b, c, d, x, cajas, pesas, lado, k: Math.abs(a - c), m: Math.abs(d - b), entera: Number.isInteger(x),
             peso: a * x + b };
  }

  // Barras: la primera cantidad es x; la segunda, m veces la primera más
  // k; entre las dos suman `total`.
  function barras({ m, k, total }) {
    if (!entero(m, 1, 6)) return { error: "La segunda cantidad tiene que ser de 1 a 6 veces la primera." };
    if (!(k >= 0)) return { error: "Lo que tiene de más no puede ser negativo." };
    if (!(total > k)) return { error: "El total tiene que ser mayor que lo que la segunda cantidad tiene de más." };
    const x = (total - k) / (m + 1);
    return { m, k, total, x, trozos: m + 1, iguales: total - k, segunda: m * x + k };
  }

  // ---------------------------------------------- resolver (como en clase)
  // Cualquier ecuación de primer grado con números enteros: x, 3x, x/3,
  // paréntesis con un número delante, 2(x − 1), y negativos. Se resuelve en
  // vertical: se quitan los paréntesis, se juntan términos, las x pasan al
  // lado donde quedan en positivo, se quita el número que acompaña a las x y
  // se divide (o se multiplica, si es x/k). Cada fila es la ecuación de un
  // paso y `op`, lo que se hace en los dos lados para llegar a ella.
  // Números racionales { n, d }, con d > 0 y simplificados.
  const gcd = (p, q) => q === 0 ? Math.abs(p) : gcd(q, p % q);
  const Q = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; return { n: n / g, d: d / g }; };
  const suma = (p, q) => Q(p.n * q.d + q.n * p.d, p.d * q.d), menos = p => Q(-p.n, p.d);
  const por = (p, q) => Q(p.n * q.n, p.d * q.d), entre = (p, q) => Q(p.n * q.d, p.d * q.n);
  const cero = p => p.n === 0, igualQ = (p, q) => p.n === q.n && p.d === q.d, valorQ = p => p.n / p.d;

  // Un lado: lista de piezas. Término { c, x } (c · x si x; si no, el número
  // c) o paréntesis { k, dentro: [términos] }.
  function leerLado(t) {
    let i = 0;
    const fin = () => i >= t.length, mira = () => t[i];
    const entero = () => { const m = t.slice(i).match(/^\d+/); if (!m) return null; i += m[0].length; return Number(m[0]); };
    function pieza(dentro) {
      let signo = 1;
      while (mira() === "+" || mira() === "-") { if (mira() === "-") signo = -signo; i++; }
      const n = entero();
      if (mira() === "·") { if (n === null) throw new Error("Falta un número antes del «·»."); i++; }
      if (mira() === "x") {
        i++;
        let d = 1;
        if (mira() === "/") { i++; d = entero(); if (!d) throw new Error("Detrás de «x/» va un número entero mayor que 0."); }
        if (mira() === "x" || mira() === "^") throw new Error("Solo ecuaciones de primer grado: sin x · x ni potencias.");
        return { c: Q(signo * (n ?? 1), d), x: true };
      }
      if (mira() === "(") {
        if (dentro) throw new Error("Un paréntesis dentro de otro es demasiado para esta herramienta.");
        i++;
        const terminos = [pieza(true)];
        while (!fin() && mira() !== ")") {
          if (mira() !== "+" && mira() !== "-") throw new Error(`No entiendo «${mira()}» dentro del paréntesis.`);
          terminos.push(pieza(true));
        }
        if (mira() !== ")") throw new Error("Falta cerrar un paréntesis.");
        i++;
        if (mira() === "x" || /\d/.test(mira() ?? "")) throw new Error("Detrás de un paréntesis va un + o un −.");
        return { k: signo * (n ?? 1), dentro: terminos };
      }
      if (n === null) throw new Error(fin() ? "Falta un término al final." : `No entiendo «${mira()}».`);
      if (mira() === "/") { i++; const d = entero(); if (!d) throw new Error("El denominador tiene que ser un número entero mayor que 0."); return { c: Q(signo * n, d), x: false }; }
      return { c: Q(signo * n), x: false };
    }
    const piezas = [pieza(false)];
    while (!fin()) {
      if (mira() !== "+" && mira() !== "-") throw new Error(`No entiendo «${mira()}».`);
      piezas.push(pieza(false));
    }
    return piezas;
  }

  const plano = lado => lado.flatMap(p => p.dentro ? p.dentro.map(t => ({ c: por(Q(p.k), t.c), x: t.x })) : [p]);
  // Junta las x y los números de un lado, en el orden en que aparecen.
  function juntar(lado) {
    let cx = Q(0), cn = Q(0), primero = null;
    for (const t of lado) {
      if (t.x) cx = suma(cx, t.c); else cn = suma(cn, t.c);
      primero ??= t.x ? "x" : "n";
    }
    const tx = { c: cx, x: true }, tn = { c: cn, x: false };
    const r = (primero === "n" ? [tn, tx] : [tx, tn]).filter(t => !cero(t.c));
    return r.length ? r : [{ c: Q(0), x: false }];
  }
  const coefX = lado => lado.filter(t => t.x).reduce((a, t) => suma(a, t.c), Q(0));
  const numero = lado => lado.filter(t => !t.x).reduce((a, t) => suma(a, t.c), Q(0));
  const sinCeros = lado => { const r = lado.filter(t => !cero(t.c)); return r.length ? r : [{ c: Q(0), x: false }]; };
  const repetidos = lado => lado.filter(t => t.x).length > 1 || lado.filter(t => !t.x).length > 1;

  function resolver({ ecuacion }) {
    const e = String(ecuacion ?? "").replace(/[−–]/g, "-").replace(/[*×]/g, "·").replace(/:/g, "/").replace(/X/g, "x").replace(/\s+/g, "");
    if (!e) return { error: "Escribe una ecuación, por ejemplo 3x + 2 = 17." };
    const lados = e.split("=");
    if (lados.length !== 2 || !lados[0] || !lados[1]) return { error: "Una ecuación tiene un solo signo = y algo a cada lado." };
    let izq, der;
    try { [izq, der] = lados.map(leerLado); } catch (err) { return { error: err.message }; }
    if (![...plano(izq), ...plano(der)].some(t => t.x)) return { error: "La ecuación no tiene x: escribe una con la incógnita x." };
    const filas = [{ izq, der }];
    const paso = (izq, der, op, tipo, extra = {}) => filas.push({ izq, der, op, tipo, ...extra });
    let L = izq, R = der;
    if ([...L, ...R].some(p => p.dentro)) { L = plano(L); R = plano(R); paso(L, R, "", "parentesis"); }
    if (repetidos(L) || repetidos(R)) { L = juntar(L); R = juntar(R); paso(L, R, "", "juntar"); }
    L = sinCeros(L); R = sinCeros(R);
    let aL = coefX(L), aR = coefX(R);
    if (igualQ(aL, aR)) {
      const iguales = igualQ(numero(L), numero(R));
      return { error: iguales ? "Los dos lados son iguales: cualquier número es solución."
        : "Al quitar las x de los dos lados, quedan dos números distintos: la ecuación no tiene solución." };
    }
    // Las x, al lado donde quedan en positivo: se quitan las del otro lado.
    let lado;
    if (!cero(aL) && !cero(aR)) {
      const quita = valorQ(aL) > valorQ(aR) ? aR : aL;
      lado = valorQ(aL) > valorQ(aR) ? "izq" : "der";
      L = sinCeros(juntar([...L, { c: menos(quita), x: true }])); R = sinCeros(juntar([...R, { c: menos(quita), x: true }]));
      paso(L, R, { c: menos(quita), x: true }, "xs", { quita });
    } else if (valorQ(cero(aL) ? aR : aL) < 0) {
      const a = cero(aL) ? aR : aL;
      lado = cero(aL) ? "izq" : "der";
      L = sinCeros(juntar([...L, { c: menos(a), x: true }])); R = sinCeros(juntar([...R, { c: menos(a), x: true }]));
      paso(L, R, { c: menos(a), x: true }, "negativas", { quita: a });
    } else lado = cero(aL) ? "der" : "izq";
    const X = () => lado === "izq" ? L : R, N = () => lado === "izq" ? R : L;
    const b = numero(X());
    if (!cero(b)) {
      L = sinCeros(juntar([...L, { c: menos(b), x: false }])); R = sinCeros(juntar([...R, { c: menos(b), x: false }]));
      paso(L, R, { c: menos(b), x: false }, "numero", { quita: b });
    }
    const a = coefX(X());
    const pon = (fx, fn) => { const x = [{ c: fx, x: true }], n = [{ c: fn, x: false }]; [L, R] = lado === "izq" ? [x, n] : [n, x]; };
    if (a.d > 1) { const k = a.d; pon(Q(a.n), por(numero(N()), Q(k))); paso(L, R, { mult: k }, "multiplicar", { a, k }); }
    const a2 = coefX(X());
    if (!igualQ(a2, Q(1))) { const k = a2.n; pon(Q(1), entre(numero(N()), Q(k))); paso(L, R, { div: k }, "dividir", { k }); }
    const x = numero(N());
    if (lado === "der") paso([{ c: Q(1), x: true }], [{ c: x, x: false }], "", "reves");
    // Comprobación: cada lado de la ecuación del principio con ese valor.
    const valor = lado => plano(lado).reduce((s, t) => suma(s, t.x ? por(t.c, x) : t.c), Q(0));
    return { ecuacion: e, izq, der, filas, x, entera: x.d === 1, vIzq: valor(izq), vDer: valor(der) };
  }

  const calcular = { balanza, barras, resolver };

  // ------------------------------------------------------------- ejemplos
  // El primero de cada modo es del banco de la SA4 (D04 y D14).
  const EJEMPLOS = {
    balanza: [
      { etiqueta: "3 cajas y 2 = 1 caja y 8", a: 3, b: 2, c: 1, d: 8,
        texto: "En un platillo hay 3 cajas iguales y 2 pesas de 1 kg; en el otro, 1 caja y 8 pesas. La balanza está equilibrada. ¿Cuánto pesa cada caja?" },
      { etiqueta: "2 cajas y 5 = 13", a: 2, b: 5, c: 0, d: 13,
        texto: "Dos cajas iguales y 5 pesas de 1 kg pesan lo mismo que 13 pesas. ¿Cuánto pesa cada caja?" },
      { etiqueta: "4 cajas = 1 caja y 12", a: 4, b: 0, c: 1, d: 12,
        texto: "Cuatro cajas iguales pesan lo mismo que una caja y 12 pesas de 1 kg. ¿Cuánto pesa cada caja?" },
      { etiqueta: "2 cajas y 9 = 5 cajas y 3", a: 2, b: 9, c: 5, d: 3,
        texto: "En un platillo hay 2 cajas y 9 pesas de 1 kg; en el otro, 5 cajas y 3 pesas. ¿Cuánto pesa cada caja?" },
    ],
    resolver: [
      { etiqueta: "7x − 2 = 3x + 10", ecuacion: "7x − 2 = 3x + 10" },
      { etiqueta: "3(x − 2) = 12", ecuacion: "3(x − 2) = 12" },
      { etiqueta: "x/2 + 1 = 6", ecuacion: "x/2 + 1 = 6" },
      { etiqueta: "60 − 4x = 12 + 4x", ecuacion: "60 − 4x = 12 + 4x",
        texto: "Carla tiene 60 € y gasta 4 € cada semana. Diego tiene 12 € y ahorra 4 € cada semana. ¿Dentro de cuántas semanas tendrán lo mismo?" },
    ],
    barras: [
      { etiqueta: "Cromos: el triple, 36", m: 3, k: 0, total: 36, n1: "Hermano", n2: "Marta",
        texto: "Entre Marta y su hermano tienen 36 cromos, y Marta tiene el triple que su hermano. ¿Cuántos tiene cada uno?" },
      { etiqueta: "Ahorros: el doble y 5 más, 41", m: 2, k: 5, total: 41, n1: "Eva", n2: "Luis",
        texto: "Luis tiene ahorrado el doble que Eva y 5 € más. Entre los dos tienen 41 €. ¿Cuánto tiene cada uno?" },
      { etiqueta: "Merienda: 2 € más, 8 €", m: 1, k: 2, total: 8, n1: "Refresco", n2: "Bocadillo",
        texto: "Un bocadillo cuesta 2 € más que un refresco. Las dos cosas juntas cuestan 8 €. ¿Cuánto cuesta cada una?" },
      { etiqueta: "Edades: 4 veces y 3 más, 48", m: 4, k: 3, total: 48, n1: "Nieta", n2: "Abuelo",
        texto: "Un abuelo tiene 3 años más que el cuádruple de la edad de su nieta. Entre los dos suman 48 años. ¿Qué edad tiene cada uno?" },
    ],
  };

  // Datos al azar con solución entera.
  function azar(modo, r = Math.random) {
    const ent = (lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
    if (modo === "balanza") {
      const k = ent(1, 4), comunes = ent(0, Math.min(2, 6 - k)), x = ent(1, Math.floor(20 / k));
      const sobran = ent(0, Math.min(6, 20 - k * x));
      const d = { a: comunes + k, b: sobran, c: comunes, d: sobran + k * x };
      return r() < 0.3 ? { a: d.c, b: d.d, c: d.a, d: d.b } : d;
    }
    if (modo === "resolver") {
      // Formas de clase, con solución entera (a veces negativa).
      const x = ent(-6, 12) || 3, a = ent(2, 7), c = ent(1, a - 1), b = ent(1, 15), k = ent(2, 5), c2 = k + ent(1, 3);
      const t = v => v === 0 ? "" : `${v < 0 ? " − " : " + "}${Math.abs(v)}`;
      const lin = (p, q) => `${p === 1 ? "" : p}x${t(q)}`;
      const formas = [
        () => `${lin(a, b)} = ${a * x + b}`,
        () => `${lin(a, -b)} = ${a * x - b}`,
        () => `x/${k}${t(b)} = ${ent(1, 6) + b}`,
        () => `${lin(a, b)} = ${lin(c, a * x + b - c * x)}`,
        () => `${k}(x${t(b)}) = ${k * (x + b)}`,
        () => `${k}(x${t(-b)}) = ${lin(c2, k * (x - b) - c2 * x)}`,
      ];
      return { ecuacion: formas[ent(0, formas.length - 1)]().replace(/-/g, "−") };
    }
    const m = ent(1, 4), k = r() < 0.4 ? 0 : ent(1, 10), x = ent(2, 20);
    return { m, k, total: (m + 1) * x + k, n1: "Primera", n2: "Segunda" };
  }

  return { calcular, miembro, EJEMPLOS, azar, Q };
})();

if (typeof module !== "undefined") module.exports = Ecuaciones;
