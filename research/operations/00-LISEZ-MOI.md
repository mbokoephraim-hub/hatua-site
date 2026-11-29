# Enquête « De Kinshasa aux études à l'étranger » · Mettre le projet en marche

Les réponses sont reçues **par le site lui-même** (module PHP, comme le module des commentaires du site principal) : pas de Google, pas de tableur à créer. Le tableau de suivi, l'export Excel et le rapport PDF se génèrent à la demande dans la page d'administration.

| Élément | Adresse / fichier |
|---|---|
| Questionnaire (public) | `https://research.hatuafoundation.org/enquete/` |
| Tableau de suivi (équipe, protégé) | `https://research.hatuafoundation.org/enquete/admin/` |
| Réception des réponses | `public/api/enquete.php` (+ `_lib.php`, `enquete-admin.php`) |
| Plan de diffusion et messages | `plan-diffusion.md` |
| Guide des ambassadeurs | `guide-ambassadeurs.md` |
| Variante Google (si un jour utile) | `option-google/` |

## Où vont les données ?
Dans un fichier privé `enquete.sqlite`, rangé **hors du dossier public**, à côté du site : dossier `enquete-data/` (créé automatiquement, au même niveau que `public_html` du sous-domaine). Aucune adresse IP n'est conservée. Les contacts de témoignage sont dans une table à part, sans lien avec les réponses (les réponses sont datées au jour près seulement).

## Ce que le tableau de suivi te donne
- progression (reçues / 300, 7 derniers jours), rythme par semaine ;
- tableaux **zone × genre**, **zone × section aux humanités**, **zone × domaine d'études**, avec alertes (zone trop dominante, en retard, déséquilibre femmes / hommes) ;
- réponses par ambassadeur / canal ;
- répartition de chaque question ;
- **Télécharger le tableur Excel** (onglets *Suivi* et *Réponses*), **CSV**, **contacts de témoignage** (à part) ;
- **Rapport PDF** : bouton « Imprimer › Enregistrer en PDF » du navigateur (mise en page prévue pour l'impression).

## Mise en route (une seule fois, 10 minutes, avec le Gestionnaire de fichiers d'Hostinger)

1. **Attendre le déploiement** de la branche (Hostinger redéploie tout seul après chaque push).
2. Dans le **Gestionnaire de fichiers**, ouvrez le dossier du sous-domaine `research` et repérez son dossier parent (celui qui contient `public_html`). Le module crée `enquete-data/` à cet endroit au premier envoi. Vous pouvez aussi le créer vous-même.
3. Dans `enquete-data/`, **créez le fichier `admin.token`** : une seule ligne, une **phrase secrète longue** de votre choix (au moins 12 caractères, idéalement 4 ou 5 mots). C'est elle qui ouvre le tableau de suivi. **Ne l'écrivez pas dans le dépôt, ne la donnez à personne, ne me l'envoyez pas.** Sans ce fichier, l'accès est refusé (c'est voulu).
4. Facultatif : créez `enquete-data/notify.txt` avec l'adresse e-mail (ou plusieurs, séparées par des virgules) à prévenir à chaque réponse.
5. Dites-moi quand c'est fait : je lance les tests avec vous (étape suivante).

> Si le serveur refuse de créer `enquete-data/`, créez le dossier à la main (droits 700). Si votre hébergement n'exécute pas PHP pour ce sous-domaine, le questionnaire affichera « l'envoi a échoué » : dites-le-moi, on bascule sur la variante Google (`option-google/`).

## Tester avant d'annoncer (obligatoire)

1. Ouvrez `https://research.hatuafoundation.org/enquete/?s=test` **sur un téléphone** : bandeau « MODE TEST ». Remplissez et envoyez un questionnaire. Refaites-le avec « Oui, en vidéo » + un contact (les contacts de test ne sont pas enregistrés).
2. Ouvrez `/enquete/admin/`, entrez votre phrase : vos réponses de test apparaissent, avec la source `test`. Téléchargez l'Excel et le CSV pour vérifier.
3. Cliquez sur **« Supprimer les réponses de test »** (le bouton n'efface que la source `test`).
4. Faites ensuite un **pilote de 10 à 15 jeunes** de confiance : durée réelle, questions mal comprises.
5. Pour **lancer** : dites-moi « on lance ». Je mets `ENQUETE_OUVERTE = true` (fichier `src/data/enquete-config.mjs`), je passe la fiche de campagne à « en cours » avec le bouton de participation, et je republie.

## Connexion avec ÉCHOS (echos.hatuafoundation.org)

Le code de l'application ÉCHOS n'est pas dans ce dépôt : je ne peux pas la modifier d'ici. Deux voies, selon ce que vous voulez :
- **Aujourd'hui** : le tableau de suivi `/enquete/admin/` fait déjà le travail (suivi, Excel, PDF). Mettez-le en favori.
- **Dans ÉCHOS** : pour y afficher « Enquêtes › Diaspora » (comme « Commentaires du site »), ÉCHOS doit lire le module. Le point d'accès existe : `POST /api/enquete-admin.php` (actions `stats`, `export_xlsx`, `export_csv`, `contacts`) protégé par la phrase d'accès. Pour que je construise l'écran ÉCHOS, donnez-moi accès au code ou au dépôt d'ÉCHOS (ou dites-moi son organisation) et je l'intègre.

## Rythme conseillé

| Quand | Quoi |
|---|---|
| Cette semaine | Mise en route, tests, recrutement des premiers ambassadeurs |
| Semaines 2-3 | Pilote (10-15 personnes), corrections, ~30 premières réponses |
| Janvier | Lancement général par pays (voir `plan-diffusion.md`) |
| Chaque lundi | Revue du tableau de suivi (15 min) et réorientation de l'effort |
| Mars | Point d'étape par zone, genre, section |
| 31 mai 2027 | Clôture de la collecte |
| Juin 2027 | Nettoyage, analyse, article, infographies, restitution |

## Règles à ne pas oublier
- **Anonymat** : n'ajoutez jamais de champ nom, école ou e-mail dans le questionnaire. Les contacts de témoignage restent séparés.
- **Sauvegarde** : téléchargez l'Excel chaque semaine et gardez-le dans un endroit privé : c'est votre sauvegarde. Le fichier `enquete-data/enquete.sqlite` fait partie des sauvegardes Hostinger de l'hébergement ; vérifiez qu'elles sont actives.
- **Mineurs** : la tranche « 17 à 19 ans » peut contenir des mineurs. Le texte d'information demande l'accord d'un parent ou tuteur. Pour les vidéos, une autorisation écrite du parent est indispensable.
- **Aucun chiffre publié avant vérification.** Pas de résultats partiels sur les réseaux pendant la collecte.
- **Modifier une question** : changez-la dans `src/data/enquete.mjs`, relancez `node operations/generer.mjs` (met à jour le module PHP), puis redéployez. Ne changez pas les questions en cours de collecte sans le noter : les réponses ne seraient plus comparables.
