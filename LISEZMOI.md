# Mes comptes : installation et usage

Application de suivi des dépenses et revenus, en XPF et en euros.
Elle fonctionne hors ligne. Les données restent dans l'appareil qui les a saisies.

## Contenu du dossier

- `index.html` : l'application
- `manifest.json`, `sw.js` : ce qui la rend installable et utilisable hors ligne
- `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` : les icônes

## 1. Mettre l'application en ligne (une seule fois)

Le téléphone a besoin d'une adresse web pour installer l'application. Seul le code est publié. Tes données ne quittent jamais tes appareils.

Avec GitHub Pages (gratuit) :

1. Crée un compte sur github.com.
2. Crée un nouveau dépôt (« New repository »), nommé par exemple `comptes`, en **Public**.
3. Dans le dépôt : « Add file » > « Upload files ». Glisse les 6 fichiers (pas le dossier). Valide avec « Commit changes ».
4. Va dans « Settings » > « Pages ». Source : « Deploy from a branch », branche `main`, dossier `/ (root)`. Enregistre.
5. Après une à deux minutes, l'application est disponible à l'adresse `https://TON-PSEUDO.github.io/comptes/`.

Alternative sans compte de code : app.netlify.com/drop, où tu glisses le dossier entier.

## 2. Installer l'application

- **Android (Chrome)** : ouvre l'adresse, menu ⋮ > « Installer l'application » ou « Ajouter à l'écran d'accueil ».
- **iPhone (Safari)** : ouvre l'adresse, bouton Partager > « Sur l'écran d'accueil ».
- **PC (Chrome ou Edge)** : ouvre l'adresse, puis clique sur l'icône d'installation à droite de la barre d'adresse.

Utilise toujours l'application installée, pas l'onglet du navigateur. Chaque navigateur garde ses propres données.

## 3. Transférer les données du téléphone vers le PC

1. Sur le téléphone : Réglages > « Exporter la sauvegarde ». Le téléphone propose de partager le fichier (mail, Drive, WhatsApp…).
2. Sur le PC : Réglages > « Importer une sauvegarde », puis choisis ce fichier.

L'import fusionne les données. Il ajoute ce qui manque et garde la version la plus récente d'une opération modifiée. Tu peux donc importer le même fichier deux fois sans créer de doublons. Ça marche aussi dans l'autre sens, du PC vers le téléphone.

## 4. Points d'attention

- **La sauvegarde exportée est ta seule copie de secours.** Si tu désinstalles l'application ou effaces les données du navigateur, les données de cet appareil sont perdues. L'application te le rappelle si aucune sauvegarde n'a été faite depuis 7 jours.
- Les montants gardent leur devise d'origine. Les totaux sont convertis à la parité fixe 1 € = 119,33 XPF (1 000 XPF = 8,38 €).
- « Exporter pour Excel (CSV) » produit un fichier lisible dans Excel, avec le point-virgule comme séparateur. Il sert à l'analyse, pas à la restauration.

## 5. Sécurité

- **Code PIN** (Réglages > Code PIN) : demandé à chaque ouverture, puis quand l'application revient de l'arrière-plan après le délai choisi. Après 5 erreurs, une attente s'impose, et elle double à chaque nouvelle erreur. Code oublié : la seule issue est d'effacer les données de l'appareil puis de réimporter une sauvegarde.
- **Sauvegardes chiffrées** : chaque export demande un mot de passe (8 caractères minimum). Le fichier est chiffré (AES-256) et illisible sans ce mot de passe. Un mot de passe perdu ne peut pas être récupéré. Les anciennes sauvegardes non chiffrées restent importables.
- Le code PIN n'est jamais inclus dans les sauvegardes. Il faut l'activer sur chaque appareil.
- Active la double authentification sur ton compte GitHub : c'est lui qui contrôle le code de l'application.

## 6. Mettre à jour l'application

Remplace les fichiers sur GitHub, puis change le numéro de version (`comptes-v3`, etc.) dans `sw.js`. Les appareils récupèrent la nouvelle version à l'ouverture suivante, avec connexion. Les données ne sont pas touchées.
