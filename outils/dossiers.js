/* Données des dossiers complémentaires (sections 8 à 12 des pages d'analyse), relevées le 27 décembre 2026.
   Les totaux, moyennes et prix unitaires sont calculés par outils/modele-complements.js, jamais recopiés.
   `null` = donnée non trouvée ou non publiée : elle s'affiche « n.d. » et n'entre dans aucun total.
   Page publique : les proches des dirigeants sont désignés par leur lien, pas par leur nom. */
const lien = (u, t) => `<a href="${u.replace(/&/g, "&amp;")}">${t}</a>`;
const EXCLU = "Les ventes d'actifs, de titres ou de filiales sont classées par les normes comptables dans les flux d'investissement : elles ne sont donc pas dans ces chiffres.";
const COUT_KR = "Les terrains ne s'amortissent pas : leur valeur au bilan correspond en principe à leur coût d'acquisition (sauf réévaluation lors du passage aux normes IFRS, non vérifiée).";

module.exports = {
  "3954-showa-paxxs": {
    unite: "M¥", dec: 0, monnaie: "¥", decCours: 0,
    bref: {
      inities: "aucun registre public au Japon ; les dirigeants détiennent quelques milliers d'actions de plus qu'en 2023, sans prix publié.",
      auto: "1,3 % du capital, après un rachat de 50 000 actions en 2025. Aucune annulation.",
      flux: "positive onze années sur onze.",
      dettes: "environ 1,2 Md¥ d'emprunts, presque tous à moins d'un an, pour 10,3 Md¥ de trésorerie.",
      immo: "les grands sites industriels sont inscrits à moins de 4 000 ¥ le mètre carré ; s'y ajoute un immeuble de bureaux à Tokyo.",
    },
    inities: {
      intro: "Le Japon n'a pas de registre public des achats de dirigeants : seules les participations de plus de 5 % sont déclarées. Le prix et la date de chaque achat ne sont donc pas publiés. À défaut, voici les actions détenues par chaque dirigeant, d'après les rapports annuels (arrondies au millier par la société).",
      detentions: { colonnes: ["Juin 2023", "Juin 2025", "Juin 2026"], lignes: [["Koichi Onodera, président", 10000, 13000, 14000], ["Takeshi Yuguchi, ventes", 6000, 7000, 7000], ["Takao Shimizu, administration", 5000, 6000, 6000], ["Hideomi Taku", 5000, 6000, 6000], ["Kensuke Hanai", 5000, 6000, 6000]] },
      notes: ["Lecture : des achats réguliers mais très petits. Le signal est faible.", "Principal actionnaire : Sun A. Kaken (19,3 %), société partenaire."],
    },
    auto: {
      emises: 4450000, detenues: 60025, date: "30 septembre 2026",
      programmes: [{ periode: "26/03/2025 au 27/02/2026 (maximum : 50 000 actions, 110 M¥)", nb: 50000, montant: 99.05 }],
      notes: ["Avant ce programme, la société ne détenait que 9 961 actions. Aucun nouveau programme trouvé depuis.", "Annulations : aucune. Le nombre d'actions émises n'a pas changé depuis le regroupement d'octobre 2016."],
    },
    flux: {
      fin: "mars", annees: [[2016, 1679, null], [2017, 1433, null], [2018, 1997, 417], [2019, 1932, 311], [2020, 1185, 532], [2021, 1510, 1049], [2022, 1840, 873], [2023, 774, 1684], [2024, 992, 546], [2025, 1974, 1243], [2026, 2085, 980]],
      notes: [EXCLU, "Éléments écartés : en 2025, 289 M¥ de ventes de titres (plus-value de 255 M¥).", "Premier semestre 2026-2027 : 1 124 M¥."],
    },
    dettes: {
      date: "31 mars 2025 (dernier échéancier annuel lu)", colonnes: ["D'ici mars 2026", "D'ici mars 2027", "D'ici mars 2028", "D'ici mars 2029"], dec: 1,
      lignes: [["Emprunts à court terme (taux moyen 0,93 %)", [1168.2, 0, 0, 0]], ["Emprunts à long terme (0,80 %)", [11.0, 11.0, 11.0, 9.2]]],
      notes: ["Au 31 mars 2026, le total est quasi inchangé : 1 163,6 M¥ à court terme et 40,7 M¥ à long terme. Au 30 septembre 2026 : 1 185 M¥.", "Le montant stable des emprunts à court terme suggère des lignes renouvelées chaque année. 351 M¥ de titres sont donnés en garantie de dettes fournisseurs."],
    },
    immo: {
      intro: "En normes japonaises, un terrain reste inscrit à son prix d'acquisition (sauf dépréciation) et ne s'amortit pas. La colonne « coût du terrain » est donc le prix payé. « Depuis » indique l'ouverture du site ; la date exacte d'achat du terrain n'est pas publiée.",
      sites: { date: "31 mars 2026 pour la société mère, 31 mars 2025 pour les filiales", lignes: [
        ["Usine de Tokyo (Kitamoto) et quatre autres usines", "1953 à 1968", 172759.69, 248.0, 817.3, 1229.7],
        ["Usine de Kakegawa", "1966", 20807.64, 76.1, 139.5, 106.3],
        ["Immeuble Pax, Shinjuku (siège et bureaux loués)", "1994", 924.77, 15.0, 828.5, 6.6],
        ["Kyushu Shiko, usine de Kirishima", null, 13982.83, 268.9, 81.2, 32.8],
        ["Sanin Pack, usine d'Izumo", null, 1652.96, 24.0, 20.6, null],
        ["Sanin Seitai Kogyo, usine d'Izumo", null, 9125.30, 95.3, 111.3, 151.7],
        ["Thai Showa Paxxs, usine de Rayong", null, 32610, 225.9, 697.2, 136.6]] },
      types: { titre: "Groupe entier, par nature, au 31 mars 2026", lignes: [["Terrains", 974.5, 0, 974.5], ["Bâtiments et constructions", 9790.7, 7025.1, 2765.6], ["Machines et matériel", 12131.6, 10492.6, 1639.1]] },
      notes: ["Immeubles loués : 813,4 M¥ au bilan, pour une valeur de marché estimée à 2 221,8 M¥ par un expert externe (31 mars 2025). C'est une plus-value latente d'environ 1,4 Md¥.", "Le terrain du siège à Shinjuku est inscrit à environ 16 000 ¥ le mètre carré, un prix très ancien.", "708,5 M¥ de constructions en cours s'ajoutent à ces montants."],
    },
    sources: [
      lien("https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YK0Y.pdf", "Rapport annuel 2025-2026 (EDINET)") + ", " + lien("https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100W6QJ.pdf", "2024-2025") + " et " + lien("https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100R7MI.pdf", "2022-2023") + " : dirigeants, autocontrôle, échéancier, sites",
      lien("https://irbank.net/E00686/cf", "IR Bank : flux de trésorerie") + " et " + lien("https://the-shashi.com/tse/3954/financials/summary/", "The Shashi : flux et investissements sur longue période"),
    ],
  },

  "4234-sun-a-kaken": {
    unite: "M¥", dec: 0, monnaie: "¥", decCours: 0,
    bref: {
      inities: "aucun registre public au Japon ; les dirigeants renforcent chaque année, en partie par des actions gratuites.",
      auto: "14,7 % du capital, avec 1,43 million d'actions rachetées depuis 2023. Aucune annulation.",
      flux: "positive neuf années sur onze, mais irrégulière.",
      dettes: "4,9 Md¥, dont 4,1 Md¥ à moins d'un an, pour 6,1 Md¥ de trésorerie.",
      immo: "des terrains anciens inscrits à moins de 7 000 ¥ le mètre carré, contre environ 20 000 ¥ pour ceux des sites récents.",
    },
    inities: {
      intro: "Le Japon n'a pas de registre public des achats de dirigeants : le prix et la date de chaque achat ne sont pas publiés. À défaut, voici les actions détenues d'après les rapports annuels.",
      detentions: { colonnes: ["Juin 2024", "Juin 2025", "Juin 2026"], lignes: [["Takeshi Sakurada, président", 48700, 55300, 65600], ["Hajime Yamamoto, production et recherche", 30700, 34000, 39700], ["Keisuke Arima, agence du Kansai", null, 8600, 12200], ["Seiichi Sato, auditeur", 14400, 15600, 18500], ["Akihiro Yamamoto, président du conseil", 74500, 81200, null]] },
      notes: ["Une partie de ces hausses vient d'actions attribuées sous conditions (60 500 actions en 2025-2026, puis 27 600 à 688 ¥ le 24 juillet 2026), pas d'achats en Bourse. Le détail n'est pas publié.", "« n.d. » : la personne ne figurait pas sur la liste des dirigeants à cette date."],
    },
    auto: {
      emises: 11320000, detenues: 1660793, date: "30 septembre 2026",
      programmes: [{ periode: "15/02/2023 au 31/01/2024 (maximum : 450 000 actions, 234,5 M¥)", nb: 429500, montant: 204.2364 }, { periode: "25/11/2024 au 31/10/2025 (maximum : 1 000 000 actions, 600 M¥)", nb: 1000000, montant: 516.5017 }],
      notes: ["Une petite partie est redistribuée aux salariés et aux dirigeants : 27 600 actions à 519 ¥ en 2024, 60 500 en 2025-2026 et 27 600 à 688 ¥ en juillet 2026.", "Aucun rachat au premier semestre 2026-2027.", "Annulations : aucune. Le capital compte 11 320 000 actions depuis 2005 ; tant que les titres ne sont pas annulés, ils peuvent être remis en circulation."],
    },
    flux: {
      fin: "mars", annees: [[2016, 1540, null], [2017, 745, null], [2018, 2668, 1043], [2019, 1631, 557], [2020, 1242, 548], [2021, 2041, 658], [2022, 1237, 589], [2023, -468, 326], [2024, 1268, 698], [2025, -319, 1304], [2026, 1668, 500]],
      notes: [EXCLU, "Éléments écartés : la vente du terrain de l'ancienne usine de Sapporo (octobre 2023, plus-value de 945 M¥ ; 1 027 M¥ de ventes d'immobilisations sur l'exercice), puis en 2025 des ventes de titres (513 M¥) et d'une participation (155 M¥).", "Premier semestre 2026-2027 : 726 M¥."],
    },
    dettes: {
      date: "31 mars 2026", colonnes: ["D'ici mars 2027", "D'ici mars 2028", "D'ici mars 2029", "D'ici mars 2030", "D'ici mars 2031", "Après"], dec: 1,
      lignes: [["Emprunts à court terme (taux moyen 1,5 %)", [3810, 0, 0, 0, 0, 0]], ["Emprunts à long terme (1,2 %)", [249, 224, 214, 160.5, 0, 0]], ["Loyers (contrats de location)", [34.5, 25.9, 16.7, 12.4, 11.6, 150.3]]],
      notes: ["Le total était de 6 077 M¥ un an plus tôt. Aucune obligation émise.", "Au 30 septembre 2026 : 3 810 M¥ à court terme (inchangé) et 481,5 M¥ à plus d'un an."],
    },
    immo: {
      intro: "En normes japonaises, un terrain reste inscrit à son prix d'acquisition (sauf dépréciation) et ne s'amortit pas. La colonne « coût du terrain » est donc le prix payé. Pour les filiales, c'est la valeur retenue dans leurs comptes. « Depuis » indique l'ouverture du site ; la date exacte d'achat du terrain n'est pas publiée.",
      sites: { date: "31 mars 2026", lignes: [
        ["Usine de Shizuoka", "1951", 12667.38, 7.003, 113.3, 109.7],
        ["Usine de Fukuroi", "1970", 31746.12, 193.137, 381.9, 657.9],
        ["Usine de Nara (Tenri)", "1996 (fusion)", 28524.13, 184.896, 315.2, 295.8],
        ["Usine de Kakegawa", "2005", 32772.57, 670.714, 457.6, 53.0],
        ["Kakegawa Ouest et centre de recherche", "2016", 18064.06, 357.835, 728.7, 16.2],
        ["Autres (siège, agences, biens loués)", null, 1070.57, 2.353, 2.8, null],
        ["Toho Jushi, usine de Nogi", null, 26567.62, 449.885, 388.4, 160.7],
        ["Shinomura Kagaku, usine de Fukuroi", null, 31138.47, 596.845, 112.5, 213.8]] },
      types: { titre: "Groupe entier, par nature, au 31 mars 2026", lignes: [["Terrains", 2462.7, 0, 2462.7], ["Bâtiments et constructions", 12954.4, 10454.1, 2500.3]] },
      notes: ["Les écarts de prix au mètre carré montrent l'ancienneté des achats : la valeur actuelle des terrains de Shizuoka, Fukuroi et Nara pourrait dépasser nettement leur valeur au bilan. Aucune expertise n'est publiée.", "La vente du terrain de Sapporo (22 847 m²) en 2023 l'illustre : 945 M¥ de plus-value."],
    },
    sources: [
      lien("https://www.sun-a-kaken.co.jp/assets/pdf/ir/library/security/yuho_117_2.pdf", "Rapport annuel 2025-2026") + ", " + lien("https://www.sun-a-kaken.co.jp/assets/pdf/ir/library/security/yuho_116_2.pdf", "2024-2025") + ", " + lien("https://www.sun-a-kaken.co.jp/assets/pdf/ir/library/security/yuho_115_5.pdf", "2023-2024") + " et " + lien("https://www.sun-a-kaken.co.jp/assets/pdf/ir/library/security/yuho_118_1.pdf", "rapport semestriel au 30 septembre 2026"),
      lien("https://irbank.net/4234/cf", "IR Bank : flux de trésorerie") + " et " + lien("https://the-shashi.com/tse/4234/financials/summary/", "The Shashi : flux et investissements sur longue période"),
    ],
  },

  "005710-daewon-sanup": {
    unite: "Md₩", dec: 1, monnaie: "₩", decCours: 0,
    bref: {
      inities: "aucun achat trouvé. Le président garde 16,5 % sans bouger.",
      auto: "aucune action auto-détenue, aucun rachat, aucune annulation.",
      flux: "positive six années sur sept (2016 à 2018 non trouvées), avec un bond depuis 2023.",
      dettes: "un seul emprunt bancaire, à moins d'un an, face à 441 Md₩ de liquidités.",
      immo: "des immeubles loués inscrits à 6,4 Md₩ pour une valeur de marché de 27,9 Md₩.",
    },
    inities: { intro: "Aucun achat de dirigeant trouvé sur trois ans. Le président Huh Jae-gon détenait 3 313 259 actions (16,54 %) en mars 2024 et en détient toujours autant fin 2025.", achats: [], notes: ["Limite : le registre coréen DART n'a pas pu être consulté pour cette mise à jour. Une petite déclaration peut avoir échappé."] },
    auto: { emises: 20037600, detenues: 0, date: "30 septembre 2026", programmes: [], notes: ["Aucun rachat ni annulation : le nombre d'actions est le même depuis au moins 2018. La trésorerie accumulée n'est donc pas rendue par ce canal."] },
    flux: {
      fin: "décembre", annees: [[2016, null, null], [2017, null, null], [2018, null, null], [2019, 35.3, 19.0], [2020, 28.5, 49.3], [2021, 48.022, 21.432], [2022, -3.067, 27.642], [2023, 77.725, 24.702], [2024, 134.96, 29.969], [2025, 110.294, 21.837]],
      notes: [EXCLU, "2016 à 2018 : non trouvés dans les sources accessibles.", "Prudence : les années 2024 et 2025 profitent d'une forte baisse des stocks (de 46,0 à 13,0 Md₩ entre fin 2023 et fin 2025), qui ne se répétera pas."],
    },
    dettes: {
      date: "31 décembre 2025", colonnes: ["En 2026", "Après 2026"], dec: 1,
      lignes: [["Emprunt Shinhan Bank Europe (6,04 M€, taux variable + 0,70 %)", [10.174, 0]], ["Autres dettes financières", [1.376, 1.387]], ["Fournisseurs (à moins de six mois)", [112.902, 0]]],
      notes: ["Au 30 septembre 2026, l'emprunt n'est plus que de 8,1 Md₩.", "Le reste des dettes (provisions de garantie, impôts, avances) n'a pas d'échéancier publié. Des terrains et bâtiments sont donnés en garantie à hauteur de 14 Md₩."],
    },
    immo: {
      intro: COUT_KR + " Les prix et dates d'achat par site ne sont pas publiés.",
      types: { titre: "Par nature, au 31 décembre 2025", lignes: [["Terrains d'exploitation", 24.754, 0.059, 24.695], ["Usines et bâtiments", 65.781, 31.325, 34.457], ["Autres constructions", 2.6595, 2.196, 0.463], ["Immeubles de placement (loués)", null, null, 6.406]] },
      notes: ["L'amortissement des bâtiments comprend 4,3 Md₩ de dépréciations. Les montants des terrains et des autres constructions sont calculés par différence (un terrain ne s'amortit pas ; l'origine de cet écart de 0,1 n'a pas été trouvée).", "Immeubles de placement : valeur de marché de 27,9 Md₩ selon l'annexe, soit 21,5 Md₩ de plus-value latente, pour 0,8 Md₩ de loyers en 2025.", "Usines en Corée : Ansan, Pyeongtaek et Seosan. La répartition entre usines et entrepôts n'est pas publiée."],
    },
    sources: [
      lien("https://www.dwsu.co.kr/api/file-service/ff9c6f94-216b-4c5a-a95c-1a49ec5d4291/%EC%A0%9C58%EA%B8%B0%20%EC%82%AC%EC%97%85%EB%B3%B4%EA%B3%A0%EC%84%9C.pdf", "Rapport annuel 2025 (site de la société)") + " : dettes, immobilier, actionnaires",
      lien("https://stockanalysis.com/quote/kosdaq/005710/financials/cash-flow-statement/", "StockAnalysis : flux 2021 à 2025") + " et " + lien("https://domino.is/stock/601165d9e8399a51332884a7", "Domino : flux 2019 et 2020"),
    ],
  },

  "002170-syts": {
    unite: "Md₩", dec: 1, monnaie: "₩", decCours: 0,
    bref: {
      inities: "la famille du dirigeant achète en Bourse en 2026, entre 53 000 et 56 000 ₩.",
      auto: "15 % du capital après un nouveau rachat de 89 280 actions en 2026. Aucune annulation trouvée.",
      flux: "positive dix années sur dix.",
      dettes: "aucun emprunt.",
      immo: "24,4 Md₩ de terrains au prix d'achat et 21,2 Md₩ d'immeubles loués.",
    },
    inities: {
      intro: "Achats en Bourse déclarés par la famille du directeur général, Huh Joon-hong.",
      achats: [
        { date: "7 au 29/01/2026", qui: "Premier enfant du dirigeant", nb: 9780, montant: 548.7 },
        { date: "7 au 29/01/2026", qui: "Second enfant du dirigeant", nb: 9790, montant: 549.5 },
        { date: "Février à mai 2026", qui: "Premier enfant du dirigeant", nb: 9208, cours: null },
        { date: "Février à mai 2026", qui: "Second enfant du dirigeant", nb: 9193, cours: null },
        { date: "16 et 17/09/2026", qui: "Premier enfant du dirigeant", nb: 300, cours: 53200 },
        { date: "16 et 17/09/2026", qui: "Premier enfant du dirigeant", nb: 243, cours: 54537 },
        { date: "16 et 17/09/2026", qui: "Second enfant du dirigeant", nb: 260, cours: 53487 },
        { date: "16 et 17/09/2026", qui: "Second enfant du dirigeant", nb: 303, cours: 54462 }],
      notes: ["Le directeur général n'a pas acheté : il a hérité de 600 000 actions en août 2025 et passe de 25 % à 45 % du capital.", "Lecture : ces achats relèvent autant de la transmission familiale que d'un pari sur le cours. La famille détient 58,6 % du capital."],
    },
    auto: {
      emises: 3000000, detenues: 449280, date: "30 septembre 2026",
      programmes: [{ periode: "2019", nb: 104192, montant: 5900 }, { periode: "2020", nb: 4982, montant: 248 }, { periode: "2022", nb: 20807, montant: 1045 }, { periode: "2023", nb: 44618, montant: 2264 }, { periode: "2024", nb: 122276, montant: 6067 }, { periode: "2025", nb: 21724, montant: 1101 }, { periode: "15/06 au 14/09/2026 (contrat de 5 Md₩)", nb: 89280, montant: 5000 }],
      notes: ["Quantités de 2019 à 2025 : calculées par différence entre les actions en circulation de deux clôtures. Montants : tableau des flux de trésorerie.", "Annulations : aucune trouvée. La loi coréenne en vigueur depuis le 6 mars 2026 impose d'annuler les actions déjà détenues d'ici septembre 2027 environ, sauf plan de conservation voté chaque année."],
    },
    flux: {
      fin: "décembre", annees: [[2016, 43.5, 2.2], [2017, 32.7, 2.8], [2018, 42.7, 6.0], [2019, 52.2, 3.0], [2020, 40.7, 2.5], [2021, 19.559, 4.609], [2022, 5.667, 5.426], [2023, 25.424, 3.722], [2024, 34.719, 1.826], [2025, 34.458, 3.566]],
      notes: [EXCLU + " Les placements de trésorerie, importants ici, en sont aussi exclus.", "En 2021 et 2022, la hausse des stocks (de 40,9 à 63,5 Md₩) a absorbé une partie de la trésorerie."],
    },
    dettes: {
      date: "30 septembre 2026", colonnes: ["Montant"], dec: 1, sansTotalLigne: true,
      lignes: [["Emprunts bancaires et obligations", [0]], ["Impôts différés passifs (sans échéance)", [9.915]], ["Fournisseurs, impôts et autres dettes", [14.709]]],
      notes: ["Aucune échéance bancaire à venir : les derniers emprunts ont été remboursés en 2023 (16,5 Md₩ cette année-là).", "L'échéancier des autres dettes, surtout courantes, n'a pas pu être relevé."],
    },
    immo: {
      intro: COUT_KR + " Les prix et dates d'achat par bien n'ont pas été trouvés.",
      types: { titre: "Par nature, au 31 décembre 2025", lignes: [["Terrains d'exploitation", 24.4107, 0, 24.4107], ["Usines et bâtiments", 17.6728, null, null], ["Agencements", 4.7799, null, null], ["Autres constructions", 9.4455, null, null], ["Immeubles de placement (loués)", null, null, 21.2239]] },
      notes: ["Les immeubles loués se trouvent à Séoul, dans la province de Gyeonggi et à Busan.", "Les amortissements cumulés et la répartition entre usines et entrepôts figurent dans le rapport annuel déposé sur DART, qui n'a pas pu être consulté pour cette mise à jour."],
    },
    sources: [
      lien("https://www.digitaltoday.co.kr/disclosure/articleView.html?idxno=704069", "Digital Today : déclaration d'achats de septembre 2026") + ", " + lien("https://www.the-economy.co.kr/news/articleView.html?idxno=6283", "The Economy : achats de janvier 2026") + " et " + lien("https://www.sedaily.com/article/14106984", "Sedaily : succession d'août 2025"),
      lien("https://pflow.keywordegg.com/domestic/002170/actions", "Contrat de rachat de 2026") + " et " + lien("https://www.chickstockfi.com/disclosures/20260914000363", "sa clôture (14/09/2026)"),
      lien("https://www.alphaspread.com/security/krx/002170/financials/cash-flow-statement/net-issuance-of-common-stock", "Alpha Spread : flux sur dix ans") + " et " + lien("https://stockanalysis.com/quote/krx/002170/financials/cash-flow-statement/", "StockAnalysis : flux 2021 à 2025"),
    ],
  },

  "004890-dongil-industries": {
    unite: "Md₩", dec: 1, monnaie: "₩", decCours: 0,
    bref: {
      inities: "la famille et une société liée achètent chaque année, en dernier lieu à 35 195 ₩ en juillet 2026.",
      auto: "11,7 % du capital, achetés en moyenne vers 56 400 ₩. Aucune annulation depuis 2009.",
      flux: "positive de 2021 à 2025, mais en forte baisse (2016 à 2020 non trouvées).",
      dettes: "9,5 Md₩ d'emprunts pour 145,8 Md₩ de liquidités.",
      immo: "35,3 Md₩ de terrains au prix d'achat et 5,8 Md₩ d'immeubles loués.",
    },
    inities: {
      intro: "Achats en Bourse déclarés sur DART par la famille fondatrice et les sociétés liées. Cours moyens pondérés à partir du détail des transactions.",
      achats: [
        { date: "Août à décembre 2023", qui: "Petits-enfants du fondateur", nb: 18816, cours: 56000, hors: true },
        { date: "Avril à juin 2024", qui: "Petits-enfants du fondateur", nb: 16115, cours: 43100 },
        { date: "Avril et mai 2024", qui: "Un fils du fondateur", nb: 5183, cours: 43103 },
        { date: "Mai à août 2025", qui: "Épouse et petits-enfants", nb: 4721, cours: 43500 },
        { date: "30/06 au 14/07/2026", qui: "Jeil Yeonma (société liée)", nb: 12000, cours: 35195 }],
      notes: ["Le codirecteur général Oh Seung-min n'a rien acheté en Bourse depuis 2020. Il a reçu de son père 210 000 actions en février 2024 et 150 000 en octobre 2026, et détient désormais 19,24 %.", "Lecture : des achats réguliers, d'un montant modeste, et le dernier est proche du cours actuel."],
    },
    auto: {
      emises: 2425215, detenues: 283689, date: "30 septembre 2026",
      programmes: [{ periode: "2009 à 2012", nb: 89080, montant: 5300 }, { periode: "2013", nb: 18571, montant: 1100 }, { periode: "2013 à août 2014", nb: 38628, montant: 1900 }, { periode: "2014 à mai 2016", nb: 46514, montant: 2500 }, { periode: "2016 à janvier 2018", nb: 47075, montant: 3100 }, { periode: "2018 à septembre 2019", nb: 19276, montant: 1100 }, { periode: "2024 à juillet 2025", nb: 24545, montant: 990 }],
      notes: ["Montants arrondis à 0,1 Md₩ dans les rapports de fin de contrat (sauf le dernier). Aucun contrat en cours depuis le 17 juillet 2025.", "Annulations : aucune depuis 2009. La loi coréenne en vigueur depuis le 6 mars 2026 impose d'annuler ces actions d'ici septembre 2027 environ, sauf plan de conservation voté chaque année. La société n'a annoncé ni l'un ni l'autre."],
    },
    flux: {
      fin: "décembre", annees: [[2016, null, null], [2017, null, null], [2018, null, null], [2019, null, null], [2020, null, null], [2021, 22.58, 7.255], [2022, 29.382, 28.359], [2023, 19.306, 7.518], [2024, 15.091, 4.343], [2025, 1.478, 4.47]],
      notes: [EXCLU, "2016 à 2020 : non trouvés dans les sources accessibles. Ils figurent dans les rapports annuels déposés sur DART.", "Neuf premiers mois de 2026 : 5,6 Md₩."],
    },
    dettes: {
      date: "30 septembre 2026", colonnes: ["Montant"], dec: 1, sansTotalLigne: true,
      lignes: [["Emprunts bancaires", [9.5]], ["Fournisseurs, impôts et autres dettes", [48.2924]]],
      notes: ["L'échéancier année par année n'a pas pu être relevé. L'enjeu est limité : les liquidités représentent quinze fois les emprunts."],
    },
    immo: {
      intro: COUT_KR + " Les prix et dates d'achat par site n'ont pas été trouvés.",
      types: { titre: "Par nature, au 31 décembre 2025", lignes: [["Terrains d'exploitation", 35.3289, 0, 35.3289], ["Usines et bâtiments", 48.1539, null, null], ["Immeubles de placement (loués)", null, null, 5.7831]] },
      notes: ["Le siège et l'usine historique sont à Pohang.", "Selon la société, citée par les Daubasses, les immeubles de placement valent sur le marché environ le double de leur valeur au bilan.", "Les amortissements cumulés et la répartition entre usines et entrepôts figurent dans le rapport annuel déposé sur DART, qui n'a pas pu être consulté pour cette mise à jour."],
    },
    sources: [
      "DART : déclarations de détention et rapports de fin de contrat de rachat, 2009 à 2026 (consultés le 18 novembre 2026)",
      lien("https://www.digitaltoday.co.kr/disclosure/articleView.html?idxno=707863", "Digital Today : changement de premier actionnaire (16/10/2026)") + " et " + lien("https://dealsite.co.kr/articles/172743", "Dealsite : autocontrôle et absence de plan d'annulation (novembre 2026)"),
      lien("https://stockanalysis.com/quote/krx/004890/financials/cash-flow-statement/", "StockAnalysis : flux 2021 à 2025"),
    ],
  },

  "004700-chokwang-leather": {
    unite: "Md₩", dec: 1, monnaie: "₩", decCours: 0,
    bref: {
      inities: "aucun achat ; l'actionnaire activiste, lui, vend.",
      auto: "46,6 % du capital, un niveau exceptionnel. Une seule annulation, en 2003.",
      flux: "positive neuf années sur dix.",
      dettes: "aucun emprunt ; l'essentiel est un impôt différé sans échéance.",
      immo: "l'immeuble de Samseong-dong, à Séoul, acheté 52 Md₩ en 2021-2022, représente près de la moitié du coût total.",
    },
    inities: { intro: "Aucun achat de la famille fondatrice déclaré sur DART entre janvier 2025 et décembre 2026 : elle détient toujours 2 037 945 actions. L'année 2024 n'a pas pu être vérifiée.", achats: [], notes: ["En sens inverse, l'investisseur activiste Park Young-ok (non dirigeant) réduit sa position : de 842 549 à 642 549 actions en octobre 2026, dont 50 000 vendues à 66 800 ₩ et 30 000 à 66 000 ₩. Il lui reste 9,66 %."] },
    auto: {
      emises: 6649138, detenues: 3096215, date: "30 septembre 2026",
      programmes: [{ periode: "2017", nb: null, montant: 3109 }, { periode: "2018", nb: null, montant: 217 }, { periode: "2019", nb: 37625, montant: 1400 }],
      notes: ["Aucun rachat depuis 2019. Le prix moyen de 2019 est approximatif (montant arrondi).", "Annulations : 200 000 actions en 2003, rien depuis. En janvier 2026, l'activiste a demandé l'annulation et la société a refusé.", "La loi coréenne en vigueur depuis le 6 mars 2026 impose d'annuler ces actions d'ici septembre 2027 environ, sauf plan de conservation voté chaque année : c'est le point clé à suivre."],
    },
    flux: {
      fin: "décembre", annees: [[2016, 20.3, 3.8], [2017, 32.5, 5.8], [2018, 19.2, 2.7], [2019, 29.1, 1.5], [2020, 21.3, 0.641], [2021, -18.5, 56.7], [2022, 15.7, 2.4], [2023, 8.2, 4.8], [2024, 32.7, 5.0], [2025, 11.9, 0.315]],
      notes: [EXCLU + " Les achats et ventes d'actions du portefeuille en sont donc exclus.", "2021 : la hausse du besoin en fonds de roulement a absorbé 34,2 Md₩. Les 56,7 Md₩ investis cette année-là correspondent à la période d'achat de l'immeuble de Samseong-dong.", "Une autre base (JobKorea) affiche 22,4, 57,8 et 25,3 Md₩ pour 2023 à 2025. Les chiffres retenus sont ceux qui expliquent la variation de la trésorerie ; à confirmer dans les rapports annuels."],
    },
    dettes: {
      date: "30 septembre 2026", colonnes: ["À moins d'un an", "À plus d'un an", "Sans échéance"], dec: 1,
      lignes: [["Emprunts bancaires", [0, 0, 0]], ["Loyers (contrats de location)", [0.0044, 0.0302, 0]], ["Fournisseurs", [4.752, 0, 0]], ["Autres dettes financières", [2.423, 1.012, 0]], ["Impôts différés passifs", [0, 0, 73.612]]],
      notes: ["L'impôt différé ne sera payé que si la société vend ses titres avec plus-value.", "20,9 Md₩ d'emprunts ont été remboursés en 2024 : il n'en reste aucun."],
    },
    immo: {
      intro: COUT_KR,
      types: { titre: "Par nature, au 30 septembre 2026", lignes: [["Terrains d'exploitation", 12.3265, 0, 12.3265], ["Usine et bâtiments", 10.7591, 9.1231, 1.636], ["Autres constructions", 6.4716, 5.7637, 0.7079], ["Terrains de placement (9 457 m²)", 67.4217, 0, 67.4217], ["Immeubles de placement", 7.728, 4.4211, 3.3069], ["Immeubles en réaménagement", 8.8294, 0, 8.8294]] },
      acquisitions: [["Terrain et immeuble de Samseong-dong 168-16 (Gangnam, Séoul), siège et bureaux loués", "Contrat du 30/06/2021, transfert le 30/06/2022", "52,0 Md₩"]],
      notes: ["Terrains de placement : valeur officielle de 68,8 Md₩, proche du coût d'achat. La valeur officielle coréenne est en général inférieure au prix de marché.", "Une partie des biens est confiée à une association de reconstruction. Loyers : 2,3 Md₩ sur neuf mois.", "Les dates d'achat des autres terrains n'ont pas été trouvées."],
    },
    sources: [
      "DART : rapport trimestriel au 30 septembre 2026 (n° 20261116000500) et déclarations de détention, 2025 à 2026 (consultés le 2 décembre 2026)",
      lien("https://www.alphaspread.com/security/krx/004700/financials/cash-flow-statement", "Alpha Spread : flux sur dix ans") + " et " + lien("https://www.jobkorea.co.kr/company/1660658", "JobKorea : flux 2023 à 2025"),
      lien("https://edaily.co.kr/News/Read?mediaCodeNo=257&newsId=03958966629086968", "Edaily") + " et " + lien("http://www.dailystock.co.kr/news/articleView.html?idxno=21266", "Daily Stock") + " : achat de l'immeuble de Samseong-dong",
    ],
  },

  "fnm-ferronordic": {
    unite: "MSEK", dec: 0, monnaie: "SEK", decCours: 2,
    bref: {
      inities: "des achats entre 43 et 46 SEK en 2025 et 2026, puis 20 000 actions vendues vers 124 SEK en décembre 2026.",
      auto: "aucune action auto-détenue, aucun rachat, aucune annulation.",
      flux: "très irrégulière : négative en 2019 et 2023, et sur neuf mois en 2026.",
      dettes: "1,9 Md SEK d'emprunts, dont 62 % à moins d'un an, pour 0,1 Md de trésorerie.",
      immo: "426 MSEK de concessions et ateliers en Allemagne et aux États-Unis ; la flotte de location pèse quatre fois plus.",
    },
    inities: {
      intro: "Achats d'actions inscrits au registre de l'autorité suédoise des marchés (Finansinspektionen).",
      achats: [
        { date: "22/12/2023", qui: "Erik Danemar, directeur financier", nb: 5000, cours: 71.5, hors: true },
        { date: "22/12/2023", qui: "Erik Danemar, directeur financier", nb: 1770, cours: 70.72, hors: true },
        { date: "14/08/2025", qui: "Skandinavkonsult (liée à l'administrateur Håkan Eriksson)", nb: 39432, cours: 43.361 },
        { date: "15/08/2025", qui: "Skandinavkonsult", nb: 10568, cours: 44.671 },
        { date: "18/08/2025", qui: "Skandinavkonsult", nb: 50000, cours: 45.362 },
        { date: "15/05/2026", qui: "Lars Corneliusson, président du conseil", nb: 14841, cours: 45.9697 },
        { date: "18/05/2026", qui: "Lars Corneliusson", nb: 14738, cours: 45.7674 },
        { date: "19/05/2026", qui: "Lars Corneliusson", nb: 13846, cours: 45.9711 }],
      notes: ["<strong>Des ventes récentes à surveiller :</strong> l'administrateur Fredrik Isberg a vendu 20 000 actions du 3 au 7 décembre 2026, entre 123,23 et 125,72 SEK.", "Autres ventes : 14 000 actions par M. Eliasson en 2024, entre 68 et 80,10 SEK ; le directeur financier a vendu 31 770 actions entre décembre 2023 et juin 2024, soit bien plus que ses achats.", "Per Arwidsson, l'un des principaux actionnaires, est monté à 3 617 873 actions (24,9 %). Ses prix d'achat n'ont pas été trouvés."],
    },
    auto: { emises: 14532434, detenues: 0, date: "30 septembre 2026", programmes: [], notes: ["Le nombre d'actions n'a pas bougé depuis 2018 : ni rachat, ni annulation, ni émission."] },
    flux: {
      fin: "décembre", annees: [[2016, 141, null], [2017, 148, null], [2018, 150, null], [2019, -330, null], [2020, 693, null], [2021, 457, null], [2022, 215, null], [2023, -27, null], [2024, 340, null], [2025, 701, null]],
      notes: [EXCLU + " Exemples : 89 MSEK de ventes d'immobilisations en 2024 et 44 en 2025.", "<strong>2022 est flattée par un élément exceptionnel :</strong> 321 MSEK d'indemnité versée par Volvo, comptée en autres produits. Sans elle, et si elle a été encaissée en entier cette année-là, le flux aurait été négatif d'environ 106 MSEK.", "Jusqu'en 2022, les chiffres comprennent la Russie, vendue depuis. Les achats de machines pour la flotte de location passent en partie dans ces flux, ce qui explique leur irrégularité.", "Neuf premiers mois de 2026 : −47 MSEK."],
    },
    dettes: {
      date: "30 septembre 2026", colonnes: ["À moins d'un an", "À plus d'un an"], dec: 0,
      lignes: [["Emprunts", [1156, 712]], ["Loyers (contrats de location)", [35, 67]], ["Fournisseurs et autres", [885, 45]]],
      notes: ["Le rapport trimestriel ne détaille pas les échéances année par année. Principale échéance connue : le prêt JPMorgan de 90 millions de dollars, signé fin 2025 pour trois ans, soit vers novembre 2028.", "Actifs donnés en garantie : 2 593 MSEK. Dette nette : 1 861 MSEK.", "Dernier échéancier détaillé lu, fin 2022 : 667 MSEK d'emprunts, dont 288 à moins d'un an, 388 entre un et deux ans et 15 entre deux et trois ans (intérêts compris)."],
    },
    immo: {
      intro: "La société publie une valeur nette par pays, sans séparer terrains et bâtiments ni donner de prix d'achat par site.",
      libre: { titre: "Immobilier (valeur nette) et flotte de location, en MSEK", colonnes: ["Fin 2023", "Fin 2024", "Fin 2025", "30/09/2026"], lignes: [["Immobilier, total", 429, 464, 403, 426], ["dont États-Unis", null, 227, 185, null], ["dont Allemagne", null, 236, 218, null], ["Flotte de location (machines)", 1120, 1599, 1519, 1765]] },
      types: { titre: "Dernier détail par nature lu, fin 2022 (avant les États-Unis)", dec: 0, lignes: [["Terrains", 57, 0, 57], ["Bâtiments", 157, 6, 151]] },
      acquisitions: [["Rudd Equipment (États-Unis), société entière, avec ses concessions", "Fin 2023", "1 093 MSEK"], ["Housby (États-Unis)", "30/01/2026", "17,7 M$, sans immobilier"]],
      notes: ["Le prix de l'immobilier compris dans l'achat de Rudd n'est pas publié séparément.", "Les rapports annuels 2024 et 2025, qui contiennent ce détail, n'ont pas pu être ouverts."],
    },
    sources: [
      lien("https://marknadssok.fi.se/Publiceringsklient/sv-SE/Search/Search/Insyn?button=search&SearchFunctionType=Insyn&paging=True&Utgivare=Ferronordic&page=1", "Finansinspektionen : registre des transactions d'initiés"),
      "Ferronordic : rapports trimestriels, communiqués annuels 2023 à 2025 et rapport annuel 2022",
    ],
  },

  "mbh-michelmersh-brick": {
    unite: "M£", dec: 1, monnaie: "£", decCours: 2,
    bref: {
      inities: "un seul achat en Bourse en trois ans : 20 000 actions à 1,00 £.",
      auto: "4,2 % du capital, après 4 M£ de rachats depuis fin 2022. Aucune annulation trouvée.",
      flux: "positive dix années sur dix, mais presque divisée par deux depuis 2022.",
      dettes: "6 M£ tirés sur une ligne de 20 M£, plus 2,5 M£ de loyers.",
      immo: "64 M£ de terrains, carrières et usines, déjà amortis d'un quart.",
    },
    inities: {
      intro: "Achats en Bourse déclarés par les dirigeants à la Bourse de Londres.",
      achats: [{ date: "22/04/2024", qui: "Robert Fenwick, administrateur", nb: 20000, cours: 1 }],
      notes: ["Les autres hausses viennent de levées d'options, pas d'achats : Peter Sharp et Ryan Mahoney en février 2025 (41 076 et 32 040 actions), puis Ryan Mahoney en février 2026 (894 638 options levées, 474 158 actions gardées).", "Lecture : pas de signal d'achat des dirigeants malgré la baisse du cours."],
    },
    auto: {
      emises: 95903579, detenues: 4000000, fiducie: 142693, date: "30 juin 2026",
      programmes: [{ periode: "Novembre 2022 à septembre 2023", nb: 2225000, montant: 2.0 }, { periode: "14/04 au 31/12/2025 (maximum : 2 M£)", nb: 2132427, montant: 2.0 }],
      notes: ["357 427 actions ont été transférées à la fiducie des salariés en février 2026 : une partie des rachats sert donc à rémunérer les dirigeants et les salariés.", "Annulations : aucune trouvée. Les actions rachetées sont conservées par la société. Aucun programme en cours trouvé."],
    },
    flux: {
      fin: "décembre", annees: [[2016, 5.653, null], [2017, 6.9, null], [2018, 11.7, null], [2019, 16.622, null], [2020, 12.9, null], [2021, 15.8, null], [2022, 19.649, null], [2023, 13.62, null], [2024, 10.186, null], [2025, 10.898, null]],
      notes: ["Trésorerie produite par l'exploitation, avant impôt et intérêts. Après impôt : 18,0 M£ en 2022, 10,8 en 2023, 6,9 en 2024 et 6,7 en 2025.", EXCLU + " Exemples : le site de Dunton vendu environ 2,7 M£ en 2017 et un terrain vendu 1,1 M£ en 2023.", "La hausse de 2016 à 2019 vient en partie des sociétés achetées (Carlton, Floren).", "Investissements sur les sites : 5,6 M£ en 2025. Premier semestre 2026 : 1,6 M£."],
    },
    dettes: {
      date: "30 juin 2026", colonnes: ["À moins d'un an", "À plus d'un an", "Sans échéance"], dec: 1,
      lignes: [["Emprunts bancaires", [6.0, 0, 0]], ["Loyers (contrats de location)", [0.885, 1.592, 0]], ["Fournisseurs et dividende à payer", [14.843, 0, 0]], ["Impôts différés passifs", [0, 0, 15.982]]],
      notes: ["Les 6 M£ sont tirés sur une ligne HSBC de 20 M£ garantie jusqu'en août 2028, avec deux prolongations possibles d'un an : la société peut donc les renouveler.", "Le tableau année par année du rapport annuel n'a pas pu être relevé."],
    },
    immo: {
      intro: "Terrains, carrières et bâtiments forment une seule ligne dans les comptes. Elle repose sur le coût ou sur une évaluation ancienne des administrateurs.",
      types: { titre: "Par nature, au 31 décembre 2025", lignes: [["Terrains, réserves d'argile, usines et bâtiments (en propriété)", 64.221, 15.461, 48.76], ["Installations et machines", 53.32, 34.008, 19.312], ["Biens loués (droits d'utilisation)", 4.51, 2.057, 2.453]] },
      acquisitions: [["Carlton (briqueterie, Barnsley), société entière", "2017", "31,2 M£"], ["Floren (briqueterie, Belgique), société entière", "2019", "9,9 M€"], ["FabSpeed (préfabrication), société entière", "Novembre 2022", "6,25 M£ au départ"]],
      notes: ["16,9 M£ de réévaluation sont compris dans la valeur nette : la valeur historique est donc d'environ 31,8 M£. C'est elle que retient notre calcul.", "Réserves : 6,0 millions de tonnes d'argile et 1,9 million de tonnes de capacité de décharge.", "Site fermé de Charnwood (Shepshed), en juin 2026 : deux terrains d'environ 4 et 28 acres (1,6 et 11 hectares). L'usine est en vente depuis août 2026, et le grand terrain est réservé au logement (jusqu'à 190 maisons). Un analyste indépendant estime l'ensemble entre 8 et 13 M£ : une estimation, pas une offre."],
    },
    sources: [
      lien("https://www.mbhplc.co.uk/investor-relations/financial-statements/", "Rapports annuels 2017 à 2025 et rapport semestriel 2026"),
      lien("https://www.lse.co.uk/SharePrice.html?share=Michelmersh-Brick-Holdings&shareprice=MBH", "LSE.co.uk : transactions des dirigeants"),
      lien("https://www.investegate.co.uk/announcement/rns/michelmersh-brick-holdings--mbh/preliminary-results-for-the-year-ended-31-dec-2025/9487925", "Résultats 2025 (rachats)") + " et " + lien("https://www.research-tree.com/newsfeed/article/michelmersh-brick-final-results-2320013", "résultats 2023 (premier programme)"),
      lien("https://dismissedandassetbacked.substack.com/p/michelmersh-brick-holdings-mbh-yet", "Dismissed and Asset Backed : estimation du site de Charnwood"),
    ],
  },
};
