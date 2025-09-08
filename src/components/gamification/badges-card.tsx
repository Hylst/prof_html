import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useBadges } from '@/hooks/use-badges.tsx';

export default function BadgesCard() {
  const { badges } = useBadges();
  return (
    <Card className="h-full transition-shadow hover:shadow-xl shadow-none border-transparent">
      <CardHeader>
        <CardTitle className="font-headline">Vos Badges</CardTitle>
      </CardHeader>
      <CardContent>
        <TooltipProvider>
          <div className="flex flex-wrap gap-4">
            {badges.map((badge) => (
              <Tooltip key={badge.id}>
                <TooltipTrigger asChild disabled={!badge.earned}>
                  <div 
                    className={`flex h-16 w-16 items-center justify-center rounded-lg bg-muted/50 p-2 transition-all ${badge.earned ? 'cursor-pointer hover:scale-110 hover:bg-muted' : 'opacity-40 grayscale'}`}
                  >
                    {badge.icon}
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p className="font-bold">{badge.name}</p>
                  <p>{badge.description}</p>
                   {!badge.earned && <p className="text-xs text-muted-foreground italic mt-1">Non débloqué</p>}
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </TooltipProvider>
      </CardContent>
    </Card>
  );
}
