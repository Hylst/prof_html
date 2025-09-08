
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
        type: 'lesson',
        title: 'Qu\'est-ce que le HTML ?',
        duration: '5 min',
        level: 1,
        module: 1,
        content: `
            <p>Bienvenue dans votre aventure pour maîtriser le HTML !</p>
            <p>HTML signifie <strong>HyperText Markup Language</strong>. Ce n'est pas un langage de programmation, mais un <strong>langage de balisage</strong>. Son rôle est de structurer le contenu d'une page web.</p>
            <p>Imaginez que vous construisez une maison. Le HTML, ce sont les fondations, les murs, le toit. Il définit la structure : "Ceci est un titre", "Ceci est un paragraphe", "Voici une image".</p>
            <div class="p-4 border-l-4 border-accent bg-accent/10 my-4 rounded-r-lg">
              <h4 class="font-bold">À savoir</h4>
              <p>Chaque page web que vous consultez est construite sur une base de HTML.</p>
            </div>
            <p>Dans les prochaines leçons, vous apprendrez à utiliser les "balises" HTML pour construire vos propres pages.</p>
        `
    },
    {
        id: 'L1M2',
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
</html>`,
        unlockedBy: 'L1M1',
    },
    {
        id: 'L1M3',
        type: 'practice',
        title: 'Les balises de texte : Titres et Paragraphes',
        duration: '8 min',
        level: 1,
        module: 1,
        instructions: "Ajoutez un paragraphe (`<p>`) sous le titre `h1` avec le texte 'Ceci est ma première page web.'.",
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
    <p>Ceci est ma première page web.</p>
  </body>
</html>`,
        unlockedBy: 'L1M2',
    },
    {
        id: 'L1M4',
        type: 'quiz',
        title: 'Quiz : Les bases du HTML',
        duration: '5 min',
        level: 1,
        module: 1,
        questions: [
            { question: "Que signifie HTML ?", options: ["Hyper Tool Markup Language", "HyperText Markup Language", "High Tech Modern Language", "HyperText Makeup Language"], correctAnswer: 1 },
            { question: "Quelle balise est utilisée pour le plus grand titre ?", options: ["<h6>", "<heading>", "<h1>", "<head>"], correctAnswer: 2 },
            { question: "À quoi sert la balise `<body>` ?", options: ["Elle contient les méta-informations", "Elle contient tout le contenu visible de la page", "Elle définit le titre de la page", "Elle n'est pas obligatoire"], correctAnswer: 1 }
        ],
        unlockedBy: 'L1M3'
    },
    // Module 2
    {
        id: 'L2M1',
        type: 'lesson',
        title: 'Naviguer sur le Web avec les Liens',
        duration: '7 min',
        level: 2,
        module: 2,
        content: `
            <p>Le web ne serait pas le "web" (la toile) sans les liens ! Les <strong>hyperliens</strong> permettent de naviguer d'une page à une autre.</p>
            <p>La balise pour créer un lien est la balise d'ancre <code>&lt;a&gt;</code>. Elle a besoin d'un attribut crucial : <code>href</code> (hypertext reference), qui spécifie l'URL de destination.</p>
            <pre class="bg-muted/50 p-4 rounded-lg my-4"><code class="language-html">&lt;a href="https://www.google.com"&gt;Visitez Google&lt;/a&gt;</code></pre>
            <p>Le texte entre les balises <code>&lt;a&gt;</code> et <code>&lt;/a&gt;</code> est le texte cliquable qui apparaît sur la page.</p>
        `,
        unlockedBy: 'L1M4'
    },
    {
        id: 'L2M2',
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
        unlockedBy: 'L2M1'
    },
     {
        id: 'L2M3',
        type: 'practice',
        title: 'Insérer des images',
        duration: '10 min',
        level: 2,
        module: 2,
        instructions: "Insérez une image dans la page. Utilisez l'URL 'https://picsum.photos/400/200' pour la source (`src`) et n'oubliez pas l'attribut `alt`.",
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
        unlockedBy: 'L2M2'
    },
    {
        id: 'L2M4',
        type: 'practice',
        title: 'Projet : Créer une page "À propos"',
        duration: '15 min',
        level: 2,
        module: 2,
        instructions: "Créez une page simple avec un titre, un paragraphe de présentation, une image et un lien vers un site externe.",
        initialCode: `<!DOCTYPE html>
<html>
<head>
  <title>À Propos de Moi</title>
</head>
<body>
  <!-- Titre, paragraphe, image et lien ici -->
</body>
</html>`,
        solution: `<!DOCTYPE html>
<html>
<head>
  <title>À Propos de Moi</title>
</head>
<body>
  <h1>À Propos de Moi</h1>
  <p>Je suis en train d'apprendre le HTML et c'est génial !</p>
  <img src="https://picsum.photos/300/200" alt="Une image de bureau avec un ordinateur">
  <p>Visitez mon portfolio sur <a href="#">ce lien</a>.</p>
</body>
</html>`,
        unlockedBy: 'L2M3'
    },
    {
        id: 'L2M5',
        type: 'quiz',
        title: 'Quiz : Liens et Images',
        duration: '5 min',
        level: 2,
        module: 2,
        questions: [
            { question: "Quel attribut de la balise <a> spécifie l'URL de destination ?", options: ["link", "src", "href", "url"], correctAnswer: 2 },
            { question: "La balise <img> est-elle une balise auto-fermante ?", options: ["Oui", "Non"], correctAnswer: 0 },
            { question: "Pourquoi l'attribut `alt` est-il important pour les images ?", options: ["Pour le style", "Pour l'accessibilité et le SEO", "Pour la vitesse de chargement", "Il n'est pas important"], correctAnswer: 1 }
        ],
        unlockedBy: 'L2M4'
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
        unlockedBy: 'L2M5',
    },
    {
        id: 'L3M2',
        type: 'practice',
        title: 'Projet : Créer une page de recette',
        duration: '12 min',
        level: 3,
        module: 3,
        instructions: "Créez une page de recette. Utilisez une liste non ordonnée `<ul>` pour les ingrédients et une liste ordonnée `<ol>` pour les instructions.",
        initialCode: `<!DOCTYPE html>
<html>
<head>
  <title>Ma Recette</title>
</head>
<body>
  <h1>Recette de Crêpes</h1>
  <h2>Ingrédients</h2>
  <!-- Votre liste d'ingrédients ici -->
  
  <h2>Instructions</h2>
  <!-- Votre liste d'instructions ici -->
</body>
</html>`,
        solution: `<!DOCTYPE html>
<html>
<head>
  <title>Ma Recette</title>
</head>
<body>
  <h1>Recette de Crêpes</h1>
  <h2>Ingrédients</h2>
  <ul>
    <li>Farine</li>
    <li>Oeufs</li>
    <li>Lait</li>
    <li>Sucre</li>
  </ul>
  
  <h2>Instructions</h2>
  <ol>
    <li>Mélanger la farine et les oeufs.</li>
    <li>Ajouter le lait progressivement.</li>
    <li>Laisser reposer la pâte.</li>
    <li>Cuire les crêpes.</li>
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
            { question: "Quelle balise est utilisée pour créer un élément dans une liste ?", options: ["<item>", "<li>", "<dl>", "<list>"], correctAnswer: 1 },
            { question: "Pour une liste d'étapes à suivre, quelle balise est la plus sémantique ?", options: ["<ul>", "<ol>", "<div>", "<list>"], correctAnswer: 1 },
            { question: "Peut-on imbriquer une liste `<ul>` à l'intérieur d'un `<li>` d'une autre liste ?", options: ["Oui", "Non"], correctAnswer: 0 }
        ],
        unlockedBy: 'L3M2'
    },
    // Module 4
    {
        id: 'L4M1',
        type: 'lesson',
        title: 'Organiser les données avec les tableaux',
        duration: '10 min',
        level: 4,
        module: 4,
        content: `
            <p>Les tableaux sont utilisés pour afficher des données tabulaires (en lignes et colonnes).</p>
            <ul>
                <li><code>&lt;table&gt;</code> : La balise qui englobe tout le tableau.</li>
                <li><code>&lt;tr&gt;</code> : (Table Row) Définit une ligne.</li>
                <li><code>&lt;td&gt;</code> : (Table Data) Définit une cellule de données.</li>
                <li><code>&lt;th&gt;</code> : (Table Header) Définit une cellule d'en-tête. Les en-têtes sont importants pour la sémantique et l'accessibilité.</li>
            </ul>
        `,
        unlockedBy: 'L3M3'
    },
    {
        id: 'L4M2',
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
        unlockedBy: 'L4M1'
    },
    {
        id: 'L4M3',
        type: 'practice',
        title: 'Projet : Tableau d\'horaires',
        duration: '15 min',
        level: 4,
        module: 4,
        instructions: "Créez un tableau d'horaires avec des jours en en-tête (`<th>`) et des activités dans les cellules (`<td>`). Utilisez `<thead>` pour les en-têtes et `<tbody>` pour le corps.",
        initialCode: `<!DOCTYPE html>
<html>
<head><title>Tableaux avec En-têtes</title></head>
<body>
  <h1>Mon Emploi du Temps</h1>
  <!-- Votre tableau ici -->
</body>
</html>`,
        solution: `<!DOCTYPE html>
<html>
<head><title>Tableaux avec En-têtes</title></head>
<body>
  <h1>Mon Emploi du Temps</h1>
  <table>
    <thead>
      <tr>
        <th>Heure</th>
        <th>Lundi</th>
        <th>Mardi</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>9:00</td>
        <td>Cours de HTML</td>
        <td>Réunion d'équipe</td>
      </tr>
      <tr>
        <td>14:00</td>
        <td>Projet personnel</td>
        <td>Cours de CSS</td>
      </tr>
    </tbody>
  </table>
</body>
</html>`,
        unlockedBy: 'L4M2'
    },
    {
        id: 'L4M4',
        type: 'quiz',
        title: 'Quiz : Les Tableaux',
        duration: '5 min',
        level: 4,
        module: 4,
        questions: [
            { question: "Quelle balise définit une ligne dans un tableau HTML ?", options: ["<td>", "<tr>", "<th>", "<table>"], correctAnswer: 1 },
            { question: "Quelle balise est utilisée pour les cellules d'en-tête d'un tableau ?", options: ["<head>", "<td>", "<th>", "<header>"], correctAnswer: 2 },
            { question: "Pour des raisons sémantiques, où devrait-on placer les en-têtes `<th>` ?", options: ["Dans un `<tfoot>`", "Dans un `<thead>`", "Directement dans `<table>`", "Dans un `<tbody>`"], correctAnswer: 1 }
        ],
        unlockedBy: 'L4M3'
    },
    // Module 5
    {
        id: 'L5M1',
        type: 'lesson',
        title: 'Introduction aux Formulaires',
        duration: '12 min',
        level: 5,
        module: 5,
        content: `
            <p>Les formulaires sont l'un des principaux points d'interaction sur le web. Ils permettent aux utilisateurs de saisir des données.</p>
            <p>La balise <code>&lt;form&gt;</code> est le conteneur de tous les contrôles de formulaire. La balise <code>&lt;input&gt;</code> est la plus polyvalente. Son comportement change en fonction de son attribut <code>type</code>.</p>
            <p>La balise <code>&lt;label&gt;</code> est cruciale pour l'accessibilité. Elle associe un texte descriptif à un champ de formulaire. On lie un <code>&lt;label&gt;</code> à un <code>&lt;input&gt;</code> en utilisant l'attribut <code>for</code> qui doit correspondre à l'<code>id</code> de l'input.</p>
        `,
        unlockedBy: 'L4M4'
    },
    {
        id: 'L5M2',
        type: 'practice',
        title: 'Champs de Texte et Labels',
        duration: '10 min',
        level: 5,
        module: 5,
        instructions: "Créez un champ de texte pour un prénom avec un `label` correspondant. Liez le label au champ avec les attributs `for` et `id`.",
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
    {
        id: 'L5M3',
        type: 'practice',
        title: 'Champs de Mot de Passe et Boutons',
        duration: '10 min',
        level: 5,
        module: 5,
        instructions: "Ajoutez un champ de mot de passe (`type=\"password\"`) et un bouton de soumission (`<button>`).",
        initialCode: `<!DOCTYPE html>
<html>
<body>
  <form>
    <label for="email">Email:</label><br>
    <input type="email" id="email" name="email"><br>
    <!-- Champ mot de passe et bouton ici -->
  </form>
</body>
</html>`,
        solution: `<!DOCTYPE html>
<html>
<body>
  <form>
    <label for="email">Email:</label><br>
    <input type="email" id="email" name="email"><br>
    <label for="pwd">Mot de passe:</label><br>
    <input type="password" id="pwd" name="pwd"><br><br>
    <button type="submit">S'inscrire</button>
  </form>
</body>
</html>`,
        unlockedBy: 'L5M2'
    },
    {
        id: 'L5M4',
        type: 'quiz',
        title: 'Quiz : Formulaires (Partie 1)',
        duration: '5 min',
        level: 5,
        module: 5,
        questions: [
            { question: "Quelle balise est le conteneur principal pour les contrôles de formulaire ?", options: ["<input>", "<form>", "<fieldset>", "<div>"], correctAnswer: 1 },
            { question: "Comment lier sémantiquement un `<label>` à un `<input>` ?", options: ["En les plaçant côte à côte", "Avec l'attribut `name`", "L'attribut `for` du label doit correspondre à l'`id` de l'input", "Ce n'est pas possible"], correctAnswer: 2 }
        ],
        unlockedBy: 'L5M3'
    },
    // Module 6
    {
        id: 'L6M1',
        type: 'lesson',
        title: 'Plus de Contrôles de Formulaire',
        duration: '15 min',
        level: 6,
        module: 6,
        content: `
            <p>Explorons d'autres types d'<code>&lt;input&gt;</code> et d'autres balises de formulaire.</p>
            <ul>
                <li><strong>Cases à cocher (<code>type="checkbox"</code>)</strong>: Pour sélectionner zéro, une ou plusieurs options.</li>
                <li><strong>Boutons radio (<code>type="radio"</code>)</strong>: Pour sélectionner une seule option parmi plusieurs. Les radios d'un même groupe doivent partager le même attribut <code>name</code>.</li>
                <li><strong>Zone de texte (<code>&lt;textarea&gt;</code>)</strong>: Pour la saisie de texte sur plusieurs lignes.</li>
                <li><strong>Liste déroulante (<code>&lt;select&gt;</code> et <code>&lt;option&gt;</code>)</strong>: Pour créer une liste de sélection.</li>
            </ul>
        `,
        unlockedBy: 'L5M4'
    },
    {
        id: 'L6M2',
        type: 'practice',
        title: 'Cases à Cocher et Boutons Radio',
        duration: '10 min',
        level: 6,
        module: 6,
        instructions: "Ajoutez une question 'Quel est votre niveau ?' avec des boutons radio pour 'Débutant' et 'Confirmé'. Puis une case à cocher pour 'S'inscrire à la newsletter'.",
        initialCode: `<form>
  <!-- Vos boutons radio ici -->
  <br>
  <!-- Votre case à cocher ici -->
</form>`,
        solution: `<form>
  <p>Quel est votre niveau ?</p>
  <input type="radio" id="debutant" name="niveau" value="debutant">
  <label for="debutant">Débutant</label><br>
  <input type="radio" id="confirme" name="niveau" value="confirme">
  <label for="confirme">Confirmé</label><br><br>
  
  <input type="checkbox" id="newsletter" name="newsletter">
  <label for="newsletter">S'inscrire à la newsletter</label>
</form>`,
        unlockedBy: 'L6M1'
    },
    {
        id: 'L6M3',
        type: 'practice',
        title: 'Projet : Formulaire de Contact Complet',
        duration: '15 min',
        level: 6,
        module: 6,
        instructions: "Créez un formulaire de contact complet avec un champ nom, email, une liste déroulante `<select>` pour le sujet ('Support', 'Ventes'), une zone de texte `<textarea>` pour le message, et un bouton d'envoi.",
        initialCode: `<form>
  <h1>Contactez-nous</h1>
  <!-- Votre formulaire complet ici -->
</form>`,
        solution: `<form>
  <h1>Contactez-nous</h1>
  
  <label for="name">Nom:</label><br>
  <input type="text" id="name" name="name"><br><br>
  
  <label for="email">Email:</label><br>
  <input type="email" id="email" name="email"><br><br>
  
  <label for="subject">Sujet:</label><br>
  <select id="subject" name="subject">
    <option value="support">Support</option>
    <option value="sales">Ventes</option>
  </select><br><br>
  
  <label for="message">Message:</label><br>
  <textarea id="message" name="message" rows="4" cols="50"></textarea><br><br>
  
  <button type="submit">Envoyer</button>
</form>`,
        unlockedBy: 'L6M2'
    },
    {
        id: 'L6M4',
        type: 'quiz',
        title: 'Quiz : Formulaires (Partie 2)',
        duration: '5 min',
        level: 6,
        module: 6,
        questions: [
            { question: "Pour des boutons radio, quel attribut doit être identique pour qu'ils appartiennent au même groupe ?", options: ["id", "class", "name", "value"], correctAnswer: 2 },
            { question: "Quelle balise est utilisée pour une zone de texte multi-lignes ?", options: ["<input type=\"textarea\">", "<input type=\"text\">", "<textarea>", "<textbox>"], correctAnswer: 2 },
            { question: "Dans une balise `<select>`, que représente chaque balise `<option>` ?", options: ["Une catégorie", "Une option sélectionnable", "Une description", "Un groupe d'options"], correctAnswer: 1 }
        ],
        unlockedBy: 'L6M3'
    },
    // Module 7
    {
        id: 'L7M1',
        type: 'lesson',
        title: 'HTML Sémantique',
        duration: '15 min',
        level: 7,
        module: 7,
        content: `
            <p>Le HTML sémantique consiste à utiliser des balises HTML qui décrivent le sens du contenu qu'elles renferment, et non leur apparence.</p>
            <p>Pourquoi est-ce important ?</p>
            <ul>
                <li><strong>Accessibilité</strong>: Les lecteurs d'écran utilisent les balises sémantiques pour comprendre la structure de la page et la naviguer.</li>
                <li><strong>SEO</strong>: Les moteurs de recherche analysent la sémantique pour mieux référencer votre site.</li>
                <li><strong>Maintenabilité</strong>: Un code sémantique est plus facile à lire et à maintenir.</li>
            </ul>
            <p>Au lieu de n'utiliser que des <code>&lt;div&gt;</code>, utilisez des balises comme :</p>
            <ul>
                <li><code>&lt;header&gt;</code>: Pour l'en-tête du site ou d'une section.</li>
                <li><code>&lt;nav&gt;</code>: Pour le menu de navigation principal.</li>
                <li><code>&lt;main&gt;</code>: Pour le contenu principal et unique de la page.</li>
                <li><code>&lt;article&gt;</code>: Pour un contenu autonome (ex: un article de blog).</li>
                <li><code>&lt;section&gt;</code>: Pour regrouper des contenus thématiquement liés.</li>
                <li><code>&lt;aside&gt;</code>: Pour du contenu connexe (ex: une barre latérale).</li>
                <li><code>&lt;footer&gt;</code>: Pour le pied de page.</li>
            </ul>
        `,
        unlockedBy: 'L6M4'
    },
    {
        id: 'L7M2',
        type: 'practice',
        title: 'Projet : Structurer une Page de Blog',
        duration: '15 min',
        level: 7,
        module: 7,
        instructions: "Structurez la page de blog en utilisant les balises sémantiques appropriées : `<header>`, `<main>`, `<article>`, `<section>`, et `<footer>`.",
        initialCode: `<!-- En-tête du site -->
<div>
  <h1>Mon Blog Fantastique</h1>
</div>

<!-- Contenu principal -->
<div>
  <!-- L'article de blog -->
  <div>
    <h2>Titre de mon premier article</h2>
    <p>Contenu de l'article...</p>
  </div>
  <!-- Section des commentaires -->
  <div>
    <h3>Commentaires</h3>
    <p>Premier commentaire...</p>
  </div>
</div>

<!-- Pied de page -->
<div>
  <p>Copyright 2024</p>
</div>`,
        solution: `<header>
  <h1>Mon Blog Fantastique</h1>
</header>

<main>
  <article>
    <h2>Titre de mon premier article</h2>
    <p>Contenu de l'article...</p>
  </article>
  <section>
    <h3>Commentaires</h3>
    <p>Premier commentaire...</p>
  </section>
</main>

<footer>
  <p>Copyright 2024</p></footer>`,
        unlockedBy: 'L7M1'
    },
    {
        id: 'L7M3',
        type: 'quiz',
        title: 'Quiz : HTML Sémantique',
        duration: '5 min',
        level: 7,
        module: 7,
        questions: [
            { question: "Quelle balise est la plus appropriée pour le menu de navigation principal ?", options: ["<menu>", "<div>", "<nav>", "<header>"], correctAnswer: 2 },
            { question: "La balise `<main>` doit être unique par page.", options: ["Vrai", "Faux"], correctAnswer: 0 },
            { question: "Pour un article de blog, quelle est la balise conteneur la plus sémantique ?", options: ["<section>", "<div>", "<article>", "<main>"], correctAnswer: 2 }
        ],
        unlockedBy: 'L7M2'
    },
    // Module 8
    {
        id: 'L8M1',
        type: 'lesson',
        title: 'Intégrer du Multimédia',
        duration: '10 min',
        level: 8,
        module: 8,
        content: `
            <p>Le HTML permet d'enrichir vos pages avec du contenu audio et vidéo.</p>
            <p>La balise <code>&lt;audio&gt;</code> est utilisée pour intégrer du son. La balise <code>&lt;video&gt;</code> pour la vidéo. Elles partagent des attributs communs :</p>
            <ul>
                <li><code>src</code>: La source du fichier média.</li>
                <li><code>controls</code>: Affiche les contrôles de lecture (play, pause, volume).</li>
                <li><code>autoplay</code>: Lance la lecture automatiquement (souvent bloqué par les navigateurs).</li>
                <li><code>loop</code>: Joue le média en boucle.</li>
            </ul>
        `,
        unlockedBy: 'L7M3'
    },
    {
        id: 'L8M2',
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
        unlockedBy: 'L8M1'
    },
    {
        id: 'L8M3',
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
        unlockedBy: 'L8M2'
    },
    {
        id: 'L8M4',
        type: 'quiz',
        title: 'Quiz : Multimédia',
        duration: '5 min',
        level: 8,
        module: 8,
        questions: [
            { question: "Quel attribut ajoute les boutons de lecture à un élément `<video>` ?", options: ["play", "show", "controls", "buttons"], correctAnswer: 2 },
            { question: "La balise `<source>` à l'intérieur d'un `<audio>` permet de...", options: ["Définir le titre", "Fournir des formats de fichiers alternatifs", "Afficher les sous-titres", "Lier à un CSS"], correctAnswer: 1 }
        ],
        unlockedBy: 'L8M3'
    },
    // Module 9
    {
        id: 'L9M1',
        type: 'lesson',
        title: 'Introduction au SEO et aux Métadonnées',
        duration: '15 min',
        level: 9,
        module: 9,
        content: `
            <p>Le <strong>SEO (Search Engine Optimization)</strong> est l'art d'optimiser votre site pour qu'il soit mieux classé dans les moteurs de recherche comme Google. Un bon HTML est la base d'un bon SEO.</p>
            <p>Les <strong>méta-balises</strong> (<code>&lt;meta&gt;</code>), placées dans le <code>&lt;head&gt;</code>, fournissent des informations sur votre page aux navigateurs et aux moteurs de recherche.</p>
            <ul>
                <li><code>&lt;title&gt;</code>: Le titre de votre page. C'est l'un des facteurs SEO les plus importants.</li>
                <li><code>&lt;meta name="description" content="..."&gt;</code>: Un bref résumé de votre page, souvent affiché dans les résultats de recherche.</li>
                <li><code>&lt;meta name="keywords" content="..."&gt;</code>: (Moins important aujourd'hui) Des mots-clés liés à votre contenu.</li>
            </ul>
        `,
        unlockedBy: 'L8M4'
    },
    {
        id: 'L9M2',
        type: 'practice',
        title: 'Ajouter des Méta-balises',
        duration: '10 min',
        level: 9,
        module: 9,
        instructions: "Ajoutez une balise meta `description` à votre page avec le contenu 'Apprenez les bases du HTML et du SEO.'.",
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
  <meta name="description" content="Apprenez les bases du HTML et du SEO.">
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
            { question: "Où doit-on placer la balise `<title>` et les balises `<meta>` ?", options: ["Dans `<body>`", "Dans `<header>`", "Dans `<head>`", "Dans `<footer>`"], correctAnswer: 2 },
            { question: "La balise `<meta name=\"description\">` est-elle visible sur la page elle-même ?", options: ["Oui", "Non"], correctAnswer: 1 },
            { question: "Laquelle de ces balises est la plus importante pour le SEO ?", options: ["<h1>", "<title>", "<strong>", "Toutes sont importantes"], correctAnswer: 1 }
        ],
        unlockedBy: 'L9M2'
    },
    // Module 10
    {
        id: 'L10M1',
        type: 'lesson',
        title: 'Principes du Responsive Design',
        duration: '15 min',
        level: 10,
        module: 10,
        content: `
            <p>Le <strong>responsive design</strong> vise à créer des pages web qui s'affichent bien sur <strong>tous les appareils</strong> (ordinateurs, tablettes, mobiles).</p>
            <p>En HTML, la première étape et la plus cruciale est d'inclure la <strong>balise meta \`viewport\`</strong> dans le <code>&lt;head&gt;</code>.</p>
            <pre class="bg-muted/50 p-4 rounded-lg my-4"><code class="language-html">&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code></pre>
            <p>Cette ligne indique au navigateur d'ajuster la largeur de la page à celle de l'écran de l'appareil et d'établir un niveau de zoom initial de 100%.</p>
        `,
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
        instructions: "Utilisez la balise `<picture>` pour servir différentes images en fonction de la taille de l'écran. C'est une technique avancée mais puissante pour optimiser les performances sur mobile.",
        initialCode: `<h1>Image Responsive</h1>
<!-- Affichez une image responsive ici -->`,
        solution: `<h1>Image Responsive</h1>
<picture>
  <source media="(min-width: 650px)" srcset="https://picsum.photos/600/400">
  <source media="(min-width: 465px)" srcset="https://picsum.photos/400/300">
  <img src="https://picsum.photos/300/200" alt="Image responsive qui change de taille">
</picture>`,
        unlockedBy: 'L10M2'
    },
    {
        id: 'L10M4',
        type: 'quiz',
        title: 'Quiz : Responsive Design',
        duration: '5 min',
        level: 10,
        module: 10,
        questions: [
            { question: "À quoi sert la méta-balise `viewport` ?", options: ["À définir les couleurs", "À contrôler la mise en page sur les appareils mobiles", "À inclure des polices", "À définir le titre"], correctAnswer: 1 },
            { question: "La balise `<picture>` est utile pour...", options: ["Créer une galerie d'images", "Servir des images différentes selon l'appareil", "Ajouter des filtres aux images", "Encadrer une image"], correctAnswer: 1 }
        ],
        unlockedBy: 'L10M3'
    },
    // Module 11
    {
        id: 'L11M1',
        type: 'lesson',
        title: 'Client, Serveur et HTTP',
        duration: '15 min',
        level: 11,
        module: 11,
        content: `
            <p>Le Web fonctionne sur un modèle <strong>client-serveur</strong>.</p>
            <ul>
                <li>Le <strong>Client</strong> : C'est votre navigateur web (Chrome, Firefox, etc.). Il demande les pages web.</li>
                <li>Le <strong>Serveur</strong> : C'est un ordinateur puissant qui stocke les sites web et attend les demandes des clients.</li>
            </ul>
            <p>La communication se fait via le protocole <strong>HTTP</strong> (ou <strong>HTTPS</strong> pour la version sécurisée). Le client envoie une "requête HTTP" au serveur pour une page, et le serveur répond avec les fichiers de cette page (HTML, CSS, JS).</p>
        `,
        unlockedBy: 'L10M4'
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
            { question: "Que signifie HTTP ?", options: ["HyperText Transfer Protocol", "Home Tool Transfer Protocol", "HyperText Translation Protocol", "HyperText Type Protocol"], correctAnswer: 0 },
            { question: "Quelle est la différence principale entre HTTP et HTTPS ?", options: ["HTTPS est plus rapide", "HTTPS est pour les images", "HTTPS est sécurisé par chiffrement", "Il n'y a pas de différence"], correctAnswer: 2 }
        ],
        unlockedBy: 'L11M1'
    },
    // Module 12
    {
        id: 'L12M1',
        type: 'lesson',
        title: 'Intégrer du Contenu Externe',
        duration: '10 min',
        level: 12,
        module: 12,
        content: `
            <p>HTML permet d'intégrer facilement du contenu provenant d'autres sites en utilisant des balises comme <code>&lt;iframe&gt;</code>.</p>
            <p>Un <code>&lt;iframe&gt;</code> (inline frame) crée un cadre rectangulaire à l'intérieur de votre page où un autre document peut être affiché. C'est couramment utilisé pour intégrer :</p>
            <ul>
                <li>Des cartes (Google Maps)</li>
                <li>Des vidéos (YouTube, Vimeo)</li>
                <li>Des publications de réseaux sociaux</li>
            </ul>
            <p>Il faut cependant les utiliser avec parcimonie car ils peuvent ralentir votre page.</p>
        `,
        unlockedBy: 'L11M2'
    },
    {
        id: 'L12M2',
        type: 'practice',
        title: 'Projet : Intégrer une Carte et une Vidéo',
        duration: '10 min',
        level: 12,
        module: 12,
        instructions: "Intégrez une carte Google Maps et une vidéo YouTube en utilisant des `<iframe>`.",
        initialCode: `<h1>Notre Page d'Intégration</h1>
<h2>Notre Emplacement</h2>
<!-- Votre iframe de carte ici -->

<h2>Vidéo de la Semaine</h2>
<!-- Votre iframe de vidéo ici -->`,
        solution: `<h1>Notre Page d'Intégration</h1>
<h2>Notre Emplacement</h2>
<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2625.00143837397!2d2.292292615674391!3d48.85837007928746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e2964e34e2d%3A0x8ddca9ee380ef7e0!2sTour%20Eiffel!5e0!3m2!1sfr!2sfr!4v1672526848281!5m2!1sfr!2sfr" width="400" height="300" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>

<h2>Vidéo de la Semaine</h2>
<iframe width="400" height="225" src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`,
        unlockedBy: 'L12M1'
    },
    {
        id: 'L12M3',
        type: 'quiz',
        title: 'Quiz : API et Intégrations',
        duration: '5 min',
        level: 12,
        module: 12,
        questions: [
            { question: "Quelle balise est utilisée pour intégrer une page web dans une autre ?", options: ["<frame>", "<embed>", "<iframe>", "<portal>"], correctAnswer: 2 },
            { question: "L'attribut `src` d'un `<iframe>` contient...", options: ["Le code HTML à afficher", "L'URL de la page à intégrer", "Le CSS à appliquer", "Le script à exécuter"], correctAnswer: 1 }
        ],
        unlockedBy: 'L12M2'
    }
];

