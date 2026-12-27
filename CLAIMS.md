# CLAIMS.md — source de vérité des affirmations

Toute phrase du site qui affirme un fait est listée ici avec son statut. À mettre à jour à chaque changement de texte dans `content/fr.ts` ou `content/de.ts` (les deux langues disent la même chose).

Statuts :

- **Fourni** : donné par l'utilisateur (brief du 23/12/2026).
- **Général** : fait public, vérifiable par tous.
- **Offre** : description de ce que l'agence propose ; c'est un engagement, pas un fait passé.
- **[confirm]** : à confirmer par les fondateurs avant la mise en ligne (surligné sur le site, bloque le déploiement).
- **[placeholder]** : donnée manquante (surlignée, bloque le déploiement).

## Agence et fondateurs

| Affirmation                                                                                                                               | Statut                                            |
| ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| Deux cofondateurs, Jason à Douala, Jerf à Sinzheim (Allemagne)                                                                            | Fourni                                            |
| Kitio Kana Max Jason : Master Génie Logiciel à l'IUC en cours, après une Licence Professionnelle                                          | Fourni                                            |
| Jason : développeur fullstack et product designer, chef de projet, développeur et designer chez HESDS en 2025, développe des modules Odoo | Fourni                                            |
| Jason : certificat Google en gestion de projet                                                                                            | Fourni                                            |
| Jason : langues                                                                                                                           | [placeholder] `[langues de Jason]`                |
| Kitio Feujio Jerf Brisel : né à Bafou, vit à Sinzheim, bac série D en 2024, un an de chimie à l'Université de Douala                      | Fourni                                            |
| Jerf : certificat Google « Cybersecurity Foundations », démonstration DDoS sur VM isolées                                                 | Fourni                                            |
| Jerf : ancien enseignant d'allemand à Douala, environ 50 personnes préparées au B1/B2                                                     | Fourni                                            |
| Jerf : français langue maternelle, allemand C1 (DSH-2)                                                                                    | Fourni                                            |
| « Pourquoi l'agence » (deux paragraphes)                                                                                                  | Fourni (texte de l'utilisateur, à peine retouché) |
| Agence nouvelle, pas de liste de clients                                                                                                  | Fourni (règle de vérité)                          |
| Pas partenaire officiel d'Odoo, travaille de façon indépendante                                                                           | Fourni (règle de vérité)                          |
| Pas de commercial entre le client et ceux qui font le travail                                                                             | Général (deux personnes)                          |
| Ce n'est **pas** dit : que Jerf et Jason sont frères (même nom de famille, lien non confirmé)                                             | —                                                 |

## Offre et méthode

| Affirmation                                                            | Statut                                    |
| ---------------------------------------------------------------------- | ----------------------------------------- |
| Appel gratuit de 30 minutes, sans engagement                           | Fourni                                    |
| Prix sur devis, fixé par écrit avant le début                          | Fourni (« prix sur devis ») + Offre       |
| Reprise des fichiers Excel (articles, clients, prix, stock de départ)  | Offre                                     |
| Formation de l'équipe sur ses propres données                          | Offre                                     |
| Joignables / accompagnement pendant les premières semaines             | Confirmé le 27/12/2026 : au moins un mois |
| Odoo hébergé en ligne ou sur un serveur local utilisable sans Internet | Confirmé le 27/12/2026                    |
| Durée de mise en place écrite dans le devis                            | Non : retiré du site le 27/12/2026        |
| Sites aussi en anglais                                                 | Confirmé le 27/12/2026                    |
| Réponse aux messages sous 24 h                                         | Confirmé le 27/12/2026                    |
| Appel en visio ou par téléphone, en français ou en allemand            | Fourni (langues des fondateurs)           |

## Odoo (faits généraux)

| Affirmation                                                                                            | Statut                                            |
| ------------------------------------------------------------------------------------------------------ | ------------------------------------------------- |
| Odoo Community est open source et sans licence                                                         | Général                                           |
| Odoo Enterprise : licence payante par utilisateur, facturée par Odoo S.A., tarifs publiés sur son site | Général                                           |
| Enterprise ajoute des modules et l'application mobile officielle                                       | Général                                           |
| Odoo s'ouvre dans le navigateur, y compris sur téléphone                                               | Général                                           |
| Odoo gère plusieurs entrepôts, a un module site web, une caisse (Point de vente)                       | Général                                           |
| Les données Odoo peuvent être exportées ; un autre prestataire peut reprendre                          | Général                                           |
| « Une PME commerciale utilise en général trois ou quatre modules pour démarrer »                       | Offre (conseil de démarrage, pas une statistique) |
| Odoo est une marque d'Odoo S.A. (pied de page, mentions légales)                                       | Général                                           |

