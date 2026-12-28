/* Génère la page de synthèse de Norsk Hydro (NHY, Oslo Børs), analysée le 27 décembre 2026.
   Données : fiche « nhy-norsk-hydro » de js/analyses-publiees.js ; calculs : js/calc.js et js/methodes.js.
   Usage : node outils/analyse-nhy-norsk-hydro.js [racine du dépôt] */
"use strict";
const path = require("path");
const { genererPage } = require("./modele-analyse.js");
const racine = process.argv[2] || path.join(__dirname, "..");

const EUR = 10.625; // 1 € = 10,625 NOK (Norges Bank, 23/12/2026)
// Douze mois à fin septembre 2026 = année 2025 − neuf mois 2025 + neuf mois 2026, MNOK (bénéfice par action en NOK).
const EBE_12M = 28889 - 23303 + 26680, BPA_12M = 5.02 - 4.33 + 6.56, FLUX_LIBRE_12M = 5900;
const DETTE_NETTE = 15363, DIVIDENDE = 3.0, PARTICIPATIONS = 21327, IMPOTS_DIFFERES = 5899;
const lien = (url, texte) => `<a href="${url}">${texte}</a>`;
const HY = "https://www.hydro.com/";

const config = {
  id: "nhy-norsk-hydro", titre: "Norsk Hydro (NHY, Oslo Børs)", titreCourt: "Norsk Hydro (NHY)",
  unite: "NOK", uniteLongue: "couronnes norvégiennes", eur: EUR, classeVerdict: "v-exclue", decimales: 2, decimalesParAction: 2, decimalesDividende: 2,
  tauxSansRisque: "obligation d'État norvégienne à 10 ans, 4,185 % (8 décembre 2026)",
  noteRapp: "Exercices clos fin décembre, montants en couronnes norvégiennes. Chiffres des rapports annuels 2018 à 2025. La société classe ses charges par nature : le coût des ventes est ici celui des matières premières et de l'énergie, et les frais réunissent le personnel et les autres charges. Dividende proposé au titre de chaque exercice (2021 : 1,45 NOK exceptionnel compris). L'activité de laminage, vendue en 2021, est comptée dans les ventes jusqu'en 2019.",
  sousTitre: ({ m, v }) => `Analyse selon la méthode des Daubasses · 27 décembre 2026 · dernier cours du 23 décembre : ${m(v.cours)} · bilan consolidé (non audité) au 30 septembre 2026`,
  sectionTete: ({ m, r, v, nb, sig, pct }) => {
    const zone = r.vantParAction / 1.2, ec = (x) => sig(x / v.cours - 1, 0), ve = r.capitalisation + DETTE_NETTE + v.minoritaires;
    const lignes = [
      ["Prix d'achat maximal de la méthode (70 % de la VANE)", r.prixMaxNetEstate, "ko"],
      ["Début de la zone de vente : VANT ÷ 1,2", zone, "vg"],
      ["VANT au 30 septembre 2026", r.vantParAction, "ok"],
    ];
    const reperes = [
      ["Cours ÷ bénéfice ajusté par action (7,25 NOK)", nb(v.cours / BPA_12M, 1) + " fois"],
      ["Valeur d'entreprise (dette comprise) ÷ excédent brut d'exploitation ajusté", nb(ve / EBE_12M, 1) + " fois"],
      ["Flux de trésorerie disponible ÷ capitalisation", pct(FLUX_LIBRE_12M / r.capitalisation)],
      ["Dividende 2025 ÷ cours (3,00 NOK)", pct(DIVIDENDE / v.cours)],
      ["Cours ÷ fonds propres par action", nb(r.capitalisation / v.capitauxPropres, 2) + " fois"],
    ];
    return `<section class="bloc" id="objectif-sortie">
    <h2>L'essentiel : des actifs réels, mais un cours au-dessus de leur valeur comptable</h2>
    <p>Norsk Hydro possède des usines, des barrages et peu d'incorporels. Sa valeur nette tangible (VANT) est donc solide : <strong>${m(r.vantParAction)}</strong> par action. Mais le cours de ${m(v.cours)} la dépasse de ${pct(v.cours / r.vantParAction - 1, 0)}. <strong>Selon la méthode, il n'y a pas de décote, et la règle de vente est déclenchée pour une ligne déjà détenue.</strong></p>
    <div class="tableau-cadre"><table class="table-simple">
      <thead><tr><th scope="col">Repère</th><th scope="col" class="num">Par action</th><th scope="col" class="num">Écart avec le cours</th></tr></thead>
      <tbody>${lignes.map(([n, x, c]) => `<tr><td>${n}</td><td class="num ${c}">${m(x)}</td><td class="num">${ec(x)}</td></tr>`).join("")}</tbody>
    </table></div>
    <p><strong>La réserve à connaître :</strong> les barrages norvégiens sont comptés à leur coût ancien. Pour que la VANT rejoigne le cours, il faudrait que les actifs valent environ ${nb((v.cours - r.vantParAction) * v.nbActions / 1000)} MdNOK de plus qu'au bilan. C'est possible, mais nous n'avons trouvé aucune évaluation indépendante pour le vérifier.</p>
    <h3>Ce que le marché paie aujourd'hui</h3>
    <div class="tableau-cadre"><table class="table-simple">
      <thead><tr><th scope="col">Repère, sur douze mois à fin septembre 2026</th><th scope="col" class="num">Valeur</th></tr></thead>
      <tbody>${reperes.map(([n, x]) => `<tr><td>${n}</td><td class="num">${x}</td></tr>`).join("")}</tbody>
    </table></div>
    <p><strong>Ces multiples flattent le titre.</strong> Ils reposent sur un aluminium à 3 228 $ la tonne en moyenne au troisième trimestre. Il valait 2 770 $ le 23 décembre, soit 14 % de moins. Pour une société cyclique, un multiple bas annonce souvent une baisse des bénéfices, pas une bonne affaire.</p>
  </section>`;
  },
  verdictTexte: () => `Hors méthode : ni Net-Net, ni Net-Estate. La VANN est négative et le cours dépasse la VANT.`,
  verdictDetail: ({ m, r, v, nb }) => `VANN de ${m(r.vannParAction)}, VANE de ${m(r.vaneParAction)} et VANT de ${m(r.vantParAction)} par action, pour un cours de ${m(v.cours)}. Le cours vaut ${nb(r.coursSurVane, 1)} fois la VANE, alors que la méthode exige 0,7 fois au plus.`,
  enBref: ({ nb, v, r, pct }) => [
    `<strong>Un groupe d'aluminium intégré :</strong> mine de bauxite et raffinerie d'alumine au Brésil, usines d'aluminium et barrages en Norvège, profilés dans 20 pays, recyclage. Capitalisation de ${nb(r.capitalisation / 1000)} MdNOK, soit environ ${nb(r.capitalisation / EUR / 1000, 1)} Md€.`,
    `<strong>Un bilan sain :</strong> solvabilité maison de ${pct(r.solvabilite)}, dette nette de 15,4 MdNOK, soit moins de six mois d'excédent brut d'exploitation.`,
    `<strong>Une très bonne année 2026 :</strong> bénéfice de 15,6 MdNOK sur neuf mois (+49 %), grâce au métal. La division aluminium a gagné 18,5 MdNOK avant amortissements, contre 7,7 un an plus tôt. L'alumine est tombée de 7,9 à 1,6.`,
    `<strong>Un cours en forte baisse :</strong> 120,40 NOK au plus haut le 3 juin, ${nb(v.cours, 2)} aujourd'hui (−45 %). Le marché anticipe le retour des usines du Golfe et de nouvelles capacités en Indonésie.`,
    `<strong>Direction (RAPP) : 3 ratios conformes, 1 à surveiller.</strong> Moins d'actions, frais et stocks tenus. La création de valeur est correcte, mais le cours a monté plus vite qu'elle.`,
    `<strong>Dividende :</strong> 3,00 NOK au titre de 2025, soit ${pct(DIVIDENDE / v.cours)}. Il varie beaucoup : 6,85 NOK pour 2021, 2,25 pour 2024. Le minimum prévu est de 1,25 NOK.`,
    `<strong>Des analystes divisés :</strong> en trois semaines, Deutsche Bank est passée à l'achat (objectif de 86 NOK) et JPMorgan à la vente (54 NOK).`,
  ],
  societe: () => `<p>Fondé en 1905, Norsk Hydro couvre toute la chaîne de l'aluminium. Son atout est l'électricité : 9,4 TWh de production hydraulique propre en année normale, pour environ 17,8 TWh consommés par an par le groupe. Le reste vient de contrats à long terme, et environ 90 % des besoins des usines norvégiennes sont couverts jusqu'en 2035.</p>
    <div class="tableau-cadre"><table class="table-simple">
      <thead><tr><th scope="col">Excédent brut d'exploitation ajusté, neuf mois (MNOK)</th><th scope="col" class="num">2025</th><th scope="col" class="num">2026</th></tr></thead>
      <tbody>
        <tr><td>Bauxite et alumine</td><td class="num">7 946</td><td class="num">1 552</td></tr>
        <tr><td>Énergie</td><td class="num">3 077</td><td class="num">1 698</td></tr>
        <tr><td>Aluminium</td><td class="num">7 702</td><td class="num">18 486</td></tr>
        <tr><td>Négoce et recyclage</td><td class="num">417</td><td class="num">698</td></tr>
        <tr><td>Profilés</td><td class="num">3 541</td><td class="num">3 951</td></tr>
        <tr><td>Autres et éliminations</td><td class="num">621</td><td class="num">296</td></tr>
        <tr class="total"><td>Groupe</td><td class="num">23 303</td><td class="num">26 680</td></tr>
      </tbody>
    </table></div>
    <p>Ce tableau montre l'intérêt et la limite de l'intégration : les divisions se compensent en partie, mais le résultat dépend toujours du prix du métal.</p>
    <p>Résultats 2025 : chiffre d'affaires de 208,0 MdNOK (203,6 en 2024) et bénéfice net part du groupe de 6,7 MdNOK (5,8). Le 25 novembre 2026, la société a annoncé des investissements réduits à 12,5 MdNOK en 2026 et la fin de son programme de couverture stratégique : elle sera donc plus exposée aux prix du marché.</p>
    <p>Capital : 1 978 489 136 actions émises, dont environ 1 967 millions en circulation. L'État norvégien détient 34,3 % du capital, et le fonds public Folketrygdfondet 7,2 % (fin 2025).</p>`,
  noteBilan: () => `Bilan consolidé au 30 septembre 2026, en millions de couronnes norvégiennes. Source : rapport du troisième trimestre, publié le 23 octobre 2026 (non audité).`,
  lignesBilan: ({ v }) => [
    ["Trésorerie (15 406) et placements à court terme (4 134)", v.tresorerie],
    ["Créances clients et autres", v.creances],
    ["Stocks", v.stocks],
    ["Autres actifs financiers courants", v.autresActifsCourants],
    ["Total de l'actif courant", v.tresorerie + v.creances + v.stocks + v.autresActifsCourants, true],
    ["Dettes hors provisions (dont emprunts et loyers 35 127 ; fournisseurs 24 269 ; impôts différés 5 899)", v.dettesTotales],
    ["Provisions à long terme (5 056) et retraites (8 471)", v.provisions],
    ["Intérêts minoritaires (surtout Alunorte)", v.minoritaires],
    ["Capitaux propres, part du groupe", v.capitauxPropres],
    ["Incorporels, écarts d'acquisition compris", v.incorporels],
    ["Impôts différés actifs (fin 2025)", v.impotsDifferesActifs],
    ["Total du bilan", v.totalBilan],
    ["Terrains et bâtiments : prix d'acquisition fin 2025, hors biens loués", v.immeublesPrixAchat],
  ],
  noteBilan2: () => `Le rapport trimestriel ne détaille ni les impôts différés actifs ni les immeubles : les chiffres de fin 2025 sont repris. Une partie des placements (environ 1,3 MdNOK) est bloquée en garantie de contrats. Les installations et machines, barrages compris (114,9 MdNOK au prix d'acquisition), ne sont pas comptées dans la VANE : la règle ne retient que les terrains et les bâtiments.`,
  retraitement: ({ R, nb }) => `Aucune décote. La durée de stockage est de ${nb(R.stocks.fin)} jours en 2025, contre ${nb(R.stocks.reference)} en moyenne les années précédentes : les stocks tournent mieux. De plus, l'aluminium et l'alumine se revendent facilement. Attention toutefois : les stocks ont monté à 31,1 MdNOK fin septembre, avec un métal plus cher qu'aujourd'hui.`,
  scenarios: [
    ["Retenu : règle stricte", {}],
    ["Stocks décotés de 20 % (prix du métal en baisse)", { decoteStocks: 0.2 }],
    ["Sans les impôts différés passifs (5 899 MNOK)", { dettesTotales: 80735 - IMPOTS_DIFFERES }],
    ["Participations (Qatalum, Lyse Kraft…) comptées avec 30 % de décote", { autresActifsCourants: 1884 + 0.7 * PARTICIPATIONS }],
  ],
  sensibilite: ({ m, scen, pct }) => `<p>La VANN reste négative dans tous les cas. Même la lecture la plus favorable, qui compte les participations dans d'autres sociétés comme si elles étaient vendables, donne ${m(scen[3][1].vannParAction)} par action. La VANE monterait alors à ${m(scen[3][1].vaneParAction)}, et le cours en vaudrait encore ${pct(scen[3][1].coursSurVane, 0)}, loin des 70 % exigés.</p>`,
  constats: {
    actions: ({ nb, sig, R }) => `${nb(R.actions.debut)} → ${nb(R.actions.fin)} millions (${sig(R.actions.variation)}) : trois programmes de rachat, suivis d'annulations, entre 2022 et 2025.`,
    frais: ({ pct, R }) => `${pct(R.frais.debut)} → ${pct(R.frais.fin)} des ventes, contre ${pct(R.frais.reference)} en moyenne : stable, malgré l'inflation. Ce ratio dépend aussi du prix du métal, qui gonfle ou réduit les ventes.`,
    stocks: ({ nb, R }) => `${nb(R.stocks.debut)} → ${nb(R.stocks.fin)} jours, contre ${nb(R.stocks.reference)} en moyenne : les stocks tournent plus vite.`,
    creation: ({ nb, m, sig, pct, R, rf }) => `(${nb(R.creation.fin, 2)} − ${nb(R.creation.debut, 2)}) + ${nb(R.creation.dividendes, 2)} NOK de dividendes = ${m(R.creation.creation)} en ${R.creation.annees} ans, soit ${sig(R.creation.rendement)} par an, au-dessus du seuil (${pct(rf.tsr + 0.03, 2)}). Mais le cours de fin d'année a monté de ${sig(R.creation.hausseCours)} par an, plus vite que la valeur créée : d'où l'avis « à surveiller ».`,
  },
  horsFormules: () => [
    `<strong>Le prix de l'aluminium décide de presque tout.</strong> Il est passé de 3 855 $ la tonne le 2 juin 2026 à 2 770 $ le 23 décembre. L'offre augmente (reprise des usines du Golfe, nouvelles usines en Indonésie), mais les stocks mondiaux de la Bourse des métaux de Londres restent très bas.`,
    `<strong>L'électricité est l'atout caché :</strong> les barrages donnent à Hydro une énergie stable et peu chère, alors que d'autres producteurs européens ont fermé. Mais environ un tiers de cette production doit revenir à l'État, pour la plupart vers 2050.`,
    `<strong>Le Brésil est le point faible :</strong> l'alumine rapporte beaucoup moins en 2026, et des coupures de gaz ont perturbé la raffinerie Alunorte au troisième trimestre. Des procès restent ouverts depuis l'incident de 2018, et leur coût n'est pas chiffrable selon la société.`,
    `<strong>Moins de protection demain :</strong> avec la fin des nouvelles couvertures, les bénéfices suivront davantage le marché, à la hausse comme à la baisse.`,
    `<strong>La monnaie :</strong> Hydro vend en dollars et paie une grande partie de ses coûts en couronnes. Une couronne forte réduit ses marges. Pour un épargnant français, le cours dépend aussi de l'euro face à la couronne.`,
    `<strong>L'État actionnaire :</strong> avec 34,3 % du capital, il apporte de la stabilité, mais une offre de rachat est très improbable sans son accord.`,
  ],
  liquidite: () => `Titre très liquide : environ 4 millions d'actions échangées par jour, soit près de 285 MNOK (27 M€). Un ordre à cours limité s'exécute sans difficulté.`,
  titrePlan: "Ce que dit la méthode, pour un détenteur comme pour un acheteur",
  ligneAchat: ({ m, v, r, nb }) => `Pas d'achat : la VANN est négative, et le prix maximal calculé sur la VANE (${m(r.prixMaxNetEstate)}) est hors de portée. Pour information, une action vaut environ ${nb(v.cours / EUR, 2)} € (1 € = ${nb(EUR, 3)} NOK). La Norvège fait partie de l'Espace économique européen : le titre peut en principe être logé dans un PEA (à vérifier auprès du courtier). La Norvège prélève aussi un impôt à la source sur les dividendes.`,
  ligneObjectif: ({ m, r, v, pct }) => `Pour une ligne détenue, la méthode demande de vendre : le cours (${m(v.cours)}) dépasse la VANT (${m(r.vantParAction)}) de ${pct(v.cours / r.vantParAction - 1, 0)}, et la zone de vente commence à ${m(r.vantParAction / 1.2)}.`,
  planPlus: () => [
    `Garder ou acheter le titre, c'est faire un autre pari : sur le prix de l'aluminium et sur la valeur des barrages. Dans ce cas, suivre le prix du métal, les bénéfices de l'alumine au Brésil, la dette nette et le besoin en fonds de roulement.`,
`Repère à VANT inchangée : la règle de vente cesserait de s'appliquer sous 41 NOK environ, soit près de 39 % sous le cours actuel. À recalculer après les résultats annuels, en février 2027.`,
  ],
  noteEchelle: () => `Zone verte : prix auxquels la méthode autoriserait un achat Net-Estate (4,57 NOK au plus). Valeurs par action, en couronnes norvégiennes.`,
  sources: () => [
    lien(HY + "globalassets/06-investors/reports-and-presentations/quarterly-reports/2026/q3u7ns/third-quarter-report-2026.pdf", "Rapport du 3e trimestre 2026 (23/10/2026) : bilan, résultat, flux, divisions"),
    lien(HY + "globalassets/06-investors/reports-and-presentations/annual-report/ar-2025/integrated-annual-report-2025.pdf", "Rapport annuel 2025 : comptes 2025 et 2024, immobilisations, actions, concessions"),
    lien(HY + "globalassets/06-investors/reports-and-presentations/annual-report/nhar23/integrated-annual-report-2023_eng.pdf", "Rapport annuel 2023 : comptes 2023 et 2022"),
    lien(HY + "globalassets/06-investors/reports-and-presentations/annual-report/rdmar21/annual-report-2021-eng.pdf", "Rapport annuel 2021 : comptes 2021 et 2020, cours de fin d'année 2018 à 2021"),
    lien(HY + "globalassets/download-center/investor-downloads/ar19/financial-statements-and-board-of-directors-report-2019-web.pdf", "États financiers 2019 : comptes 2019 et 2018"),
    lien("https://www.stocktitan.net/news/NHYDY/norsk-hydro-investor-day-2026-defining-the-future-of-aluminium-eaiipun6n34k.html", "Journée investisseurs du 25/11/2026 : investissements, couvertures, électricité"),
    lien("https://www.cnbc.com/quotes/NHY-NO", "CNBC : cours du 23/12/2026, plus haut et plus bas sur un an") + " et " + lien("https://finance.yahoo.com/quote/NHY.OL/", "Yahoo Finance : volumes"),
    lien("https://andramarkets.com/research/pdf/2026-352-aluminium-ran-out-of-stock.pdf", "Andra Markets : prix de l'aluminium le 23/12/2026"),
    lien("https://ortex.news/articles/248934/hydros-analyst-split-sharpens-ahead-of-february-results", "Ortex : avis de Deutsche Bank et de JPMorgan"),
    lien("https://cbonds.com/indexes/24277/", "Cbonds : taux norvégien à 10 ans, 4,185 % (08/12/2026)") + " et " + lien("https://www.norges-bank.no/en/topics/Statistics/exchange_rates/?tab=currency&amp;id=EUR", "Norges Bank : euro à 10,625 NOK (23/12/2026)"),
  ],
};

const { r, rapp } = genererPage(racine, config);
console.log(config.id, r.vannParAction.toFixed(2), r.verdict.code, JSON.stringify(rapp.synthese));
