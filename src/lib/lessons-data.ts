
export type Lesson = {
  id: string;
  title: string;
  duration: string;
  level: number;
  module: number;
  instructions: string;
  initialCode: string;
  solution: string;
  unlockedBy?: string;
};

export type Module = {
  title: string;
  moduleNumber: number;
  lessons: Omit<Lesson, 'level'|'module'|'unlockedBy'>[];
  unlockedBy?: string;
};

export const lessonsData: Lesson[] = [
    // Module 1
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
</html>`,
        unlockedBy: 'L1M1',
    },
    // Module 2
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
</html>`,
        unlockedBy: 'L1M2'
    },
     {
        id: 'L2M2',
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
    }
];

const moduleDefinitions: Omit<Module, 'lessons'>[] = [
    { title: 'Module 1 : Les Fondations du HTML', moduleNumber: 1 },
    { title: 'Module 2 : Liens et Images', moduleNumber: 2, unlockedBy: 'L1M2' },
    { title: 'Module 3 : Listes et Tableaux', moduleNumber: 3, unlockedBy: 'L2M3' },
];

export const modulesData: Module[] = moduleDefinitions.map(moduleDef => {
    const moduleLessons = lessonsData
        .filter(lesson => lesson.module === moduleDef.moduleNumber)
        .map(({ id, title, duration }) => ({ id, title, duration }));
    
    return {
        ...moduleDef,
        lessons: moduleLessons,
    };
});
