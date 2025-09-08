
export type Lesson = {
  id: string;
  title: string;
  duration: string;
  level: number;
  module: number;
  instructions: string;
  initialCode: string;
  solution: string;
};

export type Module = {
  title: string;
  lessons: Omit<Lesson, 'level'|'module'>[];
  unlockedBy?: string; // ID of the lesson that unlocks this module
};

export const lessonsData: Lesson[] = [
    {
        id: 'L1M1',
        title: 'Fondations : Structure de Base',
        duration: '10 min',
        level: 1,
        module: 1,
        instructions: "Dans l'éditeur, créez un document HTML complet qui affiche un titre principal (h1) avec le texte 'Bonjour, le Monde !' à l'intérieur du corps.",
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
</html>`
    },
    {
        id: 'L2M1',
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
</html>`
    }
];

export const modulesData: Module[] = [
  {
    title: 'Module 1 : Les Fondations du HTML',
    lessons: [
      { id: 'L1M1', title: 'Introduction à HTML', duration: '5 min' },
      { id: 'L1M2', title: 'Structure de base d\'une page', duration: '10 min' },
    ],
  },
  {
    title: 'Module 2 : Liens et Images',
    unlockedBy: 'L1M2', // Unlocked after completing the last lesson of module 1
    lessons: [
      { id: 'L2M1', title: 'Créer des hyperliens', duration: '7 min' },
      { id: 'L2M2', title: 'Insérer des images', duration: '10 min' },
      { id: 'L2M3', title: 'Attributs d\'image pour l\'accessibilité', duration: '8 min' },
    ],
  },
   {
    title: 'Module 3 : Listes et Tableaux',
    unlockedBy: 'L2M3',
    lessons: [],
  },
];
