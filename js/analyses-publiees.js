/* Analyses publiées : fiches d'analyse de sociétés réelles, chargeables dans les outils (onglet Analyse).
   Données publiques uniquement (comptes publiés par les sociétés) : aucune donnée personnelle.
   Chaque analyse a sa page de synthèse dans le dossier analyses/. Les tests vérifient que ces fiches
   redonnent exactement les chiffres annoncés sur la page. */
(function (racine) {
  "use strict";

  // Showa Paxxs : huit exercices clos fin mars (millions de yens ; dividende et cours en yens).
  // Sources : IR Bank (comptes des rapports annuels) ; cours de fin mars : Kabutan (ajustés).
  const ANNEES = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
  const CA = [21819.1, 21434.9, 19938.4, 21598.6, 22277.1, 21651.7, 23316.7, 23563.9];
  const FRAIS = [2635.1, 2632.3, 2480.3, 2579.2, 2622.9, 2796.1, 2888.2, 2779.2];
  const COUT = [17661.4, 17440.7, 16288.0, 17616.6, 18538.7, 17834.0, 19050.7, 19152.3];
  const STOCKS = [2264.7, 2297.6, 2168.0, 2286.6, 2632.0, 3014.7, 3058.6, 3227.7];
  const BPA_ACTIF_NET = [3512.81, 3669.20, 4150.31, 4367.75, 4614.07, 5190.43, 5341.87, 6084.82]; // BPS publié
  const ACTIONS = [4.4401, 4.4399, 4.4400, 4.4401, 4.4400, 4.4401, 4.390006, 4.390006];       // millions, hors autocontrôle
  const DIVIDENDES = [38, 38, 38, 40, 40, 40, 40, 50];
  const COURS_MARS = [1704, 1769, 1860, 1507, 1593, 1875, 1854, 2980];

  const rapp = { nom: "Showa Paxxs (3954.T)", devise: "JPY", tsr: 0.02768 };
  ANNEES.forEach((a, i) => {
    Object.assign(rapp, {
      [`a${i}_annee`]: a, [`a${i}_actions`]: ACTIONS[i], [`a${i}_chiffreAffaires`]: CA[i], [`a${i}_fraisGeneraux`]: FRAIS[i],
      [`a${i}_coutVentes`]: COUT[i], [`a${i}_stocks`]: STOCKS[i], [`a${i}_fondsPropres`]: Math.round(BPA_ACTIF_NET[i] * ACTIONS[i] * 10) / 10,
      [`a${i}_dividende`]: DIVIDENDES[i], [`a${i}_cours`]: COURS_MARS[i],
    });
  });

  // Sun A. Kaken : huit exercices clos fin mars (millions de yens ; dividende et cours en yens).
  // Sources : rapports annuels (yuho) via IR Bank pour le CA, le coût des ventes, les frais, les stocks et
  // les fonds propres part du groupe (株主資本 + autres éléments du résultat global) ; valeur comptable par
  // action publiée (BPS) via IR Bank et Kabutan ; nombre d'actions = fonds propres ÷ BPS ; cours de fin mars : Kabutan.
  const SAK = {
    annees: [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026],
    ca: [31195.9, 29698.0, 29986.2, 28674.2, 27870.4, 27521.4, 29430.1, 30358.1],
    frais: [3117.4, 3036.3, 3097.9, 3162.5, 3051.2, 3059.6, 3391.9, 3351.9],
    cout: [27752.3, 26480.3, 26275.0, 24769.7, 25287.7, 24656.8, 26072.6, 26168.9],
    stocks: [3338.5, 3274.5, 3605.9, 4269.4, 4987.8, 4841.0, 5019.6, 5040.3],
    fondsPropres: [19238.9, 17196.6, 18753.8, 19969.1, 19528.3, 20619.7, 20098.1, 22295.0],
    bps: [1753.03, 1566.94, 1708.83, 1819.57, 1821.57, 1955.38, 2085.12, 2314.69],
    dividendes: [18, 18, 18, 20.5, 20.5, 18, 18, 18],
    cours: [493, 399, 543, 536, 469, 535, 559, 733],
  };
  const rappSak = { nom: "Sun A. Kaken (4234.T)", devise: "JPY", tsr: 0.02768 };
  SAK.annees.forEach((a, i) => {
    Object.assign(rappSak, {
      [`a${i}_annee`]: a, [`a${i}_actions`]: Math.round((SAK.fondsPropres[i] / SAK.bps[i]) * 1e4) / 1e4, [`a${i}_chiffreAffaires`]: SAK.ca[i],
      [`a${i}_fraisGeneraux`]: SAK.frais[i], [`a${i}_coutVentes`]: SAK.cout[i], [`a${i}_stocks`]: SAK.stocks[i],
      [`a${i}_fondsPropres`]: SAK.fondsPropres[i], [`a${i}_dividende`]: SAK.dividendes[i], [`a${i}_cours`]: SAK.cours[i],
    });
  });

  /** Fiche RAPP à partir de séries sur huit exercices (actions en millions, montants en millions, dividende et cours par action). */
  function ficheRapp(nom, devise, tsr, s) {
    const f = { nom, devise, tsr };
    s.annees.forEach((a, i) => Object.assign(f, {
      [`a${i}_annee`]: a, [`a${i}_actions`]: s.actions[i], [`a${i}_chiffreAffaires`]: s.ca[i], [`a${i}_fraisGeneraux`]: s.frais[i],
      [`a${i}_coutVentes`]: s.cout[i], [`a${i}_stocks`]: s.stocks[i], [`a${i}_fondsPropres`]: s.fondsPropres[i],
      [`a${i}_dividende`]: s.dividendes[i], [`a${i}_cours`]: s.cours[i],
    }));
    return f;
  }

  // Sociétés coréennes : exercices clos fin décembre 2018 à 2025, millions de wons (dividende et cours en wons).
  // Sources : rapports annuels (사업보고서) sur DART ; frais = frais de vente et d'administration ; fonds propres =
  // part du groupe ; actions = actions en circulation hors autocontrôle à la clôture ; cours de fin décembre (Yahoo Finance).
  const ANNEES_KR = [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];
  const TSR_KR = 0.03966; // obligation d'État coréenne à 10 ans, clôture du 17 novembre 2026
  const DAEWON = {
    annees: ANNEES_KR, actions: Array(8).fill(20.0376),
    ca: [696997.7, 660965.7, 642639.9, 762636.4, 737040.6, 778642.6, 931473.1, 1058925.9],
    frais: [21071.6, 20182.6, 21114.0, 30210.7, 28842.7, 20860.9, 24718.4, 36077.8],
    cout: [645446.5, 614507.6, 593469.9, 702305.6, 676802.2, 710474.6, 831772.7, 952094.4],
    stocks: [17954.1, 21035.4, 21035.9, 41630.5, 55601.3, 46047.1, 40473.5, 12992.7],
    fondsPropres: [275238.2, 311378.1, 332306.5, 371808.4, 417662.4, 445755.8, 512394.6, 584505.6],
    dividendes: [125, 125, 125, 125, 175, 175, 200, 250],
    cours: [5810, 5380, 5600, 6150, 5640, 6110, 5920, 12970],
  };
  const SYTS = {
    annees: ANNEES_KR, actions: [2.958599, 2.854407, 2.849425, 2.849425, 2.828618, 2.784, 2.661724, 2.64],
    ca: [183198.3, 192107.5, 198417.1, 193958.6, 178800.8, 179258.4, 191310.5, 174685.1],
    frais: [5091.3, 6998.7, 7494.9, 7680.1, 8260.5, 7802.5, 8374.3, 8280.1], // 2025 : marge brute − résultat d'exploitation
    cout: [145980.7, 135672.1, 133225.6, 149891.2, 154095.1, 153771.9, 162944.4, 147962.7],
    stocks: [45032.2, 42082.8, 40856.2, 60460.4, 63518.5, 61916.9, 56901.0, 53441.6],
    fondsPropres: [292842.0, 328747.3, 375584.8, 406422.5, 417112.7, 431919.0, 434145.7, 453490.8],
    dividendes: [750, 1000, 1250, 1250, 1500, 1500, 1500, 2300],
    cours: [44500, 61700, 61500, 56300, 50900, 51000, 48400, 57100],
  };
  const DONGIL = {
    annees: ANNEES_KR, actions: [2.185347, 2.166071, 2.166071, 2.166071, 2.166071, 2.166071, 2.166071, 2.141526],
    ca: [391030.4, 354691.3, 333283.3, 464419.2, 498050.5, 441161.3, 415796.6, 347922.4],
    frais: [16135.7, 16621.7, 16031.7, 21279.3, 21110.4, 19157.6, 22571.2, 19750.3],
    cout: [357590.8, 339048.6, 315268.4, 401091.0, 454349.3, 426242.3, 397384.1, 330921.7],
    stocks: [78463.7, 72780.4, 65172.3, 93531.3, 95929.4, 90267.8, 93642.8, 94556.9],
    fondsPropres: [354937.4, 353804.8, 360482.4, 402036.8, 417277.2, 410077.1, 422764.7, 406422.0],
    dividendes: [1500, 750, 1800, 4000, 3000, 1000, 1250, 1000],
    cours: [58800, 53200, 78200, 158500, 194500, 45550, 39800, 38000],
  };
  // Michelmersh Brick : exercices clos fin décembre, millions de livres (dividende et cours en livres). Actions : moyenne
  // pondérée publiée pour le bénéfice par action (hors autocontrôle et fiducie des salariés). Frais : frais administratifs,
  // hors amortissement des incorporels acquis. Dividendes par exercice (le solde 2019 a été annulé pendant le Covid).
  const MICHELMERSH = {
    annees: ["2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025"],
    actions: [86.312463, 91.463549, 93.680537, 94.305964, 94.467688, 92.535734, 92.601027, 90.659952],
    ca: [46.324, 53.523, 52.044, 59.524, 68.375, 77.338, 70.107, 68.895],
    frais: [8.994, 11.754, 12.840, 13.398, 14.225, 16.421, 15.618, 17.822],
    cout: [28.305, 31.618, 30.525, 35.369, 41.463, 47.279, 44.981, 45.144],
    stocks: [8.309, 9.761, 10.046, 10.060, 9.684, 16.462, 19.212, 20.170],
    fondsPropres: [63.794, 76.103, 79.651, 85.124, 88.969, 92.844, 95.931, 93.037],
    dividendes: [0.032, 0.0115, 0.025, 0.0365, 0.0425, 0.045, 0.046, 0.046],
    cours: [0.76, 1.20, 1.35, 1.28, 0.96, 0.94, 0.995, 0.85],
  };
  const TSR_UK = 0.0501; // obligation d'État britannique à 10 ans, 18 décembre 2026 (Trading Economics)

  // Ferronordic : exercices clos fin décembre, millions de couronnes (dividende et cours en couronnes). 14 532 434 actions
  // depuis 2018. Fonds propres 2018-2020 = fonds propres par action publiés × actions. Activité vendue en Russie fin 2022,
  // achat des activités américaines fin 2023 : chiffre d'affaires, frais, coût des ventes et stocks retenus pour 2024
  // (retraité en 2025) et 2025 seulement, seuls exercices de périmètre comparable. Dividendes par exercice
  // (celui de 2021 a été retiré après l'invasion de l'Ukraine).
  const FERRONORDIC = {
    annees: ["2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025"],
    actions: [14.532434, 14.532434, 14.532434, 14.532434, 14.532434, 14.532434, 14.532434, 14.532434],
    ca: [null, null, null, null, null, null, 4880, 4566],
    frais: [null, null, null, null, null, null, 753, 723],
    cout: [null, null, null, null, null, null, 4102, 3774],
    stocks: [null, null, null, null, null, null, 1253, 878],
    fondsPropres: [655.4, 890.8, 806.5, 1101, 1873, 1622, 1499, 1306],
    dividendes: [3.8, 4.3, 7.5, 0, 7.5, 0, 0, 0],
    cours: [127, 163, 157, 337, 76.7, 71, 59, 43.4],
  };
  const TSR_SE = 0.0304; // obligation d'État suédoise à 10 ans, 2 décembre 2026 (Trading Economics)

  // Chokwang Leather : comptes individuels (pas de comptes consolidés). 2018 : 3 590 548 actions en circulation
  // (37 625 actions rachetées en 2019) ; dividendes de 300 ₩ pour 2020 et 2021 seulement.
  const CHOKWANG = {
    annees: ANNEES_KR, actions: [3.590548, 3.552923, 3.552923, 3.552923, 3.552923, 3.552923, 3.552923, 3.552923],
    ca: [127668.7, 108240.4, 97316.4, 104248.5, 122005.8, 126567.0, 90248.4, 97880.1],
    frais: [7641.7, 10012.6, 10847.3, 11552.1, 9273.8, 12526.8, 9112.1, 11788.7],
    cout: [105049.3, 82380.5, 71352.1, 81748.0, 112224.5, 107696.0, 73910.3, 77301.5],
    stocks: [38617.1, 33353.6, 21532.8, 53941.6, 34736.2, 39728.1, 24248.4, 23884.0],
    fondsPropres: [237292.4, 275012.0, 314876.7, 376981.6, 378040.3, 434710.2, 543391.3, 577863.1],
    dividendes: [0, 0, 300, 300, 0, 0, 0, 0],
    cours: [36900, 37950, 57500, 50800, 48650, 50300, 52800, 69500],
  };

  // Pernod Ricard : exercices clos fin juin, millions d'euros (dividende et cours en euros). Sources : documents
  // d'enregistrement universel 2018-2019 à 2025-2026. Actions : moyenne pondérée publiée (bénéfice par action non dilué).
  // Frais : frais de structure seuls (hors publicité et promotion). Fonds propres : part du groupe. Cours de fin juin.
  const PERNOD = {
    annees: ["2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
    actions: [264.173497, 262.858086, 260.796076, 259.031734, 256.048280, 252.595588, 251.515214, 251.763968],
    ca: [9182, 8448, 8824, 10701, 12137, 11598, 10959, 9404],
    frais: [1556, 1499, 1477, 1751, 1959, 1987, 1886, 1663],
    cout: [3533, 3361, 3531, 4228, 4891, 4623, 4443, 3909],
    stocks: [5756, 6167, 6555, 7369, 8104, 8255, 8418, 8470],
    fondsPropres: [15987, 13968, 14829, 15944, 15717, 15749, 15212, 15500],
    dividendes: [3.12, 2.66, 3.12, 4.12, 4.70, 4.70, 4.70, 4.70],
    cours: [162.05, 140.05, 187.20, 175.30, 202.40, 126.70, 84.60, 63.86],
  };
  const TSR_FR = 0.0469; // OAT française à 10 ans, 24 décembre 2026 (Investing.com)

  // Norsk Hydro : exercices clos fin décembre, millions de couronnes norvégiennes (dividende et cours en couronnes).
  // Sources : rapports annuels 2018 à 2025. Le compte de résultat est présenté par nature : coût = matières premières et
  // énergie ; frais = personnel et autres charges. 2020 et 2021 : activités poursuivies (laminage vendu en 2021).
  // Actions : moyenne en circulation publiée. Fonds propres : part du groupe. Dividende : proposé au titre de l'exercice.
  const HYDRO = {
    annees: ["2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025"],
    actions: [2045.796971, 2047.057976, 2048.766546, 2050.818686, 2050.779399, 2029.080722, 1997.800202, 1970.106821],
    ca: [159377, 149766, 114291, 149654, 207929, 193619, 203636, 207971],
    frais: [42500, 43549, 34466, 38201, 44655, 51318, 52658, 54288],
    cout: [102523, 97474, 68953, 88843, 129373, 123538, 129349, 133116],
    stocks: [26483, 20816, 19492, 21791, 30035, 25449, 28187, 27798],
    fondsPropres: [85820, 79932, 74279, 84064, 102455, 100579, 101461, 99843],
    dividendes: [1.25, 1.25, 1.25, 6.85, 5.65, 2.50, 2.25, 3.00],
    cours: [39.21, 32.64, 39.86, 69.52, 73.32, 68.40, 62.54, 78.20],
  };
  const TSR_NO = 0.04185; // obligation d'État norvégienne à 10 ans, 8 décembre 2026 (Cbonds)

  // Mars Group Holdings : exercices clos fin mars, millions de yens (dividende et cours en yens). Sources : rapports annuels
  // 2019-2020 à 2025-2026 (EDINET). Actions : émises moins auto-détenues en fin d'exercice. Fonds propres : aucun minoritaire.
  // Cours de fin mars : non publiés tels quels, déduits du rendement total et du PER des rapports annuels (à 5 ¥ près environ).
  const MARS = {
    annees: ["2018-19", "2019-20", "2020-21", "2021-22", "2022-23", "2023-24", "2024-25", "2025-26"],
    actions: [16.700036, 16.699976, 16.699976, 16.838776, 16.419135, 17.919710, 18.442585, 18.448085],
    ca: [24345.7, 22562.8, 14760.8, 15103.4, 20346.7, 36575.1, 42250.8, 32281.2],
    frais: [7833.4, 7919.1, 6906.7, 6885.5, 7110.8, 8133.5, 8516.7, 8405.3],
    cout: [11820.6, 10843.8, 6723.5, 6639.2, 9109.1, 16747.3, 21402.5, 15080.8],
    stocks: [3461.9, 3209.8, 2782.1, 2810.9, 5604.1, 11608.3, 8919.4, 7013.8],
    fondsPropres: [51204.9, 51439.8, 52297.0, 54242.0, 56307.4, 71254.0, 78230.3, 85733.3],
    dividendes: [80, 80, 70, 70, 70, 150, 195, 150],
    cours: [2195, 1713, 1652, 1698, 3043, 3253, 3152, 3002],
  };
  const TSR_JP_DEC28 = 0.02717; // obligation d'État japonaise à 10 ans, 28 décembre 2026 (Kabutan)

  const PUBLIEES = Object.freeze([
    {
      id: "6419-mars-group", societe: "Mars Group Holdings", code: "6419", place: "Tokyo", devise: "JPY", date: "2026-12-28",
      page: "analyses/6419-mars-group.html",
      resume: "Attendre : cours de 3 380 ¥ à 95 % de la VANE (achat à 2 494 ¥ au plus). Mais aucun emprunt bancaire, trésorerie et titres proches de la capitalisation, et VANT de 4 885 ¥ (+45 %). RAPP : 3 conformes, 1 alerte.",
      fiches: {
        // Bilan consolidé au 30 septembre 2026 (rapport semestriel du 13/11/2026), millions de yens. Trésorerie : 35 383,2 +
        // titres à court terme 352,0. Créances : clients 3 582,2 + crédit-bail 207,2 − dépréciation 0,2. Actions : 22 720 000
        // émises moins 5 458 749 auto-détenues. Immeubles : bâtiments au coût d'origine (15 841,8 au 31/03/2026, dernier
        // détail publié) + terrains (12 048,3 au 30/09/2026). Titres à long terme (23 741,3) non comptés dans la VANN.
        // Impôts différés : passif net (3 128), compris dans les dettes ; aucun actif. Provisions comprises dans les dettes.
        vann: {
          nom: "Mars Group Holdings (6419.T)", devise: "JPY", cours: 3380, nbActions: 17.261251, chiffreAffaires: 32281.2,
          tresorerie: 35735.1, creances: 3789.3, stocks: 5896.4, autresActifsCourants: 2462.5,
          immeublesPrixAchat: 27890.1, incorporels: 530.9, goodwill: 0, impotsDifferesActifs: 0,
          totalBilan: 93563.8, capitauxPropres: 84859.9, minoritaires: 0, provisions: 0, dettesTotales: 8703.9,
          decoteStocks: 0, decoteCreances: 0,
        },
        rapp: ficheRapp("Mars Group Holdings (6419.T)", "JPY", TSR_JP_DEC28, MARS),
      },
    },
    {
      id: "nhy-norsk-hydro", societe: "Norsk Hydro", code: "NHY", place: "Oslo Børs", devise: "NOK", date: "2026-12-27",
      page: "analyses/nhy-norsk-hydro.html",
      resume: "Hors méthode : VANN négative (−10 NOK), cours de 66,70 NOK à 10 fois la VANE et 36 % au-dessus de la VANT (49 NOK). Pour un détenteur, la règle de vente est déclenchée. RAPP : 3 conformes, 1 à surveiller.",
      fiches: {
        // Bilan consolidé au 30 septembre 2026 (rapport du 23/10/2026, non audité), millions de couronnes. Trésorerie :
        // 15 406 + placements à court terme 4 134. Actions : 1 967 millions en circulation (chiffre publié, arrondi au million).
        // Immeubles : coût brut des terrains et bâtiments fin 2025 (41 575) moins les biens loués (896, valeur nette).
        // Incorporels : écarts d'acquisition compris (3 826 fin 2025). Impôts différés actifs : fin 2025 (2 985), non détaillés
        // au troisième trimestre. Provisions à long terme (5 056) et retraites (8 471) ; dettes = passif 94 262 moins ces postes.
        vann: {
          nom: "Norsk Hydro (NHY)", devise: "NOK", cours: 66.70, nbActions: 1967, chiffreAffaires: 207971,
          tresorerie: 19540, creances: 29545, stocks: 31109, autresActifsCourants: 1884,
          immeublesPrixAchat: 40679, incorporels: 6794, goodwill: 0, impotsDifferesActifs: 2985,
          totalBilan: 208155, capitauxPropres: 106386, minoritaires: 7507, provisions: 13527, dettesTotales: 80735,
          decoteStocks: 0, decoteCreances: 0,
        },
        rapp: ficheRapp("Norsk Hydro (NHY)", "NOK", TSR_NO, HYDRO),
      },
    },
    {
      id: "ri-pernod-ricard", societe: "Pernod Ricard", code: "RI", place: "Euronext Paris", devise: "EUR", date: "2026-12-27",
      page: "analyses/ri-pernod-ricard.html",
      resume: "Hors méthode : VANN, VANE et VANT négatives (la valeur est dans les marques, et les dettes dépassent l'actif courant). Cours de 68,08 €. RAPP : 1 conforme, 2 à surveiller, 1 alerte (stocks). Grille qualité : 2 critères sur 8.",
      fiches: {
        // Bilan consolidé audité au 30 juin 2026 (document d'enregistrement universel du 16/09/2026), millions d'euros.
        // Actions : 258 403 337 émises (après le dividende en actions du 18/12/2026) moins 588 766 auto-détenues (30/06/2026).
        // Stocks décotés de 20 % (durée de stockage en forte hausse). Autres actifs courants : impôts 80, divers 476, dérivés 6,
        // actifs destinés à la vente 6, arrondi −1. Immeubles : coût brut des terrains (436) et bâtiments (2 467), hors biens
        // loués (20 et 553). Provisions : 310 + 216 (retraites) + 125. Dettes : passif 20 757 moins ces provisions.
        vann: {
          nom: "Pernod Ricard (RI)", devise: "EUR", cours: 68.08, nbActions: 257.814571, chiffreAffaires: 9404,
          tresorerie: 1993, creances: 1372, stocks: 8470, autresActifsCourants: 567,
          immeublesPrixAchat: 2330, incorporels: 11542, goodwill: 6458, impotsDifferesActifs: 1523,
          totalBilan: 37297, capitauxPropres: 15500, minoritaires: 1040, provisions: 651, dettesTotales: 20106,
          decoteStocks: 0.20, decoteCreances: 0,
        },
        rapp: ficheRapp("Pernod Ricard (RI)", "EUR", TSR_FR, PERNOD),
        // Frais : publicité et promotion (1 409) + structure (1 663). Intérêts : dette (474) + loyers (20). Dette à long terme :
        // obligations, loyers et autres dettes financières à plus d'un an. R&D : montant non publié. Résultat net part du groupe.
        qualite: {
          nom: "Pernod Ricard (RI)", resultatNetDebut: 1455, annees: 7, chiffreAffaires: 9404, resultatBrut: 5495, resultatNet: 1203,
          frais: 1409 + 1663, resultatExploitation: 2162, interets: 474 + 20, detteLT: 11613 + 356 + 115, totalDettes: 20757,
          capitauxPropres: 16540, capex4ans: 702 + 773 + 667 + 391, resultatNet4ans: 2262 + 1476 + 1626 + 1203,
        },
      },
    },
    {
      id: "mbh-michelmersh-brick", societe: "Michelmersh Brick", code: "MBH", place: "AIM Londres", devise: "GBP", date: "2026-12-19",
      page: "analyses/mbh-michelmersh-brick.html",
      resume: "Hors méthode : VANN négative, cours de 0,62 £ à 2,9 fois la VANE. Objectif VANT 0,76 £ ; le cours touche presque le début de la zone de vente (0,63 £), et la VANT tombe à 0,57 £ sans la réévaluation des terrains. RAPP : 3 alertes sur 4.",
      fiches: {
        // Bilan consolidé au 30 juin 2026 (résultats semestriels du 01/09/2026), millions de livres. Stocks décotés de 20 %
        // (durée de stockage de 163 jours en 2025, très au-dessus de la moyenne). Immeubles : terrains et bâtiments au bilan
        // fin 2025 (48,760, valeur réévaluée par les administrateurs) diminués de la réserve de réévaluation (16,919) ;
        // le coût d'origine n'est pas publié. Incorporels 20,548, dont écart d'acquisition 10,176.
        vann: {
          nom: "Michelmersh Brick (MBH)", devise: "GBP", cours: 0.62, nbActions: 91.760886, chiffreAffaires: 68.895,
          tresorerie: 1.037, creances: 15.544, stocks: 20.621, autresActifsCourants: 0.230,
          immeublesPrixAchat: 31.841, incorporels: 10.372, goodwill: 10.176, impotsDifferesActifs: 0,
          totalBilan: 129.144, capitauxPropres: 89.842, minoritaires: 0, provisions: 0, dettesTotales: 39.302,
          decoteStocks: 0.20, decoteCreances: 0,
        },
        rapp: ficheRapp("Michelmersh Brick (MBH)", "GBP", TSR_UK, MICHELMERSH),
      },
    },
    {
      id: "fnm-ferronordic", societe: "Ferronordic", code: "FNM", place: "Nasdaq Stockholm", devise: "SEK", date: "2026-12-03",
      page: "analyses/fnm-ferronordic.html",
      resume: "Hors méthode : VANN négative (−90 SEK), solvabilité de 32,8 % sous le minimum de 40 %, cours de 124 SEK au-dessus de la VANT (78 SEK). Pour un détenteur, la règle de vente est déjà déclenchée.",
      fiches: {
        // Bilan consolidé au 30 septembre 2026 (rapport du 11/11/2026), millions de couronnes. Immeubles : valeur nette
        // de l'immobilier (426), le coût d'origine n'étant pas publié. Incorporels : 232 (écarts d'acquisition compris).
        vann: {
          nom: "Ferronordic (FNM)", devise: "SEK", cours: 124, nbActions: 14.532434, chiffreAffaires: 4566,
          tresorerie: 110, creances: 565, stocks: 1187, autresActifsCourants: 8,
          immeublesPrixAchat: 426, incorporels: 232, goodwill: 0, impotsDifferesActifs: 139,
          totalBilan: 4690, capitauxPropres: 1504, minoritaires: 0, provisions: 0, dettesTotales: 3186,
          decoteStocks: 0, decoteCreances: 0,
        },
        rapp: ficheRapp("Ferronordic (FNM)", "SEK", TSR_SE, FERRONORDIC),
      },
    },
    {
      id: "004700-chokwang-leather", societe: "Chokwang Leather", code: "004700", place: "KOSPI", devise: "KRW", date: "2026-12-02",
      page: "analyses/004700-chokwang-leather.html",
      resume: "Ni Net-Net ni Net-Estate au sens strict (la valeur est dans un portefeuille d'actions cotées : Berkshire Hathaway, Apple) ; cours de 63 500 ₩ = 39 % de la VANT, objectif VANT 163 033 ₩, vente à partir d'environ 135 861 ₩.",
      fiches: {
        // Bilan individuel au 30 septembre 2026 (rapport trimestriel DART du 16/11/2026), millions de wons.
        // Immeubles : terrains (12 326,5), bâtiments (10 759,1) et constructions (6 471,6) bruts + immeubles de placement nets (79 558,0).
        // Hors actif courant : 479 552,3 de titres évalués à la juste valeur (dont 478 712,3 cotés).
        vann: {
          nom: "Chokwang Leather (004700)", devise: "KRW", cours: 63500, nbActions: 3.552923, chiffreAffaires: 97880.1,
          tresorerie: 51520.3, creances: 11696.9, stocks: 21330.8, autresActifsCourants: 726.0,
          immeublesPrixAchat: 109115.2, incorporels: 1.2, goodwill: 0, impotsDifferesActifs: 0,
          totalBilan: 661879.7, capitauxPropres: 579244.8, minoritaires: 0, provisions: 0, dettesTotales: 82634.9,
          decoteStocks: 0, decoteCreances: 0,
        },
        rapp: ficheRapp("Chokwang Leather (004700)", "KRW", TSR_KR, CHOKWANG),
      },
    },
    {
      id: "005710-daewon-sanup", societe: "Daewon Sanup", code: "005710", place: "KOSDAQ", devise: "KRW", date: "2026-11-18",
      page: "analyses/005710-daewon-sanup.html",
      resume: "Net-Net : cours de 10 570 ₩ = 49,5 % de la VANN (seuil 70 %), trésorerie supérieure à 2 fois la capitalisation, objectif VANT 29 997 ₩.",
      fiches: {
        // Bilan consolidé au 30 septembre 2026 (rapport trimestriel DART du 13/11/2026), millions de wons.
        // Immeubles : terrains (24 754,1), bâtiments (65 781,3) et constructions (2 659,5) bruts au 31/12/2025 + immeubles de placement nets (6 054,4).
        vann: {
          nom: "Daewon Sanup (005710)", devise: "KRW", cours: 10570, nbActions: 20.0376, chiffreAffaires: 1058925.9,
          tresorerie: 441259.8, creances: 134192.7, stocks: 13729.8, autresActifsCourants: 8923.5,
          immeublesPrixAchat: 99249.3, incorporels: 939.3, goodwill: 0, impotsDifferesActifs: 16757.1,
          totalBilan: 789238.7, capitauxPropres: 618769.4, minoritaires: 0, provisions: 0, dettesTotales: 170469.3,
          decoteStocks: 0, decoteCreances: 0,
        },
        rapp: ficheRapp("Daewon Sanup (005710)", "KRW", TSR_KR, DAEWON),
      },
    },
    {
      id: "002170-syts", societe: "SYTS (ex-Samyang Tongsang)", code: "002170", place: "KOSPI", devise: "KRW", date: "2026-11-18",
      page: "analyses/002170-syts.html",
      resume: "Net-Net : cours de 48 750 ₩ = 41,1 % de la VANN (seuil 70 %), trésorerie nette supérieure à la capitalisation, objectif VANT 178 609 ₩.",
      fiches: {
        // Bilan consolidé au 30 septembre 2026 (rapport trimestriel DART), millions de wons.
        // Immeubles : terrains (24 410,7), bâtiments (17 672,8), agencements (4 779,9) et constructions (9 445,5) bruts au 31/12/2025 + immeubles de placement nets (21 223,9).
        vann: {
          nom: "SYTS (002170)", devise: "KRW", cours: 48750, nbActions: 2.55072, chiffreAffaires: 174685.1,
          tresorerie: 229428.7, creances: 34525.2, stocks: 58463.6, autresActifsCourants: 5096.0,
          immeublesPrixAchat: 77532.8, incorporels: 816.5, goodwill: 0, impotsDifferesActifs: 0,
          totalBilan: 481021.8, capitauxPropres: 456397.7, minoritaires: 0, provisions: 0, dettesTotales: 24624.1,
          decoteStocks: 0, decoteCreances: 0,
        },
        rapp: ficheRapp("SYTS (002170)", "KRW", TSR_KR, SYTS),
      },
    },
    {
      id: "004890-dongil-industries", societe: "Dongil Industries", code: "004890", place: "KOSPI", devise: "KRW", date: "2026-11-18",
      page: "analyses/004890-dongil-industries.html",
      resume: "Net-Net très profond : cours de 33 650 ₩ = 27,5 % de la VANN (stocks décotés de 20 %), mais direction à surveiller (deux alertes RAPP).",
      fiches: {
        // Bilan consolidé au 30 septembre 2026 (rapport trimestriel DART), millions de wons.
        // Immeubles : terrains (35 328,9) et bâtiments (48 153,9) bruts au 31/12/2025 + immeubles de placement nets (5 783,1).
        vann: {
          nom: "Dongil Industries (004890)", devise: "KRW", cours: 33650, nbActions: 2.141526, chiffreAffaires: 347922.4,
          tresorerie: 145767.0, creances: 84785.7, stocks: 107864.5, autresActifsCourants: 3121.4,
          immeublesPrixAchat: 89265.9, incorporels: 3379.5, goodwill: 0, impotsDifferesActifs: 7670.2,
          totalBilan: 481901.4, capitauxPropres: 424109.0, minoritaires: 0, provisions: 0, dettesTotales: 57792.4,
          decoteStocks: 0.20, decoteCreances: 0,
        },
        rapp: ficheRapp("Dongil Industries (004890)", "KRW", TSR_KR, DONGIL),
      },
    },
    {
      id: "4234-sun-a-kaken",
      societe: "Sun A. Kaken",
      code: "4234", place: "XTKS", devise: "JPY",
      date: "2026-11-17",
      page: "analyses/4234-sun-a-kaken.html",
      resume: "Net-Estate : cours de 1 170 ¥ = 60,6 % de la VANE (seuil 70 %), objectif VANT 2 419 ¥ (actualisé le 2 décembre 2026 : vente à partir d'environ 2 016 ¥).",
      fiches: {
        // Bilan consolidé au 30 septembre 2026 (rapport semestriel du 13 novembre 2026), millions de yens.
        // Immeubles : terrains (2 462,7) + bâtiments et constructions bruts au 31 mars 2026 (12 954,4).
        vann: {
          nom: "Sun A. Kaken (4234.T)", devise: "JPY", cours: 1170, nbActions: 9.659207, chiffreAffaires: 30358.1,
          tresorerie: 6100.3, creances: 12766.6, stocks: 5709.0, autresActifsCourants: 117.2,
          immeublesPrixAchat: 15417.1, incorporels: 267.5, goodwill: 356.2, impotsDifferesActifs: 0,
          totalBilan: 42358.3, capitauxPropres: 23988.2, minoritaires: 968.7, provisions: 0, dettesTotales: 17401.4,
          decoteStocks: 0, decoteCreances: 0,
        },
        rapp: rappSak,
      },
    },
    {
      id: "3954-showa-paxxs",
      societe: "Showa Paxxs",
      code: "3954", place: "XTKS", devise: "JPY",
      date: "2026-11-16",
      page: "analyses/3954-showa-paxxs.html",
      resume: "Net-Estate à la limite : cours de 2 992 ¥ = 69,7 % de la VANE (seuil 70 %), objectif VANT 6 440 ¥ (actualisé le 2 décembre 2026 : vente à partir d'environ 5 367 ¥).",
      fiches: {
        // Bilan consolidé au 30 septembre 2026 (rapport semestriel du 10 novembre 2026), millions de yens.
        vann: {
          nom: "Showa Paxxs (3954.T)", devise: "JPY", cours: 2992, nbActions: 4.389975, chiffreAffaires: 23563.9,
          tresorerie: 10292.8, creances: 7699.5, stocks: 3047.2, autresActifsCourants: 259.4,
          immeublesPrixAchat: 10860.9, incorporels: 135.8, goodwill: 0, impotsDifferesActifs: 73.6,
          totalBilan: 39021.8, capitauxPropres: 28481.0, minoritaires: 308.1, provisions: 0, dettesTotales: 10232.7,
          decoteStocks: 0.20, decoteCreances: 0,
        },
        rapp,
      },
    },
  ]);

  if (typeof module !== "undefined" && module.exports) module.exports = PUBLIEES;
  else racine.DecotesAnalysesPubliees = PUBLIEES;
})(typeof globalThis !== "undefined" ? globalThis : this);
