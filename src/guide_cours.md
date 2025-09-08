# Guide de Développement des Cours

Ce document définit les règles et les standards pour la création et le développement du contenu des cours interactifs de l'application "Maîtrise HTML". L'objectif est d'assurer une expérience d'apprentissage cohérente, engageante et de haute qualité.

## 1. Structure d'un Cours

Chaque leçon doit suivre une structure claire et prévisible pour que les utilisateurs puissent facilement naviguer et se concentrer sur l'apprentissage.

- **Titre de la Leçon** : Clair, concis et descriptif.
- **Introduction** : Un paragraphe qui présente le concept et son importance.
- **Objectifs d'apprentissage** : Une liste à puces des compétences que l'utilisateur acquerra.
- **Contenu Principal** : Explications détaillées, décomposées en sections logiques.
- **Défi Interactif** : Un exercice pratique dans l'éditeur de code pour appliquer les connaissances.
- **Résumé** : Un bref récapitulatif des points clés de la leçon.

## 2. Formatage du Contenu

Pour rendre le contenu lisible et engageant, utilisez les conventions de formatage suivantes :

- **Mots-clés et Balises HTML** : Mettre en évidence avec la balise `<code>` et appliquer un style distinctif (par exemple, une couleur différente et un léger fond).
  - *Exemple* : La balise `<h1>` est utilisée pour les titres principaux.
- **Exemples de Code** : Présenter les blocs de code dans des conteneurs stylisés avec coloration syntaxique.
- **Tableaux** : Utiliser des tableaux pour présenter des informations structurées (par exemple, les attributs de balises). Les tableaux doivent être responsives et bien conçus.
- **Schémas et Diagrammes** : Intégrer des SVG ou des images optimisées pour illustrer des concepts complexes comme la structure du DOM.
- **Citations et Astuces** : Utiliser des composants `Alert` ou `Blockquote` stylisés pour faire ressortir des informations importantes ou des conseils.

## 3. Design et Interactivité

L'aspect "gaming" doit être subtil mais motivant.

- **Effets au survol** : Appliquer des animations discrètes (changement de couleur, légère ombre, etc.) sur les éléments interactifs comme les mots-clés ou les exemples pour encourager l'exploration.
- **Barres de Progression** : Utiliser des indicateurs visuels pour montrer l'avancement dans un module ou une leçon.
- **Badges et Récompenses** : Débloquer des badges (SVG ou icônes) après avoir terminé des modules ou des défis difficiles.
- **Palette de Couleurs** : Utiliser la palette de couleurs définie dans `tailwind.config.ts` pour maintenir la cohérence. Les dégradés doivent être utilisés judicieusement pour attirer l'attention sur les titres ou les boutons d'action principaux.

## 4. Accessibilité

Tout le contenu doit être accessible.

- **Texte alternatif** : Fournir des descriptions `alt` pour toutes les images et schémas.
- **Contraste des couleurs** : S'assurer que le texte a un contraste suffisant avec son arrière-plan.
- **Navigation au clavier** : Tous les éléments interactifs doivent être accessibles et utilisables via le clavier.
- **Sémantique HTML** : Utiliser les balises HTML de manière sémantiquement correcte.

En suivant ce guide, nous nous assurerons que l'application reste cohérente, maintenable et agréable pour les utilisateurs finaux.
