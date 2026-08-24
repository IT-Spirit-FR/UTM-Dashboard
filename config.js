/* ============================================================
   CONFIGURATION DU TRACKING UTM — IT-Spirit
   ------------------------------------------------------------
   Ce fichier contient le token GitHub utilisé par la page
   track.html pour enregistrer les clics sous forme d'Issues
   GitHub (qui servent de base de données d'événements).

   >>> ÉTAPE À FAIRE PAR MARINA <<<
   Remplacez la valeur 'VOTRE_TOKEN_ICI' ci-dessous par un
   Fine-grained Personal Access Token GitHub disposant de la
   permission « Issues : Read and Write » sur CE dépôt uniquement.

   Voir le guide détaillé dans le fichier SETUP.md.
   ------------------------------------------------------------
   ⚠️ Note de sécurité : ce token est visible publiquement
   (site statique). Utilisez donc un token à portée LIMITÉE
   (uniquement Issues sur ce repo), jamais un token classique
   avec le scope « repo » complet.
   ============================================================ */

window.UTM_CONFIG = {
  // Token GitHub (Fine-grained PAT, permission Issues:write sur ce repo)
  GITHUB_TOKEN: 'VOTRE_TOKEN_ICI',

  // Propriétaire et nom du dépôt où sont créées les Issues de tracking
  REPO_OWNER: 'IT-Spirit-FR',
  REPO_NAME: 'UTM-Dashboard'
};
