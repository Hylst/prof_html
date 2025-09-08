
export type LessonType = 'lesson' | 'quiz' | 'practice';

export type Lesson = {
  id: string;
  type: LessonType;
  title: string;
  duration: string;
  level: number;
  module: number;
  unlockedBy?: string;
  // For 'lesson' type
  content?: string;
  // For 'practice' type
  instructions?: string;
  initialCode?: string;
  solution?: string;
  // For 'quiz' type
  questions?: {
    question: string;
    options: string[];
    correctAnswer: number;
  }[];
};

export type Module = {
  title: string;
  moduleNumber: number;
  lessons: Lesson[];
  unlockedBy?: string;
};

export const lessonsData: Lesson[] = [
    // Module 1
    {
        id: 'L1M1',
        type: 'practice',
        title: 'Fondations : Structure de Base',
        duration: '10 min',
        level: 1,
        module: 1,
        instructions: "Le document HTML de base a besoin d'une structure ! Ajoutez une balise `<h1>` avec le texte 'Bonjour, le Monde !' dans le `<body>` pour compléter le défi.",
        initialCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Ma Première Page</title>
  </head>
  <body>
    <!-- Votre code ici -->
  </body>
</html>`,
        solution: `<!DOCTYPE html>
<html>
  <head>
    <title>Ma Première Page</title>
  </head>
  <body>
    <h1>Bonjour, le Monde !</h1>
  </body>
</html>`
    },
    {
        id: 'L1M2',
        type: 'practice',
        title: 'Les balises de texte : Titres et Paragraphes',
        duration: '8 min',
        level: 1,
        module: 1,
        instructions: "Ajoutez un paragraphe (`<p>`) sous le titre `h1` avec le texte de votre choix.",
        initialCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Titres et Paragraphes</title>
  </head>
  <body>
    <h1>Mon Premier Titre</h1>
    <!-- Votre paragraphe ici -->
  </body>
</html>`,
        solution: `<!DOCTYPE html>
<html>
  <head>
    <title>Titres et Paragraphes</title>
  </head>
  <body>
    <h1>Mon Premier Titre</h1>
    <p>Ceci est mon premier paragraphe en HTML.</p>
  </body>
</html>`,
        unlockedBy: 'L1M1',
    },
    // Module 2
    {
        id: 'L2M1',
        type: 'practice',
        title: 'Créer des hyperliens',
        duration: '7 min',
        level: 2,
        module: 2,
        instructions: "Transformez le texte 'Visitez Google' en un lien hypertexte qui pointe vers 'https://www.google.com'.",
        initialCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Les Liens</title>
  </head>
  <body>
    <p>Visitez Google</p>
  </body>
</html>`,
        solution: `<!DOCTYPE html>
<html>
  <head>
    <title>Les Liens</title>
  </head>
  <body>
    <p><a href="https://www.google.com">Visitez Google</a></p>
  </body>
</html>`,
        unlockedBy: 'L1M2'
    },
     {
        id: 'L2M2',
        type: 'practice',
        title: 'Insérer des images',
        duration: '10 min',
        level: 2,
        module: 2,
        instructions: "Insérez une image dans la page. Utilisez l'URL 'https://picsum.photos/400/200' pour la source.",
        initialCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Les Images</title>
  </head>
  <body>
    <h1>Une belle image :</h1>
    <!-- Votre code d'image ici -->
  </body>
</html>`,
        solution: `<!DOCTYPE html>
<html>
  <head>
    <title>Les Images</title>
  </head>
  <body>
    <h1>Une belle image :</h1>
    <img src="https://picsum.photos/400/200" alt="Une image aléatoire de Picsum Photos">
  </body>
</html>`,
        unlockedBy: 'L2M1'
    },
    {
        id: 'L2M3',
        type: 'practice',
        title: 'Attributs d\'image pour l\'accessibilité',
        duration: '8 min',
        level: 2,
        module: 2,
        instructions: "Ajoutez un attribut `alt` à l'image avec une description appropriée. C'est crucial pour l'accessibilité !",
        initialCode: `<!DOCTYPE html>
<html>
  <head>
    <title>Accessibilité des Images</title>
  </head>
  <body>
    <img src="https://picsum.photos/400/200">
  </body>
</html>`,
        solution: `<!DOCTYPE html>
<html>
  <head>
    <title>Accessibilité des Images</title>
  </head>
  <body>
    <img src="https://picsum.photos/400/200" alt="Image aléatoire provenant de Picsum Photos">
  </body>
</html>`,
        unlockedBy: 'L2M2'
    },
    // Module 3
    {
        id: 'L3M1',
        type: 'lesson',
        title: 'Introduction aux Listes',
        duration: '10 min',
        level: 3,
        module: 3,
        content: `
          <p>Les listes sont un moyen fondamental de structurer l'information en HTML. Elles permettent de regrouper des éléments liés de manière claire et sémantique. Il existe deux types principaux de listes que vous utiliserez constamment.</p>
          <br/>
          <h3 class="font-headline text-xl font-semibold">1. Listes Non Ordonnées (<code>&lt;ul&gt;</code>)</h3>
          <p>Utilisez une liste non ordonnée lorsque l'ordre des éléments n'a pas d'importance. Chaque élément de la liste est marqué par une puce (un point, un cercle, etc.). La liste est créée avec la balise <code>&lt;ul&gt;</code> (unordered list), et chaque élément est défini par la balise <code>&lt;li&gt;</code> (list item).</p>
          <pre class="bg-muted/50 p-4 rounded-lg my-4"><code class="language-html">&lt;ul&gt;
  &lt;li&gt;Pommes&lt;/li&gt;
  &lt;li&gt;Oranges&lt;/li&gt;
  &lt;li&gt;Bananes&lt;/li&gt;
&lt;/ul&gt;</code></pre>
          
          <h3 class="font-headline text-xl font-semibold">2. Listes Ordonnées (<code>&lt;ol&gt;</code>)</h3>
          <p>Utilisez une liste ordonnée lorsque l'ordre des éléments est important, comme pour des instructions ou un classement. Chaque élément est automatiquement numéroté. La liste est créée avec la balise <code>&lt;ol&gt;</code> (ordered list), et les éléments sont également définis avec <code>&lt;li&gt;</code>.</p>
          <pre class="bg-muted/50 p-4 rounded-lg my-4"><code class="language-html">&lt;ol&gt;
  &lt;li&gt;Première étape&lt;/li&gt;
  &lt;li&gt;Deuxième étape&lt;/li&gt;
  &lt;li&gt;Troisième étape&lt;/li&gt;
&lt;/ol&gt;</code></pre>

          <div class="p-4 border-l-4 border-accent bg-accent/10 my-4 rounded-r-lg">
            <h4 class="font-bold">Astuce !</h4>
            <p>Le véritable pouvoir des listes réside dans leur sémantique. En utilisant <code>&lt;ul&gt;</code> ou <code>&lt;ol&gt;</code>, vous indiquez aux navigateurs et aux lecteurs d'écran que ces éléments sont regroupés, ce qui améliore considérablement l'accessibilité et le référencement.</p>
          </div>
          <p>Maintenant, passons à la pratique pour solidifier ces connaissances !</p>
        `,
        unlockedBy: 'L2M3',
    },
    {
        id: 'L3M2',
        type: 'practice',
        title: 'Pratique : Listes Ordonnées et Non Ordonnées',
        duration: '12 min',
        level: 3,
        module: 3,
        instructions: "Créez une liste non ordonnée de vos 3 fruits préférés, puis une liste ordonnée des étapes pour faire du café.",
        initialCode: `<!DOCTYPE html>
<html>
<head>
  <title>Pratique des listes</title>
</head>
<body>
  <h1>Mes listes</h1>
  <!-- Votre liste de fruits ici -->
  <!-- Votre liste d'étapes ici -->
</body>
</html>`,
        solution: `<!DOCTYPE html>
<html>
<head>
  <title>Pratique des listes</title>
</head>
<body>
  <h1>Mes listes</h1>
  <h2>Fruits préférés</h2>
  <ul>
    <li>Fraise</li>
    <li>Banane</li>
    <li>Framboise</li>
  </ul>
  <h2>Comment faire du café</h2>
  <ol>
    <li>Moudre les grains</li>
    <li>Faire bouillir l'eau</li>
    <li>Verser l'eau sur le café</li>
    <li>Déguster</li>
  </ol>
</body>
</html>`,
        unlockedBy: 'L3M1'
    },
    {
        id: 'L3M3',
        type: 'quiz',
        title: 'Quiz : Les Listes',
        duration: '5 min',
        level: 3,
        module: 3,
        questions: [
            {
                question: "Quelle balise est utilisée pour créer un élément dans une liste ?",
                options: ["<item>", "<li>", "<dl>", "<list>"],
                correctAnswer: 1
            },
            {
                question: "Quelle est la différence entre `<ol>` et `<ul>` ?",
                options: ["`<ol>` est pour les listes longues, `<ul>` pour les courtes", "`<ol>` crée une liste ordonnée (numérotée), `<ul>` une liste non ordonnée (à puces)", "Il n'y a pas de différence", "`<ol>` est obsolète"],
                correctAnswer: 1
            },
            {
                question: "Peut-on imbriquer des listes les unes dans les autres ?",
                options: ["Oui", "Non"],
                correctAnswer: 0
            }
        ],
        unlockedBy: 'L3M2'
    },
    // Module 4: Tableaux
    {
        id: 'L4M1',
        type: 'practice',
        title: 'Créer un Tableau Simple',
        duration: '10 min',
        level: 4,
        module: 4,
        instructions: "Créez un tableau 2x2 simple en utilisant les balises `<table>`, `<tr>`, et `<td>`.",
        initialCode: `<!DOCTYPE html>
<html>
<head><title>Tableaux</title></head>
<body>
  <h1>Mon Premier Tableau</h1>
  <!-- Votre tableau ici -->
</body>
</html>`,
        solution: `<!DOCTYPE html>
<html>
<head><title>Tableaux</title></head>
<body>
  <h1>Mon Premier Tableau</h1>
  <table>
    <tr>
      <td>Ligne 1, Cellule 1</td>
      <td>Ligne 1, Cellule 2</td>
    </tr>
    <tr>
      <td>Ligne 2, Cellule 1</td>
      <td>Ligne 2, Cellule 2</td>
    </tr>
  </table>
</body>
</html>`,
        unlockedBy: 'L3M3'
    },
    {
        id: 'L4M2',
        type: 'practice',
        title: 'En-têtes de Tableau',
        duration: '8 min',
        level: 4,
        module: 4,
        instructions: "Ajoutez une ligne d'en-tête à votre tableau en utilisant les balises `<thead>`, `<th>`.",
        initialCode: `<!DOCTYPE html>
<html>
<head><title>Tableaux avec En-têtes</title></head>
<body>
  <table>
    <tr>
      <td>Prénom</td>
      <td>Nom</td>
    </tr>
    <tr>
      <td>John</td>
      <td>Doe</td>
    </tr>
  </table>
</body>
</html>`,
        solution: `<!DOCTYPE html>
<html>
<head><title>Tableaux avec En-têtes</title></head>
<body>
  <table>
    <thead>
      <tr>
        <th>Prénom</th>
        <th>Nom</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>John</td>
        <td>Doe</td>
      </tr>
    </tbody>
  </table>
</body>
</html>`,
        unlockedBy: 'L4M1'
    },
    {
        id: 'L4M3',
        type: 'quiz',
        title: 'Quiz : Les Tableaux',
        duration: '5 min',
        level: 4,
        module: 4,
        questions: [
            { question: "Quelle balise définit une ligne dans un tableau HTML ?", options: ["<td>", "<tr>", "<th>", "<table>"], correctAnswer: 1 },
            { question: "Quelle balise est utilisée pour les cellules d'en-tête d'un tableau ?", options: ["<head>", "<td>", "<th>", "<header>"], correctAnswer: 2 }
        ],
        unlockedBy: 'L4M2'
    },
    // Module 5: Formulaires - Partie 1
    {
        id: 'L5M1',
        type: 'lesson',
        title: 'Introduction aux Formulaires',
        duration: '12 min',
        level: 5,
        module: 5,
        content: "<p>Les formulaires sont l'un des principaux points d'interaction sur le web. Ils permettent aux utilisateurs de saisir des données, comme du texte, des choix, etc. Un formulaire est défini par la balise <code>&lt;form&gt;</code>. À l'intérieur, vous utiliserez diverses balises d'entrée (<code>&lt;input&gt;</code>) pour collecter les données.</p>",
        unlockedBy: 'L4M3'
    },
    {
        id: 'L5M2',
        type: 'practice',
        title: 'Champs de Texte et Labels',
        duration: '10 min',
        level: 5,
        module: 5,
        instructions: "Créez un champ de texte pour un prénom avec un `label` correspondant. Liez le label au champ avec l'attribut `for`.",
        initialCode: `<!DOCTYPE html>
<html>
<body>
  <form>
    <!-- Votre code ici -->
  </form>
</body>
</html>`,
        solution: `<!DOCTYPE html>
<html>
<body>
  <form>
    <label for="fname">Prénom:</label><br>
    <input type="text" id="fname" name="fname">
  </form>
</body>
</html>`,
        unlockedBy: 'L5M1'
    },
    // Module 6: Formulaires - Partie 2
    {
        id: 'L6M1',
        type: 'practice',
        title: 'Cases à Cocher',
        duration: '10 min',
        level: 6,
        module: 6,
        instructions: "Ajoutez une case à cocher avec le label 'J'accepte les termes'.",
        initialCode: `<form>
  <label for="fname">Prénom:</label><br>
  <input type="text" id="fname" name="fname"><br>
  <!-- Votre case à cocher ici -->
</form>`,
        solution: `<form>
  <label for="fname">Prénom:</label><br>
  <input type="text" id="fname" name="fname"><br>
  <input type="checkbox" id="terms" name="terms">
  <label for="terms">J'accepte les termes</label>
</form>`,
        unlockedBy: 'L5M2'
    },
    {
        id: 'L6M2',
        type: 'quiz',
        title: 'Quiz : Formulaires',
        duration: '5 min',
        level: 6,
        module: 6,
        questions: [
            { question: "Quel attribut `input` est utilisé pour un champ de mot de passe ?", options: ["text", "password", "secure", "hidden"], correctAnswer: 1 },
            { question: "La balise `<label>` améliore :", options: ["Le style", "L'accessibilité", "La vitesse", "Rien"], correctAnswer: 1 }
        ],
        unlockedBy: 'L6M1'
    },
    // Module 7: Sémantique
    {
        id: 'L7M1',
        type: 'lesson',
        title: 'HTML Sémantique',
        duration: '15 min',
        level: 7,
        module: 7,
        content: "<p>Le HTML sémantique consiste à utiliser des balises HTML qui décrivent le sens du contenu qu'elles renferment. Des balises comme <code>&lt;header&gt;</code>, <code>&lt;footer&gt;</code>, <code>&lt;article&gt;</code>, et <code>&lt;nav&gt;</code> donnent une structure et un sens à votre document, ce qui est crucial pour l'accessibilité et le SEO.</p>",
        unlockedBy: 'L6M2'
    },
    {
        id: 'L7M2',
        type: 'practice',
        title: 'Structurer une Page',
        duration: '15 min',
        level: 7,
        module: 7,
        instructions: "Structurez la page en utilisant les balises `<header>`, `<main>`, et `<footer>`.",
        initialCode: `<div>
  <h1>Mon Site Web</h1>
</div>
<div>
  <p>Contenu principal...</p>
</div>
<div>
  <p>Copyright 2024</p>
</div>`,
        solution: `<header>
  <h1>Mon Site Web</h1>
</header>
<main>
  <p>Contenu principal...</p>
</main>
<footer>
  <p>Copyright 2024</p>
</footer>`,
        unlockedBy: 'L7M1'
    },
    // Module 8: Multimédia
    {
        id: 'L8M1',
        type: 'practice',
        title: 'Intégrer de l\'Audio',
        duration: '10 min',
        level: 8,
        module: 8,
        instructions: "Intégrez un fichier audio dans la page en utilisant la balise `<audio>` avec les contrôles activés.",
        initialCode: `<h1>Écoutez ce son</h1>
<!-- Votre code audio ici -->`,
        solution: `<h1>Écoutez ce son</h1>
<audio controls>
  <source src="https://www.w3schools.com/html/horse.ogg" type="audio/ogg">
  Votre navigateur ne supporte pas l'élément audio.
</audio>`,
        unlockedBy: 'L7M2'
    },
    {
        id: 'L8M2',
        type: 'practice',
        title: 'Intégrer une Vidéo',
        duration: '10 min',
        level: 8,
        module: 8,
        instructions: "Intégrez un fichier vidéo avec les contrôles. Utilisez une largeur de 320 et une hauteur de 240.",
        initialCode: `<h1>Regardez cette vidéo</h1>
<!-- Votre code vidéo ici -->`,
        solution: `<h1>Regardez cette vidéo</h1>
<video width="320" height="240" controls>
  <source src="https://www.w3schools.com/html/movie.mp4" type="video/mp4">
  Votre navigateur ne supporte pas la balise vidéo.
</video>`,
        unlockedBy: 'L8M1'
    },
    // Module 9: SEO & Métadonnées
    {
        id: 'L9M1',
        type: 'lesson',
        title: 'Introduction au SEO',
        duration: '15 min',
        level: 9,
        module: 9,
        content: "<p>Le SEO (Search Engine Optimization) est l'art d'optimiser votre site pour qu'il soit mieux classé dans les moteurs de recherche comme Google. Un bon HTML est la base d'un bon SEO. Cela inclut l'utilisation de balises de titre pertinentes (<code>&lt;title&gt;</code>), de méta-descriptions et d'un HTML sémantique propre.</p>",
        unlockedBy: 'L8M2'
    },
    {
        id: 'L9M2',
        type: 'practice',
        title: 'Ajouter des Méta-balises',
        duration: '10 min',
        level: 9,
        module: 9,
        instructions: "Ajoutez une balise meta `description` à votre page avec un contenu descriptif.",
        initialCode: `<!DOCTYPE html>
<html>
<head>
  <title>Ma Page Optimisée</title>
  <!-- Votre meta description ici -->
</head>
<body>
  <h1>Contenu de la Page</h1>
</body>
</html>`,
        solution: `<!DOCTYPE html>
<html>
<head>
  <title>Ma Page Optimisée</title>
  <meta name="description" content="Ceci est une page d'exemple pour apprendre le SEO en HTML.">
</head>
<body>
  <h1>Contenu de la Page</h1>
</body>
</html>`,
        unlockedBy: 'L9M1'
    },
    {
        id: 'L9M3',
        type: 'quiz',
        title: 'Quiz : SEO et HTML',
        duration: '5 min',
        level: 9,
        module: 9,
        questions: [
            { question: "À quoi sert la balise `<meta name=\"description\">` ?", options: ["À afficher une description sur la page", "À fournir un résumé pour les moteurs de recherche", "À cacher la page de Google", "À styliser le texte"], correctAnswer: 1 },
            { question: "La balise `<title>` est-elle importante pour le SEO ?", options: ["Non, elle n'est pas visible", "Oui, c'est un des facteurs les plus importants", "Seulement pour les images", "Non, seuls les `<h1>` comptent"], correctAnswer: 1 }
        ],
        unlockedBy: 'L9M2'
    },
    // Module 10: Responsive Design
    {
        id: 'L10M1',
        type: 'lesson',
        title: 'Principes du Responsive Design',
        duration: '15 min',
        level: 10,
        module: 10,
        content: "<p>Le responsive design vise à créer des pages web qui s'affichent bien sur tous les appareils (ordinateurs, tablettes, mobiles). En HTML, la première étape est d'inclure la balise meta `viewport`, qui indique au navigateur comment contrôler les dimensions et l'échelle de la page.</p>",
        unlockedBy: 'L9M3'
    },
    {
        id: 'L10M2',
        type: 'practice',
        title: 'La Méta-balise Viewport',
        duration: '5 min',
        level: 10,
        module: 10,
        instructions: "Ajoutez la méta-balise `viewport` essentielle pour le responsive design dans la section `<head>`.",
        initialCode: `<!DOCTYPE html>
<html>
<head>
  <title>Ma Page Responsive</title>
</head>
<body>
  <h1>Contenu</h1>
</body>
</html>`,
        solution: `<!DOCTYPE html>
<html>
<head>
  <title>Ma Page Responsive</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body>
  <h1>Contenu</h1>
</body>
</html>`,
        unlockedBy: 'L10M1'
    },
    {
        id: 'L10M3',
        type: 'practice',
        title: 'Images responsives avec `<picture>`',
        duration: '15 min',
        level: 10,
        module: 10,
        instructions: "Utilisez la balise `<picture>` pour servir différentes images en fonction de la taille de l'écran. (Pour cet exercice, nous allons simuler avec des `min-width`, même si les images sont les mêmes).",
        initialCode: `<!-- Affichez une image responsive -->`,
        solution: `<picture>
  <source media="(min-width: 650px)" srcset="https://picsum.photos/600/400">
  <source media="(min-width: 465px)" srcset="https://picsum.photos/400/300">
  <img src="https://picsum.photos/300/200" alt="Image responsive">
</picture>`,
        unlockedBy: 'L10M2'
    },
    // Module 11: Comment le Web Fonctionne
    {
        id: 'L11M1',
        type: 'lesson',
        title: 'Client, Serveur et HTTP',
        duration: '15 min',
        level: 11,
        module: 11,
        content: "<p>Le Web fonctionne sur un modèle client-serveur. Votre navigateur (le client) envoie une requête (via HTTP) à un serveur, qui est un ordinateur stockant les sites web. Le serveur renvoie alors les fichiers (HTML, CSS, JS) au client, qui les affiche. C'est la base de toute navigation sur le web !</p>",
        unlockedBy: 'L10M3'
    },
    {
        id: 'L11M2',
        type: 'quiz',
        title: 'Quiz : Concepts du Web',
        duration: '5 min',
        level: 11,
        module: 11,
        questions: [
            { question: "Dans le modèle client-serveur, qu'est-ce que le navigateur ?", options: ["Le serveur", "Le client", "Le protocole", "Le réseau"], correctAnswer: 1 },
            { question: "Que signifie HTTP ?", options: ["HyperText Transfer Protocol", "Home Tool Transfer Protocol", "HyperText Translation Protocol", "HyperText Type Protocol"], correctAnswer: 0 }
        ],
        unlockedBy: 'L11M1'
    },
    // Module 12: API et Intégrations
    {
        id: 'L12M1',
        type: 'lesson',
        title: 'Intégrer du Contenu Externe',
        duration: '10 min',
        level: 12,
        module: 12,
        content: "<p>HTML permet d'intégrer facilement du contenu provenant d'autres sites en utilisant des balises comme <code>&lt;iframe&gt;</code>. Cela est couramment utilisé pour intégrer des cartes (Google Maps), des vidéos (YouTube), ou des publications de réseaux sociaux.</p>",
        unlockedBy: 'L11M2'
    },
    {
        id: 'L12M2',
        type: 'practice',
        title: 'Intégrer une Carte avec `<iframe>`',
        duration: '10 min',
        level: 12,
        module: 12,
        instructions: "Intégrez une carte Google Maps en utilisant un `<iframe>`. Utilisez le code d'intégration fourni.",
        initialCode: `<h1>Notre Emplacement</h1>
<!-- Votre iframe ici -->`,
        solution: `<h1>Notre Emplacement</h1>
<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2625.00143837397!2d2.292292615674391!3d48.85837007928746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e2964e34e2d%3A0x8ddca9ee380ef7e0!2sTour%20Eiffel!5e0!3m2!1sfr!2sfr!4v1672526848281!5m2!1sfr!2sfr" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`,
        unlockedBy: 'L12M1'
    }
];

