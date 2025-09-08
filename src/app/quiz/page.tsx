import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { BrainCircuit } from "lucide-react";

export default function QuizHubPage() {
  return (
    <div className="flex justify-center items-center h-full">
        <Card className="w-full max-w-2xl text-center">
            <CardHeader>
                <div className="mx-auto bg-primary/10 p-4 rounded-full mb-4 w-fit">
                    <BrainCircuit className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline text-3xl">Centre de Quiz</CardTitle>
                <CardDescription>
                    Testez vos connaissances et mettez-vous au défi.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="mb-6">Parcourez les leçons pour débloquer et compléter les quiz associés à chaque module.</p>
                <Button asChild>
                    <Link href="/lessons">Voir les Leçons</Link>
                </Button>
            </CardContent>
        </Card>
    </div>
  );
}
