"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useUserProgress } from "@/hooks/use-user-progress";
import { lessonsData } from "@/lib/lessons-data";
import { BrainCircuit, CheckCircle, PlayCircle } from "lucide-react";
import Link from "next/link";

export default function QuizHubPage() {
    const { userProgress } = useUserProgress();
    const quizLessons = lessonsData.filter(lesson => lesson.type === 'quiz');

  return (
    <div className="space-y-6">
        <Card className="w-full text-center">
            <CardHeader>
                <div className="mx-auto bg-primary/10 p-4 rounded-full mb-4 w-fit">
                    <BrainCircuit className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline text-3xl">Centre de Quiz</CardTitle>
                <CardDescription>
                    Testez vos connaissances et mettez-vous au défi.
                </CardDescription>
            </CardHeader>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quizLessons.map(quiz => {
                const isCompleted = userProgress.completedLessons.includes(quiz.id);
                const isLocked = !quiz.unlockedBy ? false : !userProgress.completedLessons.includes(quiz.unlockedBy);

                return (
                    <Card key={quiz.id} className={`flex flex-col transition-all ${isLocked ? 'bg-muted/50' : 'hover:border-primary/80 hover:shadow-md'}`}>
                        <CardHeader>
                            <CardTitle>{quiz.title}</CardTitle>
                            <CardDescription>{quiz.duration}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow">
                           <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            {isCompleted ? <CheckCircle className="h-4 w-4 text-green-500" /> : <PlayCircle className="h-4 w-4 text-primary" />}
                            <span>{isCompleted ? 'Terminé' : 'À faire'}</span>
                           </div>
                        </CardContent>
                        <CardContent>
                             <Button asChild className="w-full" disabled={isLocked}>
                                <Link href={`/lessons/${quiz.id}`}>
                                    {isCompleted ? 'Revoir le Quiz' : 'Commencer le Quiz'}
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                )
            })}
        </div>
    </div>
  );
}
