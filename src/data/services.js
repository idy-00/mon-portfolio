// Une page par prestation réelle, sans duplication par ville ni tarifs inventés.
export const SERVICES = [
  {
    slug: 'creation-site-web', label: 'Création de sites web',
    title: 'Création de site web à Dakar et au Sénégal | IKDev',
    description: 'Site vitrine ou site professionnel sur mesure à Dakar : design, développement, mise en ligne et suivi. Idrissa Kane, développeur freelance au Sénégal.',
    heading: 'Création de site web à Dakar',
    intro: "Un site professionnel doit expliquer votre activité et faciliter la prise de contact. Je conçois des sites vitrines sur mesure pour les entrepreneurs, entreprises et associations au Sénégal, avec un accompagnement à distance en Afrique francophone et en France.",
    sections: [
      ['Un site adapté à votre activité', "Présentation de vos services, réalisations, informations pratiques et parcours de contact : les pages sont définies à partir des questions de vos futurs clients. L'interface s'adapte au téléphone, à la tablette et à l'ordinateur."],
      ['Du contenu à la mise en ligne', "Nous cadrons les pages, les textes et les visuels avant le développement. Je prends en charge l'intégration, les titres et descriptions des pages, le sitemap et la mise en ligne. Une refonte peut aussi conserver les adresses utiles de votre ancien site."],
      ['Un interlocuteur pour la suite', "Le devis distingue le développement, le domaine, l'hébergement et le suivi souhaité. Vous savez quelles modifications sont comprises et comment faire évoluer le site après sa livraison."],
    ],
    deliverables: ['Pages et navigation définies ensemble', 'Design responsive et contact par email ou WhatsApp', 'Titres, descriptions et sitemap', 'Mise en ligne et périmètre de maintenance défini'],
    projects: ['caane-jewelry', 'immoclair'],
    faq: [
      ['Combien coûte un site web au Sénégal ?', "Le prix dépend du nombre de pages, du contenu disponible et des fonctionnalités. Après un premier échange gratuit, je prépare un devis sur le périmètre retenu, avec les coûts récurrents identifiés."],
      ['Peut-on travailler ensemble depuis la France ?', "Oui. Je suis basé à Dakar et je peux accompagner votre projet à distance, avec des validations de maquettes et des points de suivi convenus ensemble."],
      ['Un site vitrine suffit-il pour vendre en ligne ?', "Un site vitrine présente votre activité. Si vous avez besoin de gérer un catalogue, un panier, des commandes et des paiements, une boutique e-commerce correspond mieux au besoin."],
    ],
  },
  {
    slug: 'application-mobile', label: 'Applications mobiles Flutter',
    title: 'Développeur application mobile au Sénégal — Flutter | IKDev',
    description: 'Développement d’applications mobiles Flutter au Sénégal : Android, iOS, API, notifications et GPS. Découvrez les projets d’Idrissa Kane et échangeons sur votre app.',
    heading: 'Développement d’applications mobiles au Sénégal',
    intro: "Vous voulez lancer une application de réservation, de livraison ou un service métier ? Développeur Flutter freelance basé à Dakar, je construis l'application mobile et le backend dont elle a besoin, du premier périmètre au déploiement.",
    sections: [
      ['Commencer par les parcours essentiels', "Avant de développer, nous définissons les utilisateurs, les écrans et les fonctionnalités indispensables à une première version. Cette étape permet de distinguer le MVP des évolutions qui pourront venir ensuite."],
      ['Flutter, API et services connectés', "Flutter permet de partager une base de code entre Android et iOS. Selon le projet, j'intègre l'authentification, les notifications Firebase, la géolocalisation, les paiements et une interface d'administration reliée à une API PHP ou Laravel."],
      ['Préparer la livraison et les évolutions', "Les essais portent sur les parcours réels : inscription, commande, réservation ou suivi. La publication dépend aussi de vos comptes développeur et de la validation des stores. Le suivi et les évolutions sont définis dans le devis."],
    ],
    deliverables: ['Parcours et périmètre du MVP', 'Application Flutter et API selon le besoin', 'Tests des fonctionnalités retenues', 'Accompagnement au déploiement et documentation'],
    projects: ['sunufoot', 'yankee', 'jeli'],
    faq: [
      ['Développez-vous pour Android et iPhone ?', "Oui, Flutter permet de développer pour Android et iOS avec une base de code partagée. Les besoins propres à chaque plateforme et les conditions de publication sont cadrés avant le démarrage."],
      ['Pouvez-vous reprendre une application Flutter existante ?', "Je peux étudier le code et les problèmes rencontrés avant de proposer une reprise. Un diagnostic préalable sert à distinguer les corrections possibles d'une refonte nécessaire."],
      ['Travaillez-vous avec des clients hors du Sénégal ?', "Oui, le cadrage, les démonstrations et les validations peuvent se faire à distance pour un projet en Afrique francophone ou en France."],
    ],
  },
  {
    slug: 'application-web-saas', label: 'Applications web et SaaS',
    title: 'Développement application web et SaaS — Dakar | IKDev',
    description: 'Applications web, logiciels de gestion et SaaS sur mesure avec Laravel et React. Développeur freelance à Dakar, disponible à distance en Afrique et en France.',
    heading: 'Applications web et SaaS sur mesure',
    intro: "Un tableur ne suffit plus pour suivre vos opérations ? Je développe des applications web avec Laravel et React pour centraliser les données, organiser les rôles et automatiser les tâches de votre activité. Basé à Dakar, je travaille aussi à distance.",
    sections: [
      ['Partir de votre fonctionnement', "Facturation, ventes à crédit, réservations ou suivi administratif : nous décrivons les opérations et les règles métier avant de choisir les écrans. L'objectif est un outil utilisable par les personnes qui réalisent ces tâches chaque jour."],
      ['Construire les règles et les accès', "Comptes utilisateurs, permissions, tableaux de bord, exports et API sont définis selon les usages. La sécurité repose notamment sur les contrôles côté serveur et les droits d'accès aux données, pas seulement sur l'interface."],
      ['Lancer une version qui peut évoluer', "Un premier périmètre permet de tester les parcours avant d'ajouter d'autres modules. Hébergement, sauvegardes, reprise de données et maintenance sont cadrés selon les contraintes de votre organisation."],
    ],
    deliverables: ['Cadrage des règles métier', 'Interface web et backend Laravel', 'Rôles et autorisations selon le périmètre', 'Tests, déploiement et suivi défini'],
    projects: ['finora360', 'paytrack', 'immoclair'],
    faq: [
      ['Quelle différence entre site web et application web ?', "Un site présente principalement du contenu. Une application web permet d'effectuer des opérations : gérer des clients, facturer, réserver ou suivre une activité avec des données et des comptes utilisateurs."],
      ['Pouvez-vous créer un MVP SaaS ?', "Oui. Nous sélectionnons les fonctions indispensables à une première version, les profils utilisateurs et les règles métier. Le devis précise ce qui est livré et ce qui reste pour les évolutions."],
      ['Laravel et React sont-ils obligatoires ?', "Ce sont les technologies que j'utilise pour ce type de développement. Le choix final dépend du besoin et de l'existant ; une solution plus simple peut être préférable pour un site de présentation."],
    ],
  },
  {
    slug: 'site-ecommerce', label: 'Boutiques e-commerce',
    title: 'Création site e-commerce au Sénégal — Dakar | IKDev',
    description: 'Création de boutique en ligne au Sénégal : catalogue, commandes, stock et paiement adapté au projet. Découvrez les réalisations e-commerce d’Idrissa Kane.',
    heading: 'Création de site e-commerce au Sénégal',
    intro: "Pour vendre en ligne, votre boutique doit relier les produits, les commandes et les moyens de paiement à votre organisation réelle. Je développe des sites e-commerce à Dakar pour les commerces et les marques qui souhaitent gérer ces parcours dans un même outil.",
    sections: [
      ['Présenter et retrouver vos produits', "Le catalogue est organisé selon vos catégories, variantes et informations produit. Les pages s'adaptent au mobile pour aider le visiteur à comprendre l'offre avant de commander."],
      ['Relier la commande à votre organisation', "Panier, commande WhatsApp ou paiement en ligne : le parcours est choisi selon votre activité. Les conditions de livraison, les zones desservies et les statuts de commande sont définis avec vous."],
      ['Gérer la boutique après le lancement', "Un back-office peut permettre de mettre à jour les produits, les prix et le stock. Les intégrations de paiement sont choisies selon votre pays, votre compte marchand et les possibilités du prestataire."],
    ],
    deliverables: ['Catalogue et fiches produits', 'Parcours de commande adapté au commerce', 'Paiement et suivi selon le périmètre', 'Administration du catalogue et des commandes'],
    projects: ['emirati-vape', 'caane-jewelry'],
    faq: [
      ['Peut-on accepter Wave et Orange Money ?', "Ces paiements peuvent être étudiés selon le pays, votre compte marchand et l'intégration disponible, directement ou par un prestataire. L'ouverture et la validation du compte restent soumises aux conditions de celui-ci."],
      ['Puis-je modifier mes produits moi-même ?', "Si un back-office est inclus au projet, vous pouvez gérer les informations prévues au devis : produits, prix, stock ou commandes. Nous définissons ces besoins avant le développement."],
      ['La livraison est-elle comprise ?', "Le développement peut intégrer vos règles de livraison et le suivi des commandes. Il ne comprend pas la prestation de transport, qui dépend de votre propre organisation ou de vos partenaires."],
    ],
  },
  {
    slug: 'paiement-mobile-money', label: 'Intégration Wave et Orange Money',
    title: 'Intégration Wave et Orange Money — Web et mobile | IKDev',
    description: 'Intégration des paiements Wave, Orange Money et PayDunya dans votre site ou application. Développeur PHP, Laravel et Flutter basé au Sénégal.',
    heading: 'Intégration de paiements mobile money',
    intro: "Vous voulez encaisser avec Wave ou Orange Money depuis votre site ou votre application ? J'intègre le parcours de paiement et la confirmation côté serveur dans des projets PHP, Laravel et Flutter, selon les API et les prestataires disponibles pour votre activité.",
    sections: [
      ['Choisir une intégration compatible', "Nous vérifions le pays, la monnaie, votre compte marchand et le parcours souhaité. Une API directe et un agrégateur ne proposent pas toujours les mêmes possibilités : le choix est fait avant le développement."],
      ['Vérifier le paiement côté serveur', "Un retour vers l'application ne suffit pas à valider une commande. L'intégration doit vérifier le statut auprès du prestataire et traiter les notifications serveur, les échecs et les confirmations reçues plusieurs fois."],
      ['Relier l’encaissement au service vendu', "La confirmation peut mettre à jour une commande, une réservation ou un échéancier. Nous testons les cas de succès, d'annulation et d'échec dans l'environnement disponible avant la mise en production."],
    ],
    deliverables: ['Choix de l’API ou du prestataire', 'Parcours web ou mobile', 'Vérification serveur et notifications de paiement', 'Tests et configuration de production'],
    projects: ['paytrack', 'sunufoot', 'emirati-vape'],
    faq: [
      ['Fournissez-vous le compte marchand ?', "Non. Vous restez titulaire du compte auprès de l'opérateur ou du prestataire. Je vous accompagne pour identifier les informations et accès nécessaires à l'intégration."],
      ['Peut-on intégrer le paiement à une application existante ?', "Oui, après vérification de son architecture et des accès disponibles. Le devis tient compte du backend, de l'application et des parcours à mettre à jour."],
      ['Les frais de transaction sont-ils inclus ?', "Les frais et conditions de transaction dépendent du prestataire et de votre contrat marchand. Ils sont distincts du coût de développement de l'intégration."],
    ],
  },
]

export const servicePath = (service) => `/services/${service.slug}`
export const serviceFor = (pathname) => SERVICES.find((service) => servicePath(service) === pathname)
