/* Génère la page de synthèse de Pernod Ricard (RI, Euronext Paris), analysée le 27 décembre 2026.
   Données : fiche « ri-pernod-ricard » de js/analyses-publiees.js ; calculs : js/calc.js et js/methodes.js.
   Usage : node outils/analyse-ri-pernod-ricard.js [racine du dépôt] */
"use strict";
const path = require("path");
const { genererPage, nb, pct } = require("./modele-analyse.js");
const racine = process.argv[2] || path.join(__dirname, "..");
const { qualite } = require(path.join(racine, "js/methodes.js"));
const Q = require(path.join(racine, "js/analyses-publiees.js")).find((p) => p.id === "ri-pernod-ricard").fiches.qualite;
const grille = qualite({ ...Q, resultatNetFin: Q.resultatNet });

const lien = (url, texte) => `<a href="${url}">${texte}</a>`;
const PR = "https://www.pernod-ricard.com/";
// Exercice clos le 30 juin 2026, M€ (document d'enregistrement universel 2025-2026).
const DETTE_NETTE = 10662, EBE = 2423 + 413, FLUX_LIBRE = 1197, DIVIDENDES = 1226, BPA_COURANT = 5.85, DIVIDENDE = 4.70, IMPOTS_DIFFERES = 3125;

const valeurCritere = (c) => (c.valeur === null ? "non publié" : c.unite === "ans" ? nb(c.valeur, 1) + " ans" : c.unite === "x" ? nb(c.valeur, 2) : pct(c.valeur).replace("-", "−") + (c.unite === "%/an" ? " par an" : ""));
const seuilCritere = (c) => (c.sens === "min" ? "au moins " : "au plus ") + (c.unite === "ans" ? c.seuil + " ans" : c.unite === "x" ? nb(c.seuil, 1) : pct(c.seuil, 0) + (c.unite === "%/an" ? " par an" : ""));

