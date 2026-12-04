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
   6. Dans chaque module, rangez les fonctionnalités dans l'une des
      deux listes (chacune est optionnelle) :
        - `fonctionnelles` : ce que l'utilisateur métier voit ou fait
          (écran, parcours, règle de gestion, document, notification,
          rapport ou indicateur métier).
        - `techniques` : comment le système est construit, sécurisé et
          exploité (architecture, hébergement, sécurité, performance,
          dépendances, maintenance, corrections invisibles pour le métier).
      Règle de décision : « Un utilisateur métier remarquerait-il ce
      changement dans son travail ? » Oui → fonctionnelles, non → techniques.
      On juge l'effet, pas la manière dont c'est réalisé.

   MODÈLE :
   {
     version: "1.00.05",
     date: "2026-10-01",          // format AAAA-MM-JJ, ou "" si inconnue
     criticality: "Mineure",
     description: "Courte description de la release.",
     modules: [
       {
         name: "Voyage",
         fonctionnelles: [
           "Nouvelle fonctionnalité visible par l'utilisateur 1",
           "Nouvelle fonctionnalité visible par l'utilisateur 2"
         ],
         techniques: [
           "Évolution technique invisible pour l'utilisateur"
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
        fonctionnelles: [
          "Authentification de l'usager sur le guichet",
          "Génération automatique du numéro de dossier dans chaque module",
          "Signature par QR-Code de tous les documents validés",
          "Suivi des étapes de traitement de chaque dossier",
          "Interruption / reprise du dossier",
          "Rollback sur un dossier (en cas d'erreur par exemple)",
          "Changement des droits d'accès (en cas de départ d'un employé)",
          "Mise en place de la charte graphique et du fond de page pour les documents PDF"
        ],
        techniques: [
          "Création de la liste des données partagées entre plusieurs modules, en fonction des choix (blocs communs)"
        ]
      },
      {
        name: "Commande",
        fonctionnelles: [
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
        fonctionnelles: [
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
        fonctionnelles: [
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
        fonctionnelles: [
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
        fonctionnelles: [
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
        fonctionnelles: [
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
        fonctionnelles: [
          "Création d'une autorisation de sortie",
          "Checklist du matériel à la sortie du véhicule",
          "Impression du bon de sortie au format PDF",
          "Notification automatique lors des entrées/sorties du véhicule"
        ]
      },
      {
        name: "Administration",
        fonctionnelles: [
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
        fonctionnelles: [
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
        fonctionnelles: [
          "État automatique des dossiers par module — jour, semaine, mois, trimestre, an : commandes, voyages, opérations de caisse, incidents de suivi, entrées/sorties, factures, rapports financiers des voyages",
          "Rapports par gestionnaire de flotte (GF1 à GF6), par jour/semaine/mois/trimestre : voyages, opérations de caisse, incidents de suivi, entrées/sorties, factures",
          "Suivi stratégique du nombre de voyages terminés par semaine et par mois",
          "Restauration des dossiers à la demande",
          "Réattribution d'un dossier à un autre propriétaire",
          "Diffusion périodique : commandes validées par jour, commandes en mode « chargement avec retour au parc », voyages en cours de suivi, résumé hebdomadaire des voyages clôturés, chiffre d'affaires et chiffres clés de la semaine/du mois, résumé des commandes par client, itinéraires"
        ],
        techniques: [
          "Rapport « Server info » de la veille, envoyé à l'admin, aux product owners et aux managers",
          "Suppression des dossiers non soumis du mois précédent, envoyée à l'admin",
          "Archivage des dossiers terminés du mois précédent, envoyé à l'archiviste"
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
  },
  {
    version: "1.00.07",
    date: "",
    criticality: "Mineure",
    description: "Simplification de la saisie (formulaire unique, moins de clics avant validation) et améliorations des modules Commande, Voyage et Caisse.",
    modules: [
      {
        name: "Transversal",
        fonctionnelles: [
          "Les pages sont réduites en un seul formulaire pour diminuer le nombre de clics avant validation"
        ]
      },
      {
        name: "Commande",
        fonctionnelles: [
          "La date de chargement n'est plus conditionnée par la date du jour"
        ]
      },
      {
        name: "Voyage",
        fonctionnelles: [
          "La date de chargement n'est plus conditionnée par la date du jour",
          "Pour un voyage issu d'une commande à voyages multiples, tous les nombres et montants sont par défaut ceux de la commande divisés par le nombre de voyages",
          "Le contrôle du nombre de voyages est désormais appliqué aux voyages dupliqués",
          "Enregistrement des charges provisoires dans un voyage et récupération de ces charges dans un autre voyage"
        ]
      },
      {
        name: "Caisse",
        fonctionnelles: [
          "Correction de la demande de correction par le responsable de service",
          "Affichage des observations des agents N+1 et N+2"
        ]
      }
    ]
  },
  {
    version: "2.00.00",
    date: "2026-10-27",
    criticality: "Majeure",
    description: "JTrucks Monitor passe sous Next.js et Vercel, devient plus sûr et plus rapide, et gagne un onglet « Alertes et Incidents ». Tableaux, détails de ligne et exports CSV/PDF sont entièrement repensés.",
    modules: [
      {
        name: "JTrucks Monitor",
        fonctionnelles: [
          // --- Alertes et Incidents ---
          "Nouveau : onglet « Alertes et Incidents » dans le menu Supervision (après Exploitation), avec une pastille dans le menu. Dix types d'anomalies sont calculés automatiquement à partir des données déjà chargées et recalculés à chaque chargement",
          "Nouveau : alertes voyages — voyage sans retour (avertissement à 48 h, critique à 96 h) ; voyage terminé non facturé (avertissement à 7 jours, critique à 30 jours)",
          "Nouveau : alertes facturation — facture non payée (avertissement à 30 jours, critique à 60 jours) ; facture refusée (critique, toujours)",
          "Nouveau : alertes caisse, commandes et guérite — caisse validée non exécutée (avertissement à 2 jours, critique à 5 jours) ; caisse rejetée, commande rejetée ou à corriger et sortie refusée à la guérite (avertissement, toujours)",
          "Nouveau : alerte de disponibilité des véhicules ou des chauffeurs (parc de 5 ou plus) — avertissement à 30 % ou moins, critique à 15 % ou moins",
          "Nouveau : compteurs Critiques, Avertissements et Total ; filtres par gravité, type et recherche ; tableau paginé (25, 50 ou 100 lignes) ; bouton « Ouvrir » vers l'élément concerné, déjà filtré ; exports CSV et PDF de toutes les alertes du filtre affiché",
          "Changement : les alertes voyages, factures et ressources reflètent l'état actuel ; celles des commandes, de la caisse et de la guérite dépendent de la période sélectionnée",

          // --- Tableaux et détail d'une ligne ---
          "Nouveau : colonnes prioritaires affichées d'abord (8 sur grand écran, 7 sur ordinateur, 6 sur tablette, 4 sur téléphone) ; le bouton « Colonnes » affiche ou masque les autres, le choix est mémorisé par tableau ; les colonnes masquées restent prises en compte par la recherche, le tri et les exports",
          "Nouveau : sur téléphone (sous 768 px), chaque ligne de tableau devient une carte avec la référence en titre",
          "Nouveau : densité confortable ou compacte, première colonne figée, texte long coupé par « … » et lisible au survol, 25, 50 ou 100 lignes par page — valable pour les applications, Exploitation, Statistiques et Alertes",
          "Nouveau : panneau de détail identique dans tous les tableaux, avec tous les champs de la ligne (ceux absents du tableau sont regroupés sous « Autres informations »)",
          "Nouveau : sous-tableaux dans le panneau de détail — Facturation (lignes de facture), Voyages à facturer (informations du voyage et charges à facturer), Guérite (matériel du mouvement), Caisse (motifs), Voyage (événements, puis actions de chaque événement en le dépliant)",
          "Nouveau : sections de sous-tableaux repliables avec leur nombre de lignes, repère devant les lignes qui ont un sous-tableau, cartes dans la feuille du bas sur téléphone ; sous-tableau construit à l'ouverture pour des listes plus rapides",
          "Nouveau : export d'une fiche — les boutons CSV et PDF du panneau exportent la ligne et tous ses détails, y compris pour une ligne sans sous-tableau",

          // --- Exports ---
          "Nouveau : exports CSV et PDF à cases à cocher dans la même fenêtre, colonnes affichées cochées par défaut, raccourcis « Tout cocher », « Colonnes affichées » et « Aucune » ; CSV sans limite de champs, PDF de 3 à 8 champs ; l'ordre de sélection devient l'ordre des colonnes du fichier",
          "Nouveau : l'export reprend la vue affichée (recherche, filtres, tri et toutes les pages) ou uniquement la « Page affichée » ; le nom du fichier contient la période (ex. commandes_hier_2026-10-27.csv) ; nombres bruts dans le CSV pour être additionnés dans Excel",

          // --- Autres nouveautés ---
          "Nouveau : statut de mise à jour dans la barre latérale — « Chargement… », « Actualisation… », « Mis à jour à 14:32 », « Données partielles » ou « Échec »",
          "Nouveau : liens partageables — l'onglet et la période figurent dans l'adresse (ex. #tab=statistiques&p=Hier, #tab=alertes) ; le bouton « précédent » du navigateur fonctionne ; la période et le menu replié sont mémorisés",
          "Nouveau : notifications discrètes à la place des neuf fenêtres bloquantes du navigateur",
          "Nouveau : page 404 claire pour toute adresse inconnue (vraie erreur HTTP 404, mode sombre pris en compte) avec un bouton « Retour au tableau de bord » ou « Retour à la connexion »",

          // --- Améliorations ---
          "Amélioration : fiabilité — en cas d'échec partiel, la section en panne est nommée dans un bandeau avec « Réessayer » et le statut passe à « Données partielles » ; en cas d'échec total, une vraie erreur s'affiche avec notification et « Réessayer »",
          "Amélioration : délai maximal de 30 secondes par requête avec message clair ; messages de connexion distincts (identifiants incorrects, trop de tentatives, service indisponible) ; session expirée = retour à la connexion avec un message, sans boucle de redirection",
          "Amélioration : premier chargement avec blocs animés (skeleton) à la place des cartes, graphiques et tableaux ; rechargements avec anciennes données grisées et barre de progression ; boutons d'export PDF désactivés avec indicateur pendant la génération",
          "Amélioration : période visible sur mobile — le bouton de période affiche son nom et ses dates courtes (ex. « Cette semaine » puis « 26 oct. – 1 nov. ») et tient dès 320 px de large, en clair comme en sombre",
          "Amélioration : accessibilité — lien « Aller au contenu », indicateur de focus au clavier, page courante signalée dans le menu, touche Échap pour fermer les panneaux, annonces pour les lecteurs d'écran, respect du réglage « réduire les animations » et du mode sombre",

          // --- Corrections ---
          "Correction : quand toutes les vues de données échouaient, l'écran affichait des zéros avec la mention « à jour » ; c'est maintenant une erreur explicite. Une section de données en panne n'est plus ignorée sans avertissement",
          "Correction : les compteurs (ex. « 1300 résultats ») et les colonnes de volume et de quantité de Carburation s'affichent avec séparateur de milliers ; les axes et infobulles des graphiques sont toujours en français, quelle que soit la langue du navigateur",
          "Correction : le panneau de détail d'une ligne n'est plus blanc en mode sombre (titre presque invisible)",
          "Correction : « Ce trimestre » affichait une fin de trimestre fausse (« Du 01/10/2026 au 31/01/2027 » en novembre) ; il se termine maintenant à la fin du trimestre",

          // --- Suppressions et changements d'interface ---
          "Suppression : onglet « À propos », fil d'ariane de la barre du haut, badges « Temps réel » (tableau de bord et Exploitation), et marquage « vue / non vue » des alertes (case, bouton, compteur « Déjà vues » et mémorisation locale)",
          "Suppression : sélecteur d'application « Toutes » de la barre latérale (remplacé par le menu « Applications ») et bloc nom d'utilisateur en bas de la barre latérale (le nom reste dans le menu en haut à droite, avec la déconnexion)",
          "Changement : le bloc date de la période passe dans la barre supérieure, à côté du sélecteur de période ; les 10 boutons « Actualiser » sont remplacés par une icône ⟳ à côté du statut de mise à jour ; « Système opérationnel » et « Données en direct » sont remplacés par « Mis à jour à HH:MM » ; « Activité récente » passe en pleine largeur",
          "Changement : le rafraîchissement automatique toutes les 5 minutes est supprimé — les données se rechargent au changement de période et avec l'icône ⟳",
          "Suppression : carte « Localisation de la flotte » et bibliothèque Leaflet (aucune position GPS n'était disponible) ; le bloc QHSE du tableau de bord devient l'onglet « Alertes et Incidents »",
          "Changement : l'ancien dépliement des sous-tableaux sous la ligne est remplacé par le panneau de détail commun, pour un comportement identique partout"
        ],
        techniques: [
          // --- Performance ---
          "Nouveau : cache par période — revenir sur une période chargée depuis moins de 5 minutes ne fait aucune requête",
          "Amélioration : performance — scripts regroupés et minifiés (environ 470 Ko avant, 290 Ko aujourd'hui), bibliothèque PDF téléchargée uniquement au premier export PDF, bibliothèques servies par le site lui-même (plus de dépendance à jsDelivr ni à unpkg), délai de frappe de 200 ms sur les recherches de tableaux",

          // --- Sécurité ---
          "Sécurité : connexion traitée côté serveur — le navigateur envoie un simple formulaire au site et c'est le serveur qui contacte FormSolution ; le mot de passe n'est plus encodé ni transmis directement à FormSolution depuis le navigateur",
          "Sécurité : cookies de session invisibles du JavaScript (HttpOnly), limités au même site (SameSite=Lax) et chiffrés en transit (Secure) ; la déconnexion efface réellement les cookies côté serveur",
          "Sécurité : limitation des tentatives de connexion — 8 échecs en 10 minutes par adresse IP, puis blocage temporaire avec un message clair",
          "Sécurité : accès au tableau de bord protégé — sans cookie de connexion, le serveur redirige vers la connexion avant d'envoyer la page",
          "Sécurité : relais des données en liste blanche — seules les lectures nécessaires au tableau de bord passent par le site, tout le reste est refusé",
          "Sécurité : la connexion et la déconnexion vérifient l'origine de la requête (protection contre les requêtes frauduleuses)",
          "Sécurité : en-têtes de sécurité — politique de contenu (CSP), HSTS, interdiction d'intégrer le site dans un autre (X-Frame-Options) et autres protections standard",
          "Sécurité : bibliothèque PDF jsPDF 2.5.2 (une faille critique et deux élevées) remplacée par la version 4.2.1 ; 0 faille connue",

          // --- Corrections ---
          "Correction : le tableau de bord n'apparaît plus brièvement avant la redirection vers la connexion",
          "Correction : le nom de l'application web (manifest) était vide ; il vaut maintenant « JTrucks Monitor »",

          // --- Suppressions ---
          "Suppression : page d'accueil commerciale (/landing-page), page de contact (/contact) avec son formulaire d'envoi, et anciennes adresses en .html (/index.html, /login.html…), qui répondent maintenant par la page 404 ; seules / (tableau de bord) et /login existent"
        ]
      }
    ]
  }
  // 👉 Ajoutez vos futures versions ici, à la suite, en suivant le MODÈLE en haut du fichier.
];
