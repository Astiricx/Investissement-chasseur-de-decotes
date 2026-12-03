/* Génère la page de synthèse de Ferronordic (FNM, Nasdaq Stockholm), analysée le 3 décembre 2026.
   Données : fiche « fnm-ferronordic » de js/analyses-publiees.js ; calculs : js/calc.js et js/methodes.js.
   Usage : node outils/analyse-fnm-ferronordic.js [racine du dépôt] */
"use strict";
const path = require("path");
const { genererPage } = require("./modele-analyse.js");
const racine = process.argv[2] || path.join(__dirname, "..");

const EUR = 11.228; // BCE, 02/12/2026
const FLOTTE = 1765; // flotte de location au 30/09/2026 (États-Unis 1 489, Allemagne 276), MSEK
const RESULTAT_12M = -199 + 214 + 155; // 2025 − neuf mois 2025 + neuf mois 2026, MSEK
const lien = (url, texte) => `<a href="${url}">${texte}</a>`;
const RES = "https://ferronordic.com/public/resources/";

const config = {
  id: "fnm-ferronordic", titre: "Ferronordic (FNM, Nasdaq Stockholm)", titreCourt: "Ferronordic (FNM)",
  unite: "SEK", uniteLongue: "couronnes suédoises", eur: EUR, classeVerdict: "v-exclue", decimalesParAction: 1,
  tauxSansRisque: "obligation d'État suédoise à 10 ans, 3,04 % (2 décembre 2026)",
  noteRapp: "Exercices clos fin décembre, en millions de couronnes sauf mention (dividende et cours en couronnes). Chiffres des rapports annuels et des rapports de fin d'année. Le Ferronordic d'avant 2023 (Russie) et celui d'aujourd'hui (États-Unis, Allemagne, Kazakhstan) ne sont pas comparables : chiffre d'affaires, frais et stocks ne sont retenus que pour 2024 (chiffres retraités en 2025) et 2025. Fonds propres 2018-2020 = fonds propres par action publiés × 14 532 434 actions.",
  sousTitre: ({ m, v }) => `Analyse selon la méthode des Daubasses · 3 décembre 2026 · cours de clôture du 2 décembre : ${m(v.cours)} · bilan consolidé au 30 septembre 2026`,
  sectionTete: ({ m, r, v, nb, sig }) => {
    const zone = r.vantParAction / 1.2, ec = (x) => sig(x / v.cours - 1, 0), bpa = RESULTAT_12M / v.nbActions;
    const lignes = [
      ["Début de la zone de vente : VANT ÷ 1,2 (potentiel restant sous 20 %)", zone, "vg"],
      ["Objectif de vente de la méthode : VANT au 30 septembre 2026", r.vantParAction, "ok"],
      ["Cours de clôture du 2 décembre 2026", v.cours, ""],
    ];
    return `<section class="bloc" id="objectif-sortie">
    <h2>Objectif de sortie (3 décembre 2026)</h2>
    <p>La méthode fixe l'objectif de vente à la VANT, soit <strong>${m(r.vantParAction)}</strong>, et fait vendre dès que le cours dépasse environ <strong>${m(zone)}</strong>. Avec un cours de ${m(v.cours)}, <strong>ces deux seuils sont déjà dépassés</strong> : pour une ligne détenue, la règle de vente est déclenchée.</p>
    <div class="tableau-cadre"><table class="table-simple">
      <thead><tr><th scope="col">Repère</th><th scope="col" class="num">Par action</th><th scope="col" class="num">Écart avec le cours</th></tr></thead>
      <tbody>${lignes.map(([n, x, c]) => `<tr><td>${n}</td><td class="num ${c}">${m(x)}</td><td class="num">${x === v.cours ? "–" : ec(x)}</td></tr>`).join("")}</tbody>
    </table></div>
    <ul>
      <li><strong>Les trois règles de vente sont déclenchées :</strong> le cours dépasse la VANT de ${sig(v.cours / r.vantParAction - 1, 0)} (donc aussi le seuil des 20 % de potentiel restant), et la solvabilité maison (${nb(r.solvabilite * 100, 1)} %) est sous le minimum de 40 %. Une seule suffirait.</li>
      <li><strong>Pourquoi le cours est si haut :</strong> le marché ne regarde pas les actifs mais la croissance américaine (chantiers routiers, centres de données, réseaux électriques). Sur douze mois glissants, le résultat net est d'environ ${nb(RESULTAT_12M)} MSEK, soit environ ${m(Math.round(bpa * 10) / 10)} par action : le cours vaut environ ${nb(v.cours / bpa, 1)} fois ce bénéfice. C'est un raisonnement de croissance, que la méthode ne suit pas.</li>
      <li><strong>Un objectif qui monte lentement :</strong> sans dividende, la VANT grossit du bénéfice, soit environ ${m(Math.round(bpa))} par an à ce rythme (hors effets de change). À cours inchangé, il faudrait près de ${nb((v.cours - r.vantParAction) / bpa)} ans pour que la VANT rattrape le cours.</li>
    </ul>
  </section>`;
  },
  verdictTexte: () => `Hors méthode : la VANN et la VANE sont négatives, et la solvabilité maison est sous 40 %.`,
  verdictDetail: ({ m, r, sig, v }) => `Les dettes (3 186 MSEK) dépassent l'actif courant (1 870 MSEK) : la VANN vaut ${m(r.vannParAction)} par action et la VANE ${m(r.vaneParAction)}. Aucune marge de sécurité au sens de la méthode ; le cours (${m(v.cours)}) dépasse même la VANT (${m(r.vantParAction)}) de ${sig(v.cours / r.vantParAction - 1, 0)}.`,
  enBref: ({ m, nb, v, r }) => [
    `<strong>Un ancien dealer Volvo en Russie devenu américain :</strong> l'activité russe a été vendue fin 2022 (1 320 MSEK) ; depuis fin 2023, Ferronordic vend et loue des engins Volvo aux États-Unis (Rudd Equipment), et distribue des camions en Allemagne et des engins au Kazakhstan.`,
    `<strong>Une société endettée :</strong> dette nette de 1 861 MSEK fin septembre 2026 (2,8 fois l'excédent brut d'exploitation), 2 593 MSEK d'actifs donnés en garantie à Volvo Financial Services et JPMorgan Chase, et des fonds propres qui ne couvrent que 32 % du bilan.`,
    `<strong>Une reprise réelle :</strong> sur neuf mois 2026, ventes de 3 902 MSEK (+16 %), résultat d'exploitation de 174 MSEK (46 un an plus tôt) et bénéfice de 155 MSEK, après trois années de pertes (2023 à 2025).`,
    `<strong>Un cours qui a presque triplé :</strong> 43,40 SEK fin 2025, ${m(v.cours)} aujourd'hui, soit ${nb(v.cours * v.nbActions, 0)} MSEK de capitalisation. Le cours vaut ${nb(v.cours / r.vantParAction, 2)} fois la VANT.`,
    `<strong>Direction (RAPP) :</strong> 4 ratios conformes sur 4, mais sur des bases fragiles : deux exercices comparables seulement, et une création de valeur qui doit beaucoup à la vente russe de 2022. Depuis, les fonds propres par action ont reculé de 128,9 à 89,9 SEK (2025).`,
    `<strong>Ni dividende ni rachat</strong> depuis le dividende de 7,50 SEK versé en 2023. Quatre actionnaires détiennent plus de 60 % du capital.`,
  ],
  societe: () => `<p>Ferronordic AB, société suédoise cotée à Stockholm, a été pendant plus de dix ans le concessionnaire de Volvo Construction Equipment en Russie. Après l'invasion de l'Ukraine, Volvo a mis fin au contrat (août 2022) et Ferronordic a vendu ses filiales russes, le 23 décembre 2022, à une société du groupe de crédit-bail russe GILK, pour 9,2 milliards de roubles (environ 1 320 MSEK). Le contrat lui laisse une option pour racheter jusqu'à 75,1 % de ces filiales pendant sept ans.</p>
    <p>Le groupe a réinvesti aux États-Unis : achat de Rudd Equipment, concessionnaire Volvo d'engins de chantier, consolidé depuis le 1er décembre 2023, puis de Housby Heavy dans l'Iowa (finalisé en février 2026). Il distribue aussi des camions Volvo et Renault Trucks en Allemagne et des engins au Kazakhstan. 831 salariés à fin septembre 2026.</p>
    <div class="tableau-cadre"><table class="table-simple">
      <thead><tr><th scope="col">Neuf mois 2026</th><th scope="col" class="num">Ventes du 3e trim. (MSEK)</th><th scope="col" class="num">Résultat d'exploitation, 9 mois (MSEK)</th></tr></thead>
      <tbody>
        <tr><td>États-Unis</td><td class="num">810</td><td class="num">203</td></tr>
        <tr><td>Allemagne</td><td class="num">376</td><td class="num">15</td></tr>
        <tr><td>Kazakhstan</td><td class="num">31</td><td class="num">7</td></tr>
        <tr><td>Frais de groupe</td><td class="num">–</td><td class="num">−51</td></tr>
        <tr class="total"><td>Groupe</td><td class="num">1 216</td><td class="num">174</td></tr>
      </tbody>
    </table></div>
    <p>Résultats : chiffre d'affaires de 4 566 MSEK en 2025 (4 880 en 2024), résultat d'exploitation de 77 MSEK, mais perte nette de 199 MSEK, à cause de 185 MSEK de pertes de change (baisse du dollar) et de 125 MSEK de frais financiers. Sur neuf mois 2026, bénéfice de 155 MSEK, dont 37 MSEK de gains de change au troisième trimestre.</p>
    <p>Actionnariat (30 septembre 2026, 14 532 434 actions, une seule catégorie) : Per Arwidsson et personnes liées 24,9 % ; Skandinavkonsult i Stockholm AB (personne liée à Håkan Eriksson) 17,5 % ; Arbona AB 12,4 % ; Lars Corneliusson, directement et via ses sociétés, 7,1 % ; Avanza Pension 4,1 %. Environ 6 000 actionnaires.</p>`,
  noteBilan: () => `Bilan consolidé au 30 septembre 2026, en millions de couronnes. Source : rapport du troisième trimestre publié le 11 novembre 2026.`,
  lignesBilan: ({ v }) => [
    ["Trésorerie", v.tresorerie],
    ["Créances clients et autres", v.creances],
    ["Stocks (machines, camions, pièces)", v.stocks],
    ["Charges constatées d'avance", v.autresActifsCourants],
    ["Total de l'actif courant", v.tresorerie + v.creances + v.stocks + v.autresActifsCourants, true],
    ["Dettes totales (dont emprunts 1 868, loyers 102, fournisseurs 930, impôts différés 259)", v.dettesTotales],
    ["Intérêts minoritaires", v.minoritaires],
    ["Capitaux propres", v.capitauxPropres],
    ["Immobilisations incorporelles (écarts d'acquisition compris)", v.incorporels],
    ["Impôts différés actifs", v.impotsDifferesActifs],
    ["Total du bilan", v.totalBilan],
    ["Immobilier (terrains et bâtiments, valeur nette)", v.immeublesPrixAchat],
    ["Flotte de location (non retenue par la règle)", FLOTTE],
  ],
  noteBilan2: () => `Le rapport trimestriel ne publie pas le coût d'origine de l'immobilier : sa valeur nette (426 MSEK) est retenue. La flotte de location (1 765 MSEK, dont 1 489 aux États-Unis) est une immobilisation : la règle ne la compte pas. Les stocks ont bondi depuis décembre (878 → 1 187 MSEK), surtout des machines destinées à cette flotte.`,
  retraitement: ({ R, nb }) => `Aucune décote. La durée de stockage est tombée de ${nb(R.stocks.debut)} jours en 2024 à ${nb(R.stocks.fin)} jours en 2025. Elle remonte en 2026 avec les achats de machines, mais une décote ne changerait rien : la VANN est déjà négative.`,
  scenarios: [
    ["Retenu : règle stricte", {}],
    ["Flotte de location comptée comme un stock, décotée de 30 %", { autresActifsCourants: 8 + 0.7 * FLOTTE }],
    ["Flotte de location comptée à sa valeur comptable", { autresActifsCourants: 8 + FLOTTE }],
  ],
  sensibilite: ({ m, scen, pct }) => `<p>Même en comptant la flotte de location comme un stock revendable, ce qui est généreux, la VANN reste négative avec une décote de 30 % (${m(scen[1][1].vannParAction)} par action), et ne dépasse pas ${m(scen[2][1].vannParAction)} sans décote : le cours en vaudrait encore ${pct(scen[2][1].coursSurVann)}. Aucune hypothèse raisonnable ne fait de Ferronordic une valeur décotée sur ses actifs : c'est l'endettement, pas une erreur de mesure, qui écarte le titre.</p>`,
  constats: {
    actions: ({ nb }) => `${nb(14.532434, 3)} millions d'actions chaque année depuis 2018 : ni émission ni rachat. Le programme de bons de souscription a expiré sans être exercé en décembre 2025.`,
    frais: ({ pct, R }) => `${pct(R.frais.debut)} → ${pct(R.frais.fin)} du chiffre d'affaires (2024 retraité, 2025) : stable, mais sur deux exercices seulement.`,
    stocks: ({ nb, R }) => `${nb(R.stocks.debut)} → ${nb(R.stocks.fin)} jours entre 2024 et 2025. En 2026, les stocks remontent (1 187 MSEK fin septembre).`,
    creation: ({ nb, m, sig, pct, R, rf }) => `(${nb(R.creation.fin, 1)} − ${nb(R.creation.debut, 1)}) + ${nb(R.creation.dividendes, 1)} SEK de dividendes = ${m(Math.round(R.creation.creation * 10) / 10)} en ${R.creation.annees} ans, soit ${sig(R.creation.rendement)} par an, au-dessus du seuil (${pct(rf.tsr + 0.03, 2)}), alors que le cours de fin d'année a baissé (${sig(R.creation.hausseCours)} par an). Mais tout vient de la période russe : les fonds propres par action culminent à 128,9 SEK en 2022, après la vente, puis reculent chaque année jusqu'à 89,9 SEK en 2025 (103,5 SEK fin septembre 2026).`,
  },
  horsFormules: ({ m }) => [
    `<strong>La dette commande tout :</strong> 1 868 MSEK d'emprunts, dont 1 156 à moins d'un an, et 2 593 MSEK d'actifs donnés en garantie. La croissance (flotte de location, acquisitions) se finance à crédit : en 2026, les flux de trésorerie d'exploitation sur neuf mois sont négatifs (−47 MSEK).`,
    `<strong>Le dollar :</strong> les États-Unis font l'essentiel des ventes et des profits. Une baisse du dollar face à la couronne réduit la valeur des actifs et a coûté 185 MSEK de pertes de change en 2025.`,
    `<strong>L'héritage russe :</strong> l'option de rachat des anciennes filiales (jusqu'à 75,1 %, pendant sept ans à partir de fin 2022) n'apparaît plus dans les rapports récents. Elle n'est pas comptée ici.`,
    `<strong>Ce que voit le marché :</strong> un concessionnaire Volvo bien placé sur les chantiers américains (routes, centres de données, réseaux électriques), dont les profits remontent vite. Le cours a presque triplé depuis fin 2025 ; il anticipe une croissance qui reste à confirmer.`,
    `<strong>Actionnariat concentré :</strong> quatre actionnaires détiennent plus de 60 % du capital, ce qui limite le flottant mais aligne les dirigeants historiques sur les autres actionnaires.`,
  ],
  liquidite: () => `Titre assez liquide pour une petite valeur : environ 26 000 actions échangées par jour en moyenne (Google Finance, octobre 2026), soit à peu près 3 MSEK (environ 290 000 €).`,
  titrePlan: "Ce que dit la méthode, pour un détenteur comme pour un acheteur",
  ligneAchat: ({ m, v, nb }) => `Pas d'achat : la VANN et la VANE sont négatives et la solvabilité est sous 40 %. Le titre ne redeviendrait éligible qu'avec un bilan beaucoup moins endetté. Pour information, une action vaut environ ${nb(v.cours / EUR, 2)} € (1 € = ${nb(EUR, 3)} SEK), et le titre, coté dans l'Union européenne, peut en principe être logé dans un PEA (à vérifier auprès du courtier).`,
  planPlus: () => [
    `Pour une ligne détenue, la méthode demande de vendre : le cours dépasse la VANT et la solvabilité est sous 40 %. Vendre par ordres à cours limité, sur plusieurs séances si la ligne est importante.`,
    `Garder le titre en pariant sur la croissance américaine, c'est sortir de la méthode. Dans ce cas, suivre au moins la dette nette, les flux de trésorerie, le dollar et la marge américaine à chaque trimestre (prochaine publication : rapport de fin d'année 2026, vers février 2027).`,
  ],
  noteEchelle: () => `Pas de zone d'achat : la VANN et la VANE sont négatives. Valeurs par action, en couronnes suédoises.`,
  sources: () => [
    lien(RES + "Ferronordic-Interim-report-July-1-September-30-2026.pdf", "Rapport du 3e trimestre 2026 (11/11/2026) : bilan, segments, immobilisations, garanties"),
    lien("https://ferronordic.com/investor-relations/press-releases/interim-report-july-1-september-30-2026/", "Communiqué du 11/11/2026 : chiffres clés du trimestre"),
    lien(RES + "Ferronordic-Year-end-report-January-1-December-31-2025_2026-02-12-061916_abgc.pdf", "Rapport de fin d'année 2025 : comptes 2025 et 2024 retraité"),
    lien(RES + "Ferronordic-Year-end-report-1-January-31-December-2024_2025-02-19-231452_pbei.pdf", "Rapport de fin d'année 2024 : comptes 2024 et 2023, dividende versé en 2023"),
    lien(RES + "Ferronordic-Annual-Report-2022.pdf", "Rapport annuel 2022 : chiffres par action 2018-2022, vente russe"),
    lien(RES + "Ferronordic-Annual-and-sustainability-report-2023.pdf", "Rapport annuel 2023 : cours de fin d'année 2019-2023"),
    lien("https://ferronordic.com/investor-relations/press-releases/ferronordic-sells-its-russian-business/", "Vente de l'activité russe (23/12/2022)"),
    lien("https://www.volvogroup.com/en/news-and-media/news/2023/dec/volvo-ce-dealer-rudd-equipment-acquired-by-ferronordic.html", "Groupe Volvo : rachat de Rudd Equipment, concessionnaire Volvo CE (décembre 2023)"),
    lien("https://ferronordic.com/investor-relations/stock-info/", "Ferronordic : nombre d'actions et principaux actionnaires (30/09/2026)"),
    lien("https://www.marketscreener.com/quote/stock/FERRONORDIC-AB-38495655/valuation/", "MarketScreener : cours de référence de fin 2024 (59,00 SEK) et de fin 2025 (43,40 SEK)"),
    lien("https://omxsum.com/aktie/FNM.ST", "OMXsum : cours du 3 décembre 2026 (122 SEK en séance, −2 SEK sur la clôture du 2 décembre)"),
    lien("https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-sek.en.html", "BCE : 1 € = 11,228 SEK (02/12/2026)"),
    lien("https://tradingeconomics.com/sweden/government-bond-yield", "Trading Economics : taux suédois à 10 ans, 3,04 % (02/12/2026)"),
  ],
};

const { r, rapp } = genererPage(racine, config);
console.log(config.id, Math.round(r.vannParAction), r.verdict.code, JSON.stringify(rapp.synthese));
