# jerf & jason — site vitrine

Site statique Next.js (export dans `out/`), en français (racine `/`) et en allemand (`/de/`). Direction visuelle A « Clair » : fond blanc, Inter Tight, un seul accent orange.

## Commandes

| Commande                                                      | Effet                                                                         |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `npm run dev`                                                 | Serveur de développement                                                      |
| `npm run build`                                               | Build statique dans `out/` + correctif `postbuild`                            |
| `npm start`                                                   | Sert `out/` sur http://localhost:4173                                         |
| `npm run typecheck` · `npm run lint` · `npm run format:check` | Contrôles qualité                                                             |
| `npm run check:placeholders`                                  | Liste les `[placeholders]` et `TODO` (ne bloque jamais)                       |
| `npm run build:release`                                       | Build + contrôle strict : échoue s'il reste un placeholder                    |
| `npm run assets`                                              | Régénère favicons, icônes, logos et image de partage depuis `../assets/logo/` |

**Windows** : le `&` dans le chemin du dossier casse `npm` et `npx`. Lancez les outils directement :
`node node_modules/next/dist/bin/next build`, `node scripts/postbuild.mjs`, `node node_modules/typescript/bin/tsc --noEmit`, `node node_modules/eslint/bin/eslint.js .`, `node scripts/serve.mjs`.

## Modifier les textes

Tous les textes sont dans deux fichiers :

- `content/fr.ts` : français
- `content/de.ts` : allemand

Les deux suivent le même type (`content/types.ts`). Si un texte manque dans une langue, la compilation échoue : impossible d'oublier une traduction.

- Les titres ont deux tons : `strong` (noir) et `muted` (gris, la suite de la phrase). `muted` est facultatif.
- Un texte entre crochets, comme `[e-mail de contact]`, est un placeholder : il apparaît surligné en orange sur le site.
- `[confirm]` à la fin d'une phrase signale une affirmation à confirmer. Supprimez-le une fois confirmée.
- Après chaque changement d'affirmation, mettez à jour `CLAIMS.md`.

**Coordonnées** : `lib/contact.ts` (noms, WhatsApp). Les e-mails viennent des variables `NEXT_PUBLIC_JASON_EMAIL` et `NEXT_PUBLIC_JERF_EMAIL` (Vercel > Settings > Environment Variables, puis redéployer) ; sans elles, ils n'apparaissent pas. **Réservation** : `contact.bookingUrl` et `contact.bookingLive` dans les deux fichiers de textes.

**Photos des fondateurs** : déposez `public/team/jason.jpg` et `public/team/jerf.jpg` (portrait, format 4:5), puis ajoutez `photo: "/team/jason.jpg"` à chaque fondateur dans `about.founders`, dans les deux langues. Sans photo, une carte typographique s'affiche à la place.

**Logo** : les fichiers finaux sont dans `../assets/logo/`. Après une modification, lancez `node scripts/generate-brand-assets.mjs`.

## Langues et adresses

| Page             | Français             | Allemand           |
| ---------------- | -------------------- | ------------------ |
| Accueil          | `/`                  | `/de/`             |
| Odoo             | `/odoo/`             | `/de/odoo/`        |
| Sites web        | `/sites-web/`        | `/de/websites/`    |
| IA locale        | `/ia-locale/`        | `/de/lokale-ki/`   |
| À propos         | `/a-propos/`         | `/de/ueber-uns/`   |
| Contact          | `/contact/`          | `/de/kontakt/`     |
| Mentions légales | `/mentions-legales/` | `/de/impressum/`   |
| Confidentialité  | `/confidentialite/`  | `/de/datenschutz/` |

Les adresses sont définies dans `lib/i18n.ts`. Le bouton FR/DE du pied de page mène à la même page dans l'autre langue, et les balises `hreflang` sont générées pour chaque page.

## Garde-fou des placeholders

`npm run check:placeholders` parcourt `content/` (les chaînes de texte) et les pages construites dans `out/` (le texte visible). Il liste par fichier tout ce qui est entre crochets ainsi que les `TODO`. En développement, il ne bloque rien. Avec `--strict`, utilisé par `npm run build:release` et `npm run predeploy`, il échoue tant qu'il en reste.

## Correctif après build

Next 16, en export statique, écrit certains fichiers de navigation sous `__next.<segment>/__PAGE__.txt`, alors que le navigateur les demande sous `__next.<segment>.__PAGE__.txt`. Résultat : des erreurs 404 dans la console. `scripts/postbuild.mjs` copie ces fichiers sous le nom attendu ; il est lancé par `npm run build`.

## Mise en ligne sur Cloudflare Pages

1. Pousser le dossier sur un dépôt Git, puis créer un projet Pages relié à ce dépôt.
2. Commande de build : `npm run build:release`. Dossier de sortie : `out`.
3. Variables d'environnement : `NODE_VERSION=22` et `NEXT_PUBLIC_SITE_URL=https://votre-domaine` (utilisée pour les liens canoniques, le sitemap et les données structurées).
4. Le build échoue tant qu'il reste des placeholders. C'est voulu.

## Ce qui reste à fournir avant la mise en ligne

- **Contact** : délai de réponse ; les deux variables d'e-mail.
- **Fondateurs** : photos de Jason et Jerf.
- **À confirmer** (`[confirm]`) : accompagnement des premières semaines, hébergement local d'Odoo utilisable sans Internet, durée écrite dans le devis, sites en anglais.
- **Mentions légales et confidentialité** : adresse postale, puis forme juridique et immatriculation quand elles existeront. Le texte doit être relu par un professionnel du droit.
- **Domaine** : `NEXT_PUBLIC_SITE_URL`.

La liste exacte, fichier par fichier : `npm run check:placeholders`.

## Vérifier vite

- `sh scripts/check.sh` : format, types, lint et build (à utiliser sous Windows : `npx` échoue à cause du « & » du dossier).
- `node scripts/smoke.mjs` : clique dans la démo et les onglets, FR et DE, à 1280 et 360 px (le site doit tourner sur le port 4173).
- Version précédente du site : `../site-next-v3/`.

## SEO

- Titres, descriptions et image de partage : `meta` dans les textes, assemblés par `lib/meta.ts`. Données structurées : `lib/schema.ts`.
- Pages par métier (français seulement) : `content/guides.ts` + une route dans `app/(fr)/`. Le plan du site et le pied de page suivent `GUIDES`.
- Mentions légales et confidentialité sont en `noindex`.
- Adresse officielle : `https://www.jerfjason.io` (`lib/site.ts`). Vercel redirige `jerfjason.io` vers `www`, et `vercel.json` redirige `jerf-jason.vercel.app`. Si `www` cesse d'être le domaine principal, changer les deux fichiers.
- `/llms.txt` : résumé pour les assistants IA, généré depuis les textes du site.
- `node scripts/indexnow.mjs` après une mise en ligne : prévient Bing.
- Contrôle après build : `node scripts/seo-test.mjs`.