const moduleDefinitions: Omit<Module, 'lessons'>[] = [
    { title: 'Module 1 : Les Fondations du HTML', moduleNumber: 1 },
    { title: 'Module 2 : Liens et Images', moduleNumber: 2, unlockedBy: 'L1M4' },
    { title: 'Module 3 : Listes et Sémantique de Base', moduleNumber: 3, unlockedBy: 'L2M5' },
    { title: 'Module 4 : Tableaux de Données', moduleNumber: 4, unlockedBy: 'L3M3' },
    { title: 'Module 5 : Formulaires Interactifs - Partie 1', moduleNumber: 5, unlockedBy: 'L4M4' },
    { title: 'Module 6 : Formulaires Interactifs - Partie 2', moduleNumber: 6, unlockedBy: 'L5M4' },
    { title: 'Module 7 : HTML Sémantique pour la Structure', moduleNumber: 7, unlockedBy: 'L6M4' },
    { title: 'Module 8 : Multimédia et Finalisation', moduleNumber: 8, unlockedBy: 'L7M3' },
    { title: 'Module 9 : Introduction au SEO et aux Métadonnées', moduleNumber: 9, unlockedBy: 'L8M4'},
    { title: 'Module 10 : Les Bases du Responsive Design en HTML', moduleNumber: 10, unlockedBy: 'L9M3'},
    { title: 'Module 11 : Le Web, Comment Ça Marche ?', moduleNumber: 11, unlockedBy: 'L10M4'},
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
