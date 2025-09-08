"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import InteractiveEditor from './interactive-editor';
import { type Lesson } from '@/lib/lessons-data';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Info } from 'lucide-react';
import QuizView from './quiz-view';

type LessonViewProps = {
    lesson: Lesson | undefined;
}

export default function LessonView({ lesson }: LessonViewProps) {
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
      return <QuizView lesson={lesson} />;
    }
    
    if (lesson.type === 'lesson') {
       return (
            <Card>
                <CardHeader>
                    <CardDescription>
                      Leçon {lesson.level}.{lesson.module}
                    </CardDescription>
                    <CardTitle className="font-headline text-3xl gradient-text">{lesson.title}</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none dark:prose-invert" dangerouslySetInnerHTML={{ __html: lesson.content || '' }}>
                </CardContent>
            </Card>
       )
    }

  // Default to practice lesson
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