## IA locale (faits généraux)

| Affirmation                                                                                           | Statut          |
| ----------------------------------------------------------------------------------------------------- | --------------- |
| Des modèles open source peuvent tourner sur une machine locale, sans connexion                        | Général         |
| Certains ont une licence qui permet l'usage commercial                                                | Général         |
| Les modèles récents gèrent le français et l'anglais (vérifié par un test sur les documents du client) | Général + Offre |
| Une machine locale demande du matériel adapté, s'arrête avec le courant, onduleur conseillé           | Général         |
| Une IA peut se tromper, la décision reste humaine                                                     | Général         |

## Ajouts du 26/12/2026

| Affirmation                                                                                          | Statut                    |
| ---------------------------------------------------------------------------------------------------- | ------------------------- |
| Dans une installation de base, WhatsApp n'est pas relié à Odoo ; module WhatsApp dans Enterprise     | Odoo                      |
| Odoo hébergé en ligne : une coupure de courant locale ne touche pas les données                      | Général                   |
| Serveur sur place : onduleur nécessaire, arrêt quand la batterie est vide                            | Général                   |
| Plusieurs magasins, articles à nettoyer, sur-mesure font monter le prix                              | Offre, à valider par vous |
| « Nous débutons » et les quatre protections (devis écrit, export, reprise possible, Jason sur place) | Repris du site, à valider |

## Page « Gestion de stock pour quincaillerie à Douala » (27/12/2026)

| Affirmation                                                                                                                                      | Statut                               |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------ |
| Odoo : unités d'achat et de vente différentes, livraisons partielles, plusieurs entrepôts, seuils de réassort, listes de prix, factures impayées | Odoo                                 |
| Fer acheté à la tonne et vendu à la barre, ventes à crédit, livraisons en plusieurs fois                                                         | Usage du métier, à valider par Jason |
| Nettoyage des doublons avant l'import                                                                                                            | Offre, à valider                     |

## Illustrations

Tous les écrans (tableau Excel, message WhatsApp, écran de ventes, site sur téléphone) sont des **exemples avec des données fictives**, marqués comme tels sur chaque illustration et dans les mentions légales. « Quincaillerie exemple », « Ets. exemple », les montants (842 000 F), les numéros de commande et les quantités sont inventés pour l'exemple et ne représentent aucun client.

## Scan des chiffres, années, noms et pourcentages (23/12/2026)

- **Pourcentages** : aucun sur le site.
- **Années** : 2024 (bac de Jerf, fourni), 2025 (HESDS, fourni), année du copyright (générée au build).
- **Chiffres** : 30 minutes (fourni) ; environ 50 personnes, B1/B2, C1, DSH-2 (fournis) ; « trois ou quatre modules » (conseil, voir plus haut) ; « cinq questions » (le test en a cinq) ; les chiffres des illustrations (fictifs, marqués) ; horaires « Lun–Sam 7 h 30–18 h » (dans le faux site d'exemple uniquement).
- **Articles de loi** : § 5 DDG, § 27a UStG, § 18 Abs. 2 MStV dans le modèle d'Impressum, à faire valider par un professionnel.
- **Noms propres** : Jerf et Jason (noms complets fournis), HESDS, IUC, Université de Douala, Google (certificats), Odoo S.A., Bafou, Sinzheim, Douala, Bonamoussadi (quartier, dans l'exemple), Excel, WhatsApp, Facebook, Google Maps / Google Business (produits cités, pas de partenariat).

## Données structurées (JSON-LD)

- Organization : nom, URL, logo, description, zones (Cameroun, Allemagne), domaines, noms des fondateurs. E-mail seulement quand il est réel. Pas d'adresse, de téléphone, de date de création ni d'effectif.
- Service : une entrée par page d'offre.
- FAQPage : seulement les questions sans placeholder ni [confirm] ; les autres s'ajoutent d'elles-mêmes une fois confirmées.
