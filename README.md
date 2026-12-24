# SYNTH / LAB

Studio Web Audio composé de widgets musicaux carrés. Le rack est vide à chaque ouverture : **Ajouter un widget** ouvre le catalogue, puis on choisit un instrument pour jouer au clavier ou programmer ses 16 pas. Les cases se rangent selon la largeur disponible et peuvent être retirées individuellement.

## Lancer

Node 24 recommandé, sans dépendance à installer.

```sh
npm run build
npm test
npm start
```

Ouvrir http://127.0.0.1:4173. PORT et HOST sont configurables. Ce projet et ses données sont publics ; le portail privé TRUE Space qui le présente est une application distincte.

## Contribuer

Utiliser le **vrai bouton TRUE Protocol** dans la page. Il ouvre le service officiel et cible ce dépôt. L’app GitHub TRUE Protocol doit avoir accès au dépôt dans les installations du propriétaire ; le composant seul ne prouve pas cette autorisation. Lire [true.md](true.md) avant toute contribution. Les modifications partagées sont proposées sur GitHub, pas sauvegardées dans le stockage local des visiteurs.

Le bouton TRUE sert uniquement à **proposer un nouveau widget musical** au catalogue partagé, pas à sélectionner un instrument existant ni à enregistrer un preset. Ajouter l’instrument dans data.json (id, name, kind, color, frequency, decay, wave) et si nécessaire sa synthèse ou ses contrôles dans app.js. Les kinds existants sont kick, snare, hat et tone. Garder les widgets carrés, le rack vide au chargement et le séquenceur limité aux widgets choisis. Aucun audio avant interaction ; préserver le compresseur et le volume limité.

Les fonctions de jeu et les presets locaux restent dans le navigateur. Un preset change les motifs et les réglages, jamais la sélection de widgets. Seuls les widgets ajoutés jouent ; retirer le dernier arrête le séquenceur. Les touches A S D F G H J K jouent le dernier clavier utilisé (ou le premier clavier ajouté). Aucune synchronisation multijoueur ni contribution communautaire silencieuse.

## Fichiers

- index.html, app.js, rack.js, style.css, base.css, common.js : interface autonome.
- rack.test.js : tests du démarrage vide, du choix de widgets et des motifs.
- data.json : contenu communautaire.
- server.mjs : serveur statique local sans dépendance.
- true.md : directives des contributions TRUE.

Le portail recharge le data.json publié sur main avec un cache et un repli local. Son interface embarquée doit être redéployée pour intégrer les modifications de code ou de nouveaux assets ; ce dépôt reste exécutable indépendamment.

## Licence

[GNU AGPL-3.0-only](LICENSE). Les illustrations originales sont sous la même licence.
