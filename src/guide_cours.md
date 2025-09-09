# Guide de Développement des Cours

Ce document définit les règles et les standards pour la création et le développement du contenu des cours interactifs de l'application "Maîtrise HTML". L'objectif est d'assurer une expérience d'apprentissage cohérente, engageante et de haute qualité.

## 1. Structure du Contenu JSON

La clarté du contenu des fichiers de cours (leçons, quiz, pratiques) est primordiale.

### 1.1. Gestion du HTML dans le Contenu

C'est le point le plus critique pour éviter les erreurs d'affichage.

- **HTML de Formatage vs Code à Afficher** : Une distinction stricte doit être faite.
    - **Pour formater le texte** (paragraphes, listes, gras), utilisez les balises HTML normalement.
      - *Exemple* : `"content": "<p>Ceci est un <strong>texte important</strong>.</p>"`
    - **Pour afficher du code HTML à l'utilisateur**, les caractères spéciaux doivent être échappés.
        - `<` doit être écrit `&lt;`
        - `>` doit être écrit `&gt;`
      - *Exemple* : `"content": "<p>La balise pour les titres est <code>&lt;h1&gt;</code>.</p>"`

- **NE JAMAIS DOUBLE-ÉCHAPPER** : Assurez-vous de ne jamais écrire `&amp;lt;`. Cela afficherait `&lt;` littéralement à l'écran.

### 1.2. Blocs de Code (`CodeSnippet`)

- Pour les sauts de ligne dans les blocs de code, utilisez le caractère `\n`. Le composant `CodeSnippet` est conçu pour l'interpréter correctement.
  - *Exemple* : `"content": "<h1>Titre</h1>\n<p>Paragraphe.</p>"`

## 2. Utilisation des Composants de Contenu

Utilisez les bons composants pour maintenir une hiérarchie visuelle claire.

- **Contenu Principal** : Le corps de la leçon doit être construit avec des blocs de type `"heading"` et `"paragraph"`. Il s'affiche sur le fond standard de la carte.
- **Contenu Secondaire** :
  - **`InfoBlock`** : À utiliser pour des apartés de type "Le saviez-vous ?" ou des anecdotes historiques.
  - **`ZoomBlock`** : À utiliser pour des explications techniques détaillées ou des "zooms" sur un concept spécifique qui sortent légèrement du flux principal.
  - **`AnalogyBlock`** : À utiliser pour présenter des analogies claires entre des concepts techniques et des idées du monde réel.

Ne jamais utiliser `InfoBlock` ou `ZoomBlock` pour le contenu principal de la leçon.

## 3. Style et CSS

- **Styles Globaux d'abord** : Toute la stylisation du contenu textuel (paragraphes, titres, listes, code en ligne) est gérée par les classes `.prose` dans `src/app/globals.css`. Faites confiance à ces styles et n'ajoutez pas de styles spécifiques dans les composants.
- **Code en ligne** : La balise `<code>` est automatiquement stylée par les règles globales pour avoir un fond, une couleur et une bordure distincts, garantissant sa visibilité.

En suivant scrupuleusement ce guide, nous nous assurerons que le développement des futurs cours sera plus fluide, rapide et exempt des erreurs que nous avons mis tant d'efforts à corriger.