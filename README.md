# SYNTH / LAB

Synthétiseur et boîte à rythmes communautaire Web Audio, jouable en direct. Chacun peut proposer un instrument, un preset ou un effet audio.

## Lancer

Node 24 recommandé, sans dépendance à installer.

```sh
npm run build
npm start
```

Ouvrir http://127.0.0.1:4173. PORT et HOST sont configurables. Ce projet et ses données sont publics ; le portail privé TRUE Space qui le présente est une application distincte.

## Contribuer

Utiliser le **vrai bouton TRUE Protocol** dans la page. Il ouvre le service officiel et cible ce dépôt. L’app GitHub TRUE Protocol doit avoir accès au dépôt dans les installations du propriétaire ; le composant seul ne prouve pas cette autorisation. Lire [true.md](true.md) avant toute contribution. Les modifications partagées sont proposées sur GitHub, pas sauvegardées dans le stockage local des visiteurs.

Enrichir data.json : instruments (id, name, kind, color, frequency, decay, wave) et presets (id, name, tempo, effects, patterns). Les kinds existants sont kick, snare, hat et tone. Les nouvelles synthèses ou nouveaux effets nécessitent aussi leur implémentation dans app.js et l’interface. Pas d’audio avant interaction. Limiter les niveaux et préserver le compresseur et le contrôle de volume.

Les fonctions de jeu et les presets locaux restent dans le navigateur. Aucune synchronisation multijoueur ni contribution communautaire silencieuse. 

## Fichiers

- index.html, app.js, style.css, base.css, common.js : interface autonome.
- data.json : contenu communautaire.
- server.mjs : serveur statique local sans dépendance.
- true.md : directives des contributions TRUE.

Le portail recharge le data.json publié sur main avec un cache et un repli local. Son interface embarquée doit être redéployée pour intégrer les modifications de code ou de nouveaux assets ; ce dépôt reste exécutable indépendamment.

## Licence

[GNU AGPL-3.0-only](LICENSE). Les illustrations originales sont sous la même licence.
