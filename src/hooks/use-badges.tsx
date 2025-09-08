"use client";

import { useMemo } from 'react';
import { useUserProgress } from './use-user-progress';
import { ShieldCheck, Zap, Rocket } from 'lucide-react';

const badgeDefinitions = [
  {
    id: 'starter',
    name: 'Démarreur de Projet',
    description: 'A terminé votre premier projet.',
    icon: <Rocket className="text-primary" />,
    condition: (completedLessons: string[]) => completedLessons.includes('L1M1'),
  },
  {
    id: 'semantic-master',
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
     condition: (completedLessons: string[]) => completedLessons.includes('L3M3'),
  },
  {
    id: 'accessibility-hero',
    name: 'Héros de l\'Accessibilité',
    description: 'A terminé tous les défis d\'accessibilité.',
    icon: <ShieldCheck className="text-primary" />,
    condition: (completedLessons: string[]) => completedLessons.includes('L2M3'),
  },
  {
    id: 'performance-pro',
    name: 'Pro de la Performance',
    description: 'A obtenu un score parfait en optimisation des performances.',
    icon: <Zap className="text-primary" />,
    condition: () => false, // Placeholder for future implementation
  },
];


export const useBadges = () => {
    const { userProgress } = useUserProgress();
    const { completedLessons } = userProgress;

    const badges = useMemo(() => {
        return badgeDefinitions.map(badge => ({
            ...badge,
            earned: badge.condition(completedLessons),
        }));
    }, [completedLessons]);

    return { badges };
};
