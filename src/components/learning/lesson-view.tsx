"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import InteractiveEditor from './interactive-editor';
import { lessonsData } from '@/lib/lessons-data';
import { useParams } from 'next/navigation';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Info } from 'lucide-react';
import QuizPage from '@/app/quiz/page';

export default function LessonView() {
    const params = useParams();
    const lessonId = params.lessonId as string;
    const lesson = lessonsData.find(l => l.id === lessonId);

    if (!lesson) {
        return (
             <Alert variant="destructive">
                <Info className="h-4 w-4" />
                <AlertTitle>Leçon introuvable</AlertTitle>
                <AlertDescription>
                    La leçon que vous cherchez n'existe pas ou a été déplacée.
                </AlertDescription>
            </Alert>
        )
    }

    if (lesson.type === 'quiz') {
      // For now, render the generic quiz page.
      // We will implement a dynamic quiz view later.
      return <QuizPage />;
    }

    if (lesson.type === 'lesson') {
       // For now, render a placeholder.
       // We will implement a theory lesson view later.
        return (
             <Card>
                <CardHeader>
                  <CardTitle>Leçon théorique à venir</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Le contenu de cette leçon est en cours de rédaction.</p>
                </CardContent>
            </Card>
        )
    }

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
          lessonId={lesson.id}
          initialCode={lesson.initialCode!}
          solution={lesson.solution!}
        />
      </CardContent>
    </Card>
  );
}
