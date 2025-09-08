"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Lightbulb, RefreshCw } from "lucide-react";
import { useUserProgress } from "@/hooks/use-user-progress";
import { suggestLearningContent } from "@/ai/flows/adaptive-learning-path";
import { lessonsData } from "@/lib/lessons-data";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

export default function AdaptiveContentCard() {
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [reasoning, setReasoning] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { userProgress } = useUserProgress();
  const { toast } = useToast();

  const fetchSuggestion = async () => {
    setIsLoading(true);
    setSuggestion(null);
    setReasoning(null);
    try {
      const result = await suggestLearningContent({
        userPerformanceData: `Leçons terminées: ${JSON.stringify(
          userProgress.completedLessons
        )}`,
        currentCurriculum: `Curriculum actuel: ${JSON.stringify(lessonsData.map(l => l.title))}`
      });
      setSuggestion(result.suggestedContent);
      setReasoning(result.reasoning);
    } catch (error) {
      console.error("Erreur lors de la suggestion de contenu:", error);
      toast({
        title: "Erreur IA",
        description:
          "Impossible de récupérer la suggestion de l'IA. Veuillez réessayer.",
        variant: "destructive",
      });
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchSuggestion();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userProgress.completedLessons.length]);

  const suggestedLesson = lessonsData.find(lesson => lesson.title === suggestion);

  return (
    <Card className="flex flex-col transition-shadow hover:shadow-xl shadow-none border-transparent">
      <CardHeader>
        <CardTitle className="font-headline text-2xl flex items-center justify-between">
          <span>Suggestion de l'IA</span>
          <Button
            size="icon"
            variant="ghost"
            onClick={fetchSuggestion}
            disabled={isLoading}
            aria-label="Rafraîchir la suggestion"
          >
            <RefreshCw className={`h-5 w-5 ${isLoading ? 'animate-spin' : ''}`} />
          </Button>
        </CardTitle>
        <CardDescription>
          Votre tuteur IA personnel vous recommande.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        {isLoading && (
          <div className="flex items-center justify-center h-full">
            <Loader2 className="mr-2 h-6 w-6 animate-spin" />
            <span>Analyse de votre progression...</span>
          </div>
        )}
        {!isLoading && suggestion && (
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">{suggestion}</h3>
            <div className="flex items-start gap-3 bg-muted/50 p-3 rounded-lg border">
                <Lightbulb className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                <p className="text-sm text-muted-foreground italic">
                    {reasoning}
                </p>
            </div>
          </div>
        )}
         {!isLoading && !suggestion && (
            <p>Impossible de générer une suggestion pour le moment.</p>
        )}
      </CardContent>
      {suggestedLesson && !isLoading && (
         <CardFooter>
            <Button asChild className="w-full">
                <Link href={`/lessons/${suggestedLesson.id}`}>
                    Commencer la leçon suggérée
                </Link>
            </Button>
         </CardFooter>
      )}
    </Card>
  );
}
