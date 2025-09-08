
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
  lessons: Omit<Lesson, 'level'|'module'|'unlockedBy'|'content'|'initialCode'|'solution'|'questions'>[];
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
];

const moduleDefinitions: Omit<Module, 'lessons'>[] = [
    { title: 'Module 1 : Les Fondations du HTML', moduleNumber: 1 },
    { title: 'Module 2 : Liens et Images', moduleNumber: 2, unlockedBy: 'L1M2' },
    { title: 'Module 3 : Listes et Sémantique', moduleNumber: 3, unlockedBy: 'L2M3' },
];

export const modulesData: Module[] = moduleDefinitions.map(moduleDef => {
    const moduleLessons = lessonsData
        .filter(lesson => lesson.module === moduleDef.moduleNumber)
        .map(({ id, title, duration, type }) => ({ id, title, duration, type }));
    
    return {
        ...moduleDef,
        lessons: moduleLessons,
    };
});