const moduleDefinitions: Omit<Module, 'lessons'>[] = [
    { title: 'Module 1 : Les Fondations du HTML', moduleNumber: 1 },
    { title: 'Module 2 : Liens et Images', moduleNumber: 2, unlockedBy: 'L1M2' },
    { title: 'Module 3 : Listes et Sémantique', moduleNumber: 3, unlockedBy: 'L2M3' },
    { title: 'Module 4 : Tableaux de Données', moduleNumber: 4, unlockedBy: 'L3M3' },
    { title: 'Module 5 : Formulaires Interactifs - Partie 1', moduleNumber: 5, unlockedBy: 'L4M3' },
    { title: 'Module 6 : Formulaires Interactifs - Partie 2', moduleNumber: 6, unlockedBy: 'L5M2' },
    { title: 'Module 7 : HTML Sémantique pour la Structure', moduleNumber: 7, unlockedBy: 'L6M2' },
    { title: 'Module 8 : Multimédia et Finalisation', moduleNumber: 8, unlockedBy: 'L7M2' },
    { title: 'Module 9 : Introduction au SEO et aux Métadonnées', moduleNumber: 9, unlockedBy: 'L8M2'},
    { title: 'Module 10 : Les Bases du Responsive Design en HTML', moduleNumber: 10, unlockedBy: 'L9M3'},
    { title: 'Module 11 : Le Web, Comment Ça Marche ?', moduleNumber: 11, unlockedBy: 'L10M3'},
    { title: 'Module 12 : API et Intégrations HTML', moduleNumber: 12, unlockedBy: 'L11M2'}
];

export const modulesData: Module[] = moduleDefinitions.map(moduleDef => {
    const moduleLessons = lessonsData
        .filter(lesson => lesson.module === moduleDef.moduleNumber);
    
    return {
        ...moduleDef,
        lessons: moduleLessons,
    };
});
