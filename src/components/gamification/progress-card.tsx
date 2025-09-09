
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
    <Card className="h-full relative overflow-hidden transition-all hover:shadow-xl shadow-md bg-gradient-to-br from-primary to-accent text-primary-foreground">
       <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
            <div className="absolute top-0 -left-full h-full w-1/2 
                            bg-gradient-to-r from-transparent via-white/20 to-transparent 
                            animate-[highlight_5s_ease-in-out_infinite]">
            </div>
        </div>
      <CardHeader className="relative z-10">
        <CardTitle className="font-headline text-2xl">
          Votre Progression
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 relative z-10">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="font-semibold">
              Niveau : <span className="font-bold text-white">{userProgress.level}</span>
            </p>
            <div className="flex items-center gap-1 text-sm font-medium text-white/90">
              <Star className="h-4 w-4 fill-current" />
              <span>
                {userProgress.xp} / {userProgress.nextLevelXp} XP
              </span>
            </div>
          </div>
          <Progress value={progressPercentage} className="h-3 bg-white/20" />
        </div>
        <div className="flex items-center gap-4 rounded-lg bg-black/20 p-4 border border-white/10 transition-colors hover:bg-black/30">
            <Flame className="h-8 w-8 text-orange-400" />
            <div>
                <p className="font-bold text-lg">{userProgress.dailyStreak} Jours de Suite</p>
                <p className="text-sm text-white/80">Revenez demain pour continuer !</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
