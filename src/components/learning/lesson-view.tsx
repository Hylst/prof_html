import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import InteractiveEditor from './interactive-editor';

const lesson = {
  level: 1,
  module: 1,
  title: 'Fondations : Structure de Base',
  description:
    "Chaque page HTML nécessite une structure de base. Cela inclut les balises `<!DOCTYPE>`, `<html>`, `<head>`, et `<body>`. Créons une simple page 'Bonjour, le Monde !'.",
  instructions:
    "Dans l'éditeur, créez un document HTML complet qui affiche un titre principal (h1) avec le texte 'Bonjour, le Monde !' à l'intérieur du corps.",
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
};

export default function LessonView() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardDescription>
          Niveau {lesson.level} - Module {lesson.module}
        </CardDescription>
        <CardTitle className="font-headline text-3xl">{lesson.title}</CardTitle>
        <p className="text-muted-foreground">{lesson.instructions}</p>
      </CardHeader>
      <CardContent>
        <InteractiveEditor
          initialCode={lesson.initialCode}
          solution={lesson.solution}
        />
      </CardContent>
    </Card>
  );
}
