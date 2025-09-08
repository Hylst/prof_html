import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Award, ShieldCheck, Zap } from 'lucide-react';

const badges = [
  {
    name: 'Maître Sémantique',
    description: 'Maîtrise de l\'utilisation des balises sémantiques HTML5.',
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-primary"
      >
        <path
          d="M12 2L2 7L12 12L22 7L12 2Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M2 17L12 22L22 17"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M2 12L12 17L22 12"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Héros de l\'Accessibilité',
    description: 'A terminé tous les défis d\'accessibilité.',
    icon: <ShieldCheck className="text-primary" />,
  },
  {
    name: 'Pro de la Performance',
    description: 'A obtenu un score parfait en optimisation des performances.',
    icon: <Zap className="text-primary" />,
  },
  {
    name: 'Démarreur de Projet',
    description: 'A terminé votre premier projet.',
    icon: <Award className="text-primary" />,
  },
];

export default function BadgesCard() {
  return (
    <Card className="h-full transition-shadow hover:shadow-xl shadow-none border-transparent">
      <CardHeader>
        <CardTitle className="font-headline">Vos Badges</CardTitle>
      </CardHeader>
      <CardContent>
        <TooltipProvider>
          <div className="flex flex-wrap gap-4">
            {badges.map((badge) => (
              <Tooltip key={badge.name}>
                <TooltipTrigger asChild>
                  <div className="flex h-16 w-16 cursor-pointer items-center justify-center rounded-lg bg-muted/50 p-2 transition-transform hover:scale-110 hover:bg-muted">
                    {badge.icon}
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p className="font-bold">{badge.name}</p>
                  <p>{badge.description}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </TooltipProvider>
      </CardContent>
    </Card>
  );
}
