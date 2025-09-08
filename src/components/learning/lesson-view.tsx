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
  title: 'Foundations: Basic Structure',
  description:
    "Every HTML page needs a basic structure. This includes the `<!DOCTYPE>`, `<html>`, `<head>`, and `<body>` tags. Let's build a simple 'Hello, World!' page.",
  instructions:
    "In the editor, create a full HTML document that displays a main heading (h1) with the text 'Hello, World!' inside the body.",
  initialCode: `<!DOCTYPE html>
<html>
  <head>
    <title>My First Page</title>
  </head>
  <body>
    <!-- Your code here -->
  </body>
</html>`,
  solution: `<!DOCTYPE html>
<html>
  <head>
    <title>My First Page</title>
  </head>
  <body>
    <h1>Hello, World!</h1>
  </body>
</html>`,
};

export default function LessonView() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardDescription>
          Level {lesson.level} - Module {lesson.module}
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
