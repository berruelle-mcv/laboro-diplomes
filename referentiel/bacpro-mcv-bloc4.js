// Référentiel du Bac Pro MCV, bloc 4, compétence par compétence (compétences détaillées, comportements,
// résultats attendus, savoirs associés et limites de savoirs, critères d'évaluation du groupe), recopié MOT POUR MOT
// des captures du référentiel en ligne du CERPEG fournies par Pascal (19/12/2026). Passages masqués sur les premières captures : complétés par Pascal (18h04-18h05), plus aucun manque.
// « descripteurs_laboro » : version de travail ; la version validée est dans grilles/bacpro-mcv.js (E2).
const REFERENTIEL_BLOC4 = {
  "C4A.1": {
    intitule: "Assurer les opérations préalables à la vente",
    competences_detaillees: [
      "Établir les commandes des produits auprès de la centrale d'achats et/ou des fournisseurs indépendants sélectionnés avec la hiérarchie, en tenant compte des contraintes",
      "Préparer les commandes des clients issues de l'omnicanal",
      "Veiller à la gestion rigoureuse des stocks et au réapprovisionnement en tenant compte des règles de sécurité et d'hygiène",
      "Réceptionner, contrôler et stocker les marchandises (quantitatif et qualitatif)",
      "Respecter les règles de valorisation des déchets et réduire le gaspillage",
      "Effectuer les relances et préparer les retours fournisseurs",
      "Établir le prix en fonction de variables commerciales données",
      "Étiqueter les produits et les sécuriser",
      "Enrichir et exploiter le système d'information commercial",
      "Comparer les résultats aux objectifs fixés et proposer des actions correctrices",
      "Participer aux opérations d'inventaire",
      "Identifier les invendus",
      "Lutter contre la démarque",
      "Gérer les retours et les échanges des clients"
    ],
    comportements: ["Être dynamique", "Avoir le sens des responsabilités", "Être disponible", "Faire preuve d'un esprit d'équipe et d'adaptabilité", "Être organisé, méthodique et rigoureux", "Être vigilant", "Appliquer les règles d'économies d'efforts"],
    resultats_attendus: [
      "Le processus d'achat et d'approvisionnement est maitrisé dans le respect des coûts et des délais impartis",
      "Les outils numériques utilisés sont pertinents et adaptés",
      "Les stocks sont optimisés",
      "La marchandise sensible est sécurisée",
      "Les dates limites de vente et de péremption des produits sont respectées",
      "L'état des stocks est correctement renseigné et analysé",
      "Les déchets sont valorisés et le gaspillage est réduit",
      "Les logiciels de gestion commerciale sont mis à jour",
      "L'étiquetage est conforme à la réglementation en vigueur",
      "Les axes d'amélioration proposés sont réalisables",
      "Les causes et les conséquences de la démarque sont clairement identifiées et les solutions proposées sont adaptées"
    ],
    savoirs: [
      { savoir: "Les caractéristiques des unités commerciales physiques et virtuelles", limites: ["L'unité commerciale physique et/ou virtuelle", "La complémentarité des unités physiques et virtuelles"] },
      { savoir: "La gestion des approvisionnements", limites: ["Les circuits et les techniques d'approvisionnement", "Les principes de la gestion des stocks", "Les critères de sélection d'un fournisseur et les modalités de référencement d'un produit", "Les outils numériques liés aux achats et aux approvisionnements"] },
      { savoir: "L'e-traitement des commandes dans le cadre de l'omnicanal", limites: ["Les enjeux et les étapes du processus de commande dans le cadre de l'omnicanal"] },
      { savoir: "La règlementation en matière d'hygiène et de sécurité", limites: ["Les règles d'hygiène et sécurité des locaux et des matériels", "L'hygiène et la sécurité du personnel (les tenues de travail spécifiques, les équipements de protection individuelle, les gestes et postures)", "La sécurité des clients", "Les sanctions encourues en cas de non-respect"] },
      { savoir: "La réception et la livraison des marchandises", limites: ["Les règles d'organisation de la réception (planning, procédures de contrôle)", "Les documents relatifs à la livraison", "Les procédures à réaliser en cas de livraison non conforme", "Les éléments juridiques entraînant la responsabilité des intervenants", "Les règles d'hygiène et sécurité qui concourent à la qualité en matière de livraison/réception"] },
      { savoir: "Le stockage des marchandises", limites: ["Les règles de stockage des marchandises"] },
      { savoir: "Le traitement des déchets", limites: ["La gestion des déchets dans le cadre du développement durable"] },
      { savoir: "Le cadencier", limites: ["Les différentes formes de cadencier (manuel, informatisé)", "L'intérêt dans la gestion des stocks", "La détermination des cadences"] },
      { savoir: "Le système d'information commercial", limites: ["Le SIC et son exploitation dans le cadre des opérations préalables à la vente", "Les différents acteurs participant au système d'information commercial : clients, produits, marchés, partenaires, personnels"] },
      { savoir: "L'étiquetage et la sécurisation des marchandises", limites: ["Les modalités et les formes d'étiquetage", "La sécurisation des marchandises", "La règlementation en matière d'étiquetage"] },
      { savoir: "Les informations et la réglementation sur les produits", limites: ["Les règles d'hygiène et de sécurité liées aux produits en termes de traçabilité, de conservation, d'utilisation et de protection des produits"] },
      { savoir: "La fixation du prix de vente", limites: ["Les éléments du prix de vente (coût d'achat, marge commerciale, réductions commerciales - rabais, remise, ristourne - et financières - escompte-, coefficient multiplicateur, TVA)", "Les trois facteurs de fixation du prix de vente : les coûts, la demande et la concurrence", "Les contraintes en matière de fixation de prix (législation, compétitivité, rentabilité)"] },
      { savoir: "Les inventaires", limites: ["Les objectifs de l'inventaire", "Les différents inventaires (permanent, intermittent, annuel, tournant)", "Les étapes et les procédures d'inventaire"] },
      { savoir: "Les différentes démarques", limites: ["La démarque connue et la démarque inconnue", "La surmarque", "La valorisation de la démarque et ses conséquences"] },
      { savoir: "Les indicateurs de gestion et d'exploitation", limites: ["L'intérêt du tableau de bord", "Les principaux indicateurs du tableau de bord (chiffre d'affaires, quantités vendues, marges, panier moyen)", "Les indicateurs d'exploitation (résultat d'exploitation, charges fixes, charges variables, seuil de rentabilité)", "Les outils numériques liés à la gestion et à l'exploitation"] },
      { savoir: "Les contraintes légales de la vente à distance", limites: ["Les mentions obligatoires sur les sites marchands", "Les règles en matière de sécurité des fichiers, de confidentialité et d'utilisation des données clients (cf. CNIL)"] }
    ]
  },
  "C4A.2": {
    intitule: "Rendre l'unité commerciale attractive et fonctionnelle",
    competences_detaillees: [
      "S'assurer de la disponibilité et de la qualité des produits",
      "Implanter les produits selon une logique commerciale et/ou d'entreprise",
      "Vérifier l'étiquetage, le balisage et la mise en valeur des produits",
      "S'assurer de la bonne tenue et de la propreté du rayon",
      "Accueillir, informer et orienter le client dans l'unité commerciale et à l'extérieur",
      "Mettre en place la signalétique",
      "Participer à l'agencement de la surface de vente",
      "Aménager la vitrine et/ou le rayon",
      "Mettre en scène l'offre et en optimiser la visibilité",
      "Veiller au respect des règles d'hygiène et de sécurité.",
      "Valoriser l'offre sur les sites marchands et les réseaux sociaux"
    ],
    comportements: ["Faire preuve d'autonomie et d'esprit d'initiative", "Être capable de s'adapter au contexte de travail", "Faire preuve de disponibilité", "Être créatif", "Être rigoureux et réactif", "Donner une image valorisante et attractive de l'entreprise"],
    resultats_attendus: [
      "Les enjeux de la mise en valeur des produits et des services associés sont précisés",
      "L'agencement de l'unité commerciale est pertinent et différencié selon les types d'unités commerciales",
      "L'attractivité des produits, des rayons et de l'unité commerciale est analysée et des actions de remédiation sont mises en place le cas échéant",
      "Les logiciels spécifiques sont maîtrisés",
      "La politique de communication est en adéquation avec l'offre produit et la clientèle",
      "L'information est conforme à la politique de l'enseigne, visible et attractive",
      "Les règles d'hygiène et sécurité sont scrupuleusement respectées"
    ],
    savoirs: [
      { savoir: "L'agencement de l'unité commerciale", limites: ["Le plan de l'unité commerciale physique et/ou l'architecture du site marchand", "La circulation des clients", "Les principes de base / les particularités à respecter en matière d'aménagement de l'unité commerciale"] },
      { savoir: "Les éléments de communication intérieure mettant en valeur l'offre", limites: ["Le mobilier, la vitrine,", "Les éléments constitutifs et la règlementation,", "L'information sur le lieu de vente (classique, tactile, dynamique)", "La publicité sur le lieu de vente"] },
      { savoir: "Les facteurs d'ambiance", limites: ["Les différents facteurs d'ambiance extérieurs et intérieurs du point de vente physique ainsi que les facteurs sensoriels (éléments tactiles, sonores, visuels, gustatifs, olfactifs)"] },
      { savoir: "Le marchandisage de gestion et les logiciels spécifiques", limites: ["La gestion des linéaires dans les unités commerciales physiques (capacité de stockage, linéaire au sol/développé, frontale, niveau de présentation et type d'implantation)", "Les principes de gestion de l'espace et de recherche de rentabilité au travers de logiciels de marchandisage et d'optimisation de l'offre", "Les outils numériques liés au marchandisage"] },
      { savoir: "L'offre sur les sites marchands et les réseaux sociaux", limites: ["L'atmosphère d'un site marchand", "Les facteurs d'ambiance (couleur, musique, polices de caractères, illustrations, images)", "Les facteurs de stylique : navigabilité, ergonomie, lisibilité du site, accessibilité de l'offre", "Les facteurs sociaux (forums de discussion, foire aux questions [FAQ], agents virtuels)"] }
    ]
  },
  "C4A.3": {
    intitule: "Développer la clientèle",
    competences_detaillees: [
      "Proposer des actions commerciales génératrices de trafic dans l'unité commerciale",
      "Sélectionner les gammes de produits à mettre en avant en lien avec la stratégie de l'unité commerciale",
      "Participer à la planification et à l'organisation des actions de promotion des marchandises",
      "Démarcher une nouvelle clientèle",
      "Communiquer sur l'événement",
      "Recourir aux sites marchands et aux réseaux sociaux",
      "Inciter à l'achat par une action commerciale, le cas échéant interactive",
      "Générer des contacts positifs/utiles",
      "Participer à l'évaluation et à l'analyse des performances des actions commerciales"
    ],
    comportements: ["Faire preuve d'initiative", "Être force de proposition", "Être créatif", "Faire preuve d'organisation et d'anticipation", "Être à l'écoute et faire preuve d'empathie"],
    resultats_attendus: [
      "Les propositions d'actions commerciales sont argumentées et cohérentes avec les objectifs à atteindre",
      "Les recommandations de l'enseigne sont respectées",
      "Les supports utilisés respectent les contraintes et la règlementation et sont attractifs pour les clients actuels et potentiels",
      "Les performances commerciales et financières des actions de conquête de nouveaux clients sont contrôlées et évaluées en analysant des tableaux de bord",
      "Les solutions/axes d'amélioration sont justifiées."
    ],
    savoirs: [
      { savoir: "Les études en matière de comportement du consommateur, de satisfaction client et de concurrence", limites: ["Les données qualitatives et quantitatives relatives aux clients (besoins, motivations, attitudes, personnalité, variables sociologiques et démographiques)", "Les études de satisfaction client", "Les études de concurrence"] },
      { savoir: "Les bases de données commerciales, les fichiers clients", limites: ["Les logiciels de traitement d'enquêtes, et de gestion de la relation client", "L'exploitation des bases de données dans le contexte donné (développement de la clientèle)"] },
      { savoir: "La segmentation de la clientèle", limites: ["Les méthodes de segmentation de la clientèle (principes, intérêt, critères) dans le contexte de l'unité commerciale"] },
      { savoir: "Les méthodes et outils de prospection", limites: ["Les méthodes et supports de prospection, les cibles à partir d'une base de données existante, dans le cadre des objectifs fixés par l'unité commerciale (réponse aux besoins d'information ou actions de communication)"] },
      { savoir: "Les logiciels spécifiques", limites: ["Les fonctionnalités des logiciels dans le cadre du développement de la clientèle (ou /pour l'élaboration des supports de communication)"] },
      { savoir: "La communication commerciale (numérique, digitale, omnicanale), ses outils et ses supports", limites: ["Les différentes stratégies de communication", "Les recours à l'outil informatique dans le cadre de la communication numérique, digitale, omnicanale", "Les spécificités de l'identité graphique de l'unité commerciale (charte graphique)", "Les moyens de communication commerciale : publicité, mercatique directe, promotion des ventes, relations publiques, parrainage, mécénat"] },
      { savoir: "Les réseaux sociaux", limites: ["L'utilité/les enjeux de ce mode de communication dans le cadre du développement de la clientèle", "Les notions de « e-réputation » et « e-communauté »", "Les risques liés à l'utilisation des données personnelles (ou à l'exploitation de l'identité personnelle) et les contraintes légales"] },
      { savoir: "La promotion des ventes", limites: ["Les principales techniques, objectifs et mise en œuvre dans un contexte de développement de clientèle"] },
      { savoir: "Les plans d'actions commerciales et les budgets publi-promotionnels", limites: ["Les enjeux des évènements et opérations commerciales pour une unité commerciale", "Les contraintes financières, commerciales et règlementaires", "La communication liée à un événement commercial"] },
      { savoir: "L'information sur le marché", limites: ["Les principales sources d'information disponibles au sein de l'unité commerciale ou accessibles en externe qui contribuent au développement de la clientèle", "Les relevés de prix"] },
      { savoir: "Les tableaux de bord", limites: ["Les objectifs", "Les principaux indicateurs"] }
    ]
  },
  // Critères d'évaluation du groupe (bloc 4A entier, mot pour mot). « competence » = rattachement PROPOSÉ par Claude, à valider par Pascal.
  "criteres_G4A": [
    { critere: "Respect des délais de passation des commandes au meilleur rapport coût/prestation", competence: "C4A.1" },
    { critere: "Réduction des ruptures, des surstocks et de la démarque", competence: "C4A.1" },
    { critere: "Propositions argumentées de nouveaux fournisseurs", competence: "C4A.1" },
    { critere: "Pertinence de l'utilisation des outils d'aide à la décision", competence: "C4A.1" },
    { critere: "Respect des recommandations du siège en matière d'aménagement de l'espace de vente", competence: "C4A.2" },
    { critere: "Adaptation de l'aménagement en fonction des attentes des clients et/ou du contexte", competence: "C4A.2" },
    { critere: "Mise en place de facteurs d'ambiance appropriés", competence: "C4A.2" },
    { critere: "Information sur le lieu de vente ou sur le site marchand conforme aux recommandations, visible, compréhensible et utile pour le client", competence: "C4A.2" },
    { critere: "Respect des règles d'hygiène, de sécurité et d'économies d'efforts", competence: "C4A.2" },
    { critere: "Contribution aux actions commerciales engagées par l'entreprise afin de générer du trafic client", competence: "C4A.3" },
    { critere: "Cohérence des initiatives locales avec les objectifs, les produits, les cibles, les attentes du client et dans le respect des contraintes légales", competence: "C4A.3" },
    { critere: "Cohérence des choix des moyens d'information et de communication, avec les objectifs commerciaux et financiers", competence: "C4A.3" },
    { critere: "Qualité des comptes rendus effectués", competence: "C4A.3" },
    { critere: "Pertinence de l'analyse des résultats/performances", competence: "C4A.3" }
  ],
  "C4B.1": {
    "intitule": "Rechercher et analyser les informations à des fins d'exploitation",
    "competences_detaillees": [
      "Identifier, au sein du SIC (système d'information commercial), les informations internes utiles à l'opération de prospection, les extraire et les analyser",
      "Collecter, traiter et analyser les informations externes",
      "Mettre à jour le système d'information commercial"
    ],
    "comportements": [
      "Faire preuve de curiosité et de rigueur"
    ],
    "resultats_attendus": [
      "Le choix des sources est pertinent",
      "Les informations extraites sont sélectionnées, traitées et analysées de façon pertinente",
      "Les informations manquantes sont repérées dans un souci d'exhaustivité",
      "Le fonctionnement du SIC est maitrisé, sa mise à jour est effective",
      "Les conclusions sont synthétisées et permettent une exploitation rationnelle"
    ],
    "savoirs": [
      {
        "savoir": "L'information interne et externe à l'entreprise et ses sources",
        "limites": [
          "Le recensement des principales sources d'informations disponibles au sein de l'organisation ou accessibles en externe",
          "La collecte, l'analyse et le classement des informations disponibles à des fins d'exploitation"
        ]
      },
      {
        "savoir": "Les études en matière de comportement du consommateur, de satisfaction clients et de concurrence",
        "limites": [
          "Les données qualitatives et quantitatives relatives aux clients (besoins, motivations, attitudes, personnalité, variables sociologiques et démographiques)",
          "Les études de satisfaction et de concurrence",
          "Les logiciels de traitement d'enquêtes, et de gestion de la relation client"
        ]
      },
      {
        "savoir": "Le SIC et ses aspects juridiques",
        "limites": [
          "Le SIC dans le cadre d'une opération de prospection",
          "Les contraintes juridiques liées à l'exploitation des données"
        ]
      },
      {
        "savoir": "Les outils de recherche d'informations",
        "limites": [
          "Les principales fonctionnalités d'un moteur de recherche sur Internet (mots-clés, requêtes...)",
          "Les principaux réseaux numériques et les communautés sociales (ou médias sociaux) ainsi que leur utilisation dans le cadre d'une prospection"
        ]
      }
    ]
  },
  "C4B.2": {
    "intitule": "Participer à la conception d'une opération de prospection",
    "competences_detaillees": [
      "Définir la cible en cohérence avec la stratégie de l'organisation et des moyens alloués",
      "Fixer les objectifs quantitatifs et qualitatifs de l'opération en fonction des moyens alloués",
      "Déterminer la durée de l'opération en fonction des moyens alloués",
      "Déterminer la ou les techniques de prospection adaptées aux objectifs du projet et aux moyens alloués"
    ],
    "comportements": [
      "Avoir le sens du travail en équipe",
      "Être force de proposition"
    ],
    "resultats_attendus": [
      "La cible est identifiée selon des critères précis (secteur d'activité, taille, chiffre d'affaires...) et pertinents",
      "Les objectifs quantitatifs et qualitatifs sont définis de façon réaliste",
      "Les moyens humains, financiers et matériels nécessaires à la réalisation du projet sont pris en compte",
      "Les techniques retenues correspondent aux objectifs et sont adaptées à la cible",
      "Les contraintes budgétaires sont prises en compte"
    ],
    "savoirs": [
      {
        "savoir": "La segmentation des prospects / Le ciblage / Le positionnement",
        "limites": [
          "La mise en œuvre opérationnelle de la démarche mercatique dans le cadre d'une prospection : les notions de segmentation d'un portefeuille, les principaux critères de classification (comportementaux, sociodémographiques, de style de vie) et les principales méthodes d'analyse d'un portefeuille de l'entreprise ; le ciblage des prospects ; le positionnement de l'offre en fonction de la cible et en lien avec l'univers concurrentiel de référence ; l'adaptation du plan de marchéage en fonction du positionnement choisi"
        ]
      },
      {
        "savoir": "Les objectifs d'une opération de prospection",
        "limites": [
          "Le cadre stratégique d'une opération de prospection",
          "Les objectifs opérationnels, quantitatifs et qualitatifs d'une opération de prospection"
        ]
      },
      {
        "savoir": "Les techniques de prospection",
        "limites": [
          "Les différentes techniques de prospection",
          "La sélection des techniques de prospection en fonction des objectifs de l'opération et des contraintes"
        ]
      },
      {
        "savoir": "La force de vente",
        "limites": [
          "La force de vente au sein de l'entreprise : composition, organisation, statuts, modalités de rémunération",
          "Les différentes activités du vendeur",
          "Les contraintes liées à ces activités"
        ]
      },
      {
        "savoir": "La gestion du temps professionnel",
        "limites": [
          "L'organisation de l'emploi du temps"
        ]
      },
      {
        "savoir": "Les frais professionnels",
        "limites": [
          "Les frais professionnels et leur indemnisation",
          "Les différents supports d'enregistrement des frais"
        ]
      },
      {
        "savoir": "Le budget",
        "limites": [
          "Les composantes du budget d'une opération de prospection"
        ]
      }
    ]
  },
  "C4B.3": {
    "intitule": "Mettre en œuvre une opération de prospection",
    "competences_detaillees": [
      "Élaborer le plan de prospection et le plan de tournée",
      "Construire et/ou mettre à jour le fichier prospects",
      "Sélectionner et/ou concevoir des outils d'aide à la prospection et des supports de communication",
      "Établir le contact avec le prospect dans des situations de prospection physique et/ou à distance",
      "Identifier les besoins du prospect",
      "Argumenter",
      "Traiter les objections",
      "Conclure",
      "Prendre congé"
    ],
    "comportements": [
      "Faire preuve d'esprit d'initiative et d'autonomie",
      "Être organisé",
      "Respecter les règles déontologiques de la profession",
      "Établir un climat de confiance",
      "Être persévérant",
      "Donner une image valorisante et attractive de l'entreprise"
    ],
    "resultats_attendus": [
      "Les techniques d'organisation d'un plan de tournée sont maîtrisées",
      "Les outils d'aide à la prospection utilisés sont pertinents et efficaces",
      "Les supports élaborés ou sélectionnés sont en adéquation avec les objectifs et la politique de communication de l'entreprise",
      "Les actions sont planifiées selon un calendrier précis et complet",
      "Les techniques relationnelles sont maîtrisées et adaptées à la situation",
      "La relation physique ou à distance avec le prospect est personnalisée"
    ],
    "savoirs": [
      {
        "savoir": "L'offre de l'entreprise",
        "limites": [
          "Les produits et services au sein d'une gamme",
          "Le cycle de vie du produit et/ou du service",
          "Les caractéristiques commerciales et techniques des produits et des services",
          "L'offre produits-services",
          "Les avantages concurrentiels"
        ]
      },
      {
        "savoir": "Les outils d'aide à la prospection",
        "limites": [
          "Les différents outils d'aide à la prospection : plan de tournée, plan d'appel, argumentaire, fiche contact, applications numériques",
          "Principes d'élaboration et d'utilisation"
        ]
      },
      {
        "savoir": "Les supports de communication",
        "limites": [
          "Les différents supports de communication commerciale",
          "Les règles de conception et d'adaptation"
        ]
      },
      {
        "savoir": "Les techniques d'argumentation commerciale",
        "limites": [
          "Les techniques de questionnement, d'écoute active, de reformulation, de présentation et d'argumentation d'une offre, de réponse aux objections et de conclusion",
          "Les techniques d'adaptation de la communication"
        ]
      },
      {
        "savoir": "Le plan de découverte",
        "limites": [
          "Les principes de réalisation d'un plan de découverte et son utilisation dans un contexte de prospection"
        ]
      },
      {
        "savoir": "L'argumentaire",
        "limites": [
          "Les composantes de l'argumentaire et leur exploitation dans le cadre de la prospection"
        ]
      },
      {
        "savoir": "Le traitement des objections",
        "limites": [
          "L'élaboration d'un plan de réponse aux objections et son adaptation au contexte de prospection"
        ]
      },
      {
        "savoir": "La gestion du stress",
        "limites": [
          "La notion de stress et ses principales manifestations",
          "Les principales techniques de gestion du stress"
        ]
      }
    ]
  },
  "C4B.4": {
    "intitule": "Suivre et évaluer l'action de prospection",
    "competences_detaillees": [
      "Traiter et exploiter les contacts obtenus lors d'une opération de prospection",
      "Mettre à jour le fichier prospect et le système d'information mercatique",
      "Qualifier les contacts",
      "Définir les actions à mener auprès des contacts",
      "Mesurer et analyser les résultats de l'opération de prospection et les écarts par rapport aux objectifs",
      "Déterminer les causes des écarts",
      "Proposer les actions correctives",
      "Rendre compte de l'opération de prospection"
    ],
    "comportements": [
      "Être méthodique",
      "Être réactif dans le traitement des contacts",
      "Être objectif dans l'évaluation de son action"
    ],
    "resultats_attendus": [
      "Le fichier prospects est renseigné avec rigueur",
      "Les prospects sont qualifiés selon des critères qui en facilitent l'exploitation",
      "Les actions à mener auprès des contacts sont adaptées et hiérarchisées",
      "Les résultats de la prospection sont correctement analysés",
      "Les causes des écarts sont identifiées et explicitées",
      "Les actions correctives proposées sont adaptées",
      "Les comptes rendus réalisés sont clairs et objectifs"
    ],
    "savoirs": [
      {
        "savoir": "Les documents de suivi d'une visite",
        "limites": [
          "Les différents documents de suivi d'une visite, leur utilisation, leur mise à jour et leur exploitation"
        ]
      },
      {
        "savoir": "Les outils de suivi et de mesure d'une opération de prospection",
        "limites": [
          "Les différents outils de suivi et de mesure d'une opération de prospection, leur utilisation, leur mise à jour et leur exploitation",
          "La rentabilité d'une opération de prospection"
        ]
      },
      {
        "savoir": "Le tableau de bord",
        "limites": [
          "Les objectifs du tableau de bord, ses principes d'élaboration, de mise à jour et d'exploitation",
          "Les ratios d'efficacité commerciale"
        ]
      },
      {
        "savoir": "Le compte rendu",
        "limites": [
          "Les formes et la structure d'un compte rendu",
          "Les applications numériques spécifiques à la réalisation d'un compte rendu"
        ]
      }
    ]
  },
  "C4B.5": {
    "intitule": "Valoriser les produits et/ou les services",
    "competences_detaillees": [
      "Mettre en valeur l'offre dans un salon, show-room, un espace de vente éphémère, chez le client, sur les sites marchands et sur les réseaux sociaux"
    ],
    "comportements": [
      "Être créatif",
      "Faire preuve d'autonomie et d'esprit d'initiative",
      "Appliquer les règles d'économies d'efforts"
    ],
    "resultats_attendus": [
      "Les produits et ou/ les services de l'entreprise sont valorisés",
      "L'image de l'entreprise est respectée"
    ],
    "savoirs": [
      {
        "savoir": "Les événements et manifestations commerciales",
        "limites": [
          "Les différents types d'événements et de manifestations commerciales, de nature physique ou virtuelle ainsi que leurs objectifs dans un contexte de prospection"
        ]
      },
      {
        "savoir": "Les grands principes du marchandisage",
        "limites": [
          "L'agencement et l'aménagement, les facteurs d'ambiance, la signalétique"
        ]
      },
      {
        "savoir": "La structure et l'atmosphère d'un site marchand",
        "limites": [
          "Les fonctions d'un site marchand, sa charte graphique, son ergonomie, sa visibilité, sa sécurité"
        ]
      }
    ]
  },
  // Critères d'évaluation du groupe 4B (mot pour mot) ; rattachement PROPOSÉ par Claude.
  "criteres_G4B": [{"critere": "Pertinence de l'utilisation du système d'information commercial", "competence": "C4B.1"}, {"critere": "Cohérence du choix de la cible avec le contexte", "competence": "C4B.2"}, {"critere": "Adéquation de l'action de prospection avec les moyens humains, financiers et matériels disponibles", "competence": "C4B.2"}, {"critere": "Adaptation des techniques et des outils de prospection mis en œuvre", "competence": "C4B.3"}, {"critere": "Efficacité de la communication commerciale à distance et en face-à-face", "competence": "C4B.3"}, {"critere": "Qualité de la mise à jour et de l'exploitation des données obtenues lors des contacts", "competence": "C4B.4"}, {"critere": "Pertinence de l'analyse des résultats de l'opération", "competence": "C4B.4"}, {"critere": "Réalisme des actions correctives proposées", "competence": "C4B.4"}, {"critere": "Qualité du compte rendu professionnel", "competence": "C4B.4"}, {"critere": "Attractivité de la présentation de l'offre commerciale", "competence": "C4B.5"}],
  // Descripteurs Novice → Expert CONSTRUITS PAR LABORO (non officiels) sur le modèle des grilles E31-E33 — À VALIDER PAR PASCAL.
  "descripteurs_laboro": [{"competence": "C4A.1", "critere": "Respect des délais de passation des commandes au meilleur rapport coût/prestation", "descripteurs": ["Ne passe pas de commande", "Passe des commandes hors délais ou sans comparer les coûts", "Passe les commandes dans les délais en tenant compte des coûts et des contraintes", "Passe les commandes dans les délais au meilleur rapport coût/prestation et en assure le suivi (relances, retours fournisseurs)"]}, {"competence": "C4A.1", "critere": "Réduction des ruptures, des surstocks et de la démarque", "descripteurs": ["Ne suit pas l'état des stocks", "Renseigne l'état des stocks sans repérer les ruptures, les surstocks ou la démarque", "Renseigne l'état des stocks et repère les ruptures, les surstocks et la démarque", "Analyse l'état des stocks, identifie les causes et les conséquences de la démarque et propose des solutions adaptées"]}, {"competence": "C4A.1", "critere": "Propositions argumentées de nouveaux fournisseurs", "descripteurs": ["Ne propose pas de fournisseur", "Propose un fournisseur sans argumenter son choix", "Propose un fournisseur en argumentant à partir de critères de sélection", "Propose et compare plusieurs fournisseurs en argumentant à partir de critères de sélection pertinents"]}, {"competence": "C4A.1", "critere": "Pertinence de l'utilisation des outils d'aide à la décision", "descripteurs": ["N'utilise pas les outils d'aide à la décision", "Utilise les outils de façon approximative ou en commettant des erreurs", "Utilise correctement les outils d'aide à la décision (cadencier, tableau de bord, logiciel de gestion)", "Utilise correctement les outils d'aide à la décision et en tire des conclusions pour décider"]}, {"competence": "C4A.2", "critere": "Respect des recommandations du siège en matière d'aménagement de l'espace de vente", "descripteurs": ["Ne respecte pas les recommandations du siège", "Respecte partiellement les recommandations du siège", "Respecte les recommandations du siège", "Respecte les recommandations du siège et en explique les enjeux commerciaux"]}, {"competence": "C4A.2", "critere": "Adaptation de l'aménagement en fonction des attentes des clients et/ou du contexte", "descripteurs": ["N'adapte pas l'aménagement", "Adapte l'aménagement sans tenir compte des attentes des clients ou du contexte", "Adapte l'aménagement aux attentes des clients et/ou au contexte", "Adapte l'aménagement aux attentes des clients et au contexte, analyse son attractivité et met en place des actions de remédiation"]}, {"competence": "C4A.2", "critere": "Mise en place de facteurs d'ambiance appropriés", "descripteurs": ["Ne met pas en place de facteurs d'ambiance", "Met en place des facteurs d'ambiance peu adaptés à l'offre ou à la clientèle", "Met en place des facteurs d'ambiance adaptés à l'offre et à la clientèle", "Met en place des facteurs d'ambiance adaptés et cohérents, sur le lieu de vente comme sur le site marchand"]}, {"competence": "C4A.2", "critere": "Information sur le lieu de vente ou sur le site marchand conforme aux recommandations, visible, compréhensible et utile pour le client", "descripteurs": ["Ne met pas en place d'information", "Met en place une information incomplète, peu visible ou non conforme", "Met en place une information conforme, visible et compréhensible", "Met en place une information conforme, visible, compréhensible et utile, en adéquation avec l'offre et la clientèle"]}, {"competence": "C4A.2", "critere": "Respect des règles d'hygiène, de sécurité et d'économies d'efforts", "descripteurs": ["Ne respecte pas les règles d'hygiène, de sécurité et d'économies d'efforts", "Respecte partiellement les règles", "Respecte les règles d'hygiène, de sécurité et d'économies d'efforts", "Respecte scrupuleusement les règles et veille à leur respect dans l'unité commerciale"]}, {"competence": "C4A.3", "critere": "Contribution aux actions commerciales engagées par l'entreprise afin de générer du trafic client", "descripteurs": ["Ne propose pas d'action commerciale", "Propose une action peu argumentée ou peu cohérente avec les objectifs", "Propose une action argumentée et cohérente avec les objectifs", "Propose une action argumentée, cohérente avec les objectifs, et en organise la mise en œuvre"]}, {"competence": "C4A.3", "critere": "Cohérence des initiatives locales avec les objectifs, les produits, les cibles, les attentes du client et dans le respect des contraintes légales", "descripteurs": ["Ne tient compte ni des objectifs ni des cibles", "Tient compte partiellement des objectifs, des cibles ou des contraintes légales", "Propose des initiatives cohérentes avec les objectifs, les produits et les cibles, dans le respect des contraintes légales", "Propose des initiatives cohérentes et conformes, en respectant les recommandations de l'enseigne et en s'appuyant sur les attentes du client"]}, {"competence": "C4A.3", "critere": "Cohérence des choix des moyens d'information et de communication, avec les objectifs commerciaux et financiers", "descripteurs": ["Ne choisit pas de support de communication", "Choisit des supports peu adaptés ou non conformes à la règlementation", "Choisit des supports conformes à la règlementation et attractifs pour les clients", "Choisit des supports conformes et attractifs pour les clients actuels et potentiels, y compris sur les sites marchands et les réseaux sociaux, en tenant compte du budget"]}, {"competence": "C4A.3", "critere": "Qualité des comptes rendus effectués", "descripteurs": ["Ne rend pas compte", "Rend compte de façon incomplète ou imprécise", "Rend un compte rendu complet et clair", "Rend un compte rendu complet, clair et structuré, utile à la décision"]}, {"competence": "C4A.3", "critere": "Pertinence de l'analyse des résultats/performances", "descripteurs": ["N'analyse pas les résultats", "Relève des résultats sans les analyser", "Analyse les performances commerciales et financières à l'aide de tableaux de bord", "Analyse les performances à l'aide de tableaux de bord et propose des axes d'amélioration justifiés"]}, {"competence": "C4B.1", "critere": "Pertinence de l'utilisation du système d'information commercial", "descripteurs": ["N'utilise pas le SIC", "Extrait des informations du SIC sans les sélectionner ni les analyser", "Sélectionne, traite et analyse les informations utiles et met à jour le SIC", "Sélectionne, traite et analyse les informations, repère les informations manquantes et en tire des conclusions exploitables"]}, {"competence": "C4B.2", "critere": "Cohérence du choix de la cible avec le contexte", "descripteurs": ["Ne définit pas de cible", "Définit une cible imprécise ou peu cohérente avec le contexte", "Définit une cible selon des critères précis et cohérents avec le contexte", "Définit une cible selon des critères précis et pertinents, en cohérence avec la stratégie de l'organisation et les moyens alloués"]}, {"competence": "C4B.2", "critere": "Adéquation de l'action de prospection avec les moyens humains, financiers et matériels disponibles", "descripteurs": ["Ne tient pas compte des moyens disponibles", "Tient compte partiellement des moyens ou fixe des objectifs irréalistes", "Fixe des objectifs réalistes en tenant compte des moyens humains, financiers et matériels", "Fixe des objectifs quantitatifs et qualitatifs réalistes, tient compte de tous les moyens et des contraintes budgétaires"]}, {"competence": "C4B.3", "critere": "Adaptation des techniques et des outils de prospection mis en œuvre", "descripteurs": ["Ne mobilise ni technique ni outil de prospection", "Mobilise des techniques ou des outils peu adaptés à la cible ou aux objectifs", "Mobilise des techniques et des outils adaptés à la cible et aux objectifs (plan de tournée, fichier, argumentaire)", "Mobilise des techniques et des outils adaptés, les planifie selon un calendrier précis et complet et les ajuste au besoin"]}, {"competence": "C4B.3", "critere": "Efficacité de la communication commerciale à distance et en face-à-face", "descripteurs": ["N'établit pas le contact avec le prospect", "Établit le contact sans identifier les besoins ni argumenter de façon adaptée", "Établit le contact, identifie les besoins, argumente et traite les objections", "Établit une relation personnalisée et de confiance, identifie les besoins, argumente, traite les objections et conclut"]}, {"competence": "C4B.4", "critere": "Qualité de la mise à jour et de l'exploitation des données obtenues lors des contacts", "descripteurs": ["Ne met pas à jour le fichier prospects", "Met à jour le fichier prospects de façon incomplète", "Met à jour le fichier prospects avec rigueur et qualifie les contacts", "Met à jour le fichier avec rigueur, qualifie les contacts et définit des actions adaptées et hiérarchisées"]}, {"competence": "C4B.4", "critere": "Pertinence de l'analyse des résultats de l'opération", "descripteurs": ["N'analyse pas les résultats", "Mesure les résultats sans les comparer aux objectifs", "Mesure et analyse les résultats et les écarts par rapport aux objectifs", "Mesure et analyse les résultats et les écarts, en identifie et explicite les causes"]}, {"competence": "C4B.4", "critere": "Réalisme des actions correctives proposées", "descripteurs": ["Ne propose pas d'action corrective", "Propose des actions correctives peu réalistes ou sans lien avec les écarts", "Propose des actions correctives adaptées aux écarts constatés", "Propose des actions correctives adaptées, réalistes et justifiées par l'analyse des écarts"]}, {"competence": "C4B.4", "critere": "Qualité du compte rendu professionnel", "descripteurs": ["Ne rend pas compte", "Rend compte de façon incomplète ou imprécise", "Rend un compte rendu clair et objectif", "Rend un compte rendu clair, objectif et structuré, utile à la décision"]}, {"competence": "C4B.5", "critere": "Attractivité de la présentation de l'offre commerciale", "descripteurs": ["Ne met pas en valeur l'offre", "Met en valeur l'offre de façon peu attractive", "Met en valeur l'offre de façon attractive, dans le respect de l'image de l'entreprise", "Met en valeur l'offre de façon attractive et adaptée au lieu (salon, show-room, chez le client, site marchand, réseaux sociaux), dans le respect de l'image de l'entreprise"]}]
};
if (typeof module !== "undefined") module.exports = REFERENTIEL_BLOC4;
