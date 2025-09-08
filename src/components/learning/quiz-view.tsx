"use client";

import { useState } from 'react';
import { type Lesson } from '@/lib/lessons-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useUserProgress } from '@/hooks/use-user-progress';
import { useToast } from '@/hooks/use-toast';
import { useAudio } from '@/hooks/use-audio';
import { CheckCircle, XCircle, Award, Star } from 'lucide-react';
import Link from 'next/link';
import { Progress } from '../ui/progress';

type Props = {
  lesson: Lesson;
};

const MIN_SCORE_TO_PASS = 70; // 70% to pass

export default function QuizView({ lesson }: Props) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);

  const { completeLesson } = useUserProgress();
  const { toast } = useToast();
  const { playSuccessSound, playErrorSound } = useAudio();

  const questions = lesson.questions || [];
  const currentQuestion = questions[currentQuestionIndex];
  const progressPercentage = ((currentQuestionIndex + 1) / questions.length) * 100;

  const handleSelectAnswer = (optionIndex: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestionIndex]: optionIndex,
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      handleSubmit();
    }
  };
  
  const handleSubmit = () => {
    let correctAnswers = 0;
    for (let i = 0; i < questions.length; i++) {
      if (selectedAnswers[i] === questions[i].correctAnswer) {
        correctAnswers++;
      }
    }
    const finalScore = Math.round((correctAnswers / questions.length) * 100);
    setScore(finalScore);
    setIsFinished(true);

    if (finalScore >= MIN_SCORE_TO_PASS) {
      toast({
        title: "Quiz Réussi !",
        description: `Félicitations ! Vous avez obtenu ${finalScore}%. +150 XP`,
        className: 'bg-green-500 text-white',
      });
      playSuccessSound();
      completeLesson(lesson.id, 150);
    } else {
      toast({
        title: "Dommage...",
        description: `Vous avez obtenu ${finalScore}%. Continuez à étudier et réessayez !`,
        variant: "destructive",
      });
      playErrorSound();
    }
  };

  if (isFinished) {
    const passed = score >= MIN_SCORE_TO_PASS;
    return (
        <div className="flex justify-center items-center h-full">
            <Card className="w-full max-w-2xl text-center">
                <CardHeader>
                    <div className="mx-auto bg-primary/10 p-4 rounded-full mb-4 w-fit">
                        <Award className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-3xl">Quiz Terminé !</CardTitle>
                    <CardDescription>
                        {passed ? "Excellent travail ! Vous avez réussi." : "Ne baissez pas les bras, réessayez !"}
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-4xl font-bold">Votre score : <span className={passed ? 'text-green-500' : 'text-destructive'}>{score}%</span></p>
                    <div className="flex items-center gap-2 justify-center">
                        <Star className="h-5 w-5 fill-accent text-accent" />
                        <p className="font-semibold">{passed ? "+150 XP" : "+0 XP"}</p>
                    </div>
                </CardContent>
                <CardFooter className="flex-col gap-4">
                    <Button asChild className="w-full">
                        <Link href="/lessons">Retour aux Leçons</Link>
                    </Button>
                     {!passed && (
                         <Button variant="secondary" onClick={() => {
                            setIsFinished(false);
                            setCurrentQuestionIndex(0);
                            setSelectedAnswers({});
                            setScore(0);
                         }} className="w-full">
                            Réessayer le Quiz
                        </Button>
                    )}
                </CardFooter>
            </Card>
        </div>
    )
  }

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader>
        <CardDescription>{lesson.title}</CardDescription>
        <CardTitle className="font-headline text-2xl">{currentQuestion?.question}</CardTitle>
        <div className="pt-4">
            <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                <span>Progression</span>
                <span>{currentQuestionIndex + 1} / {questions.length}</span>
            </div>
            <Progress value={progressPercentage} />
        </div>
      </CardHeader>
      <CardContent>
        <RadioGroup
          value={selectedAnswers[currentQuestionIndex]?.toString()}
          onValueChange={(value) => handleSelectAnswer(parseInt(value))}
          className="space-y-4"
        >
          {currentQuestion?.options.map((option, index) => (
            <Label key={index} className="flex items-center gap-4 p-4 border rounded-lg cursor-pointer hover:bg-muted/50 has-[input:checked]:border-primary has-[input:checked]:bg-primary/5 transition-colors">
              <RadioGroupItem value={index.toString()} id={`option-${index}`} />
              <span>{option}</span>
            </Label>
          ))}
        </RadioGroup>
      </CardContent>
      <CardFooter>
        <Button onClick={handleNext} disabled={selectedAnswers[currentQuestionIndex] === undefined} className="ml-auto">
          {currentQuestionIndex < questions.length - 1 ? 'Suivant' : 'Terminer'}
        </Button>
      </CardFooter>
    </Card>
  );
}
