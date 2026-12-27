import type { Faq, Heading, Meta, Row } from "./types";

/**
 * Pages written for one trade, in French only: the searches they answer are made in Cameroon.
 * Only general facts about Odoo and what the Odoo page already promises.
 */
export type Guide = {
  path: string;
  label: string;
  meta: Meta;
  serviceType: string;
  eyebrow: string;
  title: Heading;
  lead: string;
  problem: { title: Heading; rows: Row[] };
  work: { title: Heading; items: Row[] };
  start: { title: Heading; rows: Row[] };
  faq: { title: Heading; items: Faq[] };
  more: string;
  cta: { title: Heading; body: string };
};

export const QUINCAILLERIE: Guide = {
  path: "/gestion-stock-quincaillerie-douala/",
  label: "Stock de quincaillerie",
  meta: {
    title: "Gestion de stock pour quincaillerie à Douala",
    description:
      "Ciment, fer, tôles, peinture : suivez le stock, les ventes et les impayés de votre quincaillerie à Douala avec Odoo. Appel gratuit de 30 minutes.",
  },
  serviceType: "Gestion de stock pour quincaillerie avec Odoo",
  eyebrow: "Quincaillerie et matériaux de construction",
  title: {
    strong: "La gestion de stock d'une quincaillerie à Douala, sans cahier.",
  },
  lead: "Ciment, fer à béton, tôles, peinture : chaque vente baisse le stock, chaque livraison le remonte. Nous installons Odoo et nous formons votre équipe au comptoir et au magasin.",
  problem: {
    title: { strong: "Ce qui complique le stock d'une quincaillerie." },
    rows: [
      {
        title: "Plusieurs unités pour un même article",
        body: "On achète le fer à la tonne et on le vend à la barre. On reçoit un camion de ciment et on le vend au sac. Dans un cahier, la conversion se fait de tête, et l'erreur se voit à l'inventaire.",
      },
      {
        title: "Des livraisons en plusieurs fois",
        body: "Un chantier commande 200 sacs et en prend 60 par semaine. Il faut savoir ce qui est payé, ce qui est livré et ce qui reste à livrer.",
      },
      {
        title: "Un magasin et un dépôt",
        body: "Le comptoir vend ce que le dépôt n'a plus, ou rachète ce que le dépôt a encore.",
      },
      {
        title: "Les ventes à crédit",
        body: "Les bons clients paient plus tard. Sans liste à jour, on ne sait plus qui doit combien, ni depuis quand.",
      },
    ],
  },
  work: {
    title: { strong: "Comment Odoo suit ce stock." },
    items: [
      {
        title: "Tonne, barre, sac, carton",
        body: "Un article peut être acheté dans une unité et vendu dans une autre. Odoo fait la conversion.",
      },
      {
        title: "Livraisons partielles",
        body: "La commande garde le reste à livrer. Vous voyez ce que chaque chantier attend encore.",
      },
      {
        title: "Magasin et dépôt séparés",
        body: "Chaque lieu a son stock. Un transfert baisse l'un et remonte l'autre.",
      },
      {
        title: "Seuil de réassort",
        body: "Vous fixez un minimum par article. En dessous, l'article apparaît dans la liste à commander.",
      },
      {
        title: "Prix par client",
        body: "Un tarif pour le comptoir, un autre pour les chantiers et les revendeurs.",
      },
      {
        title: "Factures et impayés",
        body: "La facture part de la commande. Les factures non payées restent dans une liste, avec leur date.",
      },
    ],
  },
  start: {
    title: { strong: "Ce qu'il faut préparer avant de commencer." },
    rows: [
      {
        title: "Une liste d'articles, même imparfaite",
        body: "Un fichier Excel ou des photos du cahier suffisent pour l'appel. Nous nettoyons les doublons avec vous avant l'import.",
      },
      {
        title: "Un inventaire de départ",
        body: "Le stock compté le jour du démarrage. Un départ juste évite de chercher des écarts pendant des mois.",
      },
      {
        title: "Une personne qui suit le projet",
        body: "Quelques heures par semaine pendant la mise en place. Sans elle, mieux vaut attendre.",
      },
    ],
  },
  faq: {
    title: { strong: "Questions de quincailliers." },
    items: [
      {
        question: "Combien coûte un logiciel de gestion de stock pour une quincaillerie ?",
        answer:
          "Cela dépend du nombre d'utilisateurs, de magasins et d'articles à reprendre. Odoo Community est sans licence : vous payez l'installation, la reprise des données et la formation. Vous recevez un devis écrit et fixe après l'appel gratuit et l'analyse.",
      },
      {
        question: "Faut-il un lecteur de codes-barres ?",
        answer:
          "Non. On peut chercher un article par son nom ou sa référence. Beaucoup d'articles de quincaillerie n'ont pas de code-barres.",
      },
      {
        question: "Peut-on commencer avec un seul magasin ?",
        answer:
          "Oui, c'est même plus simple. Le dépôt ou un deuxième magasin s'ajoute ensuite, sans tout refaire.",
      },
      {
        question: "Et si le courant ou Internet coupe ?",
        answer:
          "Si Odoo est hébergé en ligne, vos données ne sont pas touchées : vous continuez sur un téléphone avec les données mobiles. Un serveur dans vos locaux a besoin d'un onduleur.",
      },
    ],
  },
  more: "Voir toute l'offre Odoo",
  cta: {
    title: { strong: "Montrez-nous votre liste d'articles." },
    body: "30 minutes, gratuit, sans engagement. Jason est à Douala.",
  },
};

export const GUIDES = [QUINCAILLERIE];
