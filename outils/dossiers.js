/* Données des dossiers complémentaires (sections 8 à 12 des pages d'analyse), relevées le 27 décembre 2026.
   Les totaux, moyennes et prix unitaires sont calculés par outils/modele-complements.js, jamais recopiés.
   `null` = donnée non trouvée ou non publiée : elle s'affiche « n.d. » et n'entre dans aucun total.
   Page publique : les proches des dirigeants sont désignés par leur lien, pas par leur nom. */
const lien = (u, t) => `<a href="${u.replace(/&/g, "&amp;")}">${t}</a>`;
const EXCLU = "Les ventes d'actifs, de titres ou de filiales sont classées par les normes comptables dans les flux d'investissement : elles ne sont donc pas dans ces chiffres.";
const COUT_KR = "Les terrains ne s'amortissent pas : leur valeur au bilan correspond en principe à leur coût d'acquisition (sauf réévaluation passée, en 1998 ou lors du passage aux normes IFRS : ce point n'est pas vérifié).";

module.exports = {
  "3954-showa-paxxs": {
    unite: "M¥", dec: 0, monnaie: "¥", decCours: 0,
    bref: {
      inities: "aucun registre public au Japon ; les dirigeants détiennent quelques milliers d'actions de plus qu'en 2023, sans prix publié.",
      auto: "1,3 % du capital, après un rachat de 50 000 actions en 2025. Aucune annulation.",
      flux: "positive onze années sur onze.",
      dettes: "environ 1,2 Md¥ d'emprunts, presque tous à moins d'un an, pour 10,3 Md¥ de trésorerie.",
      immo: "terrains industriels inscrits à moins de 4 000 ¥ le mètre carré. <strong>Attention : 7,8 Md¥ de travaux prévus à l'usine de Tokyo d'ici 2031.</strong>",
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
      notes: [EXCLU, "Éléments écartés : en 2025, 289 M¥ de ventes de titres (plus-value de 255 M¥).", "Premier semestre 2026-2027 : 1 124 M¥.", "Le chantier de l'usine de Tokyo (7,8 Md¥, voir la section 12) représente environ cinq années de cette trésorerie."],
    },
    dettes: {
      date: "31 mars 2026", colonnes: ["D'ici mars 2027", "D'ici mars 2028", "D'ici mars 2029", "D'ici mars 2030", "D'ici mars 2031"], dec: 1,
      lignes: [["Emprunts à court terme (taux moyen 1,36 %)", [1146.616, 0, 0, 0, 0]], ["Emprunts à long terme (1,2 %)", [16.998, 16.998, 15.175, 6.0, 2.5]]],
      notes: ["Au 30 septembre 2026 : 1 185 M¥. Le total était de 1 210 M¥ un an plus tôt.", "Le montant stable des emprunts à court terme suggère des lignes renouvelées chaque année. 351 M¥ de titres sont donnés en garantie de dettes fournisseurs (31 mars 2025).", "Le chantier de l'usine de Tokyo sera payé en partie par de nouveaux emprunts : la dette devrait donc augmenter."],
    },
    immo: {
      intro: "En normes japonaises, un terrain reste inscrit à son prix d'acquisition (sauf dépréciation) et ne s'amortit pas. La colonne « coût du terrain » est donc le prix payé. « Depuis » indique l'ouverture du site ; la date exacte d'achat du terrain n'est pas publiée.",
      sites: { date: "31 mars 2026", lignes: [
        ["Usine de Tokyo (Kitamoto) et quatre autres usines", "1953 à 1968", 172759.69, 248.0, 817.3, 1229.7],
        ["Usine de Kakegawa", "1966", 20807.64, 76.1, 139.5, 106.3],
        ["Immeuble Pax, Shinjuku (siège et bureaux loués)", "1994", 924.77, 15.0, 828.5, 6.6],
        ["Kyushu Shiko, usine de Kirishima", null, 13982.83, 268.851, 76.753, 59.578],
        ["Sanin Seitai Kogyo, usine d'Izumo", "2009 (rachat)", 9125.30, 95.317, 101.432, 133.012],
        ["Thai Showa Paxxs, usine de Rayong", null, 32610, 241.978, 681.263, 113.707]] },
      types: { titre: "Groupe entier, par nature, au 31 mars 2026", lignes: [["Terrains", 974.5, 0, 974.5], ["Bâtiments et constructions", 9790.7, 7025.1, 2765.6], ["Machines et matériel", 12131.6, 10492.6, 1639.1]] },
      notes: ["<strong>7,8 Md¥ de travaux à l'usine de Tokyo (Kitamoto) :</strong> la société reconstruit l'usine, l'entrepôt et les bureaux de novembre 2026 à juin 2031, avec sa trésorerie et des emprunts. C'est environ 1 780 ¥ par action, soit les trois quarts de la trésorerie actuelle. La VANN ne tient pas compte de cette dépense à venir.", "Immeubles loués : 793,0 M¥ au bilan, pour une valeur de marché de 2 417,4 M¥, calculée surtout par un expert externe (31 mars 2026). C'est une plus-value latente d'environ 1,6 Md¥, pour 146 M¥ de résultat locatif annuel.", "Le terrain du siège à Shinjuku est inscrit à environ 16 000 ¥ le mètre carré, un prix très ancien. Le rapport annuel ne signale aucune réévaluation des terrains.", "708,5 M¥ de constructions en cours s'ajoutent à ces montants. La filiale Sanin Pack a été absorbée le 1er janvier 2026."],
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
        ["Toho Jushi, usine de Nogi", "2000 (rachat)", 26567.62, 449.885, 388.4, 160.7],
        ["Shinomura Kagaku, usine de Fukuroi", "2020 (rachat)", 31138.47, 596.845, 112.5, 213.8]] },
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
      inities: "aucun achat trouvé, seulement une donation familiale. <strong>Mais la justice vient d'ouvrir les comptes des achats aux sociétés de la famille.</strong>",
      auto: "aucune action auto-détenue, aucun rachat, aucune annulation.",
      flux: "positive neuf années sur dix, avec un bond depuis 2023.",
      dettes: "un seul emprunt bancaire, à moins d'un an, face à 441 Md₩ de liquidités.",
      immo: "des immeubles loués inscrits à 6,4 Md₩ pour une valeur de marché de 27,9 Md₩.",
    },
    inities: { intro: "Aucun achat de dirigeant trouvé sur trois ans. Le président Huh Jae-gon détenait 3 313 259 actions (16,54 %) en mars 2024 et en détient toujours autant fin 2025.", achats: [], notes: ["Seul mouvement : l'ancien président a donné 197 593 actions à son petit-fils Huh Seon-ho, vice-président, à l'automne 2024. La famille et ses sociétés détiennent 62,95 % depuis le 30 septembre 2024, sans changement relevé depuis.", "<strong>Gouvernance, le point à surveiller :</strong> en 2025, Daewon a acheté pour 365,8 Md₩ (38 % du coût des ventes) à des sociétés liées, dont plusieurs appartiennent à la famille. Mi-décembre 2026, un tribunal a autorisé le fonds VIP à consulter dix ans de comptes sur ces opérations. Des actions en justice peuvent suivre.", "Le fonds britannique Federated Hermes a franchi 5 % du capital en novembre 2026.", "Limite : une déclaration du président, déposée le 15 janvier 2026, n'a pas pu être lue."] },
    auto: { emises: 20037600, detenues: 0, date: "30 septembre 2026", programmes: [], notes: ["Aucun rachat ni annulation : le nombre d'actions est le même depuis au moins 2018. La trésorerie accumulée n'est donc pas rendue par ce canal."] },
    flux: {
      fin: "décembre", annees: [[2016, 54.777, 34.704], [2017, 58.966, 12.35], [2018, 65.968, 11.533], [2019, 35.274, 19.008], [2020, 28.524, 49.271], [2021, 48.022, 21.432], [2022, -3.067, 27.642], [2023, 77.725, 24.702], [2024, 134.96, 29.969], [2025, 110.294, 21.837]],
      notes: [EXCLU, "Prudence : les années 2024 et 2025 profitent d'une forte baisse des stocks (de 46,0 à 13,0 Md₩ entre fin 2023 et fin 2025), qui ne se répétera pas."],
    },
    dettes: {
      date: "31 décembre 2025", colonnes: ["En 2026", "Après 2026"], dec: 1,
      lignes: [["Emprunt Shinhan Bank Europe (6,04 M€, taux variable + 0,70 %)", [10.174, 0]], ["Autres dettes financières", [1.376, 1.387]], ["Fournisseurs (à moins de six mois)", [112.902, 0]]],
      notes: ["Au 30 septembre 2026, l'emprunt n'est plus que de 8,1 Md₩.", "Le reste des dettes (provisions de garantie, impôts, avances) n'a pas d'échéancier publié. Des terrains et bâtiments sont donnés en garantie à hauteur de 14 Md₩."],
    },
    immo: {
      intro: COUT_KR,
      types: { titre: "Par nature, au 31 décembre 2025", lignes: [["Terrains d'exploitation", 24.754, 0.059, 24.695], ["Usines et bâtiments", 65.781, 31.325, 34.457], ["Autres constructions", 2.6595, 2.196, 0.463], ["Terrains de placement", 4.789, 0, 4.789], ["Immeubles de placement", 3.487, 1.87, 1.617]] },
      sites: { titre: "Terrains des usines, dernier détail publié", date: "31 décembre 2011", lignes: [
        ["Usine d'Ansan", null, 16815, 3.246, null, null], ["Usine de Pyeongtaek", null, 31753, 3.808, null, null],
        ["Usine de Sihwa (Ansan)", null, 8446, 1.267, null, null], ["Usine de Seosan", null, 40588, 1.78, null, null]] },
      acquisitions: [["Terrains à Pyeongtaek (extensions)", "2010 et 2011", "0,1 Md₩"], ["Terrains, lieu non précisé", "2016", "9,8 Md₩"]],
      notes: ["Immeubles de placement, terrains compris : valeur de marché de 27,9 Md₩ selon l'annexe, contre 6,4 au bilan, soit 21,5 Md₩ de plus-value latente, pour 0,8 Md₩ de loyers en 2025.", "L'amortissement des bâtiments comprend 4,3 Md₩ de dépréciations. Les montants des terrains d'exploitation et des autres constructions sont calculés par différence.", "La répartition entre usines et entrepôts n'est pas publiée."],
    },
    sources: [
      lien("https://www.dwsu.co.kr/api/file-service/ff9c6f94-216b-4c5a-a95c-1a49ec5d4291/%EC%A0%9C58%EA%B8%B0%20%EC%82%AC%EC%97%85%EB%B3%B4%EA%B3%A0%EC%84%9C.pdf", "Rapport annuel 2025 (site de la société)") + " : dettes, immobilier, actionnaires",
      lien("https://stockanalysis.com/quote/kosdaq/005710/financials/cash-flow-statement/", "StockAnalysis : flux 2021 à 2025"),
      "DART : rapports annuels 2009 à 2025 (flux, terrains), consultés le 27 décembre 2026",
      lien("https://www.leadeconomy.co.kr/news/articleView.html?idxno=12047", "Lead Economy : décision du tribunal (18/12/2026)") + ", " + lien("https://www.bloter.net/news/articleView.html?idxno=682090", "Bloter : suites possibles") + " et " + lien("https://www.thebell.co.kr/free/content/ArticleView.asp?key=202411151325127080102396", "The Bell : donation de 2024"),
    ],
  },

  "002170-syts": {
    unite: "Md₩", dec: 1, monnaie: "₩", decCours: 0,
    bref: {
      inities: "la famille du dirigeant achète en Bourse en 2026, entre 53 000 et 61 000 ₩.",
      auto: "15 % du capital après un nouveau rachat de 89 280 actions en 2026. Aucune annulation trouvée.",
      flux: "positive dix années sur dix.",
      dettes: "aucun emprunt.",
      immo: "des biens loués qui valent 64,5 Md₩ selon l'annexe, contre 21,4 au bilan.",
    },
    inities: {
      intro: "Achats en Bourse déclarés par la famille du directeur général, Huh Joon-hong.",
      achats: [
        { date: "7 au 29/01/2026", qui: "Premier enfant du dirigeant", nb: 9780, montant: 548.7 },
        { date: "7 au 29/01/2026", qui: "Second enfant du dirigeant", nb: 9790, montant: 549.5 },
        { date: "16 au 21/04/2026", qui: "Premier enfant du dirigeant", nb: 1285, cours: null },
        { date: "16 au 24/04/2026", qui: "Second enfant du dirigeant", nb: 1456, cours: null },
        { date: "07/05/2026", qui: "Premier enfant du dirigeant", nb: 1795, cours: 58415 },
        { date: "07/05/2026", qui: "Second enfant du dirigeant", nb: 1900, cours: 58545 },
        { date: "08/05/2026", qui: "Premier enfant du dirigeant", nb: 392, cours: 59676 },
        { date: "08/05/2026", qui: "Second enfant du dirigeant", nb: 300, cours: 59200 },
        { date: "11/05/2026", qui: "Premier enfant du dirigeant", nb: 2356, cours: null },
        { date: "11/05/2026", qui: "Second enfant du dirigeant", nb: 2270, cours: 60879 },
        { date: "12/05/2026", qui: "Premier enfant du dirigeant", nb: 1908, cours: 59758 },
        { date: "12/05/2026", qui: "Second enfant du dirigeant", nb: 2084, cours: 59751 },
        { date: "13/05/2026", qui: "Premier enfant du dirigeant", nb: 1472, cours: 59348 },
        { date: "13/05/2026", qui: "Second enfant du dirigeant", nb: 1183, cours: 59521 },
        { date: "16 et 17/09/2026", qui: "Premier enfant du dirigeant", nb: 300, cours: 53200 },
        { date: "16 et 17/09/2026", qui: "Premier enfant du dirigeant", nb: 243, cours: 54537 },
        { date: "16 et 17/09/2026", qui: "Second enfant du dirigeant", nb: 260, cours: 53487 },
        { date: "16 et 17/09/2026", qui: "Second enfant du dirigeant", nb: 303, cours: 54462 }],
      notes: ["Prix d'avril et du 11 mai (premier enfant) : non trouvés. Le titre valait environ 60 000 ₩. Les quantités du 11 et du 12 mai de cet acheteur sont calculées par différence.", "Le directeur général n'a pas acheté : il a hérité de 600 000 actions en août 2025 et passe de 25 % à 45 % du capital.", "Lecture : ces achats relèvent autant de la transmission familiale que d'un pari sur le cours. La famille détient 58,6 % du capital."],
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
      date: "31 décembre 2025", colonnes: ["En 2026", "Après 2026", "Sans échéancier"], dec: 1,
      lignes: [["Emprunts bancaires et obligations", [0, 0, 0]], ["Fournisseurs, loyers et dépôts reçus", [9.754, 1.697, 0]], ["Impôts différés, impôts et autres", [0, 0, 9.299]]],
      notes: ["Aucune échéance bancaire à venir : les derniers emprunts ont été remboursés en 2023 (16,5 Md₩ cette année-là).", "Au 30 septembre 2026, les dettes totales atteignent 24,6 Md₩, dont 9,9 d'impôts différés, toujours sans emprunt.", "Terrains et bâtiments donnés en garantie de lignes bancaires : 7,5 Md₩ et 0,6 million de dollars."],
    },
    immo: {
      intro: "<strong>Correction du 27 décembre 2026 :</strong> les terrains de SYTS ne semblent pas inscrits à leur prix d'achat, contrairement à ce que cette page indiquait. En 1998, leur valeur au bilan est passée de 20,4 à 57,3 Md₩ sans achat correspondant, ce qui correspond très probablement à la réévaluation autorisée par la loi cette année-là (le texte de la note reste à relire). Le prix payé à l'origine serait donc nettement plus bas.",
      types: { titre: "Par nature, au 31 décembre 2025", cout: "Coût ou valeur réévaluée", lignes: [["Terrains d'exploitation", 24.4107, 0, 24.4107], ["Usines et bâtiments", 17.6728, 7.2711, 10.4016], ["Agencements", 4.7799, 3.9114, 0.8685], ["Autres constructions", 9.4455, 6.0972, 3.3483], ["Terrains loués ou de placement", 19.2266, 0, 19.2266], ["Immeubles loués", 10.7048, 8.5363, 2.1685]] },
      libre: { titre: "Terrains avant et après 1998, en Md₩", dec: 1, colonnes: ["Surface (m²)", "Avant 1998", "Fin 1998"], lignes: [["Séoul (Chang-dong)", "6 831", 3.808, 8.96], ["Gunpo et Banwol", "60 818", 8.986, 27.758], ["Busan", "40 819", 7.585, 20.579]] },
      acquisitions: [["Terrain à Gunpo, à côté de l'usine (1 456 m²)", "2018", "2,8 Md₩"], ["Terrain à Gunpo", "2016", "0,2 Md₩"]],
      notes: ["<strong>Biens loués : valeur de marché de 64,5 Md₩ selon l'annexe, contre 21,4 au bilan.</strong> C'est une plus-value latente de 43,1 Md₩, avant impôt, pour 2,3 Md₩ de loyers. La VANN n'en tient pas compte.", "Le terrain acheté en 2018 à Gunpo a coûté environ 1,9 million de wons le mètre carré. Celui de l'usine (40 167 m²) est inscrit à environ 0,6 million. Une petite parcelle ne suffit pas à estimer l'ensemble, mais l'écart est net.", "Les bâtiments d'usine se partagent entre Gunpo (5,9 Md₩ nets) et la Chine (4,6). La société ne publie pas de montant séparé pour les entrepôts."],
    },
    sources: [
      lien("https://www.digitaltoday.co.kr/disclosure/articleView.html?idxno=704069", "Digital Today : déclaration d'achats de septembre 2026") + ", " + lien("https://www.the-economy.co.kr/news/articleView.html?idxno=6283", "The Economy : achats de janvier 2026") + ", " + lien("https://comp.wisereport.co.kr/company/c1070001.aspx?cmp_cd=002170", "WiseReport : achats de mai 2026") + " et " + lien("https://www.sedaily.com/article/14106984", "Sedaily : succession d'août 2025"),
      lien("https://pflow.keywordegg.com/domestic/002170/actions", "Contrat de rachat de 2026") + " et " + lien("https://www.chickstockfi.com/disclosures/20260914000363", "sa clôture (14/09/2026)"),
      lien("https://www.alphaspread.com/security/krx/002170/financials/cash-flow-statement/net-issuance-of-common-stock", "Alpha Spread : flux sur dix ans") + " et " + lien("https://stockanalysis.com/quote/krx/002170/financials/cash-flow-statement/", "StockAnalysis : flux 2021 à 2025"),
      "DART : rapports annuels 1998 à 2025 (flux, dettes, immobilier), consultés le 27 décembre 2026",
    ],
  },

  "004890-dongil-industries": {
    unite: "Md₩", dec: 1, monnaie: "₩", decCours: 0,
    bref: {
      inities: "la famille et une société liée achètent chaque année, en dernier lieu à 35 195 ₩ en juillet 2026.",
      auto: "11,7 % du capital, achetés en moyenne vers 56 400 ₩. Aucune annulation depuis 2009.",
      flux: "positive dix années sur dix, mais tombée à 1,5 Md₩ en 2025.",
      dettes: "9,5 Md₩ d'emprunts, à moins d'un an, pour 145,8 Md₩ de liquidités.",
      immo: "38,4 Md₩ de terrains ; les biens loués valent 14,5 Md₩, contre 5,9 au bilan.",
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
      fin: "décembre", annees: [[2016, 21.359, 1.224], [2017, 24.225, 4.936], [2018, 2.438, 4.77], [2019, 23.828, 12.036], [2020, 20.106, 5.285], [2021, 22.58, 7.255], [2022, 29.382, 28.359], [2023, 19.306, 7.518], [2024, 15.091, 4.343], [2025, 1.478, 4.47]],
      notes: [EXCLU, "En 2019, la société a aussi payé 37,8 Md₩ pour acheter une filiale : ce montant n'est pas dans la colonne « investi ».", "Neuf premiers mois de 2026 : 5,6 Md₩."],
    },
    dettes: {
      date: "30 septembre 2026", colonnes: ["À moins d'un an", "À plus d'un an"], dec: 1,
      lignes: [["Emprunt à la banque Exim de Corée (2,98 %)", [9.5, 0]], ["Loyers (contrats de location)", [0.0365, 0.0249]], ["Fournisseurs et autres", [41.4073, 1.0821]], ["Impôts à payer", [2.1672, 0]], ["Provisions et retraites", [1.2268, 2.3474]]],
      notes: ["Aucune échéance bancaire au-delà d'un an : les 15 Md₩ empruntés sur longue durée en 2022 ont été remboursés en 2025.", "<strong>Qualité des placements :</strong> fin 2025, 15,5 Md₩ de titres de créance étaient douteux, dépréciés à hauteur de 9,9 Md₩, dont 8,0 sur la seule année 2025."],
    },
    immo: {
      intro: COUT_KR,
      types: { titre: "Par nature, au 31 décembre 2025", lignes: [["Terrains d'exploitation", 35.3289, 0, 35.3289], ["Usines et bâtiments", 48.1539, 36.206, 11.9479], ["Terrains loués", 3.0345, 0, 3.0345], ["Immeubles loués", null, null, 2.8224]] },
      libre: { titre: "Terrains par site, en Md₩", dec: 1, colonnes: ["Valeur au bilan (2025)", "Valeur officielle (2010)"], lignes: [["Barres d'acier, Pohang", 12.557, 7.985], ["Ferroalliages et fonderie, Pohang", 13.403, 22.037], ["Pièces automobiles, Asan", 9.195, null], ["Bureaux loués, Daegu", 3.025, 2.871], ["Local loué, Gwangyang", 0.183, 0.511]] },
      acquisitions: [["Terrain de l'usine de barres d'acier, Pohang", "2011", "7,0 Md₩"], ["Terrain de l'usine de pièces automobiles, Asan", "2022", "9,2 Md₩"]],
      notes: ["Biens loués : valeur de marché de 14,5 Md₩ fin 2025, contre 5,9 au bilan, soit 8,6 Md₩ de plus-value latente. Loyers : 1,0 Md₩ par an.", "<strong>L'amortissement des bâtiments comprend 8,5 Md₩ de dépréciations.</strong> En 2025, la société a déprécié 14,5 Md₩ d'usines et de machines : la ligne de ferroalliages n'a tourné qu'à 19 % de sa capacité.", "Le terrain des barres d'acier a été agrandi en 2011, après l'estimation officielle de 2010.", "La répartition entre usines et entrepôts n'est pas publiée."],
    },
    sources: [
      "DART : déclarations de détention et rapports de fin de contrat de rachat, 2009 à 2026 (consultés le 18 novembre 2026)",
      "DART : rapports annuels 2009 à 2025 et rapport trimestriel au 30 septembre 2026 (flux, dettes, immobilier), consultés le 27 décembre 2026",
      lien("https://www.digitaltoday.co.kr/disclosure/articleView.html?idxno=707863", "Digital Today : changement de premier actionnaire (16/10/2026)") + " et " + lien("https://dealsite.co.kr/articles/172743", "Dealsite : autocontrôle et absence de plan d'annulation (novembre 2026)"),
      lien("https://stockanalysis.com/quote/krx/004890/financials/cash-flow-statement/", "StockAnalysis : flux 2021 à 2025"),
    ],
  },

  "004700-chokwang-leather": {
    unite: "Md₩", dec: 1, monnaie: "₩", decCours: 0,
    bref: {
      inities: "un seul achat, 24 000 actions fin 2024 ; l'actionnaire activiste, lui, vend.",
      auto: "46,6 % du capital, un niveau exceptionnel. Une seule annulation, en 2003.",
      flux: "positive neuf années sur dix.",
      dettes: "aucun emprunt ; l'essentiel est un impôt différé sans échéance.",
      immo: "l'immeuble de Samseong-dong, à Séoul, acheté 52 Md₩ en 2021-2022, représente près de la moitié du coût total.",
    },
    inities: { intro: "<strong>Correction du 27 décembre 2026 :</strong> la famille fondatrice a bien fait un achat, en décembre 2024. Rien depuis : elle détient toujours 2 037 945 actions (30,65 %).", achats: [{ date: "26/12/2024", qui: "Lee Yeon-seok, directeur général (hors séance)", nb: 24000, cours: null }], notes: ["Le prix de cet achat figure dans une déclaration du 30 décembre 2024 qui n'a pas pu être lue.", "À savoir : en août 2022, le même dirigeant a révélé 269 479 actions (4,05 %) détenues sous d'autres noms. La société a alors corrigé cinq ans de rapports.", "En sens inverse, l'investisseur activiste Park Young-ok (non dirigeant) réduit sa position : de 842 549 à 642 549 actions en octobre 2026, dont 50 000 vendues à 66 800 ₩ et 30 000 à 66 000 ₩. Il lui reste 9,66 %."] },
    auto: {
      emises: 6649138, detenues: 3096215, date: "30 septembre 2026",
      programmes: [{ periode: "2017", nb: null, montant: 3109 }, { periode: "2018", nb: null, montant: 217 }, { periode: "2019", nb: 37625, montant: 1400 }],
      notes: ["Aucun rachat depuis 2019. Le prix moyen de 2019 est approximatif (montant arrondi).", "Annulations : 200 000 actions en 2003, rien depuis. En janvier 2026, l'activiste a demandé l'annulation et la société a refusé.", "La loi coréenne en vigueur depuis le 6 mars 2026 impose d'annuler ces actions d'ici septembre 2027 environ, sauf plan de conservation voté chaque année : c'est le point clé à suivre."],
    },
    flux: {
      fin: "décembre", annees: [[2016, 20.343, 3.829], [2017, 32.497, 5.808], [2018, 19.223, 2.685], [2019, 29.147, 1.488], [2020, 21.28, 0.633], [2021, -18.509, 56.682], [2022, 15.667, 2.37], [2023, 8.182, 4.834], [2024, 32.746, 4.955], [2025, 11.87, 0.315]],
      notes: [EXCLU + " Les achats et ventes d'actions du portefeuille en sont donc exclus.", "2021 : la hausse du besoin en fonds de roulement a absorbé 34,2 Md₩. Les 56,7 Md₩ investis cette année-là correspondent à la période d'achat de l'immeuble de Samseong-dong.", "Élément écarté : un immeuble de placement vendu 11,8 Md₩ en 2020 (plus-value de 8,4 Md₩)."],
    },
    dettes: {
      date: "30 septembre 2026", colonnes: ["À moins d'un an", "À plus d'un an", "Sans échéance"], dec: 1,
      lignes: [["Emprunts bancaires", [0, 0, 0]], ["Loyers (contrats de location)", [0.0044, 0.0302, 0]], ["Fournisseurs", [4.752, 0, 0]], ["Autres dettes financières", [2.423, 1.012, 0]], ["Impôts différés passifs", [0, 0, 73.612]]],
      notes: ["L'impôt différé ne sera payé que si la société vend ses titres avec plus-value.", "20,9 Md₩ d'emprunts ont été remboursés en 2024 : il n'en reste aucun."],
    },
    immo: {
      intro: COUT_KR,
      types: { titre: "Par nature, au 30 septembre 2026", lignes: [["Terrains d'exploitation", 12.3265, 0, 12.3265], ["Usine et bâtiments", 10.7591, 9.1231, 1.636], ["Autres constructions", 6.4716, 5.7637, 0.7079], ["Terrains de placement (9 457 m²)", 67.4217, 0, 67.4217], ["Immeubles de placement", 7.728, 4.4211, 3.3069], ["Immeubles en réaménagement", 8.8294, 0, 8.8294]] },
      libre: { titre: "Terrains par lieu, fin 2025, en Md₩", dec: 1, colonnes: ["Valeur au bilan", "Valeur officielle"], lignes: [["Exploitation (Cheongju, Séoul)", 12.326, 22.705], ["Placement (Séoul)", 62.271, null], ["Placement (Gyeonggi)", 5.151, null], ["Placement, total", 67.422, 64.882]] },
      acquisitions: [["Terrain et immeuble de Samseong-dong 168-16 (Gangnam, Séoul), siège et bureaux loués", "Contrat du 30/06/2021, transfert le 30/06/2022", "52,0 Md₩"]],
      notes: ["Le terrain de l'usine vaut officiellement 22,7 Md₩, presque deux fois sa valeur au bilan.", "Terrains de placement : valeur officielle de 68,8 Md₩ en 2026, proche de la valeur au bilan. La valeur officielle coréenne est en général inférieure au prix de marché.", "Une partie des biens est confiée à une association de reconstruction. Loyers : 2,3 Md₩ sur neuf mois.", "À Séoul, les terrains n'étaient inscrits que pour 7,2 Md₩ fin 2010 : l'essentiel a donc été acheté depuis."],
    },
    sources: [
      "DART : rapport trimestriel au 30 septembre 2026 (n° 20261116000500) et déclarations de détention, 2025 à 2026 (consultés le 2 décembre 2026)",
      lien("https://www.alphaspread.com/security/krx/004700/financials/cash-flow-statement", "Alpha Spread : flux sur dix ans"),
      "DART : rapports annuels 2009 à 2025 (flux, terrains), consultés le 27 décembre 2026",
      lien("https://comp.fnguide.com/SVO2/asp/SVD_Main.asp?gicode=A004700", "FnGuide : date du dernier mouvement") + " et " + lien("https://dealsite.co.kr/articles/91093/025116", "Dealsite : actions révélées en 2022"),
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
      immo: "426 MSEK de concessions et ateliers, dont environ un tiers de terrains ; la flotte de location pèse quatre fois plus.",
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
      date: "31 décembre 2025, intérêts à venir compris", colonnes: ["2026", "2027", "2028", "2029", "2030", "Après"], dec: 0,
      lignes: [["Emprunts", [862, 649, 410, 0, 0, 0]], ["Loyers (contrats de location)", [32, 22, 15, 11, 4, 2]], ["Fournisseurs et autres", [663, 0, 0, 0, 0, 0]]],
      notes: ["Au 30 septembre 2026, hors intérêts : 1 156 MSEK d'emprunts à moins d'un an et 712 à plus d'un an. Dette nette : 1 861 MSEK. Actifs donnés en garantie : 2 593 MSEK.", "Prêteurs fin 2025 : le financeur du groupe Volvo (857 MSEK en dollars à échéance 2026, 325 en euros de 2026 à 2028) et JPMorgan (272 à échéance 2026, 218 à échéance 2028). Les prêts Volvo financent surtout les machines.", "Les emprunts sont presque tous à taux variable : 2 points de hausse coûteraient 33 MSEK par an. 490 MSEK dépendent de ratios financiers à respecter, contrôlés chaque trimestre."],
    },
    immo: {
      intro: "Terrains et bâtiments sont inscrits à leur coût d'acquisition, en couronnes. Les montants en dollars et en euros varient donc avec les taux de change. Le détail par concession n'est pas publié.",
      types: { titre: "Par nature, au 31 décembre 2025", dec: 0, lignes: [["Terrains", 136, 0, 136], ["Bâtiments (concessions, ateliers)", 299, 33, 266]] },
      libre: { titre: "Évolution de la valeur nette, en MSEK", colonnes: ["Fin 2023", "Fin 2024", "Fin 2025", "30/09/2026"], lignes: [["Terrains", 147, 155, 136, null], ["Bâtiments", 261, 301, 266, null], ["Immobilier, total", 408, 456, 402, 426], ["Flotte de location (machines)", 1194, 1678, 1520, 1765]] },
      acquisitions: [["Terrains de Rudd Equipment (États-Unis)", "30/11/2023", "93 MSEK"], ["Bâtiments de Rudd Equipment", "30/11/2023", "117 MSEK"], ["Rudd Equipment, société entière", "30/11/2023", "1 107 MSEK, dont 14 différés"], ["Housby (États-Unis)", "30/01/2026", "17,7 M$, sans immobilier"]],
      notes: ["Fin 2025, l'immobilier se partageait entre l'Allemagne (218 MSEK) et les États-Unis (185).", "L'immobilier de Rudd a été estimé à sa valeur de marché lors de l'achat. Il est donc peu probable qu'il cache une forte plus-value."],
    },
    sources: [
      lien("https://marknadssok.fi.se/Publiceringsklient/sv-SE/Search/Search/Insyn?button=search&SearchFunctionType=Insyn&paging=True&Utgivare=Ferronordic&page=1", "Finansinspektionen : registre des transactions d'initiés"),
      lien("https://ferronordic.com/public/resources/Ferronordic-Annual-and-sustainability-report-2025_2026-04-01-132308_uvke.pdf", "Rapport annuel 2025") + " (notes 11, 17 et 20) et " + lien("https://ferronordic.com/public/resources/Ferronordic-Annual-and-sustainability-report-2023.pdf", "rapport annuel 2023") + " (notes 11 et 32)",
      "Ferronordic : rapports trimestriels et rapport annuel 2022",
    ],
  },

  "mbh-michelmersh-brick": {
    unite: "M£", dec: 1, monnaie: "£", decCours: 2,
    bref: {
      inities: "un seul achat en Bourse en trois ans : 20 000 actions à 1,00 £.",
      auto: "4,2 % du capital, après 4 M£ de rachats depuis fin 2022. Aucune annulation trouvée.",
      flux: "positive dix années sur dix, mais divisée par deux depuis 2022.",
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
      fin: "décembre", annees: [[2016, 4.748, 2.254], [2017, 5.109, 1.002], [2018, 9.846, 1.985], [2019, 14.517, 2.412], [2020, 10.4, 1.2], [2021, 13.5, 4.2], [2022, 17.994, 3.0], [2023, 10.83, 3.1], [2024, 7.863, 5.6], [2025, 9.04, 5.546]],
      notes: ["Trésorerie de l'exploitation après impôt, avant intérêts et avant coûts exceptionnels. En comptant ces coûts (fermeture de Watlington, réorganisation, projet d'achat abandonné), il reste 6,9 M£ en 2024 et 6,7 en 2025.", EXCLU + " Exemples : le site de Dunton vendu environ 2,7 M£ en 2017 et un terrain vendu 1,1 M£ en 2023.", "La hausse de 2016 à 2019 vient en partie des sociétés achetées (Carlton, Floren).", "Premier semestre 2026 : 1,6 M£ avant impôt."],
    },
    dettes: {
      date: "30 juin 2026", colonnes: ["À moins d'un an", "À plus d'un an", "Sans échéance"], dec: 1,
      lignes: [["Emprunts bancaires", [6.0, 0, 0]], ["Loyers (contrats de location)", [0.885, 1.592, 0]], ["Fournisseurs et dividende à payer", [14.843, 0, 0]], ["Impôts différés passifs", [0, 0, 15.982]]],
      notes: ["Les 6 M£ sont tirés sur une ligne HSBC de 20 M£ garantie jusqu'en août 2028, avec deux prolongations possibles d'un an : la société peut donc les renouveler.", "Loyers fin 2025, année par année : 1,0 M£ en 2026, 0,8 en 2027, puis 0,8 au total de 2028 à 2030. Rien après."],
    },
    immo: {
      intro: "Terrains, carrières et bâtiments forment une seule ligne dans les comptes. Elle est réévaluée chaque année par les administrateurs, à partir d'expertises externes (2025) : ce n'est donc pas un prix d'achat.",
      types: { titre: "Par nature, au 31 décembre 2025", cout: "Coût ou valeur estimée", lignes: [["Terrains, réserves d'argile, usines et bâtiments (en propriété)", 64.221, 15.461, 48.76], ["Installations et machines", 53.32, 34.008, 19.312], ["Biens loués (droits d'utilisation)", 4.51, 2.057, 2.453]] },
      acquisitions: [["Terrains et bâtiments de Carlton (Barnsley)", "Juin 2017", "9,8 M£, dont 3,5 déjà amortis"], ["Terrains et bâtiments de Floren (Belgique)", "2019", "10,6 M£, dont 1,2 déjà amorti"], ["Carlton, société entière", "Juin 2017", "38,0 M£, dont 31,2 en espèces"], ["Floren, société entière", "2019", "9,9 M€"], ["FabSpeed (préfabrication), société entière", "Novembre 2022", "6,25 M£ au départ"]],
      notes: ["16,9 M£ de réévaluation sont compris dans la valeur nette : la valeur historique est donc d'environ 31,8 M£. C'est elle que retient notre calcul.", "Réserves : 6,0 millions de tonnes d'argile et 1,9 million de tonnes de capacité de décharge.", "Site fermé de Charnwood (Shepshed), en juin 2026 : deux terrains d'environ 4 et 28 acres (1,6 et 11 hectares). L'usine est en vente depuis août 2026, et le grand terrain est réservé au logement (jusqu'à 190 maisons). Un analyste indépendant estime l'ensemble entre 8 et 13 M£ : une estimation, pas une offre."],
    },
    sources: [
      lien("https://www.mbhplc.co.uk/investor-relations/financial-statements/", "Rapports annuels 2017 à 2025 (flux, dettes, immobilier) et rapport semestriel 2026"),
      lien("https://www.lse.co.uk/SharePrice.html?share=Michelmersh-Brick-Holdings&shareprice=MBH", "LSE.co.uk : transactions des dirigeants"),
      lien("https://www.investegate.co.uk/announcement/rns/michelmersh-brick-holdings--mbh/preliminary-results-for-the-year-ended-31-dec-2025/9487925", "Résultats 2025 (rachats)") + " et " + lien("https://www.research-tree.com/newsfeed/article/michelmersh-brick-final-results-2320013", "résultats 2023 (premier programme)"),
      lien("https://dismissedandassetbacked.substack.com/p/michelmersh-brick-holdings-mbh-yet", "Dismissed and Asset Backed : estimation du site de Charnwood"),
    ],
  },
  "ri-pernod-ricard": {
    unite: "M€", dec: 0, monnaie: "€", decCours: 2,
    bref: {
      inities: "la holding familiale a acheté 162 M€ de titres en juin 2026, puis en a revendu environ 44 M€ en décembre. Le PDG achète régulièrement.",
      auto: "0,2 % du capital. 13,2 millions d'actions annulées depuis 2020, rachetées bien plus cher que le cours actuel.",
      flux: "positive dix années sur dix, mais l'essentiel part en investissements et en dividendes.",
      dettes: "12,1 Md€ d'emprunts à taux presque tous fixes. <strong>Première grosse échéance : 1,8 Md€ entre juillet 2027 et juin 2028.</strong>",
      immo: "2,3 Md€ de terrains et de bâtiments au prix d'achat. Le vrai stock de valeur est ailleurs : 7,2 Md€ d'alcools en vieillissement.",
    },
    inities: {
      intro: "Achats en Bourse déclarés à l'Autorité des marchés financiers (AMF) depuis le 27 décembre 2023. La Société Paul Ricard est la holding de la famille ; elle siège au conseil.",
      achats: [
        { date: "30/04/2024", qui: "Personne liée au PDG", nb: 54, cours: 143.55 },
        { date: "16/05/2024", qui: "Société Paul Ricard", nb: 33423, cours: 149.5953 },
        { date: "12/11/2024", qui: "Société Paul Ricard (deux opérations)", nb: 44763, montant: 4.999795 },
        { date: "12/11/2024", qui: "Personne liée au PDG", nb: 66, cours: 111.04 },
        { date: "15/11/2024", qui: "Philippe Petitcolin, administrateur", nb: 390, cours: 110.10 },
        { date: "13/02/2025", qui: "Un administrateur (nom masqué par la source)", nb: 500, cours: 98.88 },
        { date: "25/04/2025", qui: "Alexandre Ricard, PDG", nb: 4000, cours: 96.17 },
        { date: "28/04/2025", qui: "Max Koeune, administrateur", nb: 315, cours: 95.20 },
        { date: "12/05/2025", qui: "Patricia Barbizet, administratrice", nb: 2160, cours: 99.2859 },
        { date: "22/10/2025", qui: "Société Paul Ricard (quatre opérations)", nb: 56060, montant: 4.99991978 },
        { date: "06/11/2025", qui: "Alexandre Ricard, PDG", nb: 10000, cours: 82.9999 },
        { date: "14/11/2025", qui: "Alexandre Ricard, PDG", nb: 6500, cours: 81.9949 },
        { date: "19/11/2025", qui: "Personne liée au PDG", nb: 83, cours: 78.66 },
        { date: "08/12/2025", qui: "Jean Lemierre, administrateur", nb: 525, cours: 75.80 },
        { date: "29/04/2026", qui: "Alexandre Ricard, PDG", nb: 6081, cours: 62.10 },
        { date: "29/04/2026", qui: "Personne liée à Veronica Vargas, administratrice", nb: 3000, cours: 62.96 },
        { date: "19/06/2026", qui: "Le Delos Invest II (contrôlée par la Société Paul Ricard)", nb: 2523628, cours: 64.0602 },
      ],
      notes: [
        "<strong>Le PDG :</strong> 26 581 actions achetées en quatre fois, à 79,95 € en moyenne, donc au-dessus du cours actuel. Le 18 décembre 2026, il a aussi pris son dividende en actions (9 593 titres à 60,83 €).",
        "<strong>L'achat de juin 2026 est à relativiser :</strong> le même jour, la holding a conclu des contrats à terme sur l'action, puis elle a donné des titres en garantie le 24 juin. L'opération semble donc en partie financée par emprunt (lecture de notre part : les conditions ne sont pas publiées).",
        "<strong>Vente du 18 décembre 2026 :</strong> la Société Paul Ricard a vendu au moins 644 263 actions à environ 68,2 € (44 M€), le jour où les actions du dividende, émises à 60,83 €, ont été livrées. Le motif n'est pas publié.",
        "<strong>Des titres familiaux en garantie :</strong> au 30 juin 2026, 15,95 millions des 38,6 millions d'actions du groupe familial (41 %) étaient nantis auprès de tiers. Le PDG a aussi nanti 175 527 actions.",
        "Autres ventes : le directeur des ressources humaines (5 977 actions à 130,00 € en septembre 2024, puis 2 581 à 114,17 € en décembre 2024) et deux dirigeants en novembre 2025 (1 221 actions). Patricia Barbizet avait vendu 2 160 actions à 94,98 € en mars 2025, avant d'en racheter autant en mai.",
        "Les actions gratuites attribuées aux dirigeants ne sont pas comptées : ce ne sont pas des achats.",
      ],
    },
    auto: {
      emises: 258403337, detenues: 588766, date: "18 décembre 2026 (autocontrôle : 30 juin 2026)",
      programmes: [
        { periode: "Exercice 2021-2022", nb: 3929205, montant: 746.195 },
        { periode: "Exercice 2022-2023", nb: 3740560, montant: 749.608 },
        { periode: "Exercice 2023-2024", nb: 1937600, montant: 299.940 },
      ],
      notes: [
        "<strong>Actions annulées :</strong> 3 545 032 en juillet 2020, 3 929 205 en avril 2022, 2 315 622 en avril 2023, 2 302 985 en avril 2024 et 1 059 553 en décembre 2024. Total : 13 152 397, soit 5,0 % du capital de départ.",
        "<strong>Des rachats au plus haut :</strong> 9,6 millions d'actions rachetées à 187 € en moyenne sur les trois derniers programmes, contre 68,08 € aujourd'hui.",
        "<strong>Et une émission au plus bas :</strong> 6 134 142 actions nouvelles créées à 60,83 € en décembre 2026 pour payer le solde du dividende. Le nombre d'actions remonte de 2,4 %. L'opération a évité de sortir 373 M€.",
        "Aucun programme de rachat destiné à l'annulation depuis 2024 : la priorité est de réduire la dette. Les achats récents servent aux plans d'actions des salariés (25 662 titres en 2025-2026).",
      ],
    },
    flux: {
      fin: "juin", annees: [[2017, 1642, 367], [2018, 1776, 374], [2019, 1701, 388], [2020, 1181, 365], [2021, 1999, 433], [2022, 2294, 506], [2023, 2033, 702], [2024, 1727, 773], [2025, 1788, 667], [2026, 1579, 391]],
      notes: [
        "<strong>Sans les éléments exceptionnels</strong> (restructurations, litiges), le flux disponible publié par la société est de 1 471 M€ en 2017, 1 422 en 2018, 1 477 en 2019, 1 003 en 2020, 1 745 en 2021, 1 926 en 2022, 1 653 en 2023, 1 175 en 2024, 1 348 en 2025 et 1 440 en 2026. L'écart avec le chiffre publié atteint 1,6 Md€ en dix ans : ces coûts « exceptionnels » reviennent presque chaque année.",
        "<strong>Le dividende absorbe tout :</strong> 1 226 M€ versés en 2025-2026, pour 1 188 M€ restant après les investissements.",
        "La hausse de 2025-2026 vient surtout d'investissements presque divisés par deux (391 M€ contre 667). La société annonce environ 700 M€ d'« investissements stratégiques » pour l'exercice suivant.",
        EXCLU + " Exemples : les vins en 2025, puis la marque indienne Imperial Blue et Mumm Napa en 2025-2026 (438 M€ de cessions sur l'exercice).",
        "Depuis l'exercice 2020, les loyers (environ 100 à 125 M€ par an) sont classés en remboursement de dette et non plus en exploitation : les années antérieures ne sont pas tout à fait comparables.",
      ],
    },
    dettes: {
      date: "30 juin 2026", colonnes: ["Avant juin 2027", "2027-2028", "2028-2029", "2029-2030", "2030-2031", "Après"], dec: 0,
      lignes: [["Emprunts à rembourser (montant nominal)", [363, 1843, 1360, 1518, 1499, 5481]], ["Intérêts à payer", [325, 313, 279, 249, 231, 1071]], ["Loyers", [108, 90, 69, 54, 47, 191]]],
      notes: [
        "Chaque colonne va de juillet à juin. Montants à payer selon les contrats, sans actualisation. S'y ajoutent, au bilan, les fournisseurs (2 578 M€), les impôts différés (3 125 M€, sans échéance) et les provisions (651 M€).",
        "<strong>Échéance 2027-2028 :</strong> 600 M€ à 3,75 % (septembre 2027), 500 M€ à 0,50 % (octobre 2027), 200 M€ à taux variable (novembre 2027) et 600 M$ à 1,25 % (avril 2028).",
        "<strong>Des emprunts bon marché à remplacer :</strong> environ 4,1 Md€ d'obligations à 1,75 % ou moins arrivent à échéance d'ici avril 2031. Les emprunts de novembre 2025 ont coûté 3,25 à 3,75 %. Les renouveler tous à 3,5 % ajouterait environ 90 M€ d'intérêts par an (notre calcul, à titre d'ordre de grandeur).",
        "<strong>Dette nette : 10 662 M€</strong>, soit 3,7 fois l'excédent brut d'exploitation. Objectif de la société : moins de 3 fois en juin 2029. En plus, 1 105 M€ de créances clients ont été cédées et ne figurent pas dans cette dette.",
        "Filet de sécurité : 2,8 Md€ de lignes de crédit non utilisées, sans clause de ratio d'endettement. Notes de crédit : Baa1 chez Moody's et BBB+ chez Standard & Poor's (document de septembre 2026).",
      ],
    },
    immo: {
      intro: "Le groupe possède 81 sites de production. Il publie ses biens par nature, pas site par site : nous n'avons trouvé ni surface, ni prix, ni année d'achat pour chaque usine.",
      types: { titre: "Par nature, au 30 juin 2026", cout: "Prix d'acquisition", dec: 0, lignes: [["Terrains (en propriété)", 416, 31, 385], ["Bâtiments (en propriété)", 1914, 746, 1168], ["Installations et machines (en propriété)", 3535, 1851, 1684], ["Autres biens et chantiers en cours", 811, 198, 613], ["Biens loués (droits d'utilisation)", 743, 403, 340]] },
      libre: { titre: "Les 81 sites de production", colonnes: ["Nombre"], lignes: [["Europe et Afrique", 59], ["Amériques", 16], ["Asie-Pacifique", 6], ["dont distilleries", 32], ["dont sites d'embouteillage", 40], ["dont établissements vinicoles", 9]] },
      notes: [
        "Un même site peut avoir plusieurs activités. Distilleries en Écosse, en Irlande, aux États-Unis, au Canada, en Inde, en Chine, en France (cognac), à Cuba, au Mexique et en Suède.",
        "<strong>Attention au « prix d'acquisition » :</strong> les biens arrivés avec le rachat de sociétés entières (Seagram, Allied Domecq en 2005, Vin & Sprit en 2008) sont inscrits à leur valeur du jour du rachat, pas à leur coût d'origine.",
        "<strong>Les stocks en vieillissement :</strong> 7 232 M€ de whisky et de cognac en fûts, soit 85 % des stocks. Ils sont inscrits à leur coût de production.",
        "Cessions récentes : Imperial Blue (Inde, 30 novembre 2025), Mumm Napa et Mumm Sparkling California (1er avril 2026), et le domaine Kenwood en Californie, avec environ 8 hectares de vignes.",
        "Les écarts d'une unité avec les totaux publiés viennent des arrondis.",
      ],
    },
    sources: [
      lien("https://www.pernod-ricard.com/system/files/2026-09/PERNOD_RICARD_DEU_2025-2026_EN.pdf", "Document d'enregistrement universel 2025-2026 : initiés (p. 57), rachats (p. 66), sites (p. 19), capital et nantissements (p. 426)"),
      lien("https://www.pernod-ricard.com/en/investors/presentations-regulatory-information", "Documents annuels 2018-2019 à 2024-2025 : flux, rachats, opérations des dirigeants"),
      lien("https://www.pernod-ricard.com/sites/default/files/inline-files/PR%20-%20Registration%20Document%20FY18%20VDEF.pdf", "Document de référence 2017-2018 : flux 2017 et 2018"),
      lien("https://www.abcbourse.com/marches/transactions_dirigeants/FR0000120693p", "ABC Bourse : déclarations AMF jusqu'au 23/12/2026") + " et " + lien("https://www.ideal-investisseur.fr/actions/pernod-ricard-FR0000120693-transparence.html", "Idéal Investisseur : déclarations depuis 2018"),
      lien("https://transactions-amf.swaoo.com/societes/PERNOD+RICARD/?f_societes=PERNOD+RICARD", "Transactions AMF : dividendes pris en actions par les dirigeants (18/12/2026)") + " et " + lien("https://6ix.com/filings/pernod-ricard-amf-directors-dealing-declaration-societe-paul-ricard-sa-2026-12-23/f-a516b28e88f9", "6ix : une vente complémentaire de la Société Paul Ricard"),
      lien("https://live.euronext.com/fr/products/equities/company-news/2026-12-16-pernod-ricard-resultat-loption-pour-paiement-du-solde-du", "Euronext : résultat du dividende en actions (16/12/2026)"),
    ],
  },
  "nhy-norsk-hydro": {
    unite: "MNOK", dec: 0, monnaie: "NOK", decCours: 2,
    bref: {
      inities: "quatre petits achats d'administrateurs en trois ans, dont un à 66,66 NOK en novembre 2026.",
      auto: "0,6 % du capital. 90,5 millions d'actions annulées de 2023 à 2025, puis plus aucun rachat.",
      flux: "positive dix années sur dix, mais très variable selon le prix de l'aluminium.",
      dettes: "35 MdNOK d'emprunts pour 19,5 de trésorerie. 9,7 MdNOK étaient à payer en 2026.",
      immo: "41,6 MdNOK de terrains et bâtiments, amortis de moitié. <strong>Les barrages, comptés à leur coût, valent peut-être bien plus.</strong>",
    },
    inities: {
      intro: "Achats en Bourse déclarés à la Bourse d'Oslo, d'après les communiqués que nous avons retrouvés.",
      achats: [
        { date: "30/05/2024", qui: "Espen Gundersen, administrateur", nb: 6800, cours: 69.34 },
        { date: "23/07/2024", qui: "Rune Bjerke, administrateur", nb: 6200, cours: 61.42 },
        { date: "25/03/2025", qui: "Jane Toogood, administratrice (4,95 £ par action)", nb: 1000, cours: null },
        { date: "04/11/2026", qui: "Espen Gundersen, administrateur", nb: 5000, cours: 66.66 },
      ],
      detentions: { colonnes: ["Fin 2025", "22 avril 2026"], lignes: [["Eivind Kallevik, directeur général", 111605, 116933], ["John Thuestad, bauxite et alumine", 107455, 112109], ["Anne-Lene Midseim, juridique", 58899, 61407], ["Paul Warton, profilés", 53038, 57903], ["Trond Olaf Christophersen, finances", 23659, 26851]] },
      notes: [
        "La hausse des détentions de la direction vient des plans d'actions : titres attribués à 87,36 NOK en avril 2026, à conserver trois ans, et achats de salariés avec 50 % de rabais. Ce ne sont pas des achats volontaires en Bourse.",
        "Lecture : le signal est faible. Les montants sont petits, et nous n'avons trouvé aucun achat en Bourse du directeur général ou du directeur financier, malgré la forte baisse du cours depuis juin 2026.",
        "Principal actionnaire : l'État norvégien, avec 34,3 % du capital. Le fonds public Folketrygdfondet détient aussi 7,2 % (fin 2025).",
      ],
    },
    auto: {
      emises: 1978489136, detenues: 11489136, date: "30 septembre 2026",
      programmes: [
        { periode: "2022-2023 (montant estimé)", nb: 27789655, montant: 1891 },
        { periode: "2023-2024", nb: 32192623, montant: 2001 },
        { periode: "2024-2025", nb: 30526862, montant: 2005 },
      ],
      notes: [
        "Auto-détention déduite du nombre d'actions en circulation, que la société publie arrondi au million (1 967). Fin 2025, le chiffre exact était de 13 210 806.",
        "<strong>Toutes les actions rachetées dans ces programmes ont été annulées :</strong> 90 509 140 au total, soit 4,4 % du capital de 2022. Un tiers environ vient de l'État, qui se fait racheter des titres en proportion pour garder la même part.",
        "Montant 2022-2023 : seule la part de l'État est connue (648 MNOK). Le total est estimé en appliquant le même prix par action à l'ensemble.",
        "Aucun nouveau programme lancé en 2025 ni trouvé en 2026. Les titres restants servent aux plans d'actions des salariés.",
      ],
    },
    flux: {
      fin: "décembre", annees: [[2016, 10018, 6913], [2017, 14347, 7296], [2018, 7025, 7219], [2019, 12550, 8726], [2020, 12170, 5527], [2021, 10680, 6020], [2022, 29393, 9604], [2023, 22220, 13638], [2024, 15356, 13555], [2025, 23311, 11582]],
      notes: [
        "<strong>Une activité cyclique :</strong> 2018 est l'année la plus faible, avec l'arrêt partiel de la raffinerie d'alumine Alunorte au Brésil. 2022 est la plus forte, avec la flambée de l'aluminium et de l'électricité.",
        "<strong>Neuf premiers mois de 2026 :</strong> 10 143 MNOK, contre 15 318 un an plus tôt, alors que le bénéfice a augmenté de moitié. La hausse du prix du métal a immobilisé de l'argent dans les stocks et les créances.",
        "Éléments exceptionnels : la société ne publie pas de flux d'exploitation corrigé. En 2025, elle a passé 1 795 MNOK de charges de fermeture et de réorganisation (cinq usines de profilés en Europe), en grande partie encore à payer.",
        EXCLU + " Exemple : la vente de l'activité de laminage en 2021. Pour 2020 à 2023, les chiffres portent sur les activités poursuivies.",
      ],
    },
    dettes: {
      date: "31 décembre 2025", colonnes: ["2026", "2027", "2028", "2029", "2030", "Après"], dec: 0,
      lignes: [["Emprunts et loyers, intérêts compris", [9712, 6348, 6581, 4740, 2506, 13167]], ["Provisions et autres obligations", [4982, 1153, 468, 432, 308, 3590]]],
      notes: [
        "Dernier échéancier complet publié. Depuis, sur neuf mois, la société a remboursé 8 580 MNOK et emprunté 6 439. Au 30 septembre 2026, il reste 35 127 MNOK d'emprunts et de loyers au bilan, dont 5 461 à moins d'un an.",
        "<strong>Dette nette : 15 363 MNOK</strong> au 30 septembre 2026, et 21 883 selon la définition élargie de la société (retraites et remise en état des sites). Elle vise environ 25 000 en moyenne sur un cycle.",
        "<strong>Engagements d'achat : 386 MdNOK</strong> fin 2025 (alumine, aluminium, électricité), dont 50 pour 2026. Ils ne sont pas au bilan. Ce sont surtout des contrats liés aux prix du marché, mais ceux d'électricité (129 MdNOK) engagent la société sur de longues années.",
        "Filet de sécurité : deux lignes de crédit non utilisées fin 2025, de 1,6 Md$ (novembre 2030) et 0,8 Md$ (novembre 2027). Pas de clause de ratio sur les emprunts de la maison mère. Notes : BBB chez Standard & Poor's et Baa2 chez Moody's (fin 2025).",
      ],
    },
    immo: {
      intro: "La société publie ses biens par nature, pas site par site : nous n'avons trouvé ni prix ni date d'achat pour chaque usine.",
      types: { titre: "Par nature, au 31 décembre 2025", cout: "Prix d'acquisition", dec: 0, lignes: [["Terrains et bâtiments", 41575, 20730, 20845], ["Installations et machines", 114897, 69908, 44989], ["Constructions en cours", 12552, 254, 12298]] },
      libre: { titre: "Les principaux sites", colonnes: ["Capacité ou nombre"], lignes: [["Centrales hydroélectriques exploitées en Norvège", "42"], ["Production propre d'électricité, année normale", "9,4 TWh"], ["Usines d'aluminium détenues à 100 % (Norvège)", "5"], ["Usines d'aluminium en participation", "5"], ["Raffinerie d'alumine Alunorte, Brésil (62 %)", "6,3 Mt par an"], ["Sites de profilés, dans 20 pays", "69"]] },
      notes: [
        "Ces montants comprennent les biens loués (3 485 MNOK nets, dont 896 de terrains et bâtiments).",
        "<strong>Une valeur peut-être cachée :</strong> toute la branche énergie n'emploie que 9,5 MdNOK de capitaux au bilan. Or des barrages anciens, largement amortis, peuvent valoir bien plus que leur coût. Nous n'avons pas trouvé d'évaluation indépendante : ce point n'est donc pas chiffré.",
        "<strong>Limite importante :</strong> environ un tiers de cette électricité (3 TWh) vient de concessions qui doivent revenir gratuitement à l'État norvégien, pour la plupart vers 2050.",
        "Construction en cours : centrale de pompage d'Illvatn (2,5 MdNOK). Sites à dépolluer : 4 290 MNOK provisionnés fin 2025, surtout au Brésil, en Allemagne et en Norvège.",
      ],
    },
    sources: [
      lien("https://www.hydro.com/globalassets/06-investors/reports-and-presentations/annual-report/ar-2025/integrated-annual-report-2025.pdf", "Rapport annuel 2025 : immobilisations (p. 157), capital (p. 184), échéances (p. 188), actionnaires (p. 64)"),
      lien("https://www.hydro.com/en/global/investors/reports-and-presentations/annual-reports/", "Rapports annuels 2017 à 2024 : flux, rachats et annulations"),
      lien("https://www.hydro.com/en/global/media/news/2024/mandatory-notification-of-trade-by-primary-insider/", "Achats déclarés : mai 2024") + ", " + lien("https://www.hydro.com/en/global/media/news/2024/mandatory-notification-of-trade-by-primary-insider2/", "juillet 2024") + ", " + lien("https://www.hydro.com/en/global/media/news/2025/mandatory-notification-of-trade-by-primary-insider/", "mars 2025") + " et " + lien("https://www.globenewswire.com/news-release/2026/11/04/3395141/0/en/norsk-hydro-mandatory-notification-of-trade-by-primary-insider.html", "novembre 2026"),
      lien("https://www.globenewswire.com/news-release/2026/04/22/3279336/0/en/Repeat-Norsk-Hydro-Primary-insiders-purchase-shares-under-Long-Term-Incentive-program-and-shares-to-employees.html", "Plans d'actions des dirigeants (22/04/2026)"),
    ],
  },
  "6419-mars-group": {
    releve: "28 décembre 2026", unite: "M¥", dec: 0, monnaie: "¥", decCours: 0,
    bref: {
      inities: "pas de registre public au Japon. Le président n'a ni acheté ni vendu : 680 000 actions depuis des années.",
      auto: "24 % des actions émises ! 1,5 million rachetées en 2026, et le programme continue jusqu'en mars 2027. Aucune annulation.",
      flux: "positive dix années sur dix, 46 Md¥ au total.",
      dettes: "aucun emprunt bancaire. Seulement 0,6 Md¥ de crédit-bail, pour 35,7 Md¥ de trésorerie.",
      immo: "26,6 Md¥ de terrains et bâtiments au coût d'origine, surtout à Gotemba et dans des immeubles loués. <strong>Pas de plus-value cachée évidente.</strong>",
    },
    inities: {
      intro: "Le Japon n'a pas de registre public des achats de dirigeants : seules les participations de plus de 5 % sont déclarées. Voici donc les actions détenues par chaque dirigeant, d'après les rapports annuels (arrondies à la centaine).",
      detentions: { colonnes: ["Juin 2023", "Juin 2024", "Juin 2025", "Juin 2026"], lignes: [["Akihiro Matsunami, président", 680000, 680000, 680000, 680000], ["M. Takahashi, administration", 9000, 10300, 11800, 11800], ["M. Kodaira, identification et rayons X", 6300, 7600, 8900, 8900], ["M. Akiyama, ventes", 6000, 6000, 6000, 6000]] },
      notes: [
        "Les petites hausses ressemblent à des attributions d'actions : la société en distribue chaque été aux dirigeants et salariés de ses filiales. Nous n'avons trouvé aucun achat volontaire en Bourse. <strong>Le signal est donc neutre.</strong>",
        "Premier actionnaire : la société E.M Planning, avec 2 170 000 actions, un nombre stable depuis mars 2022 au moins. Deux autres actionnaires, qui déclarent leurs participations en même temps qu'elle, ont réduit les leurs de 680 000 à 480 000 actions chacun entre mars 2022 et mars 2025.",
        "Un gros investisseur est parti : Hikari Tsushin détenait 9,5 % des actions en circulation en mars 2023, 3,3 % en mars 2025, et ne figure plus parmi les dix premiers en mars 2026.",
      ],
    },
    auto: {
      emises: 22720000, detenues: 5458749, date: "30 septembre 2026",
      programmes: [
        { periode: "15/03/2022 au 30/06/2022 (maximum : 400 000 actions)", nb: 373100, montant: 634.536 },
        { periode: "13/09/2022 au 30/12/2022 (maximum : 400 000 actions)", nb: 286600, montant: 484.428 },
        { periode: "15/05/2026 au 15/09/2026, programme terminé", nb: 1200000, montant: 3684.717 },
        { periode: "30/10/2026 au 31/03/2027 : point au 30/11/2026", nb: 312300, montant: 1026.384 },
      ],
      notes: [
        "<strong>Programme en cours :</strong> jusqu'à 1 200 000 actions et 4,2 Md¥, soit 6,95 % des actions en circulation. Fin novembre, il restait 887 700 actions à racheter. En comptant ces rachats, la société détient environ 5,77 millions d'actions, soit 25,4 % des titres émis.",
        "<strong>Annulations : aucune.</strong> Le nombre d'actions émises n'a pas changé depuis septembre 2004. Une annulation serait une bonne nouvelle, car des actions gardées en réserve peuvent être remises en circulation.",
        "C'est déjà arrivé : en juin 2023, la société a émis des bons de souscription au profit d'une société de Bourse. 1 500 000 actions ont ainsi été cédées jusqu'en mai 2024, pour environ 4,1 Md¥. Le reste des bons a été annulé en juin 2024.",
        "Les salariés et dirigeants des filiales ont aussi reçu 259 500 actions en août 2023, 294 200 en août 2024, 16 600 en 2025 et 17 300 en août 2026.",
      ],
    },
    flux: {
      fin: "mars", annees: [[2017, 4061, 332], [2018, 1974, 608], [2019, 3652, 280], [2020, 4218, 2766], [2021, 2599, 101], [2022, 3567, 1977], [2023, 944, 1783], [2024, 6448, 1340], [2025, 10652, 845], [2026, 7815, 2240]],
      notes: [
        "<strong>Deux périodes à distinguer :</strong> environ 3 Md¥ par an jusqu'en 2023, puis 8,3 Md¥ par an de 2024 à 2026, grâce aux nouvelles machines et aux billets de 2024. La vérité des prochaines années est sans doute entre les deux.",
        "2023 est l'année la plus faible, car la société a doublé ses stocks (de 2,8 à 5,6 Md¥) avant la hausse des ventes.",
        "<strong>Premier semestre 2026-2027 :</strong> 4 390 M¥, contre 4 774 un an plus tôt. La baisse des stocks (1 117 M¥) y a contribué.",
        EXCLU + " Exemple : 4 603 M¥ de ventes de titres en 2021-2022. Les investissements comptés ici sont les achats d'immobilisations corporelles.",
      ],
    },
    dettes: {
      date: "31 mars 2026", colonnes: ["D'ici mars 2027", "D'ici mars 2028", "D'ici mars 2029", "D'ici mars 2030", "D'ici mars 2031"], dec: 1,
      lignes: [["Crédit-bail (taux moyen 3,5 %)", [231.608, 205.254, 166.957, 32.694, 0.530]]],
      notes: [
        "Au 30 septembre 2026 : 594 M¥. <strong>Il n'y a ni emprunt bancaire ni obligation.</strong>",
        "Le reste du passif (8,1 Md¥) est fait de dettes courantes : fournisseurs, impôts, primes, et 3,1 Md¥ d'impôts différés, dus surtout si les titres sont vendus.",
        "La société finance ses investissements et ses rachats avec sa propre trésorerie. La trésorerie a tout de même baissé de 3,6 Md¥ en six mois.",
      ],
    },
    immo: {
      intro: "En normes japonaises, un terrain reste inscrit à son prix d'acquisition (sauf dépréciation) et ne s'amortit pas. La colonne « coût du terrain » est donc proche du prix payé. « Depuis » indique l'ouverture du site ; la date exacte d'achat du terrain n'est pas publiée.",
      sites: { date: "31 mars 2026", lignes: [
        ["Siège et immeubles loués, Tokyo et autres (Mars Corporation)", null, 73739, 7069.859, 3162.767, 39.287],
        ["Hôtel Mars Garden, gare de Hakata (Fukuoka)", "1999", 644, 653.632, 454.429, 28.659],
        ["Usine Higashi-Fuji, Gotemba", "1989", 12299, 604.469, 351.141, 222.805],
        ["Hôtel Mars Garden Wood, Gotemba", "2010", 26005, 553.241, 961.488, 76.474],
        ["Centre logistique, Gotemba", "1995", 2692, 535.660, 227.046, 0],
        ["Centre technique, Chofu (Tokyo)", null, 1250, 354.101, 97.895, 3.340],
        ["Logements du personnel, Saitama et autres", null, 1202, 330.012, 57.227, 0.452],
        ["Usine de Suwa (Nagano)", null, 11485, 204.015, 21.439, 0.569],
        ["Entrepôt, Gotemba", null, 7654, 172.813, 93.350, 0],
        ["Usine de Gotemba", null, 4047, 135.652, 552.889, 1.421],
        ["Usine Mars Wintec, Sakaki (Nagano)", null, 5583, 115.017, 203.600, 36.916]] },
      types: { titre: "Groupe entier, par nature, au 31 mars 2026", lignes: [["Terrains", 10728.5, 0, 10728.5], ["Bâtiments et constructions", 15841.8, 9042.3, 6799.4], ["Machines et véhicules", 492.6, 394.4, 98.2], ["Outillage et mobilier", 3066.4, 2887.7, 178.6]] },
      notes: [
        "<strong>Immeubles loués ou inoccupés :</strong> 8 121,6 M¥ au bilan, pour une valeur de marché de 8 109,3 M¥ (31 mars 2026). La société fait ce calcul elle-même, surtout d'après le barème fiscal des terrains. Il n'y a donc pas de grosse plus-value cachée à attendre de ce côté.",
        "<strong>Achats récents :</strong> terrain et immeuble à Nonoichi (1 335 M¥) et à Kashiwa (513 M¥) en 2025-2026, puis 1 320 M¥ de terrains supplémentaires d'avril à septembre 2026. Une partie de l'argent va donc dans la pierre plutôt qu'aux actionnaires.",
        "Hôtels et restaurants : 2,9 Md¥ d'actifs pour 87 M¥ de bénéfice en 2025-2026. C'est un rendement très faible.",
        "Le terrain de l'hôtel de Hakata, à une minute de la gare, est inscrit pour environ 1 million de yens le mètre carré. Il vaut peut-être plus, mais nous n'avons pas trouvé d'évaluation.",
      ],
    },
    sources: [
      lien("https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YHFR.pdf", "Rapport annuel 2025-2026 (EDINET) : sites (p. 18-19), dirigeants (p. 29), immeubles loués (p. 69), échéances (p. 75)"),
      lien("https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100W51N.pdf", "Rapports annuels 2024-2025") + ", " + lien("https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100TSMT.pdf", "2023-2024") + ", " + lien("https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100R9UB.pdf", "2022-2023") + ", " + lien("https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100OM34.pdf", "2021-2022") + ", " + lien("https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100J2W2.pdf", "2019-2020") + " et " + lien("https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100DIN8.pdf", "2017-2018") + " : flux, rachats, bons de souscription, actionnaires",
      lien("https://www.release.tdnet.info/inbs/140120260908532830.pdf", "Fin du premier programme de rachat (septembre 2026)") + ", " + lien("https://www.release.tdnet.info/inbs/140120261102562894.pdf", "second programme : point d'octobre") + " et " + lien("https://japanir.jp/company/company-6419/ir/6419-20261201-01_wp_share_buyback/", "point de novembre"),
      lien("https://irbank.net/E02424/share", "IR BANK : déclarations de participation de plus de 5 %"),
    ],
  },
};
