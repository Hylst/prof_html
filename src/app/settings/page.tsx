import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="flex justify-center items-start pt-12">
        <Card className="w-full max-w-2xl text-center">
            <CardHeader>
                <div className="mx-auto bg-primary/10 p-4 rounded-full mb-4 w-fit">
                    <Settings className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline text-3xl">Paramètres</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Cette page est en cours de développement. Revenez bientôt pour personnaliser votre expérience !</p>
            </CardContent>
        </Card>
    </div>
  );
}
