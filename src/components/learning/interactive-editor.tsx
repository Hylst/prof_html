"use client";

import { peerReviewSimulation } from "@/ai/flows/peer-review-simulation";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useAudio } from "@/hooks/use-audio";
import { useToast } from "@/hooks/use-toast";
import { Lightbulb, Loader2, Sparkles, Terminal } from "lucide-react";
import { useEffect, useState } from "react";

type Props = {
  initialCode: string;
  solution: string;
};

export default function InteractiveEditor({ initialCode, solution }: Props) {
  const [code, setCode] = useState(initialCode);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { playSuccessSound, playErrorSound } = useAudio();
  const { toast } = useToast();

  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
  }, []);

  const handleGetFeedback = async () => {
    setIsLoading(true);
    setFeedback(null);
    try {
      const result = await peerReviewSimulation({ htmlCode: code });
      setFeedback(result.feedback);
    } catch (error) {
      console.error("Error getting feedback:", error);
      toast({
        title: "Error",
        description: "Failed to get AI feedback. Please try again.",
        variant: "destructive",
      });
    }
    setIsLoading(false);
  };

  const handleSubmit = () => {
    // Simple validation by trimming whitespace
    if (code.trim().replace(/\s+/g, '') === solution.trim().replace(/\s+/g, '')) {
      toast({
        title: "Success!",
        description: "Great job! You've passed the challenge.",
        className: 'bg-green-500 text-white',
      });
      playSuccessSound();
    } else {
      toast({
        title: "Not quite...",
        description: "Your code doesn't match the solution. Keep trying!",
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
                <h3 className="font-headline font-semibold">Your Code</h3>
            </div>
            <Textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="h-[300px] min-h-[300px] resize-none font-code text-sm"
              placeholder="Write your HTML here..."
            />
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-between">
              <Button onClick={handleGetFeedback} disabled={isLoading} variant="secondary">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Get AI Feedback
              </Button>
              <Button onClick={handleSubmit}>Submit Code</Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col gap-4">
        {feedback && (
          <Alert>
            <Lightbulb className="h-4 w-4" />
            <AlertTitle className="font-headline">AI Mentor Feedback</AlertTitle>
            <AlertDescription>{feedback}</AlertDescription>
          </Alert>
        )}
        <Card className="flex-grow">
          <CardContent className="p-0">
             <div className="p-4 flex items-center gap-2 text-muted-foreground border-b">
                <h3 className="font-headline font-semibold">Live Preview</h3>
            </div>
            {hydrated ? (
                <iframe
                    srcDoc={code}
                    title="Live Preview"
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
