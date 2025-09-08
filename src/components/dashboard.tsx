import { Button } from '@/components/ui/button';
import BadgesCard from '@/components/gamification/badges-card';
import ProgressCard from '@/components/gamification/progress-card';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-6">
       <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ProgressCard />
        </div>
        <div className="lg:col-span-1">
          <BadgesCard />
        </div>
      </div>
      <Card className="w-full hover:shadow-xl transition-shadow border-transparent shadow-none">
        <CardHeader>
            <CardTitle className="font-headline text-2xl">Leçon en cours : Les bases du HTML</CardTitle>
            <CardDescription>Continuez là où vous vous êtes arrêté et maîtrisez les fondamentaux.</CardDescription>
        </CardHeader>
        <CardContent>
            <p>Chaque page HTML a besoin d'une structure de base. Cela inclut les balises `&lt;!DOCTYPE&gt;`, `&lt;html&gt;`, `&lt;head&gt;`, et `&lt;body&gt;`. Apprenez à créer une page simple "Bonjour, le Monde !".</p>
        </CardContent>
        <CardFooter>
            <Button asChild>
                <Link href="/lessons/1">
                    Continuer la leçon <ArrowRight className="ml-2" />
                </Link>
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
