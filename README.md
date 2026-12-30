# sainte_marie_des_anges

# Province Sainte Marie des Anges · OFM RDC

Site vitrine francophone de la Province Sainte Marie des Anges des Frères Mineurs en République Démocratique du Congo.

## Prérequis

- Node.js compatible avec Next.js 16
- npm

## Développement

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Vérification et production

```bash
npm run lint
npm run build
npm run start
```

Le serveur Next.js de production démarre sur le port 3000 par défaut. Le site est hébergé sur Vercel avec le domaine `www.smardc.org` et HTTPS. Les URL canoniques, Open Graph, le plan du site et les règles robots utilisent ce domaine.

## Administration du site

L’interface d’administration est disponible à `/admin/`. Elle utilise Decap CMS, sans compte ni Site ID Decap Turbo, pour modifier les textes, listes, coordonnées, liens, actualités, images et documents de toutes les pages existantes, sans modifier leur mise en page. Chaque enregistrement est un brouillon GitHub proposé dans une pull request vers `main`. Après fusion, les contenus sont reconstruits et publiés par Vercel.

### Configuration GitHub et Vercel

1. Créer une **GitHub App** pour le site. Dans ses permissions de dépôt, accorder **Contents: Read and write**, **Pull requests: Read and write** et **Metadata: Read-only**. Configurer son URL d’accueil sur `https://www.smardc.org` et son URL de callback OAuth sur `https://www.smardc.org/api/auth/callback`. Laisser activée l’expiration des jetons utilisateur : le CMS renouvelle les jetons côté serveur.
2. Installer cette App uniquement sur le dépôt `eljondala/sainte_marie_des_anges`. Garder l’accès aux dépôts sélectionnés, et ne sélectionner que ce dépôt.
3. Ajouter ces variables dans Vercel, pour l’environnement Production :

   | Variable | Valeur |
   | --- | --- |
   | `CMS_SITE_URL` | `https://www.smardc.org` |
   | `GITHUB_CLIENT_ID` | Le Client ID de la GitHub App |
   | `GITHUB_CLIENT_SECRET` | Le secret privé de la GitHub App |
   | `CMS_ALLOWED_GITHUB_USER` | Le nom du compte GitHub autorisé à ouvrir le CMS |

   Ne jamais ajouter le secret GitHub au dépôt ni à une variable `NEXT_PUBLIC_*`. Redéployer après avoir ajouté les variables.
4. Dans les règles de protection de la branche `main`, exiger une pull request et au moins une approbation, interdire les pushs directs et empêcher le contournement des règles. Prévoir un autre compte disposant des droits d’écriture pour approuver les PR : un auteur ne peut pas approuver sa propre PR.
5. Tester `https://www.smardc.org/admin/` avec le compte autorisé. Les modifications ne sont en production qu’après approbation et fusion de la PR ; Vercel déploie ensuite le commit fusionné sur `main`.

Le CMS n’accepte que le compte GitHub défini dans `CMS_ALLOWED_GITHUB_USER` et vérifie aussi son droit d’écriture sur le dépôt. Les permissions fines de la GitHub App et son installation sur ce seul dépôt limitent les droits du jeton. Le Client ID est public ; le secret reste côté serveur. L’interface Decap CMS est chargée depuis la version épinglée sur un CDN. Vercel sert les médias avec une politique CSP sandbox et force le téléchargement des documents téléversés.

## Contenu et fonctionnalités à finaliser avec la Curie

Les textes historiques, coordonnées, effectifs et descriptions de mission présentés sur le site reprennent le cahier de charge fourni pour ce projet. Les informations qui n’étaient pas fournies ne sont pas inventées. Avant publication, la Curie provinciale doit valider les éléments suivants :

- le message signé du Ministre provincial ;
- la liste à jour des fraternités et de leurs diocèses, ainsi que celle des paroisses ;
- les projets actifs et leurs descriptions ;
- les actualités et communiqués datés ;
- les fichiers des livres, statuts, circulaires, décrets et publications ;
- les coordonnées officielles des commissions, les comptes sociaux et les données bancaires éventuelles destinées aux dons.

Le formulaire de contact prépare un courriel dans l’application de messagerie de la personne qui visite le site ; il ne transmet ni ne stocke les données sur un serveur. Le lien de don ouvre un courriel à la Curie : aucun paiement en ligne n’est configuré. L’annuaire, les formulaires de demande et la bibliothèque de téléchargement ne sont pas activés tant que leurs contenus et leurs modalités de protection ne sont pas définis.

## Déploiement

Le déploiement doit être effectué dans le compte d’hébergement de la Province :

1. connecter le dépôt au projet Vercel ;
2. exécuter `npm run build` comme commande de compilation ;
3. utiliser `npm run start` comme commande de démarrage ;
4. rattacher `www.smardc.org`, activer HTTPS et vérifier la configuration DNS ;
5. tester la navigation mobile, le formulaire de contact, les métadonnées, puis `https://www.smardc.org/robots.txt` et `https://www.smardc.org/sitemap.xml`.

La disponibilité DNS du domaine et l’accès au compte d’hébergement ne peuvent pas être vérifiés depuis ce dépôt.
