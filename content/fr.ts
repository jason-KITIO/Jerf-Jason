import { REACH } from "@/lib/contact";
import type { Dict } from "./types";

/** Français : langue principale du site (racine /). */
export const fr: Dict = {
  locale: "fr",
  htmlLang: "fr",
  ogLocale: "fr_FR",
  siteName: "jerf & jason",
  brand: {
    tagline: "Odoo, sites web et IA locale pour les PME.",
    description:
      "jerf & jason installe Odoo pour les PME de Douala qui gèrent leurs ventes et leur stock sur Excel et WhatsApp. Ensuite : site web et IA open source installée chez vous.",
    odooNote:
      "Odoo est une marque d'Odoo S.A. jerf & jason n'est pas partenaire officiel d'Odoo et travaille de façon indépendante.",
  },
  contact: {
    bookingUrl: "https://calendly.com/jason_kitio/30min",
    bookingLive: true,
    places: "Douala, Cameroun · Sinzheim, Allemagne",
  },
  a11y: {
    skip: "Aller au contenu",
    nav: "Navigation principale",
    menuOpen: "Ouvrir le menu",
    menuClose: "Fermer le menu",
    home: "jerf & jason, accueil",
    newTab: "(s'ouvre dans un nouvel onglet)",
    confirmTag: "À confirmer par les fondateurs avant la mise en ligne",
    language: "Langue",
    footerNav: "Plan du site",
  },
  nav: {
    links: [
      { label: "Odoo", page: "odoo" },
      { label: "Sites web", page: "web" },
      { label: "IA locale", page: "ki" },
      { label: "À propos", page: "about" },
    ],
    cta: "Réserver un appel",
  },
  footer: {
    ctaTitle: { strong: "Parlons de vos ventes et de votre stock.", muted: "30 minutes, gratuit." },
    ctaBody:
      "Vous nous montrez comment vous travaillez aujourd'hui. Nous vous disons franchement si Odoo vous aidera, et par quoi commencer.",
    services: "Offres",
    company: "Agence",
    legal: "Informations légales",
    contact: "Contact",
    languageLabel: "Langue du site",
    copyright: "jerf & jason",
  },
  labels: {
    bookCall: "Réserver un appel gratuit",
    bookCallShort: "Réserver un appel",
    bookCallTiny: "Réserver",
    howWeWork: "Voir comment on travaille",
    learnMore: "En savoir plus",
    priceOnQuote: "Sur devis",
    writeEmail: "Écrire un e-mail",
    writeWhatsapp: "Écrire sur WhatsApp",
    photoSoon: "Photo à venir",
    backHome: "Retour à l'accueil",
    notFoundTitle: "Cette page n'existe pas.",
    notFoundBody: "Le lien est peut-être ancien. L'accueil vous mène à tout le reste.",
  },
  visual: {
    demo: {
      title: "Essayez : enregistrez une commande",
      chatTitle: "Messages clients",
      systemTitle: "Votre boutique dans Odoo",
      turns: [
        {
          from: "Chantier Bonamoussadi",
          text: "Bonjour, il me faut 20 sacs de ciment.",
          action: "Enregistrer la commande",
          reply: "C'est noté : 20 sacs, à livrer.",
          result: "Stock mis à jour. Le ciment passe sous le seuil : alerte.",
        },
        {
          from: "Menuiserie exemple",
          text: "40 barres de fer 10 mm, s'il vous plaît.",
          action: "Enregistrer la commande",
          reply: "C'est noté : 40 barres.",
          result: "Commande, stock et ventes du jour sont à jour ensemble.",
        },
        {
          from: "Ets. exemple",
          text: "Vous avez 15 sacs de ciment ?",
          action: "Vérifier le stock",
          reply: "Il en reste 12. Je vous les garde ?",
          result: "12 sacs disponibles, 15 demandés. Vous le savez avant de promettre.",
        },
      ],
      hint: "Trois messages attendent une réponse.",
      again: "Rejouer",
      done: "Trois messages traités, sans aller compter.",
      unit: ["sacs", "barres", "tôles", "seaux"],
      threshold: "seuil",
      lastOrder: "Dernière commande",
    },
    pains: {
      sheet: "Dans le tableau",
      shelf: "Au magasin",
      group: "Groupe Commandes",
      unread: "43 messages non lus",
      lost: "20 sacs pour demain matin, c'est possible ?",
      files: ["stock_final.xlsx", "stock_final_v3.xlsx", "stock_BON.xlsx"],
    },
    views: {
      invoice: "Facture",
      qty: "Qté",
      total: "Total",
      from: "Créée depuis la commande",
      due: "À payer",
      exportTitle: "Exporter mes données",
      exportFiles: ["articles.csv", "clients.csv", "commandes.csv", "factures.csv"],
      exportAction: "Télécharger",
    },
    ask: {
      file: "contrat-fournisseur.pdf",
      question: "Quel est le délai de paiement ?",
      answer: "30 jours après réception de la facture.",
      source: "Source : page 4, article 7",
      offline: "Sans Internet",
    },
    localTime: "heure locale",
    sample: "Exemple · données fictives",
    before: "Avant",
    after: "Après · Odoo",
    fileName: "stock_final_v3.xlsx",
    chat: "Il reste du ciment ? Le client veut 20 sacs",
    chatTime: "09:42",
    alerts: "2 alertes stock",
    salesToday: "Ventes du jour",
    orders: "Commandes",
    toDeliver: "À livrer",
    lowStock: "Stock bas",
    lowStockValue: "2 articles",
    article: "Article",
    stock: "Stock",
    sold: "Vendu",
    source: "Source",
    inStock: "En stock",
    status: "Statut",
    order: "Commande",
    customer: "Client",
    company: "Quincaillerie exemple",
    shop: "Boutique",
    whatsapp: "WhatsApp",
    bags: "sacs",
    buckets: "seaux",
    products: ["Ciment 50 kg", "Fer à béton 10 mm", "Tôle bac 3 m", "Peinture 20 L"],
    menu: ["Ventes", "Stock", "Facturation", "Clients"],
    shortcuts: "Raccourcis",
    shortcutItems: ["Commandes WhatsApp", "Réassort"],
    breadcrumb: ["Ventes", "Aujourd'hui"],
    statuses: { deliver: "À livrer", paid: "Payée", invoiced: "Facturée" },
    customers: ["Chantier Bonamoussadi", "Client comptoir", "Ets. exemple"],
    money: "F",
    site: {
      title: "Quincaillerie exemple",
      line: "Matériaux de construction à Bonamoussadi",
      call: "Appeler",
      whatsapp: "Commander sur WhatsApp",
      map: "Itinéraire",
      hours: "Lun–Sam · 7 h 30–18 h",
    },
    flow: {
      title: "Où vont vos données",
      docs: "Vos documents",
      docsSub: "factures, contrats, procédures",
      server: "Serveur dans vos locaux",
      serverSub: "modèle d'IA open source",
      team: "Votre équipe",
      teamSub: "questions et résumés",
      cloud: "IA en ligne",
      cloudSub: "rien n'y est envoyé",
    },
  },

  home: {
    meta: {
      title: "Odoo à Douala pour PME : ventes et stock · jerf & jason",
      description:
        "Vos ventes et votre stock au même endroit, et vos clients gardent WhatsApp. Installation d'Odoo pour les PME de Douala. Appel gratuit de 30 minutes.",
    },
    hero: {
      eyebrowStrong: "Odoo pour les PME",
      eyebrow: "Douala et Allemagne",
      title: {
        strong: "Vos ventes et votre stock, au même endroit.",
        muted: "Vos clients gardent WhatsApp.",
      },
      lead: "Nous installons Odoo pour votre PME : commandes, stock et factures dans un seul outil, réglé sur votre façon de travailler.",
      facts: [
        { value: "30 minutes", label: "appel gratuit, sans engagement" },
        { value: "Sur devis", label: "prix fixé avant de commencer" },
      ],
    },
    problem: {
      eyebrow: "Le quotidien",
      title: {
        strong: "Excel et WhatsApp marchent, jusqu'au jour où ils ne suffisent plus.",
        muted: "Vous reconnaissez peut-être ces phrases.",
      },
      rows: [
        {
          quote: "« Il reste combien de sacs ? Attends, je vais compter. »",
          body: "Le stock n'est juste que le jour de l'inventaire. Entre deux, on vend ce qu'on n'a plus, ou on rachète ce qu'on a déjà.",
        },
        {
          quote: "« La commande était dans le groupe WhatsApp, quelqu'un l'a vue ? »",
          body: "Les commandes arrivent par message, par appel, au comptoir. Une seule oubliée, et c'est un client perdu.",
        },
        {
          quote: "« Le bon fichier, c'est lequel ? »",
          body: "Chaque employé a sa copie du tableau. Les chiffres ne se recoupent pas, et le patron passe ses soirées à vérifier.",
        },
      ],
    },
    process: {
      eyebrow: "Comment ça se passe",
      title: { strong: "Quatre étapes, du premier appel à l'équipe qui s'en sert seule." },
      steps: [
        {
          title: "Appel gratuit",
          body: "30 minutes pour comprendre votre activité : ce que vous vendez, d'où viennent les commandes, comment vous suivez le stock.",
        },
        {
          title: "Analyse et devis",
          body: "Nous regardons vos fichiers et votre façon de travailler, puis nous vous envoyons un devis écrit, avec ce qui est inclus et ce qui ne l'est pas.",
        },
        {
          title: "Installation",
          body: "Odoo est réglé sur vos articles, vos prix et vos clients. Vos tableaux Excel sont repris, pour ne pas repartir de zéro.",
        },
        {
          title: "Formation et suivi",
          body: "Votre équipe apprend sur ses propres données. Nous restons joignables pendant les premières semaines d'utilisation. [confirm]",
        },
      ],
    },
    result: {
      eyebrow: "Ce que vous obtenez",
      title: {
        strong: "Un seul outil où tout le monde voit les mêmes chiffres.",
        muted: "Au bureau, au magasin ou sur le téléphone.",
      },
      items: [
        {
          title: "Le stock à jour",
          body: "Chaque vente et chaque livraison mettent le stock à jour. Une alerte prévient quand un article descend sous le seuil que vous avez choisi.",
        },
        {
          title: "Toutes les commandes au même endroit",
          body: "Qu'elles arrivent par WhatsApp, par téléphone ou au comptoir, elles sont saisies au même endroit et suivies jusqu'à la livraison.",
        },
        {
          title: "Des factures en deux clics",
          body: "La facture part de la commande, sans tout retaper. Vous voyez qui a payé et qui doit encore.",
        },
        {
          title: "Vos données vous appartiennent",
          body: "Odoo est un logiciel open source. Vos données peuvent être exportées à tout moment, et vous n'êtes pas lié à nous pour la suite.",
        },
      ],
    },
    check: {
      eyebrow: "Test rapide",
      title: {
        strong: "Odoo est-il fait pour vous ?",
        muted: "Cinq questions, une réponse honnête.",
      },
      intro: "Le résultat peut aussi être : pas maintenant.",
      privacy: "Vos réponses restent dans votre navigateur. Rien n'est envoyé ni enregistré.",
      answers: { yes: "Oui", partly: "En partie", no: "Non" },
      questions: [
        {
          id: "excel",
          text: "Vos ventes ou votre stock sont suivis dans Excel, un cahier ou WhatsApp.",
          weights: { odoo: 2 },
        },
        {
          id: "compter",
          text: "Pour savoir ce qu'il reste en stock, quelqu'un doit aller compter.",
          weights: { odoo: 2 },
        },
        {
          id: "en-ligne",
          text: "Vos clients vous cherchent en ligne et ne trouvent rien de clair sur vous.",
          weights: { web: 2 },
        },
        {
          id: "documents",
          text: "Votre équipe perd du temps à chercher ou relire des documents : contrats, factures, procédures.",
          weights: { ki: 2 },
        },
      ],
      readiness: {
        id: "temps",
        text: "Quelqu'un dans l'équipe peut consacrer quelques heures par semaine au projet pendant la mise en place.",
        note: "Prévoyez dès le départ qui suivra le projet chez vous. Si ce temps manque, mieux vaut commencer plus tard.",
      },
      restart: "Recommencer",
      back: "Question précédente",
      partialNote:
        "Vos réponses sont nuancées. Un appel suffit pour savoir si le projet en vaut la peine.",
      laterLabel: "Le jour venu, commencez par :",
      resultHeading: "Notre avis",
      alsoLabel: "À regarder aussi :",
      booking: "Réserver un appel gratuit",
      results: {
        odoo: {
          title: "Odoo vous fera gagner du temps.",
          body: "Vos réponses décrivent exactement le cas pour lequel nous installons Odoo : ventes et stock suivis à la main. On commence par là.",
          link: { label: "Voir l'offre Odoo", page: "odoo" },
        },
        odooLight: {
          title: "Odoo peut vous aider, à vérifier ensemble.",
          body: "Une partie de votre suivi se fait à la main, mais pas tout. Montrez-nous comment vous travaillez : nous vous dirons si le changement vaut l'effort.",
          link: { label: "Voir l'offre Odoo", page: "odoo" },
        },
        later: {
          title: "Pas maintenant.",
          body: "Vous avez un vrai besoin, mais personne pour suivre le projet chez vous. Même un bon outil resterait inutilisé. Revenez quand quelqu'un pourra y passer quelques heures par semaine.",
          link: { label: "Lire comment on travaille", page: "about" },
        },
        web: {
          title: "Commencez par un site clair.",
          body: "Vos clients doivent d'abord vous trouver. Un site simple, avec vos produits, votre adresse et un bouton WhatsApp, règle ça.",
          link: { label: "Voir l'offre Sites web", page: "web" },
        },
        ki: {
          title: "Une IA locale peut vous aider.",
          body: "Une IA open source installée chez vous peut lire et résumer vos documents, sans les envoyer sur Internet.",
          link: { label: "Voir l'offre IA locale", page: "ki" },
        },
        none: {
          title: "Pour l'instant, vous n'avez pas besoin de nous.",
          body: "Vos outils actuels semblent suffire. Si votre activité grandit et que les tableaux ne suivent plus, revenez faire le test.",
          link: { label: "Lire comment on travaille", page: "about" },
        },
      },
    },
    next: {
      eyebrow: "Et ensuite",
      title: {
        strong: "Une fois les ventes et le stock en ordre, deux autres chantiers.",
        muted: "Seulement si vous en avez besoin.",
      },
      items: [
        {
          title: "Un site web qui vous ressemble",
          body: "Vos produits, votre adresse, vos horaires et un bouton pour commander sur WhatsApp. Rapide à charger, même avec une connexion faible.",
          link: { label: "Sites web", page: "web" },
        },
        {
          title: "Une IA installée chez vous",
          body: "Un modèle d'IA open source sur votre propre machine, pour résumer et retrouver vos documents. Vos fichiers ne quittent pas vos locaux.",
          link: { label: "IA locale", page: "ki" },
        },
      ],
    },
    team: {
      eyebrow: "Qui sommes-nous",
      title: {
        strong: "Deux cofondateurs, un à Douala, un en Allemagne.",
        muted: "Vous parlez toujours à l'un de nous.",
      },
      body: "Jason s'occupe d'Odoo, du développement et du design, et rencontre les clients à Douala. Jerf s'occupe de l'IA locale et de la sécurité depuis l'Allemagne. Pas de commercial entre vous et ceux qui font le travail.",
      link: { label: "Découvrir nos parcours", page: "about" },
    },
    protect: {
      eyebrow: "Vos garanties",
      title: { strong: "Nous débutons : voici ce qui vous protège." },
      items: [
        {
          title: "Un prix écrit avant de commencer",
          body: "Le devis dit ce qui est inclus et ce qui ne l'est pas. Rien ne démarre sans votre accord.",
        },
        {
          title: "Vos données restent à vous",
          body: "Articles, clients, commandes et factures peuvent être exportés à tout moment.",
        },
        {
          title: "Vous pouvez nous quitter",
          body: "Odoo est un logiciel connu et open source. Un autre prestataire peut reprendre la suite.",
        },
        {
          title: "Quelqu'un sur place",
          body: "Jason vit à Douala et rencontre les clients. Celui qui vous répond est celui qui fait le travail.",
        },
      ],
    },
    faq: {
      eyebrow: "Questions fréquentes",
      title: { strong: "Ce qu'on nous demande avant de commencer." },
      items: [
        {
          question: "Que fait jerf & jason, et pour qui ?",
          answer:
            "jerf & jason installe Odoo pour les PME de Douala qui suivent leurs ventes et leur stock dans Excel, un cahier ou WhatsApp : réglage, reprise des fichiers et formation de l'équipe. L'agence crée aussi des sites web et installe des IA open source sur la machine du client. Elle a deux cofondateurs, un à Douala et un en Allemagne.",
        },
        {
          question: "Combien coûte une installation d'Odoo ?",
          answer:
            "Le prix dépend du nombre d'utilisateurs, des modules et de la reprise de vos données. Plusieurs magasins, beaucoup d'articles à nettoyer ou une demande sur mesure le font monter. Commencer par les ventes et le stock seulement le fait baisser. Après l'appel gratuit et l'analyse, vous recevez un devis écrit et fixe.",
        },
        {
          question: "Odoo est-il gratuit ?",
          answer:
            "La version Community d'Odoo est open source et sans licence. La version Enterprise est payante, par utilisateur, et facturée par Odoo S.A. Nous vous conseillons celle qui suffit à votre besoin.",
        },
        {
          question: "Faut-il une bonne connexion Internet ?",
          answer:
            "Odoo fonctionne dans le navigateur. Il peut être hébergé en ligne ou sur un serveur dans vos locaux, utilisable même quand Internet coupe. Nous choisissons ensemble selon votre situation. [confirm]",
        },
        {
          question: "WhatsApp est-il relié à Odoo ?",
          answer:
            "Pas automatiquement dans une installation de base : quelqu'un lit le message et saisit la commande, une seule fois. Vos clients ne changent rien. Odoo Enterprise propose un module WhatsApp, payant, si le volume le justifie.",
        },
        {
          question: "Que se passe-t-il pendant une coupure de courant ?",
          answer:
            "Si Odoo est hébergé en ligne, vos données ne sont pas touchées : vous continuez sur un téléphone ou un ordinateur portable avec les données mobiles. S'il est sur un serveur dans vos locaux, il faut un onduleur, et le serveur s'arrête quand la batterie est vide.",
        },
        {
          question: "Que deviennent nos fichiers Excel actuels ?",
          answer:
            "Ils sont repris dans Odoo : articles, clients, prix et stock de départ. Vous ne repartez pas de zéro.",
        },
        {
          question: "Êtes-vous partenaire officiel d'Odoo ?",
          answer:
            "Non. Nous travaillons de façon indépendante avec le logiciel open source Odoo. Nous le disons clairement pour que vous choisissiez en connaissance de cause.",
        },
      ],
    },
  },

  odoo: {
    meta: {
      title: "Installation d'Odoo à Douala : ventes et stock",
      description:
        "Ventes, stock et factures dans Odoo, réglé pour votre PME à Douala. Reprise de vos fichiers Excel, formation de l'équipe, prix sur devis.",
    },
    serviceType: "Mise en place d'Odoo (ventes, stock, facturation)",
    hero: {
      eyebrow: "Offre principale",
      title: {
        strong: "Vos ventes et votre stock au propre sur Odoo.",
        muted: "Réglé pour votre façon de travailler.",
      },
      lead: "Nous installons Odoo, reprenons vos fichiers Excel et formons votre équipe. Vous savez à tout moment ce qui est vendu, ce qui reste et qui doit payer.",
    },
    problem: {
      eyebrow: "Le point de départ",
      title: {
        strong: "Ce qui coûte cher, ce n'est pas Excel, c'est ce qu'on ne voit pas.",
      },
      rows: [
        {
          title: "Le stock fantôme",
          body: "Le tableau dit qu'il reste 12 sacs, le magasin en a 4. On promet au client ce qu'on n'a pas.",
        },
        {
          title: "Les commandes dispersées",
          body: "Une partie dans WhatsApp, une partie au téléphone, une partie sur papier. Personne n'a la liste complète.",
        },
        {
          title: "Les impayés oubliés",
          body: "Sans suivi des factures, on relance au hasard, ou pas du tout.",
        },
      ],
    },
    work: {
      eyebrow: "Ce que nous mettons en place",
      title: { strong: "Les modules dont vous avez besoin, pas plus." },
      intro:
        "Odoo compte des dizaines de modules. Pour démarrer, une PME commerciale en utilise en général trois ou quatre.",
      items: [
        {
          title: "Ventes",
          body: "Devis, commandes et prix par client. Chaque commande garde sa source : WhatsApp, téléphone ou comptoir.",
        },
        {
          title: "Stock",
          body: "Entrées, sorties et transferts entre magasins. Alertes de réassort sur les seuils que vous fixez.",
        },
        {
          title: "Facturation",
          body: "Factures créées depuis la commande, paiements enregistrés, liste des impayés.",
        },
        {
          title: "Achats",
          body: "Commandes fournisseurs et réceptions, pour que le stock soit juste dès l'arrivée de la marchandise.",
        },
        {
          title: "Point de vente",
          body: "Si vous avez un comptoir : une caisse reliée au même stock. En option.",
        },
      ],
    },
    process: {
      eyebrow: "Déroulé",
      title: { strong: "De l'appel au premier jour sans Excel." },
      steps: [
        {
          title: "Appel de 30 minutes",
          body: "Gratuit. Vous décrivez votre activité, nous vous disons si Odoo est adapté.",
        },
        {
          title: "Analyse",
          body: "Nous étudions vos fichiers et vos habitudes, puis nous fixons ensemble le périmètre.",
        },
        {
          title: "Devis écrit",
          body: "Prix fixe, modules inclus, reprise des données, formation. Rien ne commence sans votre accord.",
        },
        {
          title: "Installation et reprise",
          body: "Odoo est réglé, vos articles, clients et stocks sont importés depuis Excel.",
        },
        {
          title: "Formation",
          body: "Sur vos propres données, avec les personnes qui s'en serviront chaque jour.",
        },
      ],
    },
    extra: {
      eyebrow: "Community ou Enterprise",
      title: {
        strong: "Deux versions d'Odoo.",
        muted: "Nous vous aidons à choisir sans vendre la plus chère.",
      },
      rows: [
        {
          title: "Odoo Community",
          body: "Open source, sans licence. Couvre les ventes, le stock, les achats et la facturation de base. Suffisant pour beaucoup de PME.",
        },
        {
          title: "Odoo Enterprise",
          body: "Licence payante par utilisateur, facturée par Odoo S.A. Ajoute des modules et l'application mobile officielle.",
        },
      ],
      note: "Les tarifs des licences Enterprise sont fixés par Odoo S.A. et publiés sur son site.",
    },
    price: {
      eyebrow: "Prix",
      title: { strong: "Sur devis, fixé avant de commencer." },
      body: "Chaque PME a ses articles, ses volumes et ses habitudes. Après l'analyse, vous recevez un devis écrit au prix fixe.",
      includes: [
        "Installation et réglage des modules choisis",
        "Reprise de vos fichiers Excel (articles, clients, stock de départ)",
        "Formation de votre équipe sur vos données",
        "Accompagnement pendant les premières semaines [confirm]",
      ],
      note: "Les licences Odoo Enterprise et l'hébergement, s'ils sont nécessaires, sont indiqués à part dans le devis.",
    },
    notFit: {
      eyebrow: "Pour être honnêtes",
      title: { strong: "Ce n'est pas pour vous si…" },
      items: [
        "Vous vendez peu d'articles et un cahier vous suffit vraiment.",
        "Personne dans l'équipe n'a le temps de suivre la mise en place.",
        "Vous cherchez un logiciel qui marche sans rien changer à vos habitudes.",
      ],
    },
    faq: {
      eyebrow: "Questions",
      title: { strong: "Questions sur Odoo." },
      items: [
        {
          question: "Combien de temps dure la mise en place ?",
          answer:
            "Cela dépend du nombre d'articles, de magasins et d'utilisateurs. La durée est écrite dans le devis, après l'analyse. [confirm]",
        },
        {
          question: "Peut-on l'utiliser sur téléphone ?",
          answer:
            "Oui. Odoo s'ouvre dans le navigateur du téléphone. La version Enterprise propose aussi une application mobile.",
        },
        {
          question: "Et si nous avons plusieurs magasins ?",
          answer:
            "Odoo gère plusieurs entrepôts. Chaque magasin voit son stock, et les transferts sont suivis.",
        },
        {
          question: "Que se passe-t-il si nous arrêtons de travailler avec vous ?",
          answer:
            "Vos données restent les vôtres et peuvent être exportées. Odoo est un logiciel connu : un autre prestataire peut reprendre.",
        },
      ],
    },
    cta: {
      title: {
        strong: "Montrez-nous votre fichier de stock.",
        muted: "On vous dit ce qu'Odoo changerait.",
      },
      body: "30 minutes, gratuit, sans engagement.",
    },
  },

  web: {
    meta: {
      title: "Création de site web pour PME à Douala",
      description:
        "Création de site web à Douala : vos produits, votre adresse, vos horaires et un bouton WhatsApp. Rapide même avec une connexion faible. Prix sur devis.",
    },
    serviceType: "Création de sites web",
    hero: {
      eyebrow: "Sites web",
      title: {
        strong: "Un site qui dit clairement ce que vous vendez.",
        muted: "Et où vous trouver.",
      },
      lead: "Vos produits, votre adresse, vos horaires et un bouton pour commander sur WhatsApp. Un site rapide, lisible sur téléphone, que vous pouvez faire évoluer.",
    },
    problem: {
      eyebrow: "Le constat",
      title: {
        strong: "Vos clients vous cherchent sur leur téléphone, et trouvent souvent peu de chose.",
      },
      rows: [
        {
          title: "Rien, ou presque",
          body: "Pas de site, une page Facebook pas à jour. Le client appelle un concurrent.",
        },
        {
          title: "Un site lent",
          body: "Trop d'images, trop d'effets. Avec une connexion faible, la page ne s'ouvre jamais.",
        },
        {
          title: "Pas de moyen de commander",
          body: "Le visiteur ne sait pas comment vous joindre, ni si vous avez le produit.",
        },
      ],
    },
    work: {
      eyebrow: "Ce que nous faisons",
      title: { strong: "Un site simple, rapide et à vous." },
      items: [
        {
          title: "Textes clairs",
          body: "Nous écrivons avec vous ce que vous vendez, pour qui, et comment commander.",
        },
        {
          title: "Pensé pour le téléphone",
          body: "La plupart de vos visiteurs viendront d'un téléphone. Le site est conçu pour eux d'abord.",
        },
        {
          title: "Rapide",
          body: "Pages légères, images optimisées : le site s'ouvre même avec une connexion faible.",
        },
        {
          title: "WhatsApp et Google Maps",
          body: "Un bouton pour écrire, un pour l'itinéraire, et votre fiche Google Business mise en ordre.",
        },
        {
          title: "Vos comptes, vos accès",
          body: "Le nom de domaine et l'hébergement sont à votre nom. Vous gardez la main.",
        },
      ],
    },
    process: {
      eyebrow: "Déroulé",
      title: { strong: "Quatre étapes jusqu'à la mise en ligne." },
      steps: [
        { title: "Appel", body: "Ce que vous vendez, à qui, et ce que le site doit faire." },
        { title: "Textes et plan", body: "Nous rédigeons les pages avec vous, avant le design." },
        {
          title: "Design et développement",
          body: "Une première version à valider, puis les corrections.",
        },
        {
          title: "Mise en ligne",
          body: "Domaine, hébergement, fiche Google. Nous vous montrons comment modifier les textes.",
        },
      ],
    },
    price: {
      eyebrow: "Prix",
      title: { strong: "Sur devis, selon le nombre de pages." },
      body: "Un site vitrine de quelques pages ne coûte pas le prix d'une boutique en ligne. Le devis précise les pages, les textes et les délais.",
      includes: [
        "Rédaction des textes avec vous",
        "Design adapté au téléphone",
        "Bouton WhatsApp et itinéraire",
        "Mise en ligne sur votre domaine",
      ],
      note: "Le nom de domaine et l'hébergement sont payés directement par vous au fournisseur.",
    },
    notFit: {
      eyebrow: "Pour être honnêtes",
      title: { strong: "Ce n'est pas pour vous si…" },
      items: [
        "Vous voulez une grande boutique en ligne avec paiement et livraison : c'est un autre projet.",
        "Vous n'avez pas encore d'offre claire à présenter.",
      ],
    },
    faq: {
      eyebrow: "Questions",
      title: { strong: "Questions sur les sites." },
      items: [
        {
          question: "Pourrons-nous modifier le site nous-mêmes ?",
          answer:
            "Oui pour les textes simples : horaires, produits, coordonnées. Nous vous montrons comment faire à la mise en ligne.",
        },
        {
          question: "Le site peut-il être relié à Odoo ?",
          answer:
            "Oui. Odoo a son propre module de site web, utile si vous voulez afficher vos produits et votre stock en ligne.",
        },
        {
          question: "Faites-vous aussi les réseaux sociaux ?",
          answer:
            "Non. Nous faisons le site, le référencement local et la fiche Google. La gestion des réseaux sociaux n'est pas notre métier.",
        },
        {
          question: "En quelles langues ?",
          answer: "En français ou en allemand, selon vos clients. En anglais aussi [confirm].",
        },
      ],
    },
    cta: {
      title: {
        strong: "Parlons de votre site.",
        muted: "Vous repartez avec un plan clair, même sans nous.",
      },
      body: "30 minutes, gratuit, sans engagement.",
    },
  },

  ki: {
    meta: {
      title: "IA locale et open source pour entreprise",
      description:
        "Une IA open source installée sur votre propre machine pour résumer et retrouver vos documents. Vos fichiers ne quittent pas vos locaux. Prix sur devis.",
    },
    serviceType: "Installation d'IA open source en local",
    hero: {
      eyebrow: "IA locale",
      title: {
        strong: "Une IA qui travaille chez vous.",
        muted: "Vos documents ne partent pas sur Internet.",
      },
      lead: "Nous installons un modèle d'IA open source sur un ordinateur ou un serveur dans vos locaux. Votre équipe lui pose des questions sur vos documents, sans les confier à un service en ligne.",
    },
    problem: {
      eyebrow: "Pourquoi local",
      title: {
        strong: "Les IA en ligne sont pratiques, mais vos contrats et vos factures y partent.",
      },
      rows: [
        {
          title: "Données confidentielles",
          body: "Prix, clients, contrats : beaucoup de PME hésitent, à raison, à envoyer ça à un service étranger.",
        },
        {
          title: "Abonnements par personne",
          body: "Les outils en ligne se paient chaque mois et par utilisateur. Un modèle open source n'a pas de licence.",
        },
        {
          title: "Dépendance à Internet",
          body: "Sans connexion, plus d'IA. Un modèle installé chez vous fonctionne sur votre réseau local.",
        },
      ],
    },
    work: {
      eyebrow: "Ce que l'IA peut faire",
      title: { strong: "Des tâches précises, sur vos documents." },
      intro:
        "Une IA locale n'est pas magique. Elle est utile pour des tâches répétitives sur du texte.",
      items: [
        {
          title: "Résumer",
          body: "Un contrat, un rapport, un long échange : l'essentiel en quelques lignes.",
        },
        {
          title: "Retrouver",
          body: "« Quel est le délai de paiement avec ce fournisseur ? » La réponse, avec le document source.",
        },
        {
          title: "Extraire",
          body: "Les montants, dates et références d'une facture, prêts à être saisis.",
        },
        {
          title: "Rédiger un brouillon",
          body: "Une réponse à un client ou une relance, à relire avant l'envoi.",
        },
      ],
    },
    process: {
      eyebrow: "Déroulé",
      title: { strong: "D'abord un test, ensuite on décide." },
      steps: [
        { title: "Appel", body: "Quelles tâches vous prennent du temps, sur quels documents." },
        {
          title: "Test sur vos documents",
          body: "Un prototype sur un petit lot de vos fichiers, pour voir si la qualité suffit.",
        },
        {
          title: "Installation",
          body: "Le modèle est installé sur votre machine, avec une interface simple pour l'équipe.",
        },
        {
          title: "Formation",
          body: "Comment bien poser une question, et quand vérifier la réponse.",
        },
      ],
    },
    extra: {
      eyebrow: "Les limites, dites franchement",
      title: { strong: "Ce qu'il faut savoir avant." },
      rows: [
        {
          title: "Du matériel adapté",
          body: "Un modèle d'IA demande un ordinateur assez puissant. Nous vous disons quoi acheter, ou utilisons ce que vous avez si cela suffit.",
        },
        {
          title: "Le courant",
          body: "Une machine locale s'arrête avec le courant. Un onduleur est à prévoir là où les coupures sont fréquentes.",
        },
        {
          title: "Toujours relire",
          body: "Une IA peut se tromper. Elle aide à aller plus vite, la décision reste humaine.",
        },
      ],
    },
    price: {
      eyebrow: "Prix",
      title: { strong: "Sur devis, après le test." },
      body: "Le test sur vos documents montre ce qui est possible. Le devis d'installation vient ensuite, avec le matériel nécessaire.",
      includes: [
        "Test sur un lot de vos documents",
        "Installation d'un modèle open source",
        "Interface simple pour l'équipe",
        "Formation à l'usage",
      ],
      note: "Le matériel (ordinateur, onduleur), s'il faut l'acheter, est indiqué à part.",
    },
    notFit: {
      eyebrow: "Pour être honnêtes",
      title: { strong: "Ce n'est pas pour vous si…" },
      items: [
        "Vous attendez d'une IA des décisions sans vérification.",
        "Vos documents ne sont pas encore numérisés : commencez par là.",
        "Vos ventes et votre stock ne sont pas encore en ordre : Odoo passe avant.",
      ],
    },
    faq: {
      eyebrow: "Questions",
      title: { strong: "Questions sur l'IA locale." },
      items: [
        {
          question: "Quels modèles utilisez-vous ?",
          answer:
            "Des modèles open source dont la licence permet l'usage commercial. Le choix dépend de vos documents et de votre matériel.",
        },
        {
          question: "L'IA comprend-elle le français ?",
          answer:
            "Oui. Les modèles open source récents gèrent le français et l'anglais. Le test sur vos documents le vérifie.",
        },
        {
          question: "Nos données servent-elles à entraîner le modèle ?",
          answer:
            "Non. Le modèle tourne chez vous, sans connexion à un service extérieur. Vos documents ne partent nulle part.",
        },
        {
          question: "Est-ce lié à Odoo ?",
          answer:
            "Non, c'est indépendant. Mais une IA locale peut lire des documents exportés d'Odoo, comme des factures.",
        },
      ],
    },
    cta: {
      title: {
        strong: "Vous avez une tâche répétitive sur des documents ?",
        muted: "Testons sur un échantillon.",
      },
      body: "30 minutes, gratuit, sans engagement.",
    },
  },

  about: {
    meta: {
      title: "À propos : une agence Odoo et web à Douala",
      description:
        "jerf & jason : deux cofondateurs, Jason à Douala pour Odoo et le web, Jerf en Allemagne pour l'IA locale et la sécurité. Une agence jeune, sans intermédiaire.",
    },
    hero: {
      eyebrow: "À propos",
      title: {
        strong: "Une agence jeune, entre Douala et l'Allemagne.",
        muted: "Deux personnes, pas d'intermédiaire.",
      },
      lead: "jerf & jason réunit deux cofondateurs aux compétences complémentaires : Odoo et le web d'un côté, l'IA et la sécurité de l'autre.",
    },
    why: {
      eyebrow: "Pourquoi l'agence",
      title: { strong: "Des outils qui suivent votre façon de travailler." },
      body: [
        "Beaucoup de startups et de PME travaillent avec des outils qui ne suivent pas leur façon de faire, et hésitent à confier leurs données à une IA en ligne.",
        "Nous avons réuni nos compétences, Jason sur Odoo et le web, Jerf sur l'IA et la sécurité, pour leur proposer un site, un Odoo adapté et une IA open source installée chez elles.",
      ],
    },
    foundersHead: {
      eyebrow: "Les fondateurs",
      title: { strong: "Qui fait le travail." },
    },
    credentialsLabel: "Certificats et diplômes",
    focusLabel: "S'occupe de",
    languagesLabel: "Langues",
    founders: [
      {
        firstName: "Jason",
        fullName: "Kitio Kana Max Jason",
        place: "Douala, Cameroun",
        role: "Cofondateur · Odoo, web et design",
        focus: ["Odoo", "Développement web", "Design", "Clients au Cameroun"],
        bio: [
          "Basé à Douala, Jason prépare un Master en Génie Logiciel à l'IUC, après une Licence Professionnelle.",
          "Développeur fullstack et product designer, il a été chef de projet, développeur et designer chez HESDS en 2025. Il développe aujourd'hui des modules Odoo.",
        ],
        credentials: [
          "Certificat Google en gestion de projet",
          "Licence Professionnelle",
          "Master en Génie Logiciel à l'IUC (en cours)",
        ],
        languages: "Français, allemand",
      },
      {
        firstName: "Jerf",
        fullName: "Kitio Feujio Jerf Brisel",
        place: "Sinzheim, Allemagne",
        role: "Cofondateur · IA locale et cybersécurité",
        focus: ["IA locale", "Cybersécurité", "Contacts en Allemagne"],
        bio: [
          "Jerf installe l'IA sur votre propre machine : il choisit avec vous un modèle open source, le teste sur vos documents et montre à votre équipe comment vérifier une réponse. Il s'occupe aussi de la sécurité.",
          "Né à Bafou, il vit à Sinzheim, en Allemagne. Après un bac scientifique et un an de chimie à l'Université de Douala, il est passé à l'informatique, surtout la cybersécurité et l'IA.",
          "Avant cela, il a enseigné l'allemand à Douala et préparé environ 50 personnes aux examens B1/B2.",
        ],
        credentials: ["Certificat Google « Cybersecurity Foundations »", "Allemand C1 (DSH-2)"],
        languages: "Français (langue maternelle), allemand (C1)",
      },
    ],
    facts: {
      eyebrow: "En toute transparence",
      title: { strong: "Ce que nous sommes, et ce que nous ne sommes pas." },
      rows: [
        {
          title: "Une agence nouvelle",
          body: "Nous démarrons. Pas de liste de clients à afficher pour l'instant, et nous ne l'inventons pas.",
        },
        {
          title: "Pas partenaire officiel d'Odoo",
          body: "Nous travaillons de façon indépendante avec le logiciel open source Odoo.",
        },
        { title: "Deux personnes", body: "Celui qui vous répond est celui qui fait le travail." },
        {
          title: "Open source d'abord",
          body: "Odoo Community et des modèles d'IA open source quand ils suffisent : moins de licences, plus de liberté.",
        },
      ],
    },
  },

  contactPage: {
    meta: {
      title: "Contact : appel gratuit de 30 minutes",
      description:
        "Réservez un appel gratuit de 30 minutes avec jerf & jason pour parler de vos ventes, de votre stock et d'Odoo.",
    },
    hero: {
      eyebrow: "Contact",
      title: {
        strong: "Un appel de 30 minutes pour commencer.",
        muted: "Gratuit, sans engagement.",
      },
      lead: "Vous nous expliquez comment vous travaillez aujourd'hui. Nous vous disons franchement si nous pouvons aider, et comment.",
    },
    booking: {
      eyebrow: "Rendez-vous",
      title: { strong: "Choisissez un créneau." },
      body: "L'appel se fait en visio, sur Google Meet, en français ou en allemand.",
      pending:
        "La réservation en ligne arrive bientôt. En attendant, écrivez-nous : nous proposons un créneau.",
    },
    channels: {
      eyebrow: "Nous écrire",
      title: { strong: "Écrivez directement à l'un de nous." },
      whatsappLabel: "WhatsApp",
    },
    prepare: {
      eyebrow: "Pour gagner du temps",
      title: { strong: "Ce qui nous aide pendant l'appel." },
      items: [
        "Votre fichier de stock ou de ventes actuel, même en désordre",
        "Le nombre de personnes qui vendent ou gèrent le stock",
        "Comment arrivent vos commandes : WhatsApp, téléphone, comptoir",
        "Ce qui vous fait perdre le plus de temps aujourd'hui",
      ],
    },
    after: {
      eyebrow: "Après l'appel",
      title: { strong: "La suite, étape par étape." },
      steps: [
        {
          title: "Un résumé écrit",
          body: "Ce que nous avons compris et ce que nous recommandons. [Délai de réponse]",
        },
        {
          title: "Un devis si vous le souhaitez",
          body: "Prix fixe, périmètre clair. Vous décidez sans pression.",
        },
        {
          title: "Ou un conseil honnête",
          body: "Si nous ne sommes pas la bonne solution, nous vous le disons.",
        },
      ],
    },
  },

  legal: {
    meta: { title: "Mentions légales", description: "Mentions légales du site jerf & jason." },
    title: "Mentions légales",
    notice:
      "Modèle à faire relire par un professionnel du droit avant la mise en ligne. Les informations entre crochets doivent être complétées.",
    updated: "Dernière mise à jour : 27 décembre 2026",
    sections: [
      {
        heading: "Éditeur du site",
        body: [
          "jerf & jason, startup sans statut juridique à ce jour",
          "[Adresse postale complète]",
          `Contact : ${REACH}`,
          "Responsables : Kitio Feujio Jerf Brisel et Kitio Kana Max Jason",
        ],
      },
      {
        heading: "Immatriculation",
        body: [
          "jerf & jason n'est pas immatriculée à ce jour. Cette page sera mise à jour dès que ce sera fait.",
        ],
      },
      { heading: "Hébergement", body: ["Vercel Inc., États-Unis, vercel.com"] },
      {
        heading: "Marques",
        body: [
          "Odoo est une marque d'Odoo S.A. jerf & jason n'est pas partenaire officiel d'Odoo et n'est pas lié à Odoo S.A.",
          "Les autres noms de produits cités appartiennent à leurs propriétaires.",
        ],
      },
      {
        heading: "Contenu",
        body: [
          "Les écrans montrés sur ce site sont des exemples avec des données fictives. Ils ne représentent aucun client réel.",
        ],
      },
    ],
  },

  privacy: {
    meta: {
      title: "Confidentialité",
      description: "Comment jerf & jason traite vos données personnelles.",
    },
    title: "Confidentialité",
    notice:
      "Modèle à faire relire par un professionnel du droit avant la mise en ligne, en tenant compte du RGPD et de la loi camerounaise applicable.",
    updated: "Dernière mise à jour : 27 décembre 2026",
    sections: [
      {
        heading: "1. En bref",
        body: [
          "Ce site ne dépose aucun cookie, n'utilise aucun outil de mesure d'audience et ne charge aucun script de tiers.",
          "Le test « Odoo est-il fait pour vous ? » fonctionne entièrement dans votre navigateur. Vos réponses ne sont ni envoyées ni enregistrées.",
        ],
      },
      {
        heading: "2. Responsable du traitement",
        body: [
          `Kitio Kana Max Jason et Kitio Feujio Jerf Brisel (jerf & jason), [adresse], ${REACH}`,
        ],
      },
      {
        heading: "3. Hébergement",
        body: [
          "Le site est hébergé par Vercel Inc. (États-Unis). Lors de chaque visite, l'hébergeur enregistre des journaux techniques (adresse IP, date, page demandée) pour assurer la sécurité du service. Détails : vercel.com/legal/privacy-notice",
        ],
      },
      {
        heading: "4. Quand vous nous écrivez",
        body: [
          "Si vous nous contactez par e-mail ou WhatsApp, nous utilisons vos données uniquement pour vous répondre et, si vous le souhaitez, préparer un devis.",
        ],
      },
      {
        heading: "5. Prise de rendez-vous",
        body: [
          "La réservation d'un appel passe par Calendly, qui traite votre nom, votre e-mail et le créneau choisi. Sa politique de confidentialité : calendly.com/legal/privacy-notice",
        ],
      },
      {
        heading: "6. Vos droits",
        body: [
          `Vous pouvez demander l'accès, la correction ou la suppression de vos données, et vous opposer à leur traitement, en nous écrivant : ${REACH}.`,
          "Vous pouvez aussi saisir l'autorité de protection des données compétente.",
        ],
      },
    ],
  },
};
