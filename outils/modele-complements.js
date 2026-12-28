/* Sections 8 à 12 des pages d'analyse : achats d'initiés, autocontrôle, flux d'exploitation, dettes par échéance,
   immobilier. Données : outils/dossiers.js. Tous les totaux, moyennes et prix unitaires sont calculés ici. */
const DOSSIERS = require("./dossiers.js");
const DATE = "27 décembre 2026";

const nb = (x, d = 0) => (Number.isFinite(x) ? new Intl.NumberFormat("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d }).format(x).replace(/^-/, "−") : "n.d.");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const somme = (l) => l.reduce((s, x) => s + x, 0);
const connu = (x) => Number.isFinite(x);

/** Synthèse chiffrée d'un dossier (utilisée par la page et par les tests). */
function calculer(id) {
  const d = DOSSIERS[id];
  const achats = (d.inities.achats || []).map((a) => ({ ...a, prix: connu(a.montant) ? (a.montant * 1e6) / a.nb : a.cours }));
  const retenus = achats.filter((a) => !a.hors), avecPrix = retenus.filter((a) => connu(a.prix));
  const prog = d.auto.programmes.map((p) => ({ ...p, prix: connu(p.nb) ? (p.montant * 1e6) / p.nb : null }));
  const an = d.flux.annees, op = an.filter((a) => connu(a[1])), capex = op.filter((a) => connu(a[2]));
  const dernieres = op.slice(-10);
  const lignes = d.dettes.lignes.map(([n, v]) => ({ n, v, total: somme(v) }));
  return {
    achats, titresAchetes: somme(retenus.map((a) => a.nb)), titresAvecPrix: somme(avecPrix.map((a) => a.nb)),
    coursMoyen: avecPrix.length ? somme(avecPrix.map((a) => a.nb * a.prix)) / somme(avecPrix.map((a) => a.nb)) : null,
    prog, partAuto: d.auto.detenues / d.auto.emises, enCirculation: d.auto.emises - d.auto.detenues - (d.auto.fiducie || 0),
    op, capex, avecCapex: capex.length >= 5, dernieres, moyenne: somme(dernieres.map((a) => a[1])) / dernieres.length, cumul: somme(dernieres.map((a) => a[1])),
    negatives: op.filter((a) => a[1] < 0).map((a) => a[0]),
    dettes: lignes, totauxDettes: d.dettes.colonnes.map((_, i) => somme(lignes.map((l) => l.v[i]))), totalDettes: somme(lignes.map((l) => l.total)),
  };
}

const table = (tetes, lignes, classe = "") => `<div class="tableau-cadre"><table class="table-simple table-dossier${classe}">
      <thead><tr>${tetes.map((t, i) => `<th scope="col"${i ? ' class="num"' : ""}>${t}</th>`).join("")}</tr></thead>
      <tbody>${lignes.map((l) => `<tr${l.total ? ' class="total"' : ""}>${l.c.map((x, i) => `<td${i ? ' class="num"' : ""}>${x}</td>`).join("")}</tr>`).join("")}</tbody>
    </table></div>`;
const puces = (l) => (l.length ? `<ul>${l.map((x) => `\n      <li>${x}</li>`).join("")}\n    </ul>` : "");

/** Histogramme des flux d'exploitation (une version large, une version étroite pour téléphone). */
function histogramme(d, etroit) {
  const an = d.flux.annees, W = etroit ? 340 : 660, H = 190, G = 6, haut = 26, bas = 26;
  const vals = an.map((a) => a[1]).filter(connu), max = Math.max(0, ...vals), min = Math.min(0, ...vals);
  const Y = (x) => haut + ((max - x) * (H - haut - bas - (min < 0 ? 14 : 0))) / (max - min), pas = (W - 2 * G) / an.length, l = Math.min(pas - (etroit ? 6 : 14), 40);
  const o = [`<svg class="echelle barres ${etroit ? "echelle-etroite" : "echelle-large"}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Flux d'exploitation par exercice, en ${d.unite}. Les valeurs figurent dans le tableau qui suit.">`];
  an.forEach(([a, x], i) => {
    const cx = G + pas * (i + 0.5);
    if (connu(x)) {
      const y0 = Y(0), y = Y(x), h = Math.max(1, Math.abs(y - y0)), r = Math.min(4, h), g = cx - l / 2, dr = cx + l / 2;
      const p = x >= 0 ? `M${g.toFixed(1)} ${y0.toFixed(1)}V${(y + r).toFixed(1)}q0 ${-r} ${r} ${-r}H${(dr - r).toFixed(1)}q${r} 0 ${r} ${r}V${y0.toFixed(1)}Z` : `M${g.toFixed(1)} ${y0.toFixed(1)}V${(y - r).toFixed(1)}q0 ${r} ${r} ${r}H${(dr - r).toFixed(1)}q${r} 0 ${r} ${-r}V${y0.toFixed(1)}Z`;
      o.push(`<path class="barre${x < 0 ? " negative" : ""}" d="${p}"><title>${a} : ${nb(x, d.dec)} ${d.unite}</title></path>`);
      if (!etroit || x === max || x === min || i === an.length - 1) o.push(`<text class="valeur" x="${cx.toFixed(1)}" y="${(x >= 0 ? y - 6 : y + 14).toFixed(1)}" text-anchor="middle">${nb(x, d.dec)}</text>`);
    } else o.push(`<text class="graduation" x="${cx.toFixed(1)}" y="${(Y(0) - 6).toFixed(1)}" text-anchor="middle">n.d.</text>`);
    o.push(`<text class="graduation" x="${cx.toFixed(1)}" y="${H - 6}" text-anchor="middle">${etroit ? "’" + String(a).slice(2) : a}</text>`);
  });
  o.push(`<line class="axe" x1="${G}" x2="${W - G}" y1="${Y(0).toFixed(1)}" y2="${Y(0).toFixed(1)}"/></svg>`);
  return o.join("");
}

/** Retourne { tete, sections, sources } pour la page `id`. P : fiche publiée (pour rapprocher dettes et trésorerie). */
function complements(id, P) {
  const d = DOSSIERS[id];
  if (!d) return { tete: "", sections: "", sources: "" };
  const c = calculer(id), u = d.unite, enMd = u.startsWith("Md"), tres = P.fiches.vann.tresorerie / (enMd ? 1000 : 1);
  const prix = (x, k = d.decCours) => (connu(x) ? nb(x, k) + " " + d.monnaie : "n.d.");

  // 8. Initiés
  const I = d.inities, dMt = d.monnaie === "₩" ? 0 : 2;
  let inities = `<p>${I.intro}</p>`;
  if (c.achats.length) {
    const lignes = c.achats.map((a) => ({ c: [`${esc(a.date)}${a.hors ? "*" : ""}<br><span class="note">${esc(a.qui)}</span>`, nb(a.nb), prix(a.prix), connu(a.prix) ? nb((a.nb * a.prix) / 1e6, dMt) : "n.d."] }));
    lignes.push({ total: true, c: ["Total sur trois ans", nb(c.titresAchetes), prix(c.coursMoyen), c.titresAvecPrix ? nb((c.coursMoyen * c.titresAvecPrix) / 1e6, dMt) : "n.d."] });
    inities += "\n    " + table(["Date et acheteur", "Titres achetés", "Cours moyen", `Montant (M${d.monnaie})`], lignes);
    const n = [];
    if (c.titresAvecPrix && c.titresAvecPrix < c.titresAchetes) n.push(`Cours moyen et montant du total : sur les ${nb(c.titresAvecPrix)} titres dont le prix est connu.`);
    if (c.achats.some((a) => a.hors)) n.push("* Juste avant la fenêtre de trois ans (elle commence le 27 décembre 2023) : pour information, hors total.");
    n.push(`Cours retenu dans cette analyse : ${prix(P.fiches.vann.cours, P.fiches.vann.cours % 1 ? 2 : 0)}.`);
    inities += `\n    <p class="note">${n.join(" ")}</p>`;
  }
  if (I.detentions) {
    const k = I.detentions.colonnes;
    inities += "\n    " + table(["Actions détenues", ...k, "Variation"], I.detentions.lignes.map((l) => {
      const v = l.slice(1), a = v.find(connu), b = v[v.length - 1];
      return { c: [esc(l[0]), ...v.map((x) => nb(x)), connu(b) ? "+" + nb(b - a) : "–"] };
    }));
  }
  inities += "\n    " + puces(I.notes);

  // 9. Autocontrôle
  const A = d.auto;
  let auto = table([`Au ${A.date}`, "Actions", "Part du capital"], [
    { c: ["Actions émises", nb(A.emises), "100 %"] }, { c: ["Actions auto-détenues", nb(A.detenues), nb(c.partAuto * 100, 1) + " %"] },
    ...(A.fiducie ? [{ c: ["Fiducie des salariés", nb(A.fiducie), nb((A.fiducie / A.emises) * 100, 1) + " %"] }] : []),
    { total: true, c: ["Actions en circulation", nb(c.enCirculation), nb((c.enCirculation / A.emises) * 100, 1) + " %"] }]);
  if (c.prog.length) auto += "\n    " + table(["Rachats", "Titres rachetés", `Montant (${enMd ? "Md" + d.monnaie : u})`, "Prix moyen"], c.prog.map((p) => ({ c: [esc(p.periode), nb(p.nb), nb(p.montant / (enMd ? 1000 : 1), 1), prix(p.prix)] })));
  auto += "\n    " + puces(A.notes);

  // 10. Flux d'exploitation
  const F = d.flux, neg = c.negatives.length;
  const flux = `<p>${c.dernieres.length === 10 ? "Sur les dix derniers exercices" : `Sur les ${c.dernieres.length} exercices trouvés`}, l'activité a produit <strong>${nb(c.cumul, d.dec)} ${u}</strong>, soit <strong>${nb(c.moyenne, d.dec)} ${u} par an</strong> en moyenne. ${neg ? `Exercice${neg > 1 ? "s" : ""} négatif${neg > 1 ? "s" : ""} : ${c.negatives.join(" et ")}.` : "Aucun exercice négatif."}</p>
    ${histogramme(d, false)}${histogramme(d, true)}
    <p class="note">Flux de trésorerie d'exploitation, en ${u}. Exercices clos fin ${F.fin}.${c.avecCapex ? " Dans le tableau, « investi » désigne les achats d'usines, de machines et d'immeubles, et « reste » ce qui subsiste après eux." : ""}</p>
    ${table(["Exercice", "Flux d'exploitation", ...(c.avecCapex ? ["Investi", "Reste"] : [])], F.annees.filter((a) => connu(a[1])).map(([a, x, k]) => ({ c: [a, nb(x, d.dec), ...(c.avecCapex ? [nb(k ?? NaN, d.dec), nb(connu(k) ? x - k : NaN, d.dec)] : [])] })))}
    ${puces(F.notes)}`;

  // 11. Dettes
  const E = d.dettes, seule = E.colonnes.length === 1, z = (x) => (x === 0 ? "–" : x < 0.05 && E.dec === 1 ? "< 0,1" : nb(x, E.dec));
  const dettes = `<p class="note">Au ${E.date}, en ${u}. Trésorerie et placements au dernier bilan : ${nb(tres, d.dec)} ${u}.</p>
    ${table(["Dette", ...E.colonnes, ...(seule ? [] : ["Total"])], [...c.dettes.map((l) => ({ c: [esc(l.n), ...l.v.map(z), ...(seule ? [] : [z(l.total)])] })), { total: true, c: ["Total", ...c.totauxDettes.map(z), ...(seule ? [] : [z(c.totalDettes)])] }])}
    ${puces(E.notes)}`;

  // 12. Immobilier
  const M = d.immo, dm = M.types?.dec ?? 1;
  let immo = `<p>${M.intro}</p>`;
  if (M.types) immo += "\n    <h3>" + esc(M.types.titre) + "</h3>\n    " + table([`En ${u}`, M.types.cout || "Prix d'acquisition", "Amorti", "Valeur nette"], M.types.lignes.map(([n, a, b, v]) => ({ c: [esc(n), nb(a ?? NaN, dm), b === 0 ? "–" : nb(b ?? NaN, dm), nb(v ?? NaN, dm)] })));
  if (M.sites) {
    const det = M.sites.lignes.some((l) => connu(l[4])), dep = M.sites.lignes.some((l) => l[1]), garder = [true, dep, true, true, true, det, det], g = (l) => l.filter((_, i) => garder[i]);
    immo += `\n    <h3>${esc(M.sites.titre || "Site par site")}</h3>\n    <p class="note">En ${u}, au ${esc(M.sites.date)}.${det ? " Bâtiments et machines : valeur nette, après amortissement." : ""}</p>\n    ` + table(g(["Site", "Depuis", "Terrain (m²)", "Coût du terrain", "Coût par m²", "Bâtiments", "Machines"]), M.sites.lignes.map(([n, a, s, t, b, k]) => ({ c: g([esc(n), a || "n.d.", nb(s), nb(t, 1), prix((t * (enMd ? 1e9 : 1e6)) / s, 0), nb(b ?? NaN, 1), nb(k ?? NaN, 1)]) })), det ? " table-large" : "");
  }
  if (M.libre) immo += "\n    <h3>" + esc(M.libre.titre) + "</h3>\n    " + table(["", ...M.libre.colonnes], M.libre.lignes.map(([n, ...v]) => ({ c: [esc(n), ...v.map((x) => typeof x === "string" ? x : nb(x ?? NaN, M.libre.dec || 0))] })));
  if (M.acquisitions) immo += "\n    <h3>Achats connus</h3>\n    " + table(["Bien ou société", "Date", "Prix payé"], M.acquisitions.map((l) => ({ c: l.map(esc) })), " table-texte");
  immo += "\n    " + puces(M.notes);

  const B = d.bref, S = [["inities", "8. Les achats d'initiés sur trois ans", inities, "Achats d'initiés"], ["autocontrole", "9. Actions auto-détenues, rachats et annulations", auto, "Actions auto-détenues"], ["flux", "10. La trésorerie produite par l'activité sur dix ans", flux, "Trésorerie d'exploitation"], ["dettes", "11. Les dettes par échéance", dettes, "Dettes"], ["immobilier", "12. L'immobilier détenu, par nature", immo, "Immobilier"]];
  const cles = { inities: "inities", autocontrole: "auto", flux: "flux", dettes: "dettes", immobilier: "immo" };
  return {
    tete: `<section class="bloc" id="dossier">
    <h2>Dossier complémentaire (${d.releve || DATE})</h2>
    <ul>${S.map(([k, , , t]) => `\n      <li><a href="#${k}">${t}</a> : ${B[cles[k]]}</li>`).join("")}
    </ul>
    <p class="note">« n.d. » : donnée non publiée ou non trouvée. Elle n'entre dans aucun total.</p>
  </section>
`,
    sections: S.map(([k, t, h]) => `<section class="bloc" id="${k}">
    <h2>${t}</h2>
    ${h}
  </section>
`).join("\n  "),
    sources: d.sources.map((x) => `\n      <li>Dossier complémentaire : ${x}</li>`).join(""),
  };
}

module.exports = { complements, calculer, DOSSIERS };
