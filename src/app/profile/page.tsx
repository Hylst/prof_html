
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useUserProgress } from "@/hooks/use-user-progress";
import { User, Award, BarChart, CheckSquare } from "lucide-react";

function StatCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: string | number }) {
    return (
        <Card className="text-center">
            <CardHeader className="p-4">
                <div className="mx-auto bg-muted/50 p-3 rounded-full mb-2">
                    {icon}
                </div>
                <CardTitle className="text-lg md:text-xl font-semibold">{label}</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
                <p className="text-2xl md:text-3xl font-bold text-primary">{value}</p>
            </CardContent>
        </Card>
    )
}

export default function ProfilePage() {
    const { userProgress } = useUserProgress();
    const { level, xp, nextLevelXp, dailyStreak, completedLessons } = userProgress;

  return (
    <div className="space-y-6">
        <Card className="w-full text-center">
            <CardHeader className="p-4 md:p-6">
                <div className="mx-auto bg-primary/10 p-3 md:p-4 rounded-full mb-2 md:mb-4 w-fit">
                    <User className="h-8 w-8 md:h-10 md:w-10 text-primary" />
                </div>
                <CardTitle className="font-headline text-3xl md:text-4xl">Votre Profil</CardTitle>
                <CardDescription>Vos accomplissements et votre parcours d'apprentissage.</CardDescription>
            </CardHeader>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            <StatCard icon={<Award className="h-6 w-6 text-accent" />} label="Niveau" value={level} />
            <StatCard icon={<BarChart className="h-6 w-6 text-accent" />} label="XP Total" value={`${xp} / ${nextLevelXp}`} />
            <StatCard icon={<CheckSquare className="h-6 w-6 text-accent" />} label="Leçons Terminées" value={completedLessons.length} />
        </div>
         <Card>
            <CardHeader>
                <CardTitle className="font-headline text-xl md:text-2xl">Séquence d'Apprentissage</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-lg bg-orange-500/10 border border-orange-500/20">
                    <User className="h-10 w-10 sm:h-12 sm:w-12 text-orange-500" />
                    <div className="text-center sm:text-left">
                        <p className="text-xl md:text-2xl font-bold">{dailyStreak} Jours de Suite</p>
                        <p className="text-muted-foreground">Continuez sur votre lancée pour ne pas perdre votre séquence !</p>
                    </div>
                </div>
            </CardContent>
         </Card>
    </div>
  );
}
