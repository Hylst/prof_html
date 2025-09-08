import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Lock, PlayCircle } from 'lucide-react';
import Link from 'next/link';

const modules = [
  {
    title: 'Module 1 : Les Fondations du HTML',
    lessons: [
      { title: 'Introduction à HTML', duration: '5 min', completed: true },
      { title: 'Structure de base d\'une page', duration: '10 min', completed: false, isCurrent: true },
      { title: 'Les balises de texte : Titres et Paragraphes', duration: '8 min', completed: false },
    ],
  },
  {
    title: 'Module 2 : Liens et Images',
    lessons: [
      { title: 'Créer des hyperliens', duration: '7 min', completed: false },
      { title: 'Insérer des images', duration: '10 min', completed: false },
      { title: 'Attributs d\'image pour l\'accessibilité', duration: '8 min', completed: false },
    ],
    isLocked: true,
  },
   {
    title: 'Module 3 : Listes et Tableaux',
    lessons: [],
    isLocked: true,
  },
];

export default function LessonsList() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl gradient-text">Parcours d'Apprentissage HTML</CardTitle>
        </CardHeader>
      </Card>
      <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
        {modules.map((module, index) => (
          <AccordionItem value={`item-${index}`} key={module.title}>
            <AccordionTrigger className="font-headline text-xl hover:no-underline">
              <div className="flex items-center gap-4">
                 {module.isLocked ? <Lock className="text-muted-foreground" /> : <CheckCircle className="text-green-500" />}
                <span>{module.title}</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 p-4 pl-12 border-l-2 border-primary ml-5">
                {module.lessons.map((lesson) => (
                  <Card key={lesson.title} className={`transition-all ${module.isLocked ? 'bg-muted/50' : 'hover:border-primary/80 hover:shadow-md'}`}>
                    <CardContent className="p-4 flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold">{lesson.title}</h4>
                        <p className="text-sm text-muted-foreground">{lesson.duration}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {lesson.completed && <Badge variant="secondary">Terminé</Badge>}
                        <Button size="sm" asChild disabled={module.isLocked}>
                           <Link href="/lessons/1">
                            {lesson.isCurrent ? <PlayCircle className="mr-2"/> : null}
                            {lesson.isCurrent ? 'Continuer' : 'Commencer'}
                           </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                {module.lessons.length === 0 && (
                    <p className="text-muted-foreground">Les leçons pour ce module seront bientôt disponibles.</p>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
