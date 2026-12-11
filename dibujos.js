// Una representación animada para cada cita. Lienzo de 400 x 400.
const DIBUJOS = (() => {
  // trazo que se dibuja solo
  const t = (d, s = 0) => `<path class="t" pathLength="1" style="animation-delay:${s}s" d="${d}"/>`;
  // círculo relleno: clase r (dorado), v (verde), c (coral)
  const o = (cl, x, y, r, s = 0) => `<circle class="${cl}" cx="${x}" cy="${y}" r="${r}" style="animation-delay:${s}s"/>`;
  const f = (cl, d, s = 0) => `<path class="${cl}" style="animation-delay:${s}s" d="${d}"/>`;
  // persona: (x, y de los pies, escala)
  const p = (x, y, k = 1, s = 0) =>
    o("r", x, y - 92 * k, 18 * k, s + .5) + t(`M${x - 25 * k} ${y} Q${x - 25 * k} ${y - 66 * k} ${x} ${y - 66 * k} Q${x + 25 * k} ${y - 66 * k} ${x + 25 * k} ${y}`, s);
  const corazon = (x, y, k) => `M${x} ${y + 28 * k} C${x - 55 * k} ${y - 8 * k} ${x - 30 * k} ${y - 48 * k} ${x} ${y - 18 * k} C${x + 30 * k} ${y - 48 * k} ${x + 55 * k} ${y - 8 * k} ${x} ${y + 28 * k}Z`;

  return {
    // Una familia que se pregunta
    pregunta: p(105, 335, 1.15, 0) + p(180, 335, 1.15, .3) + p(245, 335, .8, .6) + t("M265 125 C265 70 350 70 350 122 C350 160 308 158 308 195", 1.1) + o("r", 308, 230, 11, 2.2) + o("r", 125, 150, 8, 1.6) + o("r", 155, 120, 11, 1.9) + o("r", 195, 100, 14, 2.2),
    // Balanza: el trabajo y la familia
    equilibrio: t("M200 100 V320 M150 322 H250", 0) + t("M90 165 L310 115", .5) + t("M90 165 L55 245 H125 Z", 1) + t("M310 115 L275 195 H345 Z", 1.2) + t("M65 285 h50 v-35 h-50 Z M80 250 v-10 h20 v10", 1.8) + f("c", corazon(310, 170, .8), 2.1) + o("r", 200, 90, 14, .4),
    // Una familia reunida bajo un mismo techo
    decision: t("M70 175 L200 80 L330 175") + p(135, 320, 1.15, .5) + p(210, 320, 1.15, .8) + p(275, 320, .8, 1.1) + t("M80 322 H325", .3) + f("c", corazon(200, 145, .7), 1.8),
    // Ladrillos que se apilan y una lámpara (sabiduría)
    ladrillos: [0, 1, 2, 3].map(i => t(`M${95 + (i % 2) * 20} ${320 - i * 38} h90 v-34 h-90 Z`, i * .35) + t(`M${190 + (i % 2) * 20} ${320 - i * 38} h90 v-34 h-90 Z`, i * .35 + .15)).join("") + o("r", 200, 105, 30, 1.7) + t("M200 55 V40 M248 75 L262 62 M152 75 L138 62 M260 112 H280 M140 112 H120", 1.9),
    // Luz de lo alto que edifica la casa
    edifica: o("r", 200, 70, 26, .2) + t("M200 105 V150 M165 98 L115 150 M235 98 L285 150", .5) + t("M110 330 V235 L200 170 L290 235 V330 Z", 1) + t("M175 330 V275 H225 V330", 1.8) + o("r", 148, 262, 13, 2.4) + o("r", 252, 262, 13, 2.4),
    // Libro abierto en casa
    libro: t("M200 175 C165 150 120 150 80 165 V300 C120 285 165 285 200 310 C235 285 280 285 320 300 V165 C280 150 235 150 200 175 V310") + t("M105 200 C130 193 155 195 175 205 M105 230 C130 223 155 225 175 235 M225 205 C245 195 270 193 295 200 M225 235 C245 225 270 223 295 230", 1) + o("r", 200, 105, 16, 1.8) + t("M200 70 V55 M232 85 L246 72 M168 85 L154 72", 2),
    // Dos corazones unidos
    corazones: t(corazon(160, 190, 2), 0) + t(corazon(245, 215, 2), .7) + f("c", corazon(203, 208, .75), 1.8) + t("M90 315 Q200 370 310 315", 1.4),
    // Camino que lleva a la luz
    camino: t("M110 340 C140 270 290 280 240 210 C200 160 190 150 205 115", 0) + t("M190 340 C210 290 340 270 270 200 C230 165 215 150 218 115", .2) + o("r", 212, 82, 25, 1.4) + t("M212 40 V25 M255 55 L268 43 M170 55 L157 43", 1.7) + p(155, 335, .75, .9),
    // Mesa con pan y copa
    mesa: t("M70 245 H330 M100 245 V335 M300 245 V335", 0) + t("M115 243 C115 195 200 195 200 243 Z", .6) + t("M145 215 l12 18 M170 213 l12 18", 1.1) + t("M240 165 H290 C290 215 240 215 240 165 M265 205 V243 M245 243 H285", .9) + o("c", 265, 180, 10, 1.9) + o("r", 200, 100, 24, 1.5) + t("M200 62 V48 M236 78 L248 66 M164 78 L152 66", 1.8),
    // Gracias con sol y con lluvia
    gracias: o("r", 120, 110, 30, .2) + t("M255 130 C220 130 225 85 260 92 C268 60 320 65 318 98 C350 100 345 132 320 130 Z", .4) + t("M268 150 l-8 22 M292 150 l-8 22 M316 150 l-8 22", 1.4) + p(200, 330, 1.35, .8) + t("M178 258 L135 200 M222 258 L265 200", 1.5) + f("c", corazon(200, 160, .7), 2.1),
    // Brote que crece en tierra seca o fértil
    brote: t("M80 310 H320", 0) + t("M200 310 C200 260 195 220 205 170", .5) + f("v", "M200 240 C150 245 125 215 125 190 C170 185 200 210 200 240Z", 1.4) + f("v", "M204 205 C255 210 285 180 285 145 C235 140 202 170 204 205Z", 1.7) + o("r", 105, 105, 24, 2) + t("M265 85 C240 85 243 55 268 60 C275 40 312 45 308 68 C330 70 325 87 308 85 Z", 2),
    // Canasta de primicias
    canasta: t("M95 225 H305 L275 325 H125 Z", 0) + t("M130 225 C140 120 260 120 270 225", .5) + t("M140 260 H260 M133 292 H267", .8) + o("r", 160, 212, 25, 1.3) + o("c", 205, 200, 29, 1.5) + o("v", 248, 214, 23, 1.7),
    // Semillas que se vuelven cosecha
    siembra: t("M60 300 H340", 0) + [100, 170, 240, 305].map((x, i) => t(`M${x} 300 V${250 - i * 38}`, .5 + i * .3) + o("r", x, 238 - i * 38, 12 + i * 4, 1.2 + i * .3) + f("v", `M${x} 285 q-30 0 -34 -28 q30 0 34 28Z`, 1 + i * .3)).join("") + o("r", 75, 325, 6, .3) + o("r", 135, 330, 6, .45) + o("r", 205, 325, 6, .6),
    // Una moneda y muchas monedas
    monedas: o("r", 105, 285, 24, .3) + t("M105 255 a30 30 0 1 0 .1 0", .1) + [0, 1, 2, 3, 4].map(i => t(`M215 ${310 - i * 30} a55 14 0 1 0 110 0 a55 14 0 1 0 -110 0`, .6 + i * .25)).join("") + t("M150 135 L180 165 L250 85", 2),
    // Ancla: la esperanza firme
    ancla: t("M200 115 V320", .3) + t("M200 65 a25 25 0 1 0 .1 0", 0) + t("M145 160 H255", .8) + t("M95 235 C110 305 160 325 200 320 C240 325 290 305 305 235", 1.1) + t("M80 255 L95 232 L118 248 M320 255 L305 232 L282 248", 1.8) + o("r", 200, 90, 11, 2.2),
    // Pasar la luz a la siguiente generación
    llama: p(115, 325, 1.4, 0) + p(290, 325, .95, .4) + t("M135 235 L190 215 M272 265 L215 225", 1.1) + f("r", "M202 205 C175 190 190 160 205 135 C208 165 235 175 220 198 C216 205 208 208 202 205Z", 1.8) + f("c", "M204 200 C195 192 200 180 207 170 C209 182 220 188 212 198Z", 2.2),
    // Contar las obras del Señor alrededor del fuego
    relato: p(95, 300, 1.3, 0) + p(265, 325, .75, .5) + p(325, 305, .7, .7) + f("r", "M180 320 C140 295 165 260 185 230 C188 262 225 272 210 305 C205 318 192 324 180 320Z", 1.2) + t("M150 335 L225 318 M150 318 L225 335", 1) + t("M120 140 C100 70 260 55 265 120 C270 165 190 175 160 160 L125 180 L135 152 C128 150 123 146 120 140", 1.5) + o("r", 165, 115, 8, 2.3) + o("r", 195, 115, 8, 2.5) + o("r", 225, 115, 8, 2.7),
    // Arbolito guiado por un tutor
    arbolito: t("M80 325 H320", 0) + t("M235 325 V130", .3) + t("M185 325 C185 260 205 230 205 140", .8) + t("M200 230 L235 230 M204 175 L235 175", 1.5) + o("v", 200, 120, 45, 1.8) + o("v", 165, 150, 28, 2) + o("v", 232, 100, 28, 2.2) + o("r", 90, 100, 22, 2.4)
  };
})();

