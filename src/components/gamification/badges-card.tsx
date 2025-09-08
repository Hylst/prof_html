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
    name: 'Semantic Master',
    description: 'Mastered the use of semantic HTML5 tags.',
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
    name: 'Accessibility Hero',
    description: 'Completed all accessibility challenges.',
    icon: <ShieldCheck className="text-primary" />,
  },
  {
    name: 'Performance Pro',
    description: 'Achieved a perfect score on performance optimization.',
    icon: <Zap className="text-primary" />,
  },
  {
    name: 'Project Starter',
    description: 'Completed your first project.',
    icon: <Award className="text-primary" />,
  },
];

export default function BadgesCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Badges</CardTitle>
      </CardHeader>
      <CardContent>
        <TooltipProvider>
          <div className="flex flex-wrap gap-4">
            {badges.map((badge) => (
              <Tooltip key={badge.name}>
                <TooltipTrigger asChild>
                  <div className="flex h-16 w-16 cursor-pointer items-center justify-center rounded-lg bg-background p-2 transition-transform hover:scale-110 hover:bg-muted">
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
