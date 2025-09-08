import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Flame, Star, Zap } from 'lucide-react';

export default function ProgressCard() {
  const userLevel = 'Apprenti';
  const userXP = 650;
  const nextLevelXP = 1000;
  const progressPercentage = (userXP / nextLevelXP) * 100;
  const dailyStreak = 5;

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Your Progress</CardTitle>
        <CardDescription>Keep up the great work!</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="font-semibold">
              Level: <span className="text-primary">{userLevel}</span>
            </p>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Star className="h-4 w-4 fill-accent text-accent" />
              <span>
                {userXP} / {nextLevelXP} XP
              </span>
            </div>
          </div>
          <Progress value={progressPercentage} className="h-3" />
        </div>
        <div className="flex items-center gap-4 rounded-lg bg-muted p-4">
            <Flame className="h-8 w-8 text-orange-500" />
            <div>
                <p className="font-bold text-lg">{dailyStreak} Day Streak</p>
                <p className="text-sm text-muted-foreground">Come back tomorrow to keep it going!</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
