"use client";

import { Button } from '@/components/ui/button';
import BadgesCard from '@/components/gamification/badges-card';
import ProgressCard from '@/components/gamification/progress-card';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { ArrowRight, CheckCheck } from 'lucide-react';
import Link from 'next/link';
import { useUserProgress } from '@/hooks/use-user-progress';
import { lessonsData } from '@/lib/lessons-data';
import AdaptiveContentCard from './learning/adaptive-content-card';

function getNextLesson(completedLessons: string[]) {
  const completedSet = new Set(completedLessons);
  return lessonsData.find(lesson => {
    const isCompleted = completedSet.has(lesson.id);
    if (isCompleted) {
        return false;
    }
    // The lesson is unlocked if it has no unlock requirement OR if the required lesson is completed.
    const isUnlocked = !lesson.unlockedBy || completedSet.has(lesson.unlockedBy);
    return isUnlocked;
  });
}

export default function Dashboard() {
    const { userProgress } = useUserProgress();
    const nextLesson = getNextLesson(userProgress.completedLessons);

  return (
    <div className="flex flex-col gap-6">
       <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ProgressCard />
        </div>
        <div className="lg:col-span-1">
          <BadgesCard />
        </div>
      </div>
       <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card className="w-full hover:shadow-xl transition-shadow shadow-none border-transparent">
            <CardHeader>
                <CardTitle className="font-headline text-2xl">{nextLesson ? 'Prochaine Leçon' : 'Félicitations !'}</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">{nextLesson ? nextLesson.instructions || nextLesson.title : 'Vous avez terminé toutes les leçons disponibles. Revenez bientôt pour de nouveaux défis !'}</p>
            </CardContent>
            {nextLesson ? (
                <CardFooter>
                    <Button asChild>
                        <Link href={`/lessons/${nextLesson.id}`}>
                            Continuer la leçon <ArrowRight className="ml-2" />
                        </Link>
                    </Button>
                </CardFooter>
            ) : (
                <CardFooter>
                    <Button disabled>
                        Toutes les leçons terminées <CheckCheck className="ml-2" />
                    </Button>
                </CardFooter>
            )}
          </Card>
          <AdaptiveContentCard />
       </div>
    </div>
  );
}
