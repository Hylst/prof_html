"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useUserProgress } from '@/hooks/use-user-progress';
import { Flame, Star } from 'lucide-react';

export default function ProgressCard() {
  const { userProgress } = useUserProgress();
  const progressPercentage = (userProgress.xp / userProgress.nextLevelXp) * 100;

  return (
    <Card className="h-full relative overflow-hidden transition-shadow hover:shadow-xl shadow-none border-transparent">
       <div className="absolute top-0 right-0 h-20 w-20 bg-gradient-to-bl from-accent/20 to-transparent rounded-tr-lg"></div>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">
          <span className="gradient-text">Votre Progression</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="font-semibold">
              Niveau : <span className="text-primary">{userProgress.level}</span>
            </p>
            <div className="flex items-center gap-1 text-sm font-medium text-accent">
              <Star className="h-4 w-4 fill-current" />
              <span>
                {userProgress.xp} / {userProgress.nextLevelXp} XP
              </span>
            </div>
          </div>
          <Progress value={progressPercentage} className="h-3" />
        </div>
        <div className="flex items-center gap-4 rounded-lg bg-muted/50 p-4 border transition-colors hover:border-primary/50">
            <Flame className="h-8 w-8 text-orange-500" />
            <div>
                <p className="font-bold text-lg">{userProgress.dailyStreak} Jours de Suite</p>
                <p className="text-sm text-muted-foreground">Revenez demain pour continuer !</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
