# Helvetia Manager

Jeu web séparé de Fortune Léman : bâtir une société en Suisse, signer des contrats et appels d'offres, gérer prix / qualité / marketing / équipe, suivre un cahier des charges et battre la concurrence cantonale.

## Tester localement

Ouvrir `index.html` dans un navigateur, ou servir le dossier :

```bash
cd ~/workspace/projects/helvetia-manager
python3 -m http.server 8765
```

Puis ouvrir `http://localhost:8765`.

## Boucle de jeu

1. Créer la société : nom, canton, secteur, capital.
2. Signer des contrats dans l'onglet Contrats.
3. Régler prix, qualité, marketing et recrutement dans Entreprise.
4. Cliquer **Mois suivant** : revenus, charges, concurrence et événements.
5. Accomplir le cahier des charges et devenir n°1 du canton.

Sauvegarde automatique dans le navigateur (`helvetia-manager-1`). Aucune publication GitHub n'a été faite pour ce premier prototype.

## Logo
Logo original `logo.svg` : H blanc façon bâtiment, croix suisse rouge subtile, montagne, flèche de croissance dorée sur bleu nuit. Favicon : `favicon.svg`. Slogan : « Bâtis · Gagne · Deviens n°1 ».
