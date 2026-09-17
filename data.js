/* =====================================================================
   FICHIER DE DONNÉES — c'est le seul fichier à modifier pour publier
   une nouvelle note de version. Aucune connaissance en JS n'est requise
   au-delà de respecter la structure ci-dessous.
   ---------------------------------------------------------------------
   COMMENT AJOUTER UNE NOUVELLE VERSION
   1. Copiez le bloc "MODÈLE" ci-dessous.
   2. Collez-le à LA FIN du tableau `releases` (la plus récente doit
      être en dernier — l'affichage se charge de l'inverser).
   3. `criticality` accepte uniquement "Majeure" ou "Mineure".
   4. `modules` est optionnel : laissez `[]` si le détail des
      fonctionnalités n'est pas encore documenté pour cette version.
   5. Chaque `name` de module doit correspondre à une clé de
      MODULE_STYLES plus bas (pour hériter de sa couleur et son sigle).
      Pour un nouveau module, ajoutez d'abord une entrée dans
      MODULE_STYLES.

   MODÈLE :
   {
     version: "1.00.05",
     date: "2026-10-01",          // format AAAA-MM-JJ, ou "" si inconnue
     criticality: "Mineure",
     description: "Courte description de la release.",
     modules: [
       {
         name: "Voyage",
         features: [
           "Nouvelle fonctionnalité 1",
           "Nouvelle fonctionnalité 2"
         ]
       }
     ]
   }
   ===================================================================== */

const MODULE_STYLES = {
  "Transversal":                    { code:"TR", bg:"#EEF2FF", fg:"#4F46E5" },
  "Commande":                       { code:"CM", bg:"#F3E8FF", fg:"#9333EA" },
  "Voyage":                         { code:"VY", bg:"#FFF7ED", fg:"#EA580C" },
  "Suivi du voyage":                { code:"SV", bg:"#FDF2F8", fg:"#DB2777" },
  "Carburation":                    { code:"CB", bg:"#FEF2F2", fg:"#DC2626" },
  "Caisse":                         { code:"CA", bg:"#ECFDF5", fg:"#059669" },
  "Facturation":                    { code:"FA", bg:"#EFF6FF", fg:"#2563EB" },
  "Guérite":                        { code:"GU", bg:"#F0F9FF", fg:"#0284C7" },
  "Administration":                 { code:"AD", bg:"#F1F5F9", fg:"#334155" },
  "JTrucks Monitor":                { code:"MO", bg:"#EEF2FF", fg:"#4338CA" },
  "Rapports & tâches automatiques": { code:"RA", bg:"#FFFBEB", fg:"#B45309" }
};

