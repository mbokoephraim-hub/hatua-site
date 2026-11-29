# HATUA Research & Impact — research.hatuafoundation.org

Sous-domaine du site de HATUA Foundation réservé à la recherche : **campagnes, études, revues de littérature, rapports, notes et données ouvertes**.
Site statique (Astro + Tailwind), même charte que le site principal. Il vit dans le dossier `research/` du dépôt `hatua-site` ; il est construit et déployé **séparément** du site principal.

## Publier une étude, une campagne ou un document

1. Copiez `src/content/recherches/_modele.md` sous un nouveau nom sans « _ » (ex. `etude-orientation-2027.md`). L'adresse de la fiche sera `/r/etude-orientation-2027/`.
2. Remplissez l'en-tête (titre, résumé, type, date, auteurs, thèmes…) puis écrivez le texte en Markdown.
3. Déposez les PDF et les fichiers de données dans `public/documents/etude-orientation-2027/` et listez-les dans `files:` (le poids et le format s'affichent tout seuls).
4. Mettez `draft: false` pour publier, puis déployez (voir plus bas).

Types : `campagne` (avec `status`, `period`, `place`, `population`), `etude`, `revue`, `rapport`, `note`, `donnees`.
Règle de la fondation : **ne jamais publier de chiffre ou de résultat non vérifié.**

## Lancer le site en local

```bash
cd research
npm install
npm run dev      # http://localhost:4321
npm run build    # génère dist/
```

## Mise en place du sous-domaine sur Hostinger (une seule fois)

1. **hPanel › Domaines › Sous-domaines** : créez le sous-domaine `research` pour `hatuafoundation.org` (le DNS se crée automatiquement).
2. **hPanel › Sites web › Ajouter un site web › Importer un dépôt Git** (ou Applications Node.js) : choisissez le dépôt `hatua-site`, puis la branche déployée, et réglez :
   - **Répertoire racine (Root directory)** : `research`
   - **Framework** : Astro — **commande de build** : `npm run build` — **dossier de sortie** : `dist`
   - **Version de Node** : 22 ou plus
   - Variable d'environnement (facultatif) : `SITE_URL=https://research.hatuafoundation.org`
3. Associez ce site au sous-domaine `research.hatuafoundation.org`, activez le **SSL** (certificat gratuit), puis lancez le premier déploiement.
4. Activez le déploiement automatique à chaque push sur la branche, pour ne plus avoir à cliquer sur « Redeploy ».

Le site principal (`hatuafoundation.org`) garde son propre réglage (répertoire racine `/`) : les deux sites ne se mélangent pas.
