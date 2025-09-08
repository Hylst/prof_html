
"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useUserProgress } from '@/hooks/use-user-progress';
import { modulesData } from '@/lib/lessons-data';
import { CheckCircle, Lock, PlayCircle, Mic, FileText, BrainCircuit } from 'lucide-react';
import Link from 'next/link';

const lessonTypeIcons = {
    lesson: FileText,
    quiz: BrainCircuit,
    practice: PlayCircle,
};

export default function LessonsList() {
    const { userProgress } = useUserProgress();
    const { completedLessons } = userProgress;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl gradient-text">Parcours d'Apprentissage HTML</CardTitle>
        </CardHeader>
      </Card>
      <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
        {modulesData.map((module, index) => {
            const isLocked = !module.unlockedBy ? false : !completedLessons.includes(module.unlockedBy);
            return (
                 <AccordionItem value={`item-${index}`} key={module.title}>
                    <AccordionTrigger className="font-headline text-xl hover:no-underline">
                    <div className="flex items-center gap-4">
                        {isLocked ? <Lock className="text-muted-foreground" /> : <CheckCircle className="text-green-500" />}
                        <span>{module.title}</span>
                    </div>
                    </AccordionTrigger>
                    <AccordionContent>
                    <div className="space-y-4 p-4 pl-12 border-l-2 border-primary ml-5">
                        {module.lessons.map((lesson) => {
                             const isCompleted = completedLessons.includes(lesson.id);
                             const LessonIcon = lessonTypeIcons[lesson.type] || PlayCircle;
                             const lessonUrl = lesson.type === 'practice' ? `/lessons/${lesson.id}` : `/${lesson.type}/${lesson.id}`;

                             return (
                                <Card key={lesson.id} className={`transition-all ${isLocked ? 'bg-muted/50' : 'hover:border-primary/80 hover:shadow-md'}`}>
                                <CardContent className="p-4 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                      <LessonIcon className="h-5 w-5 text-primary" />
                                      <div>
                                        <h4 className="font-semibold">{lesson.title}</h4>
                                        <p className="text-sm text-muted-foreground">{lesson.duration}</p>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                    {isCompleted && <Badge variant="secondary">Terminé</Badge>}
                                    <Button size="sm" asChild disabled={isLocked}>
                                        <Link href={lessonUrl}>
                                        {isCompleted ? 'Revoir' : 'Commencer'}
                                        </Link>
                                    </Button>
                                    </div>
                                </CardContent>
                                </Card>
                            )
                        })}
                        {module.lessons.length === 0 && (
                            <p className="text-muted-foreground">Les leçons pour ce module seront bientôt disponibles.</p>
                        )}
                    </div>
                    </AccordionContent>
                </AccordionItem>
            )
        })}
      </Accordion>
    </div>
  );
}
