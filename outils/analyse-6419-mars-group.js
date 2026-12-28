/* Génère la page de synthèse de Mars Group Holdings (6419, Bourse de Tokyo), analysée le 28 décembre 2026.
   Données : fiche « 6419-mars-group » de js/analyses-publiees.js ; calculs : js/calc.js et js/methodes.js.
   Usage : node outils/analyse-6419-mars-group.js [racine du dépôt] */
"use strict";
const path = require("path");
const { genererPage } = require("./modele-analyse.js");
const racine = process.argv[2] || path.join(__dirname, "..");

const EUR = 174; // 1 € ≈ 174 ¥ (Xe, 28/12/2026 : 173,9)
// Millions de yens. Titres à long terme, crédit-bail et impôts différés passifs : bilan au 30/09/2026.
const TITRES = 23741.3, CREDIT_BAIL = 594.0, IMPOTS_DIFFERES = 3128;
// Après le 30 septembre : rachats jusqu'au 30/11/2026 (312 300 actions) et acompte sur dividende payé le 10/12/2026.
const RACHATS = 1026.384, ACOMPTE = 1294.593, ACTIONS_NOV = 16.948951;
const DIVIDENDE = 150, BENEFICE_PREVU = 6700, EXPLOITATION_PREVUE = 8950;
const lien = (url, texte) => `<a href="${url}">${texte}</a>`;
const edinet = (code, texte) => lien(`https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/${code}.pdf`, texte);

const reste = (v, apres) => {
  const capi = v.cours * (apres ? ACTIONS_NOV : v.nbActions), treso = v.tresorerie - (apres ? RACHATS + ACOMPTE : 0);
  return { capi, treso, brut: capi - treso - TITRES + CREDIT_BAIL, net: capi - treso - TITRES + CREDIT_BAIL + IMPOTS_DIFFERES };
};

