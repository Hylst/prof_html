
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Lightbulb, Sparkles, Trophy, Info, Mail } from "lucide-react";

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
    return (
        <Card className="text-center transition-all hover:shadow-lg hover:-translate-y-1">
            <CardHeader className="p-4">
                <div className="mx-auto bg-primary/10 p-3 rounded-full mb-2">
                    {icon}
                </div>
                <CardTitle className="text-lg font-semibold">{title}</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
                <p className="text-sm text-muted-foreground">{description}</p>
            </CardContent>
        </Card>
    );
}

export default function AboutPage() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
        <Card className="w-full text-center overflow-hidden">
             <div className="p-6 md:p-8 bg-gradient-to-br from-primary to-accent text-white relative">
                 <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                    <div className="absolute top-0 -left-full h-full w-1/2 
                                    bg-gradient-to-r from-transparent via-white/20 to-transparent 
                                    animate-[highlight_5s_ease-in-out_infinite]">
                    </div>
                </div>
                <div className="relative z-10">
                    <div className="mx-auto bg-white/20 p-3 md:p-4 rounded-full mb-2 md:mb-4 w-fit">
                        <Info className="h-8 w-8 md:h-10 md:w-10" />
                    </div>
                    <CardTitle className="font-headline text-3xl md:text-4xl">À Propos de Maîtrise HTML</CardTitle>
                    <CardDescription className="text-white/80 mt-2">Apprendre HTML de manière ludique, interactive et intelligente.</CardDescription>
                </div>
             </div>
        </Card>

        <section>
            <h2 className="text-2xl font-headline font-bold mb-4 text-center gradient-text">Notre Philosophie</h2>
            <p className="text-center text-muted-foreground max-w-2xl mx-auto">
                Nous croyons que l'apprentissage du code ne devrait pas être ennuyeux ou intimidant. Maîtrise HTML est conçue pour être une aventure captivante où chaque leçon est une étape, chaque défi une victoire, et chaque erreur une opportunité d'apprendre, guidé par une IA bienveillante. Notre but est de vous donner non seulement les compétences, mais aussi la confiance pour créer sur le web.
            </p>
        </section>

        <section>
            <h2 className="text-2xl font-headline font-bold mb-6 text-center gradient-text">Fonctionnalités Clés</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FeatureCard 
                    icon={<Lightbulb className="h-6 w-6 text-primary" />} 
                    title="Apprentissage Interactif" 
                    description="Plongez dans des leçons structurées avec des explications claires, des exemples de code et des défis pratiques pour appliquer ce que vous apprenez en temps réel."
                />
                <FeatureCard 
                    icon={<Sparkles className="h-6 w-6 text-primary" />} 
                    title="Mentor IA" 
                    description="Ne restez jamais bloqué. Soumettez votre code à notre Mentor IA pour obtenir des retours constructifs sur la correction, les bonnes pratiques et l'accessibilité."
                />
                 <FeatureCard 
                    icon={<Trophy className="h-6 w-6 text-primary" />} 
                    title="Gamification" 
                    description="Gagnez de l'XP, montez de niveau, maintenez votre série de jours et débloquez des badges. Votre parcours d'apprentissage est récompensé à chaque étape."
                />
            </div>
        </section>

        <Card>
            <CardHeader className="text-center">
                <CardTitle className="font-headline text-2xl">Le Créateur</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
                 <Avatar className="h-24 w-24">
                    <AvatarImage src="https://picsum.photos/200/200" data-ai-hint="person portrait" />
                    <AvatarFallback>GS</AvatarFallback>
                </Avatar>
                <div className="text-center">
                    <p className="text-xl font-bold">Geoffroy Streit</p>
                    <a href="mailto:geoffroy.streit@gmail.com" className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                        <Mail className="h-4 w-4" />
                        geoffroy.streit@gmail.com
                    </a>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
