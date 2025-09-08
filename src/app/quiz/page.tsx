import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function QuizPage() {
  return (
    <div className="flex justify-center items-center h-full">
        <Card className="w-full max-w-2xl text-center">
            <CardHeader>
                <CardTitle className="font-headline text-3xl">Quiz à Venir !</CardTitle>
                <CardDescription>
                    La section des quiz est en cours de construction.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="mb-6">Revenez bientôt pour tester vos connaissances en HTML et gagner des points d'expérience !</p>
                <Button asChild>
                    <a href="/">Retour au Tableau de Bord</a>
                </Button>
            </CardContent>
        </Card>
    </div>
  );
}
