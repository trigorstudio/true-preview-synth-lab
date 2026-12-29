# SYNTH / LAB

## Nature du projet

Synthétiseur et boîte à rythmes communautaire Web Audio, jouable en direct. Chacun peut proposer un instrument, un preset ou un effet audio.

## Public et modération (obligatoire)

- **PEGI** : 3
- **Permissivité** : Strict
- **Grossièretés** : non
- **Violence** : non
- **Peur / horreur** : non
- **Sexualisation** : non
- **Pornographie** : non
- **Drogues / alcool** : non
- **Jeux d'argent** : non
- **Discrimination / haine** : non
- **Langue du créateur** : français
- **Exemple de suggestion** : enregistrer et partager mon morceau

## Médias

- **Contributions** : instruments
- **Images** : non

## Priorités primordiales

- Une demande de quelques mots suffit (« un violon ») : TRUE choisit le nom, la couleur et les réglages du son. Le visiteur n’a aucun détail technique à fournir, et son absence n’est jamais un motif de refus.
- Modifications directes du code : enrichir data.json, instruments (id, name, kind, color, frequency, decay, wave) et presets (id, name, tempo, effects, patterns). Les kinds existants sont kick, snare, hat et tone. Les nouvelles synthèses ou nouveaux effets nécessitent aussi leur implémentation dans app.js et l’interface. Pas d’audio avant interaction. Limiter les niveaux et préserver le compresseur et le contrôle de volume.
- Projet autonome, HTML/CSS/JS vanilla, sans dépendance npm. Préserver les fonctions jouables et l’accessibilité clavier/mobile.
- Le bouton officiel « Contribuer avec TRUE Protocol » reste unique et visible ; conserver connect.js depuis https://true-protocol.vercel.app et le dépôt https://github.com/trigorstudio/true-preview-synth-lab.
- Les contributions passent par GitHub. TRUE tente de fusionner automatiquement les contributions approuvées en voie verte ; les autres pull requests ouvertes restent en attente de relecture. Aucun faux bouton ni publication locale présentée comme communautaire.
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
