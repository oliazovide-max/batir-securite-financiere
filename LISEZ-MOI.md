# Bâtir ma sécurité financière — mise en ligne sur Netlify

Ce dossier contient le site complet en 6 langues (français, anglais, espagnol, portugais, arabe, chinois), les capsules vidéo, le jeu « Le bon pot ! » et l'assistant IA.

- `site/` : le site (page, langues `lang-xx.js`, vidéos, jeu, application installable, icônes)
- `netlify/functions/assistant.mjs` : l'assistant IA (la clé reste côté serveur)
- `netlify.toml` et `package.json` : réglages pour Netlify

## Mise en ligne (même démarche que L'assiette en équilibre)

1. **GitHub Desktop** : File → Add local repository → choisir ce dossier → « create a repository » → Publish repository (laisser « Keep this code private » coché).
2. **Netlify** : Add new project → Import an existing project → GitHub → choisir le dépôt → Deploy.
3. **Clé** : Project configuration → Environment variables → Add a variable → nom `ANTHROPIC_API_KEY`, valeur : votre clé. Ne collez jamais la clé dans un clavardage ni dans une capture d'écran.
4. **Redéployer** (étape importante) : Deploys → Trigger deploy → Deploy project. La clé n'est prise en compte qu'après ce nouveau déploiement.
5. **Rendre public** : si le lien du site demande de se connecter à Netlify, cliquez sur « Make public » (comme pour L'assiette), puis vérifiez dans une fenêtre de navigation privée.

## Vérifier l'assistant IA (2 minutes)

1. Ouvrez l'adresse de votre site suivie de `/api/assistant` (exemple : `https://votre-site.netlify.app/api/assistant`).
   - Vous voyez `{"ok":true,"key":true}` : tout est prêt.
   - Vous voyez `"key":false` : la clé n'est pas enregistrée ou le site n'a pas été redéployé (étapes 3 et 4).
   - Page introuvable : le dossier `netlify/functions` n'est pas au bon endroit dans le dépôt GitHub.
2. Sur le site, le bouton « Une question ? » apparaît en bas de l'écran. Posez une question : la réponse arrive en quelques secondes, avec des liens vers les modules.

Réglages facultatifs (variables Netlify) : `LIMITE_PAR_VISITEUR` (30 par défaut), `LIMITE_PAR_JOUR` (3000 par défaut).

## Référencement (Google)

Le site est déjà optimisé : adresse par langue (`?lang=en`, `?lang=es`…), balises hreflang, données structurées « Course », image de partage, `robots.txt` et `sitemap.xml`. L'adresse réelle du site y est inscrite automatiquement à chaque déploiement.

Après la mise en ligne : dans Google Search Console, ajoutez le site puis soumettez `sitemap.xml` (comme pour L'assiette).
