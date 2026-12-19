// ================================================
//   Bibliothèque de diplômes LABORO — grilles d'évaluation officielles
//   Bac Pro Métiers du Commerce et de la Vente
//
//   Recopiées MOT POUR MOT (fautes de frappe du document comprises) depuis les
//   grilles fournies par Pascal le 19/12/2026 :
//   - ANNEXE 3 — Grille E31 CCF (2022)
//   - ANNEXE 6 — Grille E32 CCF (2022)
//   À compléter : E33 (situations 1 et 2), E2 option A, E2 option B.
//
//   Chaque critère : compétence (code de bacpro-mcv, null pour « Communication »,
//   évaluée dans chaque grille), critère et indicateurs (page « Critères et
//   indicateurs d'évaluation »), descripteurs des degrés 1 Novice, 2 Débrouillé,
//   3 Averti, 4 Expert (page « Degré de maîtrise des compétences évaluées »,
//   dans l'ordre des lignes de la grille).
//
//   Usage prévu (à valider par Pascal) : correction IA par critère sur ces
//   descripteurs ; règle du degré affiché dans « Mes compétences ».
// ================================================
const GRILLES = {
  diplome: "bacpro-mcv",
  version: "2026-12-19",
  degres: ["Novice", "Débrouillé", "Averti", "Expert"],
  epreuves: [
    {
      id: "E31",
      source: "ANNEXE 3 — Grille d'évaluation, sous-épreuve Vente-conseil (E31), CCF, 2022",
      criteres: [
        { competence: "C1.1",
          critere: "Qualité, maîtrise et utilisation pertinente des informations relevées et sélectionnées sur le marché, l'entreprise et ses produits",
          indicateurs: "Fiabilité, récence, utilité des informations collectées, hiérarchisées",
          descripteurs: [
            "Ne collecte pas les informations issues du marché, de l'entreprise et de ses produits",
            "Collecte des informations partielles et/ou imprécises",
            "Collecte, hiérarchise et sélectionne correctement les informations",
            "Collecte, hiérarchise, sélectionne correctement les informations et les exploite de façon pertinente"
          ] },
        { competence: "C1.2",
          critere: "Qualité du questionnement, de l'écoute et de la reformulation des besoins du client",
          indicateurs: "Justesse et pertinence du questionnement et de la reformulation des besoins en faisant preuve d'écoute active",
          descripteurs: [
            "Ne questionne pas et n'est pas à l'écoute des besoins du client",
            "Réalise un questionnement imprecis et pratique une écoute superficielle",
            "Procède à un questionnement permettant de cerner les principaux besoins / attentes . Ecoute le client et reformule les principaux apports du questionnement.",
            "Réalise un questionnement de nature à identifier l'ensemble des besoins et attentes du client en appliquant les principes de l'écoute active (empathie, reformulation, assertivité)"
          ] },
        { competence: "C1.2",
          critere: "Proposition d'une offre de produits et/ou de services adaptée et cohérente",
          indicateurs: "Analyse pertinente des attentes et proposition d'une solution adéquate ou conforme aux attentes du client",
          descripteurs: [
            "Ne propose pas d'offre de produits et/ou services",
            "Propose une offre de produits et/ou de services peu adaptée qui répond partiellement aux attentes du client",
            "Propose une offre de produits et/ou de services qui répond aux principaux besoins et attentes du client",
            "Propose une offre de produits et/ou de services répondant aux principaux besoins et attentes du client et s'assure de son adhésion"
          ] },
        { competence: "C1.2",
          critere: "Mise en œuvre d'une argumentation convaincante et efficace",
          indicateurs: "Maîtrise et adaptation de l'argumentaire aux attentes du client",
          descripteurs: [
            "Ne réalise pas d'argumentation",
            "Réalise une argumentation peu cohérente",
            "Réalise une argumentation adaptée",
            "Réalise une argumentation adaptée dont l'efficacité est renforcée par une communication verbale et non-verbale convaincantes."
          ] },
        { competence: "C1.3",
          critere: "Mise en place des modalités de règlement et de livraison conformes aux engagements pris vis-à-vis du client, aux intérêts de l'entreprise ainsi qu'à la législation et à la règlementation en vigueur",
          indicateurs: "Pertinence des modes de règlement et de livraison dans le respect de la stratégie commerciale et en adéquation avec la législation et la réglementation",
          descripteurs: [
            "Ne met pas en place des modalités de règlement, ni de livraison",
            "Met approximativement en place des modalités de règlement et de livraison",
            "Met correctement en place des modalités de règlement et de livraison",
            "Met correctement en place des modalités de règlement et de livraison et se montre capable d'orienter le client vers le choix qui concilie au mieux ses intérêts et ceux de l'entreprise"
          ] },
        { competence: null, rubrique: "Communication",
          critere: "Adaptation de la communication verbale et non verbale au contexte de la vente.",
          indicateurs: "Adéquation des réponses et du paralangage au contexte de la vente",
          descripteurs: [
            "S'exprime avec difficulté en n'adaptant pas sa communication non verbale",
            "S'exprime avec des approximations concernant la clarté de ses propos et sa communication non verbale",
            "S'exprime clairement et met en œuvre une communication non verbale adaptée",
            "S'exprime clairement et met en oeuvre un vocabulaire et une communication non verbale professionnels et adaptés au contexte de la vente"
          ] }
      ]
    },
    {
      id: "E32",
      source: "ANNEXE 6 — Grille d'évaluation, sous-épreuve de suivi des ventes (E32), CCF, 2022",
      criteres: [
        { competence: "C2.1",
          critere: "Efficacité du suivi de la commande",
          indicateurs: "Suivi de l'évolution de la commande et éventuellement du règlement, conformité des informations sur les délais et les modalités de mise à disposition",
          descripteurs: [
            "N'assure aucun suivi de la commande",
            "Réalise de façon partielle le suivi de la commande",
            "Traite correctement le suivi de la commande",
            "Traite correctement le suivi de la commande et informe le client des délais et des modalités de mise à disposition"
          ] },
        { competence: "C2.2",
          critere: "Qualité de la mise en œuvre du ou des services associés",
          indicateurs: "Sélection adaptée des prestataires, respect des procédures , suivi de l'exécution du ou des services associés, efficacité des relances éventuelles",
          descripteurs: [
            "Ne met pas en œuvre le ou les services associés",
            "Met en œuvre avec des omissions ou des erreurs le ou les services associés",
            "Met en œuvre correctement le ou les services associés",
            "Met en œuvre correctement le ou les services associés et en assure le suivi"
          ] },
        { competence: "C2.3",
          critere: "Pertinence du questionnement pour identifier le(s) problème(s) rencontrés par le client",
          indicateurs: "Clarté dans le questionnement et la reformulation",
          descripteurs: [
            "Ne questionne pas le client",
            "Questionne sommairement le client",
            "Questionne de façon pertinente le client pour identifier le ou les problèmes rencontrés",
            "Questionne de façon pertinente le client pour identifier le ou les problèmes rencontrés et reformule le ou les problèmes rencontrés par celui-ci"
          ] },
        { competence: "C2.3",
          critere: "Qualité de la solution proposée",
          indicateurs: "Pertinence de la solution proposée avec les procédures de l'entreprise et la règlementation et réactivité de la proposition",
          descripteurs: [
            "Ne propose pas de solution",
            "Propose une solution partiellement adaptée au(x) problème(s) du client",
            "Propose une solution adaptée au(x) problème(s) rencontré(s) par le client",
            "Propose une solution adaptée au(x) problème(s) rencontré(s) par le client et s'assure de son adhésion"
          ] },
        { competence: "C2.4",
          critere: "Qualité de l'information collectée, saisie et transmise sur la satisfaction client",
          indicateurs: "Fiabilité, récence et utilité de l'information collectée, exploitée et diffusée",
          descripteurs: [
            "Ne collecte pas d'informations sur la satisfaction client",
            "Recherche et saisit des informations incomplètes sur la satisfaction client",
            "Transmet une information exploitable sur la satisfaction client",
            "Transmet une information exploitable sur la satisfaction client et en fait une analyse"
          ] },
        { competence: "C2.4",
          critere: "Pertinence des propositions d'amélioration de la satisfaction client",
          indicateurs: "Pertinence et efficacité des actions d'amélioration",
          descripteurs: [
            "Ne préconise pas d'action d'amélioration de la satisfaction client",
            "Préconise des actions d'amélioration inadaptées aux attentes du client",
            "Préconise des actions d'amélioration adaptées aux attentes du client",
            "Préconise des actions d'amélioration adaptées aux attentes du client et au contexte de l'entreprise"
          ] },
        { competence: null, rubrique: "Communication",
          critere: "Adaptation de la communication verbale et non verbale au contexte du suivi des ventes",
          indicateurs: "Adéquation pertinente des réponses et du paralangage au contexte du suivi des ventes",
          descripteurs: [
            "S'exprime avec difficulté et n'adopte pas une communication non verbale adaptée",
            "S'exprime avec des approximations concernant la clarté de ses propos et sa communication non verbale",
            "S'exprime clairement et met en œuvre une communication non verbale adaptée",
            "S'exprime clairement, met en oeuvre un vocabulaire et une communication non verbale professionnels et adaptés au contexte de la vente"
          ] }
      ]
    }
  ]
};
if (typeof module !== "undefined") module.exports = GRILLES;
