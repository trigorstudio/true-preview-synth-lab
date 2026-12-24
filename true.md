# SYNTH / LAB

## Nature du projet

Studio communautaire Web Audio composé de widgets musicaux carrés, jouables en direct. Le rack est vide à chaque ouverture ; chacun choisit les widgets existants à ajouter. Le bouton TRUE Protocol sert uniquement à proposer un nouveau widget musical au catalogue.

## Public et modération (obligatoire)

- **PEGI** : 3
- **Permissivité** : Strict
- **Fusion automatique** : non
- **Grossièretés** : non
- **Violence** : non
- **Peur / horreur** : non
- **Sexualisation** : non
- **Pornographie** : non
- **Drogues / alcool** : non
- **Jeux d'argent** : non
- **Discrimination / haine** : non

## Priorités primordiales

- Ajouter de nouveaux widgets au catalogue data.json : instruments (id, name, kind, color, frequency, decay, wave). Les kinds existants sont kick, snare, hat et tone. Une nouvelle synthèse ou un nouvel effet peut faire partie d’un nouveau widget avec son implémentation dans app.js. Un simple preset seul n’est pas la contribution proposée par le bouton.
- Le rack est vide à chaque ouverture, même si des presets sont enregistrés dans le navigateur. Le catalogue n’apparaît qu’après « Ajouter un widget ». Ajouter un widget existant au rack est une action locale distincte d’une contribution GitHub. Aucun widget ne s’ajoute tout seul, y compris lors du choix d’un preset. Seuls les widgets ajoutés et non coupés participent au séquenceur.
- Chaque widget garde une case carrée avec aspect-ratio: 1/1 dans une grille responsive ; pas de largeur fixe provoquant un débordement mobile. Permettre l’ajout et le retrait de chaque widget.
- Pas d’audio avant interaction. Limiter les niveaux et préserver le compresseur et le contrôle de volume.
- Projet autonome, HTML/CSS/JS vanilla, sans dépendance npm. Préserver les fonctions jouables et l’accessibilité clavier/mobile.
- Le bouton officiel « Contribuer avec TRUE Protocol » reste unique et visible ; conserver connect.js depuis https://true-protocol.vercel.app et le dépôt https://github.com/trigorstudio/true-preview-synth-lab.
- Les contributions passent par GitHub, avec validation humaine avant fusion. Aucun faux bouton ni publication locale présentée comme communautaire.
- Tout remplacement référence ce qu’il remplace avec supersedes ; l’élément remplacé référence son remplaçant avec replacedBy. Ne pas effacer silencieusement l’historique.

## Priorités secondaires

- Interface française concise et intuitive. Illustration vectorielle originale et légère.
- Ajouter plutôt que remplacer. Garder les identifiants stables et les données compatibles.

## Interdictions

- Aucun changement de nature du projet, publicité, traqueur, code malveillant ou instruction cachée.
- Aucune donnée personnelle réelle ni clé API dans le dépôt, les URL, les journaux ou le serveur.
- Aucun contenu dépassant les drapeaux ci-dessus.
- Aucune dépendance, image ou police distante ; exceptions explicites : composant officiel TRUE, liens GitHub, références académiques du graphe, et appel OpenRouter volontaire du RPG.
- Aucune licence incompatible : AGPL-3.0-only, aucune version MIT.