const config = {
  id: "ri-pernod-ricard", titre: "Pernod Ricard (RI, Euronext Paris)", titreCourt: "Pernod Ricard (RI)",
  unite: "€", uniteLongue: "euros", eur: 1, classeVerdict: "v-exclue", decimales: 2, decimalesParAction: 2, decimalesDividende: 2, caEnMillions: true,
  libelleCours: "Cours fin juin", outilsRemplis: "VANN / VANE, RAPP et Qualité",
  tauxSansRisque: "obligation d'État française (OAT) à 10 ans, 4,69 % (24 décembre 2026)",
  noteRapp: "Exercices clos fin juin (« 2026 » va de juillet 2025 à juin 2026), en millions d'euros sauf mention. Chiffres des documents annuels de la société. Actions : moyenne pondérée publiée pour le bénéfice par action. Frais : frais de structure seuls, hors publicité et promotion (15 à 16 % des ventes en plus).",
  sousTitre: ({ m, v }) => `Analyse selon la méthode des Daubasses · 27 décembre 2026 · dernier cours du 24 décembre : ${m(v.cours)} · bilan consolidé audité au 30 juin 2026`,
  sectionTete: ({ v, r }) => {
    const cap = r.capitalisation, ve = cap + DETTE_NETTE + v.minoritaires;
    const reperes = [
      ["Cours ÷ bénéfice courant par action (5,85 €)", nb(v.cours / BPA_COURANT, 1) + " fois"],
      ["Cours ÷ bénéfice publié par action (4,78 €)", nb(v.cours / 4.78, 1) + " fois"],
      ["Valeur d'entreprise (dette comprise) ÷ excédent brut d'exploitation", nb(ve / EBE, 1) + " fois"],
      ["Flux de trésorerie disponible ÷ capitalisation", pct(FLUX_LIBRE / cap)],
      ["Dividende ÷ cours (4,70 €)", pct(DIVIDENDE / v.cours)],
      ["Flux de trésorerie disponible ÷ dividendes versés", pct(FLUX_LIBRE / DIVIDENDES, 0)],
      ["Cours ÷ fonds propres par action", nb(cap / v.capitauxPropres, 2) + " fois"],
    ];
    return `<section class="bloc" id="autre-lecture">
    <h2>L'essentiel : une société de marques, pas une décote d'actifs</h2>
    <p>La méthode cherche des sociétés vendues moins cher que leurs actifs concrets. Pernod Ricard est l'inverse : <strong>18,0 Md€ de marques et d'écarts d'acquisition</strong>, soit plus que ses fonds propres (15,5 Md€), financés en partie par 10,7 Md€ de dette nette. Les trois valeurs de la méthode sont donc négatives. Cela ne veut pas dire que l'action ne vaut rien : sa valeur dépend des bénéfices que les marques rapporteront, ce que cette méthode ne mesure pas.</p>
    <h3>La grille « Qualité » de l'application, plus adaptée</h3>
    <p>Résultat : <strong>${grille.respectes} critères respectés sur ${grille.evalues} évalués</strong>. Les marges sont celles d'un groupe aux marques fortes ; la dette et la baisse du bénéfice ne passent pas.</p>
    <div class="tableau-cadre"><table class="table-simple">
      <thead><tr><th scope="col">Critère</th><th scope="col" class="num">Valeur</th><th scope="col" class="num">Avis</th></tr></thead>
      <tbody>${grille.criteres.map((c) => `<tr><td>${c.titre}<br><span class="note">Seuil : ${seuilCritere(c)}</span></td><td class="num">${valeurCritere(c)}</td><td class="num ${c.respecte === null ? "" : c.respecte ? "ok" : "ko"}">${c.respecte === null ? "–" : c.respecte ? "✓ Oui" : "✕ Non"}</td></tr>`).join("")}</tbody>
    </table></div>
    <p class="note">Exercice clos en juin 2026. Croissance du bénéfice net mesurée depuis l'exercice 2019. Les frais comprennent la publicité et la promotion, qui entretiennent les marques.</p>
    <h3>Ce que le marché paie aujourd'hui</h3>
    <div class="tableau-cadre"><table class="table-simple">
      <thead><tr><th scope="col">Repère</th><th scope="col" class="num">Valeur</th></tr></thead>
      <tbody>${reperes.map(([n, x]) => `<tr><td>${n}</td><td class="num">${x}</td></tr>`).join("")}</tbody>
    </table></div>
    <p>Ces multiples sont bas pour un groupe de marques mondiales, parce que le marché doute de la reprise. La question n'est pas « combien valent les actifs ? » mais <strong>« les ventes vont-elles se stabiliser avant que la dette et le dividende ne posent problème ? »</strong></p>
  </section>`;
  },
  verdictTexte: () => `Hors méthode : ni Net-Net, ni Net-Estate. Les dettes dépassent l'actif courant et la valeur est dans les marques.`,
  verdictDetail: ({ m, r, v }) => `VANN de ${m(r.vannParAction)}, VANE de ${m(r.vaneParAction)} et VANT de ${m(r.vantParAction)} par action, pour un cours de ${m(v.cours)}. La méthode ne donne ni prix d'achat ni objectif de vente pour ce titre.`,
  enBref: ({ nb, v, r, R, pct }) => [
    `<strong>Un géant des spiritueux :</strong> Absolut, Jameson, Ballantine's, Chivas Regal, Ricard, Martell, Malibu, Havana Club. Capitalisation de ${nb(r.capitalisation / 1000, 1)} Md€, ventes de 9,4 Md€.`,
    `<strong>Trois exercices de baisse :</strong> les ventes sont passées de 12,1 Md€ en 2023 à 9,4 en 2026 (−23 %), à cause des États-Unis, de la Chine, des changes et des marques vendues. À périmètre et changes constants, l'exercice 2026 recule de 3,9 %.`,
    `<strong>Des marges qui tiennent :</strong> résultat opérationnel courant de 2 423 M€, soit 25,8 % des ventes. Le bénéfice net baisse de 26 %, à 1 203 M€, avec 288 M€ de coûts de restructuration.`,
    `<strong>Une dette lourde :</strong> 10,7 Md€ nets, soit 3,7 fois l'excédent brut d'exploitation. La société vise moins de 3 fois en juin 2029.`,
    `<strong>Un dividende élevé mais tendu :</strong> 4,70 €, soit ${pct(DIVIDENDE / v.cours)} du cours. En 2025-2026, le flux disponible (1 197 M€) n'a pas tout à fait couvert les dividendes versés (1 226 M€). Le solde a été proposé en actions en décembre.`,
    `<strong>Des stocks qui montent :</strong> ${nb(R.stocks.fin)} jours de coût des ventes, contre ${nb(R.stocks.reference)} en moyenne auparavant. Le whisky et le cognac doivent vieillir, mais la hausse vient aussi de ventes plus faibles.`,
    `<strong>Direction (RAPP) :</strong> 1 ratio conforme, 2 à surveiller, 1 alerte (les stocks).`,
    `<strong>L'événement à suivre :</strong> la filiale indienne a déposé un projet confidentiel d'introduction en Bourse le 21 décembre 2026. Selon Bloomberg, l'opération pourrait rapporter jusqu'à 1 Md$.`,
  ],
  societe: () => `<p>Pernod Ricard produit et distribue des vins et spiritueux dans le monde entier. Répartition des ventes 2025-2026 : Asie et reste du monde 3,9 Md€, Europe 2,9 Md€, Amériques 2,6 Md€. Pays détaillés par la société : États-Unis (1 588 M€), Inde (1 193 M€), Chine (687 M€) et France (496 M€).</p>
    <p>Le groupe se recentre sur les spiritueux et le champagne : vins vendus en 2025, puis la marque indienne Imperial Blue et les mousseux californiens en 2025-2026. Il mène un plan d'économies de 1 Md€ d'ici juin 2028. Au printemps 2026, des discussions de fusion avec l'américain Brown-Forman (Jack Daniel's) ont été ouvertes puis abandonnées.</p>
    <p>Dernier trimestre connu (juillet à septembre 2026) : 2 234 M€ de ventes, −0,9 % à périmètre et changes constants. États-Unis −10 %, Chine −25 %, Inde +19 %. La société attend des ventes à peu près stables sur l'exercice 2026-2027.</p>
    <p>Capital : 258 403 337 actions depuis le 18 décembre 2026, dont environ 589 000 auto-détenues ; 257 814 571 retenues pour les calculs. Principaux actionnaires au 30 juin 2026 : la famille Ricard par la Société Paul Ricard (15,3 % du capital, 21,5 % des droits de vote), Groupe Bruxelles Lambert (6,8 %), Goldman Sachs (6,5 %, déclaration de juin 2026), MFS (6,3 %) et BlackRock (5,7 %).</p>`,
  noteBilan: () => `Bilan consolidé au 30 juin 2026, en millions d'euros. Source : comptes audités, document d'enregistrement universel du 16 septembre 2026.`,
  lignesBilan: ({ v }) => [
    ["Trésorerie", v.tresorerie],
    ["Créances clients et autres créances d'exploitation", v.creances],
    ["Stocks (85 % d'alcools en vieillissement)", v.stocks],
    ["Autres actifs courants", v.autresActifsCourants],
    ["Total de l'actif courant", v.tresorerie + v.creances + v.stocks + v.autresActifsCourants, true],
    ["Dettes totales, hors provisions (dont obligations 11 769 ; impôts différés 3 125 ; fournisseurs 2 578)", v.dettesTotales],
    ["Provisions (risques 435 ; retraites 216)", v.provisions],
    ["Intérêts minoritaires", v.minoritaires],
    ["Capitaux propres, part du groupe", v.capitauxPropres],
    ["Marques et autres incorporels", v.incorporels],
    ["Écarts d'acquisition (goodwill)", v.goodwill],
    ["Impôts différés actifs", v.impotsDifferesActifs],
    ["Total du bilan", v.totalBilan],
    ["Immeubles : terrains (416) et bâtiments (1 914) en propriété, prix d'acquisition", v.immeublesPrixAchat],
  ],
  noteBilan2: () => `Les biens loués sont exclus des immeubles. Le bilan date de juin, le nombre d'actions de décembre : entre les deux, le solde du dividende a coûté 219 M€ en espèces, le reste ayant été payé en actions nouvelles. L'effet est inférieur à 1 € par action et ne change pas le verdict.`,
  retraitement: ({ R, nb }) => `Décote de 20 % sur les stocks : la durée de stockage atteint ${nb(R.stocks.fin)} jours, contre ${nb(R.stocks.reference)} en moyenne les années précédentes (+${nb(R.stocks.variation * 100)} %). La règle de la méthode s'applique. Elle est sévère ici, car un whisky en fût prend plutôt de la valeur en vieillissant : la sensibilité montre le calcul sans décote.`,
  scenarios: [
    ["Retenu : stocks décotés de 20 %", {}],
    ["Stocks sans décote", { decoteStocks: 0 }],
    ["Sans décote et sans les impôts différés passifs (3 125 M€)", { decoteStocks: 0, dettesTotales: 20106 - IMPOTS_DIFFERES }],
  ],
  sensibilite: ({ m, scen, v }) => `<p>La VANN reste négative dans tous les cas : ${m(scen[1][1].vannParAction)} sans décote des stocks, et ${m(scen[2][1].vannParAction)} si l'on retire aussi les impôts différés, liés surtout aux marques et payables seulement en cas de vente. Pour que la VANN devienne positive, il faudrait compter les stocks à plus de ${nb((v.dettesTotales + v.provisions + v.minoritaires - v.tresorerie - v.creances - v.autresActifsCourants) / v.stocks, 1)} fois leur coût. Le verdict ne dépend donc pas des hypothèses.</p>`,
  constats: {
    actions: ({ nb, sig, R }) => `${nb(R.actions.debut, 1)} → ${nb(R.actions.fin, 1)} millions (${sig(R.actions.variation)}) : cinq annulations entre 2020 et 2024. <strong>Mais le dividende en actions de décembre 2026 ajoute 6,1 millions de titres</strong>, ce qui efface environ la moitié de cette baisse.`,
    frais: ({ pct, R }) => `${pct(R.frais.debut)} → ${pct(R.frais.fin)} des ventes, contre ${pct(R.frais.reference)} en moyenne : la société réduit ses frais (−12 % en 2025-2026), mais les ventes baissent encore plus vite.`,
    stocks: ({ nb, R }) => `${nb(R.stocks.debut)} → ${nb(R.stocks.fin)} jours : les stocks ont augmenté de 47 % depuis 2019, pour des ventes en hausse de 2 % seulement. C'est un pari sur la demande future de whisky et de cognac.`,
    creation: ({ nb, m, sig, pct, R, rf }) => `(${nb(R.creation.fin, 2)} − ${nb(R.creation.debut, 2)}) + ${nb(R.creation.dividendes, 2)} € de dividendes = ${m(R.creation.creation)} en ${R.creation.annees} ans, soit ${sig(R.creation.rendement)} par an, sous le seuil (${pct(rf.tsr + 0.03, 2)}). Presque tout vient du dividende : les fonds propres par action n'ont pas progressé. Le cours, lui, a perdu ${pct(Math.abs(R.creation.hausseCours))} par an.`,
  },
  horsFormules: () => [
    `<strong>Passagère ou durable ?</strong> C'est toute la question. La baisse des ventes peut venir d'un cycle (déstockage aux États-Unis, consommation faible en Chine) ou d'un changement d'habitudes (moins d'alcool chez les jeunes adultes). Les comptes ne permettent pas de trancher.`,
    `<strong>Les marques peuvent être dépréciées :</strong> leur valeur au bilan (11,4 Md€ nets) repose sur des prévisions à 19 ans. La société a déjà passé environ 1 Md€ de dépréciations en 2020. Une dépréciation ne coûte pas d'argent, mais elle réduit les fonds propres.`,
    `<strong>Le dividende n'est pas garanti :</strong> avec une dette à réduire et un flux disponible juste suffisant, 4,70 € par an laissent peu de marge. La société l'a maintenu pour 2025-2026, mais une baisse reste possible si les ventes ne se redressent pas.`,
    `<strong>L'Inde :</strong> meilleur marché du groupe (+19 % au dernier trimestre) et introduction en Bourse en préparation, mais aussi des litiges : 111 M€ de redressements d'impôt contestés, un désaccord ancien avec les douanes et une procédure à Delhi dont le risque n'est pas chiffré.`,
    `<strong>Havana Club aux États-Unis :</strong> l'enregistrement de la marque a été annulé en août 2026. L'effet immédiat est limité, puisque ce rhum cubain n'y est pas vendu.`,
    `<strong>Ce qui soutient le titre :</strong> des marques mondiales, une marge opérationnelle stable, 1 Md€ d'économies prévues, une famille actionnaire présente depuis l'origine et des dettes à taux fixe étalées jusqu'en 2050.`,
  ],
  liquidite: () => `Titre du CAC 40, très échangé : de 190 000 à 1,4 million d'actions par jour en décembre 2026 (13 à 93 M€). Un ordre à cours limité s'exécute sans difficulté.`,
  titrePlan: "Ce que dit la méthode, pour un détenteur comme pour un acheteur",
  ligneAchat: () => `Pas d'achat selon la méthode : aucun prix d'achat ne peut être calculé, puisque la VANN et la VANE sont négatives. Acheter Pernod Ricard relève d'une autre approche, celle d'une société de qualité en difficulté. Le titre est éligible au PEA.`,
  ligneObjectif: () => `Pas d'objectif de vente : la VANT est négative. Appliquée à la lettre, la règle demanderait de vendre à n'importe quel prix, mais elle n'a pas été conçue pour une société de marques. Un détenteur doit donc s'appuyer sur d'autres critères, écrits à l'avance.`,
  planPlus: () => [
    `Les signes à surveiller, dans un sens ou dans l'autre : les ventes aux États-Unis et en Chine hors changes, le ratio de dette (3,7 fois aujourd'hui, objectif sous 3), la couverture du dividende par le flux disponible, et la durée de stockage.`,
    `Prochaine étape : résultats du premier semestre le 18 février 2027.`,
  ],
  noteEchelle: () => `Les valeurs de la méthode sont toutes à gauche de zéro : aucune zone d'achat n'apparaît. Valeurs par action, en euros.`,
  sources: () => [
    lien(PR + "system/files/2026-10/7%20-%20202526%20Consolidated%20financial%20statements.pdf", "Comptes consolidés au 30/06/2026 : bilan, résultat, flux, annexes (stocks, immobilisations, dettes, litiges)"),
    lien(PR + "system/files/2026-09/PERNOD_RICARD_DEU_2025-2026_EN.pdf", "Document d'enregistrement universel 2025-2026 : activité, dette nette, actionnaires, cours de fin de mois"),
    lien(PR + "en/investors/presentations-regulatory-information", "Documents annuels 2018-2019, 2020-2021, 2021-2022, 2022-2023, 2023-2024 et 2024-2025 : comptes et cours de fin juin"),
    lien(PR + "system/files/news/downloads/2026-10/2026%2010%2015%20Pernod%20Ricard%20Q1%20FY27%20Release.pdf", "Ventes du premier trimestre 2026-2027 (15/10/2026)"),
    lien("https://live.euronext.com/fr/products/equities/company-news/2026-12-16-pernod-ricard-resultat-loption-pour-paiement-du-solde-du", "Dividende en actions : 6 134 142 actions à 60,83 € (16/12/2026)"),
    lien(PR + "en/media/pernod-ricard-and-brown-forman-terminate-discussions-regarding-potential-combination", "Fin des discussions avec Brown-Forman (28/04/2026)"),
    lien("https://ae.marketscreener.com/news/pernod-ricard-s-indian-subsidiary-confidentially-files-for-ipo-ad-shows-ce7850d2df8ef621", "Reuters : dépôt du projet d'introduction en Bourse en Inde (21/12/2026)") + " et " + lien("https://www.vinetur.com/fr/20261221113816/pernod-ricards-indian-unit-files-confidential-papers-for-an-ipo.html", "Vinetur : montant évoqué par Bloomberg"),
    lien("https://www.abcbourse.com/cotation/RIp", "ABC Bourse : cours du 24/12/2026, volumes, calendrier"),
    lien("https://fr.investing.com/rates-bonds/france-10-year-bond-yield-historical-data", "Investing.com : OAT à 10 ans, 4,69 % (24/12/2026)"),
  ],
};

const { r, rapp } = genererPage(racine, config);
console.log(config.id, r.vannParAction.toFixed(2), r.verdict.code, JSON.stringify(rapp.synthese), `qualité ${grille.respectes}/${grille.evalues}`);
