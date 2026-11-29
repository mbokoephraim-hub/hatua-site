# Enquête « De Kinshasa aux études à l'étranger » · Mettre le projet en marche

Tout est prêt côté site. Il reste **3 réglages à faire avec votre compte Google** (15 minutes), puis les premiers envois.

| Fichier (dossier `research/operations/`) | À quoi il sert |
|---|---|
| `google-apps-script.gs` | Reçoit les réponses, les range dans un tableur et vous envoie un e-mail à chaque réponse |
| `suivi-collecte.xlsx` | Tableau de suivi : zone × genre × section × domaine, rythme par semaine, alertes d'équilibre |
| `plan-diffusion.md` | Plan par pays + messages prêts à envoyer (WhatsApp, Facebook, LinkedIn) |
| `guide-ambassadeurs.md` | Guide à remettre aux ambassadeurs volontaires |

Le questionnaire lui-même est en ligne à `https://research.hatuafoundation.org/enquete/` (30 questions, anonyme, adapté au téléphone, texte d'information et consentement en tête). Tant que l'étape 2 n'est pas faite, la page affiche « ouverture imminente » et l'envoi est désactivé.

## Étape 1 · Créer le tableur (5 min)

1. Sur <https://drive.google.com>, créez un tableur Google. Nommez-le **« HATUA Enquête 300 jeunes »**.
2. Fichier › Importer › Importer le fichier `suivi-collecte.xlsx` › **« Remplacer la feuille de calcul »**. Vous obtenez les onglets Suivi, Réponses, Témoignages, Ambassadeurs.
3. Partagez ce tableur uniquement avec l'équipe de l'enquête. Il contient des réponses : accès restreint, jamais « toute personne disposant du lien ».

## Étape 2 · Brancher le récepteur de réponses et votre e-mail (7 min)

1. Dans le tableur : **Extensions › Apps Script**.
2. Effacez le code existant et collez tout le contenu de `google-apps-script.gs`.
3. En haut du code, remplacez `ADRESSE@EXEMPLE.COM` par l'adresse (ou les adresses, séparées par des virgules) qui doivent recevoir les réponses.
4. **Déployer › Nouveau déploiement › type « Application web »** : *Exécuter en tant que* **Moi**, *Qui a accès* **Tout le monde**. Autorisez l'accès à Google Sheets et à l'envoi d'e-mails (Google affiche un avertissement « application non vérifiée » : *Paramètres avancés › Accéder*, c'est votre propre script).
5. Copiez l'**URL de l'application web** (elle se termine par `/exec`).
6. **Envoyez-moi cette URL** : je la colle dans `src/data/enquete-config.mjs`, je pousse sur la branche, et Hostinger redéploie en 1 à 2 minutes. L'adresse `/exec` n'est pas un mot de passe, mais ne la diffusez pas ailleurs.
7. Facultatif : **Déclencheurs** (icône horloge) › Ajouter un déclencheur › `resumeHebdo` › hebdomadaire : un résumé chaque lundi.

> Si vous modifiez le script plus tard, refaites *Déployer › Gérer les déploiements › modifier › nouvelle version* : l'URL reste la même.

## Étape 3 · Tester avant d'annoncer (obligatoire)

1. Ouvrez `https://research.hatuafoundation.org/enquete/?s=test` sur **un téléphone** et envoyez un questionnaire complet.
2. Vérifiez : une ligne apparaît dans l'onglet *Réponses* (zone et semaine remplies, source = `test`), l'e-mail est arrivé, l'onglet *Suivi* a bougé.
3. Refaites un envoi avec « Oui, en vidéo » + un contact : une ligne apparaît dans *Témoignages* (et seulement là).
4. **Supprimez les lignes de test** (Réponses, Témoignages) avant le lancement.
5. Faites ensuite un **pilote de 10 à 15 jeunes** de confiance : durée réelle, questions mal comprises. Corrigez, puis lancez.

## Étape 4 · Passer la campagne « en cours »

Quand le test est bon, dites-moi « on lance » : je passe la fiche de la campagne à **en cours** avec le bouton de participation, et je republie.

## Rythme conseillé

| Quand | Quoi |
|---|---|
| Cette semaine | Étapes 1 à 3, recrutement des premiers ambassadeurs (guide) |
| Semaines 2-3 | Pilote (10-15 personnes), corrections, ~30 premières réponses |
| Janvier | Lancement général par pays (voir plan de diffusion) |
| Chaque lundi | Revue de l'onglet *Suivi* (15 min) et réorientation de l'effort |
| Mars | Point d'étape : où en est-on par zone, genre, section ? |
| 31 mai 2027 | Clôture de la collecte |
| Juin 2027 | Nettoyage, analyse, article, infographies, restitution |

## Règles à ne pas oublier

- **Anonymat** : n'ajoutez jamais de champ nom, école ou e-mail dans le questionnaire. Le contact de témoignage va dans un onglet à part, il ne doit jamais être recoupé avec les réponses.
- **Mineurs** : la tranche « 17 à 19 ans » peut contenir des mineurs. Le texte d'information demande l'accord d'un parent ou tuteur avant de participer. Pour les témoignages vidéo, une autorisation écrite du parent est indispensable.
- **Aucun chiffre publié avant vérification.** Pas de résultats partiels sur les réseaux pendant la collecte.
- **Données personnelles** : tableur à accès restreint, pas d'export sur des appareils non protégés, suppression des contacts de témoignage après usage.
- **Modifier une question** : changez-la dans `src/data/enquete.mjs`, relancez `node operations/generer.mjs` puis `python3 operations/construire_suivi.py`, et mettez à jour le script et le tableur. Ne changez pas les questions en cours de collecte sans le noter : les réponses ne seraient plus comparables.