// Dibujos a color y en movimiento para las tarjetas. Lienzo de 100 x 100.
// Clases de movimiento (en estilo.css): flota, gira, late, mece, cae, sube, brilla, pasa
const ICONOS = (() => {
  const g = (cl, s, x) => `<g class="${cl}" style="animation-delay:${s}s">${x}</g>`;
  const c = (x, y, r, col) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`;
  const r = (x, y, w, h, col, rx = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${col}"/>`;
  const f = (d, col) => `<path d="${d}" fill="${col}"/>`;
  const l = (d, col, w = 4) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const oro = "#e6a92f", oro2 = "#f7cd62", rojo = "#d9594c", verde = "#4f8a5b", verde2 = "#86bd7c", azul = "#4a7fa8", cafe = "#8a5a3b", piel = "#e8b48c", tinta = "#2c3f3a", crema = "#fbeed2";
  const corazon = (x, y, k, col) => f(`M${x} ${y + 14 * k} C${x - 27 * k} ${y - 4 * k} ${x - 15 * k} ${y - 24 * k} ${x} ${y - 9 * k} C${x + 15 * k} ${y - 24 * k} ${x + 27 * k} ${y - 4 * k} ${x} ${y + 14 * k}Z`, col);
  const persona = (x, y, k, col) => c(x, y - 30 * k, 8 * k, piel) + f(`M${x - 11 * k} ${y} Q${x - 11 * k} ${y - 21 * k} ${x} ${y - 21 * k} Q${x + 11 * k} ${y - 21 * k} ${x + 11 * k} ${y}Z`, col);
  const moneda = (x, y) => c(x, y, 9, oro) + c(x, y, 5.5, oro2) + l(`M${x} ${y - 3}v6`, oro, 2);
  const pila = (x, n) => Array.from({ length: n }, (_, i) => `<ellipse cx="${x}" cy="${86 - i * 8}" rx="14" ry="5.5" fill="${i % 2 ? oro2 : oro}" stroke="#b47d15" stroke-width="1"/>`).join("");
  const sol = (x, y, k) => g("gira", 0, Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return l(`M${x + Math.cos(a) * 17 * k} ${y + Math.sin(a) * 17 * k}L${x + Math.cos(a) * 24 * k} ${y + Math.sin(a) * 24 * k}`, oro, 4 * k); }).join("")) + c(x, y, 12 * k, oro2);
  const check = g("late", 0, c(50, 50, 34, verde) + l("M33 51 L45 63 L68 38", "#fff", 8));
  const brujula = c(50, 50, 38, cafe) + c(50, 50, 31, crema) + l("M50 23v5M50 72v5M23 50h5M72 50h5", cafe, 3) + g("mece", 0, f("M50 24 L58 50 L42 50Z", rojo) + f("M50 76 L58 50 L42 50Z", azul)) + c(50, 50, 4, tinta);

  return {
    dinero: pila(30, 4) + pila(62, 6) + g("cae", 0, moneda(30, 30)) + g("cae", 1.1, moneda(62, 14)) + g("flota", .4, r(66, 24, 28, 17, verde2) + c(80, 32.5, 5, verde)),
    casa: g("sube", 0, c(70, 22, 4, "#b9c2c9")) + g("sube", 1, c(72, 22, 5, "#b9c2c9")) + g("sube", 2, c(69, 22, 3.5, "#b9c2c9")) + r(64, 25, 11, 20, cafe) + r(22, 48, 56, 40, "#f2d9a8") + f("M13 52 L50 20 L87 52Z", rojo) + r(43, 64, 15, 24, cafe) + g("brilla", 0, r(27, 58, 12, 12, oro2) + r(62, 58, 11, 12, oro2)) + r(10, 87, 80, 5, verde),
    graduado: persona(50, 92, 1.5, azul) + g("mece", 0, f("M50 18 L82 31 L50 44 L18 31Z", tinta) + f("M35 38 V50 Q50 57 65 50 V38 L50 44Z", tinta) + l("M78 32 V50", oro, 2.5) + c(78, 52, 3.5, oro)) + g("late", .2, f("M16 56l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z", oro)) + g("late", .9, f("M86 62l2 5 6 1-4 4 1 6-5-3-5 3 1-6-4-4 6-1Z", oro)),
    sinproblemas: sol(38, 36, 1.3) + g("pasa", 0, f("M40 78 C28 78 28 60 43 61 C46 46 70 46 72 61 C87 59 90 78 75 78Z", "#ffffff") + l("M40 78 C28 78 28 60 43 61 C46 46 70 46 72 61 C87 59 90 78 75 78Z", "#a9c4d8", 2.5)) + g("flota", .5, l("M68 24q5 -6 10 0q5 -6 10 0", tinta, 2.5)),
    amar: g("late", 0, corazon(50, 52, 1.8, rojo)) + g("sube", .3, corazon(20, 55, .45, "#ef9a8f")) + g("sube", 1.4, corazon(82, 60, .55, "#ef9a8f")),
    respetar: persona(50, 94, 1.5, verde) + g("mece", 0, l("M36 74 L22 48", piel, 7)) + g("mece", .6, l("M64 74 L78 48", piel, 7)) + g("brilla", 0, c(50, 15, 7, oro2) + l("M30 20l-7 -6M70 20l7 -6M50 4v-1", oro, 3.5)),
    palabra: f("M50 38 C38 30 24 30 10 35 V80 C24 75 38 75 50 83 C62 75 76 75 90 80 V35 C76 30 62 30 50 38Z", cafe) + f("M50 40 C39 33 26 33 15 37 V74 C27 71 39 71 50 78 C61 71 73 71 85 74 V37 C74 33 61 33 50 40Z", crema) + l("M50 40V78", cafe, 2) + l("M23 47q10 -3 19 1M23 56q10 -3 19 1M58 48q9 -4 19 -1M58 57q9 -4 19 -1", "#9c8a6a", 2.5) + g("brilla", 0, l("M50 24V10M36 26L27 16M64 26L73 16", oro, 4)),
    corona: g("flota", 0, f("M18 72 L12 30 L33 48 L50 20 L67 48 L88 30 L82 72Z", oro) + r(18, 72, 64, 12, "#c98f1d") + c(12, 28, 5, oro2) + c(50, 18, 5, oro2) + c(88, 28, 5, oro2) + c(50, 60, 6, rojo) + c(32, 64, 4, azul) + c(68, 64, 4, azul)) + g("brilla", .5, l("M20 12v8M16 16h8M80 8v8M76 12h8", oro, 2.5)),
    perdonar: g("pasa", 0, persona(36, 90, 1.5, azul)) + g("pasa2", 0, persona(64, 90, 1.5, rojo)) + g("mece", 0, l("M36 70 Q50 82 64 70", piel, 6)) + g("late", .3, corazon(50, 20, .8, rojo)),
    paciencia: g("voltea", 0, r(26, 10, 48, 8, cafe) + r(26, 82, 48, 8, cafe) + f("M32 18 H68 C68 36 54 42 54 50 C54 58 68 64 68 82 H32 C32 64 46 58 46 50 C46 42 32 36 32 18Z", "#dcecf4") + f("M39 28 H61 C58 37 52 40 50 46 C48 40 42 37 39 28Z", oro) + f("M34 82 C36 70 46 66 50 64 C54 66 64 70 66 82Z", oro) + l("M50 48V64", oro, 2)),
    respeto: persona(28, 90, 1.45, verde) + persona(72, 90, 1.45, oro) + g("flota", 0, r(10, 8, 34, 22, "#fff", 9) + f("M24 29l2 9 8 -9Z", "#fff") + corazon(27, 19, .42, rojo)) + g("flota", 1, r(56, 8, 34, 22, "#fff", 9) + f("M66 29l8 9 2 -9Z", "#fff") + corazon(73, 19, .42, rojo)),
    decidir: brujula,
    pan: g("sube", 0, l("M36 34q-6 -7 0 -14", "#c9bfae", 3)) + g("sube", .9, l("M52 32q-6 -7 0 -14", "#c9bfae", 3)) + g("sube", 1.7, l("M68 34q-6 -7 0 -14", "#c9bfae", 3)) + f("M16 68 C10 42 90 42 84 68 V76 H16Z", "#d9973f") + l("M32 52l8 12M48 49l8 13M64 52l8 12", "#f6d08a", 4) + r(10, 76, 80, 8, cafe, 4),
    trabajo: g("flota", 0, l("M37 34 V24 H63 V34", tinta, 6) + r(14, 34, 72, 48, cafe, 8) + r(14, 52, 72, 6, "#6d442b", 0) + r(43, 47, 14, 16, oro, 3)) + g("gira", 0, l("M84 12v16M76 20h16M78 14l12 12M90 14l-12 12", oro, 2.5)),
    familia: g("flota", 0, persona(25, 90, 1.35, azul)) + g("flota", .5, persona(75, 90, 1.35, rojo)) + g("flota", .25, persona(50, 92, .95, verde)) + g("late", 0, corazon(50, 24, .95, rojo)),
    amanecer: g("asoma", 0, sol(50, 55, 1.4)) + f("M0 66 Q28 48 55 66 T100 62 V92 H0Z", verde2) + f("M0 78 Q35 64 70 78 T100 76 V92 H0Z", verde) + g("pasa", 0, l("M18 22q5 -6 10 0q5 -6 10 0", tinta, 2.5)),
    gratitud: g("late", 0, corazon(50, 36, 1.35, rojo)) + f("M12 58 C22 54 34 66 49 74 V90 C32 88 16 76 12 58Z", piel) + f("M88 58 C78 54 66 66 51 74 V90 C68 88 84 76 88 58Z", piel) + g("brilla", 0, l("M50 8v-4M24 16l-6 -6M76 16l6 -6", oro, 3.5)),
    obediencia: check,
    provee: g("mece", 0, l("M50 92V30", "#b98a2e", 4) + [34, 48, 62].map(y => f(`M50 ${y + 8}q-20 -2 -20 -18q18 2 20 18Z`, oro) + f(`M50 ${y + 8}q20 -2 20 -18q-18 2 -20 18Z`, oro)).join("") + f("M50 32q-9 -12 0 -24q9 12 0 24Z", oro2)) + g("cae", .3, c(20, 28, 3.5, azul)) + g("cae", 1.3, c(80, 22, 3.5, azul)),
    generosidad: g("flota", 0, r(22, 46, 56, 42, rojo, 4) + r(17, 36, 66, 14, "#e5736a", 4) + r(44, 36, 12, 52, oro2, 0) + f("M50 36 C30 36 26 16 40 18 C48 19 50 30 50 36 C50 30 52 19 60 18 C74 16 70 36 50 36Z", oro)) + g("sube", .4, corazon(14, 34, .4, rojo)) + g("sube", 1.5, corazon(86, 30, .45, rojo)),
    administracion: g("cae", 0, moneda(50, 20)) + f("M20 60 C20 36 74 32 80 54 L90 56 V70 L80 72 C76 78 72 80 68 81 V90 H58 V83 H44 V90 H34 V80 C25 76 20 69 20 60Z", "#ee98a4") + f("M66 42l10 -10 3 17Z", "#e07e8d") + c(70, 55, 3, tinta) + r(42, 40, 18, 4, "#a95563") + l("M20 58q-10 -2 -6 -10", "#ee98a4", 3),
    buscar: c(50, 46, 4, "none") + g("busca", 0, c(42, 40, 24, "#d7ecf6") + `<circle cx="42" cy="40" r="24" fill="none" stroke="${cafe}" stroke-width="7"/>` + l("M60 58 L82 82", cafe, 10) + corazon(42, 41, .65, oro)),
    fe: g("brilla", 0, c(50, 28, 24, "#ffe9a8")) + r(37, 46, 26, 42, crema, 3) + l("M37 56q8 6 10 -2", "#e6d5ad", 4) + l("M50 46v-8", tinta, 3) + g("llama", 0, f("M50 40 C36 34 42 22 51 8 C52 22 66 28 58 37 C55 40 53 41 50 40Z", oro) + f("M51 38 C45 34 48 28 52 22 C53 29 59 33 51 38Z", rojo)) + r(26, 87, 48, 6, cafe, 3),
  };
})();