const releases = [
  {
    version: "1.00.00",
    date: "",
    criticality: "Majeure",
    description: "Mise en place du périmètre fonctionnel complet de JTrucks : commande, voyage, carburation, suivi de voyage, caisse, facturation, guérite, administration, rapportage automatique et JTrucks Monitor.",
    modules: [
      {
        name: "Transversal",
        features: [
          "Authentification de l'usager sur le guichet",
          "Génération automatique du numéro de dossier dans chaque module",
          "Création de la liste des données partagées entre plusieurs modules, en fonction des choix (blocs communs)",
          "Signature par QR-Code de tous les documents validés",
          "Suivi des étapes de traitement de chaque dossier",
          "Interruption / reprise du dossier",
          "Rollback sur un dossier (en cas d'erreur par exemple)",
          "Changement des droits d'accès (en cas de départ d'un employé)",
          "Mise en place de la charte graphique et du fond de page pour les documents PDF"
        ]
      },
      {
        name: "Commande",
        features: [
          "Commande pour un client enregistré dans la base de données",
          "Commande pour un client divers (non-enregistré dans la base de données)",
          "Commande pour un voyage simple (une course)",
          "Commande pour une multi-course (plusieurs voyages)",
          "Commande pour un client prépayé incluant une option de paiement d'avance",
          "Commande pour un client prépayé incluant une option de paiement de solde",
          "Commande pour un client prépayé incluant une option de paiement globale",
          "Commande pour un client post-payé",
          "Choix des marchandises pré-enregistrées en base de données",
          "Choix des destinations pré-enregistrées en base de données",
          "Intelligence du formulaire de commande sur base du type de marchandise",
          "Affichage de la page récapitulative de la commande",
          "Affichage du résumé de la commande chez le validateur",
          "Auto-validation des pages visitées par le commercial (lors du traitement par la direction)",
          "Validation de la commande par la direction",
          "Affectation de la commande au gestionnaire de flotte (dashboard) par le responsable logistique",
          "Création automatique du 1er voyage dès l'affectation de la commande",
          "En cas de voyage prépayé globale, création automatique de la demande d'ordre de versement dans le module Caisse",
          "En cas de voyage prépayé avec paiement d'avance, création automatique de la demande d'ordre de versement dans le module Caisse, suivi de l'enregistrement du solde à payer dans la base de données de la caisse",
          "Notification du client à l'enregistrement de la commande",
          "Notification du client en cas de rejet / annulation de la commande",
          "Notification du commercial en cas de demande de correction par le validateur",
          "Notification du client à la validation de la commande",
          "Aperçu PDF des données de la commande"
        ]
      },
      {
        name: "Voyage",
        features: [
          "Le gestionnaire de flotte peut remplir un formulaire de demande de voyage (chargement et livraison)",
          "Le gestionnaire de flotte peut faire un chargement suivi du retour au parc",
          "Le gestionnaire de flotte peut créer plusieurs voyages avec le même numéro de commande (voyages multiples)",
          "La date de départ est supérieure ou égale à la date du jour",
          "La date de chargement est supérieure ou égale à la date de départ",
          "La date de livraison est supérieure ou égale à la date de chargement",
          "La date de retour est supérieure ou égale à la date de livraison",
          "Tous les lieux ne se récupèrent que depuis la base de données",
          "Le chauffeur est sélectionné depuis la base de données en fonction de son matricule",
          "L'assistant du chauffeur est sélectionné depuis la base de données en fonction de son matricule",
          "Le camion est sélectionné depuis la base de données en fonction de son immatriculation",
          "La remorque, si besoin, est sélectionnée depuis la base de données en fonction de son immatriculation",
          "En cas de chargement pour livraison directe, la constitution de la documentation du voyage se fait dans la continuité du remplissage du formulaire de voyage",
          "Création automatique de la demande d'ordre de paiement dans le module caisse, visible dans le dashboard du gestionnaire et du DEX ; la poursuite du traitement est conditionnée par l'enregistrement du numéro d'ordre de paiement validé",
          "Le gestionnaire de flotte complète la check-list administrative",
          "L'équipe QHSE briefe le chauffeur et son assistant",
          "Le pompiste exécute le ravitaillement des réservoirs selon le volume ordonné par le responsable logistique et validé par le directeur d'exploitation",
          "Le pompiste saisit les index avant et après de la pompe, ainsi que les volumes pompés",
          "Le gestionnaire de flotte signe le bon de carburant"
        ]
      },
      {
        name: "Carburation",
        features: [
          "Demande de carburation",
          "Traitement de la demande de carburation",
          "Correction de la demande de carburation",
          "Rejet de la demande de carburation",
          "Validation de la demande de carburation",
          "Exécution de la demande de carburation",
          "Impression de la fiche de consommation",
          "Impression du bon carburant"
        ]
      },
      {
        name: "Suivi du voyage",
        features: [
          "Extension d'un voyage (livraison, chargement)",
          "Livraison (événements de gestion de la livraison)",
          "Négociations (policières, pont bascule)",
          "Incident (casse/avaries, pertes, manquants au déchargement, vol de marchandise, avaries dues aux conditions environnementales, problème de santé du conducteur, panne mécanique ou défaillance technique, problème de documentation, vol de carburant)",
          "Accident (dommages corporels et matériels)",
          "Manutention (chargement / déchargement)",
          "Course intermédiaire (déclenchement d'un nouveau voyage)",
          "Carburation (sur l'itinéraire du camion)",
          "Réaffectation",
          "Complément des frais de route (repas, hébergement, etc.)"
        ]
      },
      {
        name: "Caisse",
        features: [
          "En cas de voyage prépayé avec avance déjà perçue, le paiement du solde est initié sur base du numéro de commande",
          "Versement pour une commande",
          "Versement pour autre service",
          "Paiement des frais (mission, feuille de route)",
          "Traitement des différentes demandes",
          "Validation des différentes demandes",
          "Exécution des opérations de caisse",
          "Affichage du résumé de la demande à chaque étape du traitement",
          "Impression de l'ordre de paiement",
          "Impression de l'ordre de versement",
          "Impression de la pièce de caisse",
          "Notification de la comptabilité pour chaque demande",
          "Notification du demandeur lors du traitement",
          "Notification de la direction lors du traitement",
          "Notification de la comptabilité, du demandeur et du caissier de la décision du traitement",
          "Notification de tous les acteurs à l'exécution",
          "Contrôle et blocage des demandes doubles",
          "Exécution exclusive de la première demande en cas de doublons"
        ]
      },
      {
        name: "Facturation",
        features: [
          "Création de facture proforma",
          "Création de facture acompte",
          "Création de facture solde",
          "Création de facture globale",
          "Création de facture avoir",
          "Récupération automatique des données de facturation (client, commande, paiement)",
          "Calcul automatisé des taxes",
          "Adaptation dynamique des colonnes de facturation",
          "Écriture automatique du montant en lettres",
          "Sélection automatique des coordonnées bancaires",
          "Affichage du récapitulatif de la facture",
          "Aperçu PDF de la facture",
          "Notification automatique du client après signature électronique de la facture",
          "Notification automatique de la direction lors de la soumission de la facture",
          "Notification automatique du comptable lors de la validation",
          "Notification automatique du comptable en cas de demande de correction",
          "Génération automatique de la facture PDF"
        ]
      },
      {
        name: "Guérite",
        features: [
          "Création d'une autorisation de sortie",
          "Checklist du matériel à la sortie du véhicule",
          "Impression du bon de sortie au format PDF",
          "Notification automatique lors des entrées/sorties du véhicule"
        ]
      },
      {
        name: "Administration",
        features: [
          "Administration des véhicules (ajout / modification)",
          "Administration des clients",
          "Administration des employés",
          "Administration des lieux",
          "Administration des gestionnaires de flotte",
          "Administration des marchandises",
          "Administration des comptes bancaires"
        ]
      },
      {
        name: "JTrucks Monitor",
        features: [
          "Affichage des indicateurs clés par période (aujourd'hui, hier, 7 derniers jours, 30 derniers jours, trimestre, année, etc.)",
          "Indicateurs clés du module commande (managers, superviseur des commerciaux)",
          "Indicateurs clés du module voyage (managers, superviseurs logistique, gestionnaires de flottes)",
          "Indicateurs clés du module caisse (managers, superviseurs comptabilité, caissier)",
          "Indicateurs clés du module carburation (managers, superviseurs de la pompe, pompistes)",
          "Indicateurs clés du module guérite (managers, superviseurs logistique, gestionnaires de flottes, agents de sécurité)",
          "Indicateurs clés du module facturation (managers, superviseurs comptabilité et logistique, chargé de facturation)",
          "Indicateurs clés du module administration (managers, superviseurs RH, administrateur système)",
          "Statistiques diverses sur les meilleurs clients, chauffeurs, véhicules, etc.",
          "Extraction des données au format CSV ou PDF pour exploitation hors plateforme"
        ]
      },
      {
        name: "Rapports & tâches automatiques",
        features: [
          "État automatique des dossiers par module — jour, semaine, mois, trimestre, an : commandes, voyages, opérations de caisse, incidents de suivi, entrées/sorties, factures, rapports financiers des voyages",
          "Rapports par gestionnaire de flotte (GF1 à GF6), par jour/semaine/mois/trimestre : voyages, opérations de caisse, incidents de suivi, entrées/sorties, factures",
          "Suivi stratégique du nombre de voyages terminés par semaine et par mois",
          "Rapport « Server info » de la veille, envoyé à l'admin, aux product owners et aux managers",
          "Suppression des dossiers non soumis du mois précédent, envoyée à l'admin",
          "Archivage des dossiers terminés du mois précédent, envoyé à l'archiviste",
          "Restauration des dossiers à la demande",
          "Réattribution d'un dossier à un autre propriétaire",
          "Diffusion périodique : commandes validées par jour, commandes en mode « chargement avec retour au parc », voyages en cours de suivi, résumé hebdomadaire des voyages clôturés, chiffre d'affaires et chiffres clés de la semaine/du mois, résumé des commandes par client, itinéraires"
        ]
      }
    ]
  },
  {
    version: "1.00.01",
    date: "",
    criticality: "Mineure",
    description: "Correction des remontées.",
    modules: []
  },
  {
    version: "1.00.02",
    date: "",
    criticality: "Mineure",
    description: "Correction des remontées.",
    modules: []
  },
  {
    version: "1.00.03",
    date: "",
    criticality: "Mineure",
    description: "Correction des remontées.",
    modules: []
  },
  {
    version: "1.00.04",
    date: "2026-09-01",
    criticality: "Mineure",
    description: "Amélioration des fonctionnalités.",
    modules: []
  }
  // 👉 Ajoutez vos futures versions ici, à la suite, en suivant le MODÈLE en haut du fichier.
];
