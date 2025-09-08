
import L1M1 from '@/content/module-1/L1M1.json';
import L1M2 from '@/content/module-1/L1M2.json';
import L1M3 from '@/content/module-1/L1M3.json';
import L1M4 from '@/content/module-1/L1M4.json';

import L2M1 from '@/content/module-2/L2M1.json';
import L2M2 from '@/content/module-2/L2M2.json';
import L2M3 from '@/content/module-2/L2M3.json';
import L2M4 from '@/content/module-2/L2M4.json';
import L2M5 from '@/content/module-2/L2M5.json';

// This is a temporary setup to demonstrate the new structure.
// In a real application, you might generate this import list
// dynamically at build time.

export type LessonType = 'lesson' | 'quiz' | 'practice';

export type Lesson = {
  id: string;
  type: LessonType;
  title: string;
  duration: string;
  level: number;
  module: number;
  unlockedBy?: string;
  // For 'lesson' type
  content?: string;
  // For 'practice' type
  instructions?: string;
  initialCode?: string;
  solution?: string;
  // For 'quiz' type
  questions?: {
    question: string;
    options: string[];
    correctAnswer: number;
  }[];
};

export type Module = {
  title: string;
  moduleNumber: number;
  lessons: Lesson[];
  unlockedBy?: string;
};

export const lessonsData: Lesson[] = [
    L1M1, L1M2, L1M3, L1M4,
    L2M1, L2M2, L2M3, L2M4, L2M5
    // ... other modules will be imported here
];

const moduleDefinitions: Omit<Module, 'lessons'>[] = [
    { title: 'Module 1 : Les Fondations du HTML', moduleNumber: 1 },
    { title: 'Module 2 : Liens et Images', moduleNumber: 2, unlockedBy: 'L1M4' },
    // { title: 'Module 3 : Listes et Sémantique de Base', moduleNumber: 3, unlockedBy: 'L2M5' },
    // { title: 'Module 4 : Tableaux de Données', moduleNumber: 4, unlockedBy: 'L3M3' },
    // { title: 'Module 5 : Formulaires Interactifs - Partie 1', moduleNumber: 5, unlockedBy: 'L4M4' },
    // { title: 'Module 6 : Formulaires Interactifs - Partie 2', moduleNumber: 6, unlockedBy: 'L5M4' },
    // { title: 'Module 7 : HTML Sémantique pour la Structure', moduleNumber: 7, unlockedBy: 'L6M4' },
    // { title: 'Module 8 : Multimédia et Finalisation', moduleNumber: 8, unlockedBy: 'L7M3' },
    // { title: 'Module 9 : Introduction au SEO et aux Métadonnées', moduleNumber: 9, unlockedBy: 'L8M4'},
    // { title: 'Module 10 : Les Bases du Responsive Design en HTML', moduleNumber: 10, unlockedBy: 'L9M3'},
    // { title: 'Module 11 : Le Web, Comment Ça Marche ?', moduleNumber: 11, unlockedBy: 'L10M4'},
    // { title: 'Module 12 : API et Intégrations HTML', moduleNumber: 12, unlockedBy: 'L11M2'}
];

export const modulesData: Module[] = moduleDefinitions.map(moduleDef => {
    const moduleLessons = lessonsData
        .filter(lesson => lesson.module === moduleDef.moduleNumber)
        .sort((a, b) => a.id.localeCompare(b.id)); // Sort lessons by ID
    
    return {
        ...moduleDef,
        lessons: moduleLessons,
    };
});
