"use client";

import { peerReviewSimulation, PeerReviewSimulationOutput } from "@/ai/flows/peer-review-simulation";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useAudio } from "@/hooks/use-audio";
import { useToast } from "@/hooks/use-toast";
import { useUserProgress } from "@/hooks/use-user-progress";
import { Lightbulb, Loader2, Sparkles, Terminal, CheckCircle, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";

type Props = {
  initialCode: string;
  solution: string;
  lessonId: string;
};

function FeedbackItem({ icon, title, content }: { icon: React.ReactNode, title: string, content: string }) {
    return (
        <div className="flex items-start gap-3">
            <div className="mt-1 text-primary">{icon}</div>
            <div>
                <h4 className="font-semibold">{title}</h4>
                <p className="text-sm text-muted-foreground">{content}</p>
            </div>
        </div>
    )
}

export default function InteractiveEditor({ initialCode, solution, lessonId }: Props) {
  const [code, setCode] = useState(initialCode);
  const [feedback, setFeedback] = useState<PeerReviewSimulationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { playSuccessSound, playErrorSound } = useAudio();
  const { toast } = useToast();
  const { completeLesson } = useUserProgress();


  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
  }, []);

  const handleGetFeedback = async () => {
    setIsLoading(true);
    setFeedback(null);
    try {
      const result = await peerReviewSimulation({ htmlCode: code });
      setFeedback(result);
    } catch (error) {
      console.error("Erreur lors de la récupération des commentaires:", error);
      toast({
        title: "Erreur",
        description: "Échec de l'obtention des commentaires de l'IA. Veuillez réessayer.",
        variant: "destructive",
      });
    }
    setIsLoading(false);
  };

  const handleSubmit = () => {
    // Simple validation by trimming whitespace
    if (code.trim().replace(/\s+/g, '') === solution.trim().replace(/\s+/g, '')) {
      toast({
        title: "Succès !",
        description: "Bravo ! Vous avez réussi le défi. +100 XP",
        className: 'bg-green-500 text-white',
      });
      playSuccessSound();
      completeLesson(lessonId, 100);
    } else {
      toast({
        title: "Pas tout à fait...",
        description: "Votre code ne correspond pas à la solution. Continuez d'essayer !",
        variant: "destructive",
      });
      playErrorSound();
    }
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <div>
        <Card className="h-full">
          <CardContent className="p-4">
            <div className="mb-4 flex items-center gap-2 text-muted-foreground">
                <Terminal />
                <h3 className="font-headline font-semibold">Votre Éditeur de Code</h3>
            </div>
            <Textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="h-[300px] min-h-[300px] resize-none font-code text-sm"
              placeholder="Écrivez votre HTML ici..."
            />
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-between">
              <Button onClick={handleGetFeedback} disabled={isLoading} variant="secondary">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Obtenir l'avis de l'IA
              </Button>
              <Button onClick={handleSubmit}>Soumettre le Code</Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col gap-4">
        {isLoading && (
          <Alert>
            <Loader2 className="h-4 w-4 animate-spin" />
            <AlertTitle className="font-headline">Le Mentor IA réfléchit...</AlertTitle>
            <AlertDescription>Veuillez patienter pendant l'analyse de votre code.</AlertDescription>
          </Alert>
        )}
        {feedback && (
          <Card>
            <CardHeader>
                <CardTitle className="font-headline text-lg">Avis du Mentor IA</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <FeedbackItem icon={<CheckCircle />} title="Correction" content={feedback.correctness} />
               <FeedbackItem icon={<Lightbulb />} title="Bonnes Pratiques" content={feedback.bestPractices} />
               <FeedbackItem icon={<ShieldCheck />} title="Accessibilité" content={feedback.accessibility} />
            </CardContent>
          </Card>
        )}
        <Card className="flex-grow">
          <CardContent className="p-0">
             <div className="p-4 flex items-center gap-2 text-muted-foreground border-b">
                <h3 className="font-headline font-semibold">Aperçu en Direct</h3>
            </div>
            {hydrated ? (
                <iframe
                    srcDoc={code}
                    title="Aperçu en Direct"
                    sandbox="allow-scripts"
                    className="h-[300px] w-full"
                />
            ) : (
                <div className="h-[300px] w-full bg-muted animate-pulse"></div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
