# Configuration du Tracking UTM

Ce guide explique comment activer le suivi des **clics** et des **leads**
sur vos liens UTM, directement via GitHub (sans serveur externe).

## Comment ça marche ?

1. Le dashboard génère des **liens trackables** qui passent par la page
   `track.html` avant de rediriger vers la destination finale.
2. À chaque clic, `track.html` enregistre l'événement sous forme d'une
   **Issue GitHub** (avec le label `tracking`).
3. Un **GitHub Action** s'exécute automatiquement toutes les heures pour
   agréger ces Issues dans le fichier `data/analytics.json`.
4. La section **📊 Analytics** du dashboard affiche ces statistiques.

---

## Étape 1 : Créer votre Token GitHub

1. Allez sur **GitHub.com** > votre photo de profil (en haut à droite) >
   **Settings**
2. Menu de gauche : **Developer settings** > **Personal access tokens** >
   **Fine-grained tokens**
3. Cliquez sur **Generate new token**
4. **Nom** : `UTM-Dashboard-Tracker`
5. **Expiration** : 1 an
6. **Repository access** : *Only select repositories* > cochez **UTM-Dashboard**
7. **Permissions** : dépliez *Repository permissions*, cherchez **Issues** et
   passez-la sur **Read and write**
8. Cliquez **Generate token** puis **copiez** le token affiché (il commence
   par `github_pat_...`). ⚠️ Il ne sera plus affiché ensuite.

---

## Étape 2 : Configurer le token

1. Ouvrez le fichier **`config.js`** à la racine de ce dépôt
   (bouton crayon ✏️ sur GitHub pour l'éditer directement).
2. Remplacez `VOTRE_TOKEN_ICI` par le token que vous venez de copier :
   ```js
   window.UTM_CONFIG = {
     GITHUB_TOKEN: 'github_pat_xxxxxxxxxxxxxxxxxxxx',
     REPO_OWNER: 'IT-Spirit-FR',
     REPO_NAME: 'UTM-Dashboard'
   };
   ```
3. Cliquez **Commit changes** pour enregistrer.

> ⚠️ **Sécurité** : comme le site est public, ce token est visible.
> C'est pourquoi on utilise un token *Fine-grained* limité à la seule
> permission **Issues** sur ce seul dépôt. En cas de doute, révoquez-le
> depuis GitHub et générez-en un nouveau — cela prend 2 minutes.

---

## Étape 3 : Utiliser les liens trackables

1. Dans le dashboard, ouvrez le **Générateur UTM**.
2. Activez l'option **« Lien trackable »**.
3. Copiez le lien généré (il pointe vers `track.html?...`) et utilisez-le
   dans vos newsletters / campagnes à la place du lien direct.
4. Chaque clic sur ce lien sera enregistré automatiquement.

### Suivre aussi les leads (formulaires)
Pour compter une **soumission de formulaire** comme un *lead*, utilisez un
lien trackable en ajoutant `&event=lead` et en le mettant comme URL de
redirection / de confirmation de votre formulaire.

---

## Étape 3 bis : Activer l'agrégation automatique (workflow GitHub Actions)

> ⚠️ À faire **une seule fois**. Le fichier du workflow n'a pas pu être
> déposé automatiquement au bon endroit (permission GitHub particulière).
> Il est fourni à la racine sous le nom **`aggregate.workflow.yml`**.

Pour l'activer, créez le fichier au bon emplacement :

1. Sur GitHub, ouvrez le fichier **`aggregate.workflow.yml`** (racine du dépôt)
   et **copiez tout son contenu**.
2. Cliquez sur **Add file** > **Create new file**.
3. Nommez le fichier exactement : `.github/workflows/aggregate.yml`
   (GitHub créera automatiquement les dossiers).
4. **Collez** le contenu copié, puis **Commit changes**.
5. (Optionnel) Supprimez ensuite `aggregate.workflow.yml` à la racine.

Le workflow apparaîtra dans l'onglet **Actions** et s'exécutera chaque heure.
Il utilise le `GITHUB_TOKEN` automatique de GitHub Actions — **aucun token
personnel n'est nécessaire** pour cette étape.

---

## Étape 4 : Voir les analytics

- Les données sont agrégées **toutes les heures** par le GitHub Action
  (`.github/workflows/aggregate.yml`).
- Pour forcer une mise à jour immédiate : onglet **Actions** du dépôt >
  workflow *« Agrégation Analytics UTM »* > **Run workflow**.
- Consultez ensuite la section **📊 Analytics** dans le dashboard.

---

## Questions fréquentes

**Rien ne s'affiche dans Analytics ?**
- Vérifiez que le token est bien configuré dans `config.js`.
- Vérifiez qu'au moins un clic a eu lieu sur un lien trackable.
- Attendez l'agrégation horaire ou lancez le workflow manuellement.

**Puis-je supprimer les Issues de tracking ?**
- Oui, mais elles constituent l'historique des événements. Si vous les
  supprimez, les statistiques correspondantes disparaîtront à la prochaine
  agrégation. Vous pouvez les fermer (close) sans problème : elles restent
  comptabilisées.