const config = {
  id: "6419-mars-group", titre: "Mars Group Holdings (6419, Bourse de Tokyo)", titreCourt: "Mars Group Holdings (6419.T)",
  unite: "¥", uniteLongue: "yens", eur: EUR, classeVerdict: "v-attendre", decimales: 0, libelleCours: "Cours fin mars (estimé)",
  tauxSansRisque: "obligation d'État japonaise à 10 ans, 2,717 % (28 décembre 2026)",
  noteRapp: "Exercices clos fin mars, montants en yens. Chiffres des rapports annuels. Actions en circulation en fin d'exercice. Les cours de fin mars sont déduits du rendement total et du PER publiés par la société : ils sont exacts à 5 ¥ près environ.",
  sousTitre: ({ m, v }) => `Analyse selon la méthode des Daubasses · 28 décembre 2026 · dernier cours trouvé, celui du 25 décembre : ${m(v.cours)} · bilan consolidé au 30 septembre 2026`,
  sectionTete: ({ m, r, v, nb, sig, pct }) => {
    const ec = (x) => sig(x / v.cours - 1, 0), b = reste(v, true);
    const lignes = [
      ["Prix d'achat maximal de la méthode (70 % de la VANE)", r.prixMaxNetEstate, "ko"],
      ["Début de la zone de vente : VANT ÷ 1,2", r.vantParAction / 1.2, "vg"],
      ["VANT, objectif de vente", r.vantParAction, "ok"],
    ];
    const pont = [
      ["Capitalisation (16,95 millions d'actions, après les rachats connus)", b.capi],
      ["− Trésorerie, après rachats et acompte sur dividende", -b.treso],
      ["− Titres détenus à long terme, au prix du 30 septembre", -TITRES],
      ["+ Crédit-bail, seule dette financière", CREDIT_BAIL],
      ["+ Impôts à prévoir, surtout si les titres sont vendus", IMPOTS_DIFFERES],
    ];
    return `<section class="bloc" id="objectif-sortie">
    <h2>L'essentiel : un coffre-fort coté, mais pas encore au prix de la méthode</h2>
    <p>Mars Group est une société sans emprunt bancaire, assise sur une montagne d'argent. Sa valeur nette tangible (VANT) est de <strong>${m(r.vantParAction)}</strong> par action, soit ${pct(r.potentiel, 0)} au-dessus du cours. <strong>Mais la règle d'achat est plus stricte : il faut un cours de ${m(r.prixMaxNetEstate)} ou moins. À ${m(v.cours)}, la réponse est donc : attendre.</strong></p>
    <div class="tableau-cadre"><table class="table-simple">
      <thead><tr><th scope="col">Repère</th><th scope="col" class="num">Par action</th><th scope="col" class="num">Écart avec le cours</th></tr></thead>
      <tbody>${lignes.map(([n, x, c]) => `<tr><td>${n}</td><td class="num ${c}">${m(x)}</td><td class="num">${ec(x)}</td></tr>`).join("")}</tbody>
    </table></div>
    <h3>Ce que le marché paie pour l'activité elle-même</h3>
    <div class="tableau-cadre"><table class="table-simple">
      <thead><tr><th scope="col">Calcul (estimation, hors règle de la méthode)</th><th scope="col" class="num">M¥</th></tr></thead>
      <tbody>${pont.map(([n, x]) => `<tr><td>${n}</td><td class="num">${x < 0 ? "−" : ""}${nb(Math.abs(x))}</td></tr>`).join("")}<tr class="total"><td>Reste pour toute l'activité</td><td class="num">${nb(b.net)}</td></tr></tbody>
    </table></div>
    <p>L'activité entière est donc payée environ ${nb(b.net / 1000, 1)} Md¥, alors que la société prévoit ${nb(EXPLOITATION_PREVUE)} M¥ de bénéfice d'exploitation cette année. C'est très peu. <strong>La méthode ne voit pas cette réserve</strong>, car elle ne compte pas les titres détenus à long terme.</p>
    <p><strong>L'autre face :</strong> cette décote est ancienne. Depuis 2019, le cours de fin mars vaut entre 53 % et 89 % des fonds propres. Une société peut rester bon marché longtemps si elle garde son argent. Ce qui change en 2026, ce sont les rachats d'actions.</p>
  </section>`;
  },
  verdictTexte: () => `Attendre : la société est solide et décotée, mais pas assez pour la règle d'achat.`,
  verdictDetail: ({ m, r, v, pct }) => `Le cours de ${m(v.cours)} vaut ${pct(r.coursSurVann, 0)} de la VANN et ${pct(r.coursSurVane, 0)} de la VANE, alors que la méthode demande 70 % au plus. Il faudrait une baisse d'environ ${pct(1 - r.prixMaxNetEstate / v.cours, 0)}. Pour une ligne déjà détenue, la méthode dit de conserver : l'objectif est de ${m(r.vantParAction)}, et la vente commence vers ${m(r.vantParAction / 1.2)}.`,
  enBref: ({ nb, v, r, pct }) => [
    `<strong>Un équipementier de salles de pachinko :</strong> cartes prépayées, compteurs de billes et logiciels de gestion. Il équipe 1 343 salles, soit 23,6 % du marché japonais. Capitalisation d'environ ${nb(r.capitalisation / 1000)} Md¥ (${nb(r.capitalisation / EUR)} M€).`,
    `<strong>Un bilan rare :</strong> ${nb(v.tresorerie / 1000, 1)} Md¥ de trésorerie, ${nb(TITRES / 1000, 1)} Md¥ de titres, aucun emprunt bancaire. Les fonds propres font ${pct(r.solvabiliteClassique, 0)} du bilan.`,
    `<strong>Des bénéfices qui redescendent :</strong> les nouveaux billets de 2024 avaient dopé les ventes. Sur le dernier semestre, les ventes baissent de 13,5 % et le bénéfice d'exploitation de 29,7 %.`,
    `<strong>Des rachats massifs :</strong> 1,2 million d'actions rachetées entre mai et septembre 2026, puis un second programme de même taille jusqu'en mars 2027.`,
    `<strong>Direction (RAPP) : 3 ratios conformes, 1 alerte.</strong> L'alerte vient des actions remises en circulation en 2023 et 2024. Les rachats de 2026 en ont déjà effacé l'essentiel.`,
    `<strong>Dividende :</strong> ${DIVIDENDE} ¥ prévus, soit ${pct(DIVIDENDE / v.cours)} du cours. Le cours vaut environ ${nb(r.capitalisation / BENEFICE_PREVU, 1)} fois le bénéfice prévu.`,
    `<strong>Un repère utile :</strong> le plus haut des dix dernières années est de 3 960 ¥ (juillet 2024). La zone de vente de la méthode, vers ${nb(r.vantParAction / 1.2)} ¥, n'a donc pas été atteinte sur cette période.`,
  ],
  societe: () => `<p>Créée en 1974, Mars Group (ex-Mars Engineering) conçoit, fabrique, vend et entretient les équipements des salles de pachinko, un jeu d'argent très répandu au Japon. Elle s'est aussi diversifiée dans l'identification automatique (étiquettes radio, codes-barres), les machines à rayons X pour l'électronique, et l'hôtellerie. Le groupe emploie 627 personnes.</p>
    <div class="tableau-cadre"><table class="table-simple">
      <thead><tr><th scope="col">Avril à septembre (M¥)</th><th scope="col" class="num">Ventes 2025</th><th scope="col" class="num">Ventes 2026</th><th scope="col" class="num">Résultat 2025</th><th scope="col" class="num">Résultat 2026</th></tr></thead>
      <tbody>
        <tr><td>Équipements de salles de jeu</td><td class="num">12 700</td><td class="num">10 286</td><td class="num">4 785</td><td class="num">3 458</td></tr>
        <tr><td>Identification et rayons X</td><td class="num">2 754</td><td class="num">2 796</td><td class="num">263</td><td class="num">252</td></tr>
        <tr><td>Hôtels et restaurants</td><td class="num">1 304</td><td class="num">1 406</td><td class="num">18</td><td class="num">6</td></tr>
        <tr><td>Frais communs et éliminations</td><td class="num">–</td><td class="num">–</td><td class="num">−270</td><td class="num">−347</td></tr>
        <tr class="total"><td>Groupe</td><td class="num">16 758</td><td class="num">14 488</td><td class="num">4 796</td><td class="num">3 369</td></tr>
      </tbody>
    </table></div>
    <p>Presque tout le bénéfice vient du pachinko. Un seul client, l'exploitant de salles Dynam, a fait 16,3 % des ventes de l'exercice 2025-2026, et 23,4 % l'année d'avant.</p>
    <p>Prévisions de la société pour l'exercice clos en mars 2027 : ventes de 33,7 Md¥, bénéfice d'exploitation de 8,95 Md¥ et bénéfice net de 6,7 Md¥. Au premier semestre, elle en a réalisé respectivement 43 %, 38 % et 42 % : il faut donc un second semestre nettement meilleur. Elle compte sur ses nouveaux produits, dont un système sans carte.</p>
    <p>Capital : 22 720 000 actions émises, dont 17 261 251 en circulation au 30 septembre 2026. Le premier actionnaire, la société E.M Planning, détient 12,6 % des actions en circulation, et le président Akihiro Matsunami 3,9 %.</p>`,
  noteBilan: () => `Bilan consolidé au 30 septembre 2026, en millions de yens. Source : rapport semestriel déposé le 13 novembre 2026. Il n'y a pas d'intérêts minoritaires.`,
  lignesBilan: ({ v }) => [
    ["Trésorerie (35 383,2) et titres à court terme (352,0)", v.tresorerie],
    ["Créances clients (3 582,2) et crédit-bail accordé aux clients (207,2)", v.creances],
    ["Stocks : produits (3 314,6), en-cours (231,3), matières (2 350,4)", v.stocks],
    ["Autres actifs courants, prêts aux clients compris", v.autresActifsCourants],
    ["Total de l'actif courant", v.tresorerie + v.creances + v.stocks + v.autresActifsCourants, true],
    ["Dettes totales (dont impôts différés 3 128 ; impôts à payer 1 283,5 ; crédit-bail 594,0)", v.dettesTotales],
    ["Capitaux propres", v.capitauxPropres],
    ["Incorporels", v.incorporels],
    ["Total du bilan", v.totalBilan],
    ["Bâtiments (15 841,8 à l'origine) et terrains (12 048,3)", v.immeublesPrixAchat],
  ],
  noteBilan2: () => `Le coût d'origine des bâtiments date du 31 mars 2026 : le rapport semestriel ne le détaille pas. Les provisions figurent déjà dans les dettes. Hors calcul : ${"23 741,3"} M¥ de titres à long terme et 330,4 M¥ d'actif de retraite. Les impôts qui portent sur ces titres sont, eux, déduits avec les dettes : c'est une double prudence.`,
  retraitement: ({ R, nb }) => `Aucune décote. La durée de stockage est de ${nb(R.stocks.fin)} jours, contre ${nb(R.stocks.reference)} en moyenne les années précédentes : l'écart reste faible. Depuis, les stocks ont encore baissé, de 7,0 à 5,9 Md¥ au 30 septembre 2026.`,
  scenarios: [
    ["Retenu : règle stricte", {}],
    ["Stocks décotés de 20 %", { decoteStocks: 0.2 }],
    ["Après les rachats d'octobre-novembre et l'acompte de décembre", { tresorerie: 35735.1 - RACHATS - ACOMPTE, nbActions: ACTIONS_NOV, capitauxPropres: 84859.9 - RACHATS - ACOMPTE, totalBilan: 93563.8 - RACHATS - ACOMPTE }],
    ["Titres à long terme comptés avec 30 % de décote (hors règle)", { autresActifsCourants: 2462.5 + 0.7 * TITRES }],
    ["Titres à long terme comptés à 100 % (hors règle)", { autresActifsCourants: 2462.5 + TITRES }],
  ],
  sensibilite: ({ m, scen, pct }) => `<p>Avec la règle stricte, le verdict ne change pas : les rachats récents et l'acompte sur dividende déplacent à peine les valeurs (VANE de ${m(scen[2][1].vaneParAction)}, VANT de ${m(scen[2][1].vantParAction)}).</p>
    <p><strong>Tout dépend des titres.</strong> Comptés avec 30 % de décote, ils portent la VANE à ${m(scen[3][1].vaneParAction)} : le cours en vaudrait ${pct(scen[3][1].coursSurVane)}, encore un peu trop. Comptés en entier, le cours tomberait à ${pct(scen[4][1].coursSurVane)} de la VANE, juste sous le seuil de 70 %. Cette lecture sort de la règle : ces titres montent et descendent avec la Bourse, et une partie est gardée pour entretenir des liens commerciaux.</p>`,
  constats: {
    actions: ({ nb, sig, R }) => `${nb(R.actions.debut, 1)} → ${nb(R.actions.fin, 1)} millions (${sig(R.actions.variation)}) : 1,5 million d'actions remises en circulation en 2023 et 2024, plus des attributions aux salariés. Depuis, le nombre est revenu à environ ${nb(ACTIONS_NOV, 1)} millions fin novembre 2026.`,
    frais: ({ pct, R }) => `${pct(R.frais.debut)} → ${pct(R.frais.fin)} des ventes, contre ${pct(R.frais.reference)} en moyenne. Les frais bougent peu (7 à 8,5 Md¥) : ce sont surtout les ventes qui font varier le ratio.`,
    stocks: ({ nb, R }) => `${nb(R.stocks.debut)} → ${nb(R.stocks.fin)} jours, avec un pic à 253 en 2023-2024. C'est proche de la moyenne (${nb(R.stocks.reference)}), mais plus long qu'avant 2020.`,
    creation: ({ nb, m, sig, pct, R, rf }) => `(${nb(R.creation.fin)} − ${nb(R.creation.debut)}) + ${nb(R.creation.dividendes)} ¥ de dividendes = ${m(R.creation.creation)} en ${R.creation.annees} ans, soit ${sig(R.creation.rendement)} par an, au-dessus du seuil (${pct(rf.tsr + 0.03, 2)}). Le cours n'a monté que de ${sig(R.creation.hausseCours)} par an. Attention : l'essentiel vient de trois années exceptionnelles.`,
  },
  horsFormules: ({ pct, nb }) => [
    `<strong>Le pachinko décline.</strong> Le Japon comptait 6 464 salles fin 2025, soit 242 de moins en un an. Les petites ferment et les grandes chaînes se renforcent. Mars vend donc à un marché qui se rétrécit, même si les salles restantes investissent pour réduire leur personnel.`,
    `<strong>Les bons résultats étaient en partie exceptionnels.</strong> Les nouveaux billets et les machines sans jetons ont porté le bénéfice d'exploitation à 12,3 Md¥ en 2024-2025. Il n'était que de 1,1 à 4,7 Md¥ par an entre 2019 et 2023.`,
    `<strong>Un portefeuille de titres qui pèse lourd :</strong> 20,3 Md¥ d'actions et de placements cotés fin mars, achetés 8,2 Md¥. Les plus gros : la banque Tokyo Kiraboshi (6,5 Md¥), Takachiho Koheki (3,2 Md¥) et Dynam (1,2 Md¥). Une baisse de 10 % de ces titres retirerait environ ${nb(TITRES * 0.1 * 0.69 / 17.261251)} ¥ à la VANT, après impôt.`,
    `<strong>Des participations croisées :</strong> Mars détient des actions de Kiraboshi, et la banque Kiraboshi détient 3,8 % de Mars. Ces liens stabilisent le capital, mais ils ralentissent aussi la redistribution de l'argent.`,
    `<strong>Une décision discutable :</strong> en 2023 et 2024, Mars a remis en circulation 1,5 million d'actions à environ 2 750 ¥, alors qu'elle avait déjà plus de 22 Md¥ de trésorerie. Elle en a racheté presque autant en 2026, à environ 3 120 ¥.`,
    `<strong>Le bon côté :</strong> tant que le cours reste sous la VANT, chaque action rachetée augmente un peu la valeur de celles qui restent. Le rythme des rachats est le premier signal à suivre.`,
    `<strong>Le yen :</strong> pour un épargnant français, le résultat dépend aussi de la monnaie. L'euro vaut environ 174 ¥, contre 184 ¥ un an plus tôt.`,
  ],
  liquidite: () => `Titre assez liquide : environ 42 000 actions échangées par jour en décembre 2026, soit près de 0,8 M€. Une partie de ces échanges vient des rachats de la société elle-même.`,
  titrePlan: "Ce que dit la méthode, pour un acheteur comme pour un détenteur",
  ligneAchat: ({ m, v, r, nb }) => `Pas d'achat au cours actuel. Placer une alerte à ${m(r.prixMaxNetEstate)}, puis passer un ordre à cours limité. Les actions s'achètent par lots de 100, soit environ ${nb((v.cours * 100) / EUR)} € le lot au cours actuel. Le titre n'est pas éligible au PEA : il faut un compte-titres. Le Japon prélève aussi un impôt à la source sur les dividendes.`,
  ligneObjectif: ({ m, r }) => `Pour une ligne déjà détenue : conserver. Vendre à partir de ${m(r.vantParAction / 1.2)} environ (potentiel restant sous 20 %), avec un objectif à ${m(r.vantParAction)}, ou si la solvabilité passe sous 40 %.`,
  planPlus: () => [
    `À suivre : le rythme mensuel des rachats, une éventuelle annulation des actions auto-détenues, les ventes du second semestre et la valeur des titres.`,
    `Prochaine étape connue : les résultats annuels au 31 mars 2027, attendus vers la mi-mai. Recalculer la VANE et la VANT à ce moment-là.`,
  ],
  sources: () => [
    edinet("S100ZEAS", "Rapport semestriel au 30/09/2026 (EDINET, 13/11/2026) : bilan, résultat, divisions, capital"),
    edinet("S100YHFR", "Rapport annuel 2025-2026 (EDINET, 24/06/2026) : immobilisations, titres détenus, clients, marché"),
    edinet("S100TSMT", "Rapport annuel 2023-2024") + ", " + edinet("S100OM34", "2021-2022") + " et " + edinet("S100J2W2", "2019-2020") + " : séries sur huit exercices",
    lien("https://assets.minkabu.jp/news/article_media_content/urn:newsml:tdnet.info:20261029559557/010120261029559557.pdf", "Résultats semestriels du 29/10/2026 : prévisions de l'exercice"),
    lien("https://irbank.net/6419/chart", "IR BANK : cours du 25/12/2026 et volumes de décembre"),
    lien("https://www.nikkei.com/nkd/company/?scode=6419", "Nikkei : plus haut et plus bas sur dix ans"),
    lien("https://kabutan.jp/news/marketnews/?b=n202612280779", "Kabutan : taux japonais à 10 ans, 2,717 % (28/12/2026)") + " et " + lien("https://www.xe.com/currencycharts/?from=EUR&amp;to=JPY", "Xe : euro à 173,9 ¥"),
  ],
};

const { r, rapp } = genererPage(racine, config);
console.log(config.id, r.vannParAction.toFixed(2), r.verdict.code, JSON.stringify(rapp.synthese));
