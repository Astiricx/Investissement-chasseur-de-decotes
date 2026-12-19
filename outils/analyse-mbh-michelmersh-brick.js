/* Génère la page de synthèse de Michelmersh Brick Holdings (MBH, AIM Londres), analysée le 19 décembre 2026.
   Données : fiche « mbh-michelmersh-brick » de js/analyses-publiees.js ; calculs : js/calc.js et js/methodes.js.
   Usage : node outils/analyse-mbh-michelmersh-brick.js [racine du dépôt] */
"use strict";
const path = require("path");
const { genererPage } = require("./modele-analyse.js");
const racine = process.argv[2] || path.join(__dirname, "..");

const EUR = 1 / 0.8352; // 1 € = 0,8352 £ (Yahoo Finance, 19/12/2026)
const RESERVE = 16.919; // réserve de réévaluation des terrains et bâtiments, fin 2025, M£
const IMMO_BILAN = 48.760; // terrains et bâtiments au bilan fin 2025 (valeur des administrateurs), M£
const lien = (url, texte) => `<a href="${url}">${texte}</a>`;
const WP = "https://www.mbhplc.co.uk/wp-content/uploads/";

const config = {
  id: "mbh-michelmersh-brick", titre: "Michelmersh Brick Holdings (MBH, AIM, Londres)", titreCourt: "Michelmersh Brick (MBH)",
  unite: "£", uniteLongue: "livres sterling", eur: EUR, classeVerdict: "v-exclue", decimales: 2, decimalesParAction: 2, decimalesDividende: 4, caEnMillions: true,
  tauxSansRisque: "obligation d'État britannique à 10 ans, 5,01 % (18 décembre 2026)",
  noteRapp: "Exercices clos fin décembre, en millions de livres sauf mention (dividende et cours en livres). Chiffres des rapports annuels 2019, 2021, 2023, 2024 et 2025. Actions : moyenne pondérée publiée pour le bénéfice par action. Frais : frais administratifs, hors amortissement des incorporels acquis. Dividende par exercice : le solde 2019 a été annulé pendant le Covid.",
  sousTitre: ({ m, v }) => `Analyse selon la méthode des Daubasses · 19 décembre 2026 · dernier cours du 18 décembre : ${m(v.cours)} (62 pence) · bilan consolidé au 30 juin 2026`,
  sectionTete: ({ m, r, v, nb, sig }) => {
    const zone = r.vantParAction / 1.2, ec = (x) => sig(x / v.cours - 1, 0);
    const vantHist = (v.capitauxPropres - v.incorporels - v.goodwill - v.impotsDifferesActifs - RESERVE) / v.nbActions;
    const lignes = [
      ["VANT sans la réévaluation des terrains et bâtiments (lecture prudente)", vantHist, "ko"],
      ["Début de la zone de vente : VANT ÷ 1,2 (potentiel restant sous 20 %)", zone, "vg"],
      ["Objectif de vente de la méthode : VANT au 30 juin 2026", r.vantParAction, "ok"],
    ];
    return `<section class="bloc" id="objectif-sortie">
    <h2>Objectif de sortie (19 décembre 2026)</h2>
    <p>La méthode fixe l'objectif de vente à la VANT, soit <strong>${m(r.vantParAction)}</strong> (75,5 pence), et fait vendre dès que le cours dépasse environ <strong>${m(zone)}</strong> (62,9 pence). Avec un cours de ${m(v.cours)}, <strong>le titre est à un souffle de la zone de vente</strong> : il ne reste que ${sig(r.potentiel, 0)} de potentiel jusqu'à la VANT.</p>
    <div class="tableau-cadre"><table class="table-simple">
      <thead><tr><th scope="col">Repère</th><th scope="col" class="num">Par action</th><th scope="col" class="num">Écart avec le cours</th></tr></thead>
      <tbody>${lignes.map(([n, x, c]) => `<tr><td>${n}</td><td class="num ${c}">${m(x)}</td><td class="num">${ec(x)}</td></tr>`).join("")}</tbody>
    </table></div>
    <ul>
      <li><strong>Une VANT qui dépend de la valeur des terrains :</strong> les terrains, bâtiments et réserves d'argile sont inscrits à une valeur estimée par les administrateurs, et non à leur coût. Sans la réserve de réévaluation (${nb(RESERVE, 1)} M£), la VANT tombe à ${m(vantHist)}, déjà sous le cours.</li>
      <li><strong>Pour une ligne détenue :</strong> la méthode ne fait pas encore vendre (le potentiel reste au-dessus de 20 %), mais la marge est presque nulle. Un ordre de vente à cours limité vers ${m(Math.ceil(zone * 100) / 100)} respecte la règle ; une baisse des fonds propres (dividendes supérieurs au bénéfice, baisse de la valeur des terrains) rapprocherait encore le seuil.</li>
      <li><strong>Pour un acheteur :</strong> aucun signal. La VANN est négative et le cours vaut ${nb(v.cours / r.vaneParAction, 1)} fois la VANE.</li>
    </ul>
  </section>`;
  },
  verdictTexte: () => `Hors méthode : l'actif courant ne couvre pas les dettes (VANN négative), et le cours est très au-dessus de la VANE.`,
  verdictDetail: ({ m, r, sig, v }) => `VANN de ${m(r.vannParAction)} et VANE de ${m(r.vaneParAction)} par action, pour un cours de ${m(v.cours)}. Seule la VANT (${m(r.vantParAction)}) reste au-dessus du cours, de ${sig(r.potentiel, 0)} : assez pour garder une ligne déjà détenue, pas pour en acheter une.`,
  enBref: ({ m, nb, v, r }) => [
    `<strong>Un briquetier haut de gamme :</strong> six marques (Michelmersh, Freshfield Lane, Blockleys, Carlton, FabSpeed, Floren en Belgique), des usines adossées à leurs propres carrières d'argile, et une clientèle d'architectes et de promoteurs. Capitalisation de ${nb(v.cours * v.nbActions, 1)} M£.`,
    `<strong>Un actif surtout industriel :</strong> 71,2 M£ d'immobilisations corporelles (dont 48,8 M£ de terrains, bâtiments et réserves d'argile) et 20,5 M£ d'incorporels, contre 37,4 M£ d'actif courant. Les dettes (39,3 M£, dont 16,0 M£ d'impôts différés) dépassent l'actif courant.`,
    `<strong>Un marché déprimé :</strong> les livraisons de briques au Royaume-Uni sont plus de 25 % sous leur pic de 2022. Ventes du premier semestre 2026 : 32,4 M£ (−9,5 %), bénéfice net de 2,3 M£, dette nette de 5,0 M£.`,
    `<strong>Direction (RAPP) : 1 ratio conforme sur 4.</strong> Dilution (+5 % d'actions depuis 2018), frais administratifs qui pèsent de plus en plus lourd (25,9 % des ventes en 2025) et stocks qui s'accumulent (163 jours, contre 116 en moyenne). Seule la création de valeur passe, de justesse.`,
    `<strong>Un dividende généreux :</strong> 4,60 pence par an, soit environ ${nb(0.046 / v.cours * 100, 1)} % au cours actuel, plus des rachats d'actions en 2023 et 2025.`,
    `<strong>Un cours au plus bas depuis des années :</strong> 0,85 £ fin 2025, ${m(v.cours)} aujourd'hui, avec des taux britanniques à 10 ans au-dessus de 5 % qui pèsent sur la construction.`,
  ],
  societe: () => `<p>Michelmersh Brick Holdings fabrique des briques et des produits préfabriqués en brique au Royaume-Uni et en Belgique. Le groupe revendique la place de « spécialiste britannique de la brique » : petites séries, teintes et formats sur mesure, à des prix supérieurs à ceux des grands producteurs (Ibstock, Forterra, Wienerberger). Il exploite ses propres carrières d'argile (environ 6 millions de tonnes de réserves évaluées en 2024) et des terrains de décharge.</p>
    <p>Résultats : chiffre d'affaires de 68,9 M£ en 2025 (70,1 M£ en 2024, 77,3 M£ en 2023), résultat d'exploitation de 4,7 M£ (8,2 M£ en 2024) et bénéfice net de 3,7 M£ (6,1 M£). Au premier semestre 2026 : ventes de 32,4 M£, résultat d'exploitation de 3,1 M£ et bénéfice net de 2,3 M£ (2,56 pence par action). L'usine de Charnwood a fermé fin juin 2026 et ses bâtiments font l'objet d'une revue stratégique ; la production a repris à Romsey en mai.</p>
    <p>Capital : 95 903 579 actions émises, dont 4 000 000 détenues en autocontrôle et environ 143 000 par la fiducie des salariés ; 91 760 886 actions retenues pour les calculs. Principaux actionnaires fin 2025 : Eric Gadsden 24,6 %, Hosking and Co 11,2 %, puis des plateformes de particuliers (Hargreaves Lansdown 8,8 %, Interactive Investor 6,8 %).</p>`,
  noteBilan: () => `Bilan consolidé au 30 juin 2026, en millions de livres. Source : résultats semestriels publiés le 1er septembre 2026.`,
  lignesBilan: ({ v }) => [
    ["Trésorerie", v.tresorerie],
    ["Créances clients et autres", v.creances],
    ["Stocks (argile, en-cours, briques finies)", v.stocks],
    ["Impôt sur les sociétés à recevoir", v.autresActifsCourants],
    ["Total de l'actif courant", v.tresorerie + v.creances + v.stocks + v.autresActifsCourants, true],
    ["Dettes totales (fournisseurs et dividende à payer 14,8 ; emprunts 6,0 ; loyers 2,5 ; impôts différés 16,0)", v.dettesTotales],
    ["Intérêts minoritaires", v.minoritaires],
    ["Capitaux propres", v.capitauxPropres],
    ["Incorporels (marques, clientèle)", v.incorporels],
    ["Écart d'acquisition (goodwill)", v.goodwill],
    ["Total du bilan", v.totalBilan],
    ["Terrains et bâtiments au bilan fin 2025 (valeur réévaluée)", IMMO_BILAN],
    ["Réserve de réévaluation fin 2025", RESERVE],
    ["Immeubles retenus : valeur au bilan − réserve de réévaluation", v.immeublesPrixAchat],
  ],
  noteBilan2: () => `Les terrains et bâtiments sont évalués par les administrateurs (coût de remplacement déprécié, durée de vie des réserves d'argile) : ce n'est pas un prix d'achat. Le coût d'origine n'étant pas publié, la valeur au bilan est diminuée de la réserve de réévaluation (16,9 M£), par prudence. Le dividende final de 2025 (2,8 M£, versé le 8 juillet) est compris dans les dettes.`,
  retraitement: ({ R, nb }) => `Décote de 20 % sur les stocks : la durée de stockage atteint ${nb(R.stocks.fin)} jours en 2025, contre ${nb(R.stocks.reference)} jours en moyenne les années précédentes (+${nb(R.stocks.variation * 100)} %). La règle de la méthode s'applique. Au premier semestre 2026, les stocks restent élevés (20,6 M£, environ 184 jours au rythme des ventes du semestre).`,
  scenarios: [
    ["Retenu : stocks décotés, immeubles sans réévaluation", {}],
    ["Stocks sans décote", { decoteStocks: 0 }],
    ["Immeubles à leur valeur réévaluée (48,8 M£)", { immeublesPrixAchat: IMMO_BILAN }],
    ["Les deux à la fois (lecture la plus favorable)", { decoteStocks: 0, immeublesPrixAchat: IMMO_BILAN }],
  ],
  sensibilite: ({ m, scen, pct }) => `<p>La VANN reste négative dans tous les cas : sans décote des stocks, elle n'est que de ${m(scen[1][1].vannParAction)} par action. Même avec la lecture la plus favorable (stocks pleins, terrains à leur valeur réévaluée), la VANE atteint ${m(scen[3][1].vaneParAction)} et le cours en vaut ${pct(scen[3][1].coursSurVane)}, loin des 70 % exigés. Le verdict ne dépend donc pas des hypothèses.</p>`,
  constats: {
    actions: ({ nb, sig, R }) => `${nb(R.actions.debut, 1)} → ${nb(R.actions.fin, 1)} millions (${sig(R.actions.variation)}) : actions émises en 2018-2019, puis rachats en 2023 et 2025 qui n'ont pas effacé la dilution.`,
    frais: ({ pct, R }) => `${pct(R.frais.debut)} → ${pct(R.frais.fin)} du chiffre d'affaires, contre ${pct(R.frais.reference)} en moyenne : les frais ont continué de monter alors que les ventes reculaient depuis 2023.`,
    stocks: ({ nb, R }) => `${nb(R.stocks.debut)} → ${nb(R.stocks.fin)} jours, contre ${nb(R.stocks.reference)} jours en moyenne : les briques s'accumulent depuis 2023, faute de demande.`,
    creation: ({ nb, m, sig, pct, R, rf }) => `(${nb(R.creation.fin, 2)} − ${nb(R.creation.debut, 2)}) + ${nb(R.creation.dividendes, 2)} £ de dividendes = ${m(R.creation.creation)} en ${R.creation.annees} ans, soit ${sig(R.creation.rendement)} par an, à peine au-dessus du seuil (${pct(rf.tsr + 0.03, 2)}) ; le cours de fin d'année n'a progressé que de ${sig(R.creation.hausseCours)} par an. Avec les taux actuels, la marge est mince.`,
  },
  horsFormules: ({ m }) => [
    `<strong>La valeur des terrains :</strong> une partie des fonds propres repose sur une estimation des administrateurs, révisée en baisse en 2024 et 2025. La VANT en dépend directement.`,
    `<strong>Le cycle de la construction :</strong> avec des taux d'intérêt élevés et des promoteurs en difficulté, la demande de briques reste faible. Une reprise du logement neuf au Royaume-Uni ferait remonter volumes et marges, mais rien ne la garantit à court terme.`,
    `<strong>L'énergie :</strong> la cuisson des briques consomme beaucoup de gaz ; la société a couvert plus de 90 % de ses besoins pour 2026, mais une hausse durable des prix pèserait sur les marges.`,
    `<strong>Ce qui soutient le titre :</strong> un dividende d'environ 7 %, une dette faible (retour à la trésorerie nette attendu en 2027), un positionnement haut de gamme et des réserves d'argile qui protègent l'activité sur le long terme.`,
    `<strong>Actionnariat :</strong> un actionnaire de référence (Eric Gadsden, 24,6 %) et un gérant de fonds (Hosking, 11,2 %). Une offre d'un grand briquetier n'est pas exclue dans ce secteur, mais aucune n'est annoncée.`,
  ],
  liquidite: () => `Titre de l'AIM correctement échangé pour sa taille : de 30 000 à 350 000 actions par jour en décembre 2026, soit environ 20 000 à 220 000 £ (25 000 à 265 000 €). Écart entre l'offre et la demande parfois large : passer des ordres à cours limité.`,
  titrePlan: "Ce que dit la méthode, pour un détenteur comme pour un acheteur",
  ligneAchat: ({ m, v, nb }) => `Pas d'achat : la VANN est négative et le cours vaut près de trois fois la VANE retenue. Pour information, une action vaut environ ${nb(v.cours * EUR, 2)} € (1 € = 0,8352 £). Société britannique : pas éligible au PEA.`,
  planPlus: ({ m, r }) => [
    `Pour une ligne détenue : garder tant que le potentiel jusqu'à la VANT reste au-dessus de 20 %, et placer un ordre de vente à cours limité vers ${m(Math.ceil(r.vantParAction / 1.2 * 100) / 100)}. Recalculer la VANT à chaque publication : la prochaine est le résultat annuel 2026, vers fin mars 2027.`,
    `Si vous retenez la lecture prudente (terrains sans réévaluation), la VANT est déjà sous le cours : la méthode demanderait alors de vendre.`,
  ],
  noteEchelle: () => `Zone verte : prix auxquels la méthode autoriserait un achat Net-Estate (0,15 £ au plus), si le titre passait les filtres ; la VANN négative l'exclut de toute façon. Valeurs par action, en livres sterling.`,
  sources: () => [
    lien(WP + "2026/09/MBH-Interim-HY26-RNS-Announcement-28-August-Final-1-9-26.pdf", "Résultats semestriels au 30/06/2026 (01/09/2026) : bilan, compte de résultat, actions, dividendes"),
    lien(WP + "2026/04/Annual-Report_2025_24032026_SLG_-Interactive_web.pdf", "Rapport annuel 2025 : immobilisations, réévaluation, incorporels, stocks, actionnaires"),
    lien(WP + "2025/04/Annual-Report_2024_25032025_Website.pdf", "Rapport annuel 2024 : comptes 2024 et 2023"),
    lien(WP + "2024/04/Annual-Report_2023_25032024_SLG_web.pdf", "Rapport annuel 2023 : comptes 2023 et 2022"),
    lien(WP + "2022/10/Michelmersh-Annual-Report-2021.pdf", "Rapport annuel 2021 : comptes 2021 et 2020"),
    lien(WP + "2022/11/2019-Annual-Report-FINAL.pdf", "Rapport annuel 2019 : comptes 2019 et 2018"),
    lien("https://www.investegate.co.uk/announcement/rns/michelmersh-brick-holdings--mbh/ebt-share-purchase-total-voting-rights/9403397", "Droits de vote et autocontrôle (03/02/2026)"),
    lien("https://www.lse.co.uk/rns/final-results-64jwh5x0wtxg0ay.html", "Résultats 2022 : dividende de 4,25 pence"),
    lien("https://finance.yahoo.com/quote/MBH.L/", "Yahoo Finance : cours (18/12/2026), volumes, cours de fin décembre, euro en livres"),
    lien("https://tradingeconomics.com/united-kingdom/government-bond-yield", "Trading Economics : taux britannique à 10 ans, 5,01 % (18/12/2026)"),
  ],
};

const { r, rapp } = genererPage(racine, config);
console.log(config.id, r.vannParAction.toFixed(3), r.verdict.code, JSON.stringify(rapp.synthese));
