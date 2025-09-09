
"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useUserProgress } from '@/hooks/use-user-progress';
import { modulesData } from '@/lib/lessons-data';
import { CheckCircle, Lock, PlayCircle, FileText, BrainCircuit, BookOpen } from 'lucide-react';
import Link from 'next/link';

const lessonTypeIcons = {
    lesson: FileText,
    quiz: BrainCircuit,
    practice: PlayCircle,
};

export default function LessonsList() {
    const { userProgress } = useUserProgress();
    const { completedLessons } = userProgress;
    const completedSet = new Set(completedLessons);

  return (
    <div className="space-y-6">
      <Card className="text-center">
        <CardHeader>
          <div className="mx-auto bg-primary/10 p-4 rounded-full mb-4 w-fit">
              <BookOpen className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="font-headline text-3xl md:text-4xl gradient-text">Parcours d'Apprentissage</CardTitle>
          <CardDescription>Suivez les modules à votre rythme pour maîtriser HTML, des bases aux concepts avancés.</CardDescription>
        </CardHeader>
      </Card>
      <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
        {modulesData.map((module, index) => {
            const isModuleLocked = !module.unlockedBy ? false : !completedSet.has(module.unlockedBy);
            const ModuleIcon = isModuleLocked ? Lock : CheckCircle;
            const moduleIconColor = isModuleLocked ? 'text-muted-foreground' : 'text-green-500';

            return (
                 <AccordionItem value={`item-${index}`} key={module.title}>
                    <AccordionTrigger className="font-headline text-lg md:text-xl hover:no-underline disabled:opacity-50" disabled={isModuleLocked}>
                    <div className="flex items-center gap-4">
                        <ModuleIcon className={moduleIconColor} />
                        <span>{module.title}</span>
                    </div>
                    </AccordionTrigger>
                    <AccordionContent>
                    <div className="space-y-4 p-2 md:p-4 md:pl-12 border-l-2 border-primary/20 ml-5">
                        {module.lessons.map((lesson) => {
                             const isCompleted = completedSet.has(lesson.id);
                             const isLocked = (!lesson.unlockedBy ? false : !completedSet.has(lesson.unlockedBy)) || isModuleLocked;
                             const LessonIcon = lessonTypeIcons[lesson.type] || PlayCircle;
                             const lessonUrl = `/lessons/${lesson.id}`;

                             return (
                                <Card key={lesson.id} className={`transition-all ${isLocked ? 'bg-muted/50' : 'hover:border-primary/80 hover:shadow-md hover:-translate-y-1'}`}>
                                <CardContent className="p-3 md:p-4 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                      <LessonIcon className={`h-5 w-5 ${isLocked ? 'text-muted-foreground' : 'text-primary'}`} />
                                      <div>
                                        <h4 className="font-semibold">{lesson.title}</h4>
                                        <p className="text-sm text-muted-foreground">{lesson.duration}</p>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                    {isCompleted && <Badge variant="secondary" className="hidden sm:inline-flex items-center gap-1"><CheckCircle className="h-3 w-3" /> Terminé</Badge>}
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
