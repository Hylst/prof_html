
import L1M1 from '@/content/module-1/L1M1.json';
import L1M2 from '@/content/module-1/L1M2.json';
import L1M3 from '@/content/module-1/L1M3.json';
import L1M4 from '@/content/module-1/L1M4.json';

import L2M1 from '@/content/module-2/L2M1.json';
import L2M2 from '@/content/module-2/L2M2.json';
import L2M3 from '@/content/module-2/L2M3.json';
import L2M4 from '@/content/module-2/L2M4.json';
import L2M5 from '@/content/module-2/L2M5.json';

import L3M1 from '@/content/module-3/L3M1.json';
import L3M2 from '@/content/module-3/L3M2.json';
import L3M3 from '@/content/module-3/L3M3.json';
import L3M4 from '@/content/module-3/L3M4.json';
import L3M5 from '@/content/module-3/L3M5.json';

import L4M1 from '@/content/module-4/L4M1.json';
import L4M2 from '@/content/module-4/L4M2.json';
import L4M3 from '@/content/module-4/L4M3.json';
import L4M4 from '@/content/module-4/L4M4.json';
import L4M5 from '@/content/module-4/L4M5.json';

import L5M1 from '@/content/module-5/L5M1.json';
import L5M2 from '@/content/module-5/L5M2.json';
import L5M3 from '@/content/module-5/L5M3.json';
import L5M4 from '@/content/module-5/L5M4.json';
import L5M5 from '@/content/module-5/L5M5.json';

import L6M1 from '@/content/module-6/L6M1.json';
import L6M2 from '@/content/module-6/L6M2.json';
import L6M3 from '@/content/module-6/L6M3.json';
import L6M4 from '@/content/module-6/L6M4.json';
import L6M5 from '@/content/module-6/L6M5.json';

import L7M1 from '@/content/module-7/L7M1.json';
import L7M2 from '@/content/module-7/L7M2.json';
import L7M3 from '@/content/module-7/L7M3.json';
import L7M4 from '@/content/module-7/L7M4.json';

import L8M1 from '@/content/module-8/L8M1.json';
import L8M2 from '@/content/module-8/L8M2.json';
import L8M3 from '@/content/module-8/L8M3.json';
import L8M4 from '@/content/module-8/L8M4.json';
import L8M5 from '@/content/module-8/L8M5.json';

import L9M1 from '@/content/module-9/L9M1.json';
import L9M2 from '@/content/module-9/L9M2.json';
import L9M3 from '@/content/module-9/L9M3.json';
import L9M4 from '@/content/module-9/L9M4.json';

import L10M1 from '@/content/module-10/L10M1.json';
import L10M2 from '@/content/module-10/L10M2.json';
import L10M3 from '@/content/module-10/L10M3.json';
import L10M4 from '@/content/module-10/L10M4.json';
import L10M5 from '@/content/module-10/L10M5.json';

import L11M1 from '@/content/module-11/L11M1.json';
import L11M2 from '@/content/module-11/L11M2.json';
import L11M3 from '@/content/module-11/L11M3.json';

import L12M1 from '@/content/module-12/L12M1.json';
import L12M2 from '@/content/module-12/L12M2.json';
import L12M3 from '@/content/module-12/L12M3.json';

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
    // Module 1
    L1M1, L1M2, L1M3, L1M4,
    // Module 2
    L2M1, L2M2, L2M3, L2M4, L2M5,
    // Module 3
    L3M1, L3M2, L3M3, L3M4, L3M5,
    // Module 4
    L4M1, L4M2, L4M3, L4M4, L4M5,
    // Module 5
    L5M1, L5M2, L5M3, L5M4, L5M5,
    // Module 6
    L6M1, L6M2, L6M3, L6M4, L6M5,
    // Module 7
    L7M1, L7M2, L7M3, L7M4,
    // Module 8
    L8M1, L8M2, L8M3, L8M4, L8M5,
    // Module 9
    L9M1, L9M2, L9M3, L9M4,
    // Module 10
    L10M1, L10M2, L10M3, L10M4, L10M5,
    // Module 11
    L11M1, L11M2, L11M3,
    // Module 12
    L12M1, L12M2, L12M3,
];

const moduleDefinitions: Omit<Module, 'lessons'>[] = [
    { title: 'Module 1 : Les Fondations du HTML', moduleNumber: 1 },
    { title: 'Module 2 : Liens et Images', moduleNumber: 2, unlockedBy: 'L1M4' },
    { title: 'Module 3 : Listes et Sémantique de Base', moduleNumber: 3, unlockedBy: 'L2M5' },
    { title: 'Module 4 : Tableaux de Données', moduleNumber: 4, unlockedBy: 'L3M5' },
    { title: 'Module 5 : Formulaires Interactifs - Partie 1', moduleNumber: 5, unlockedBy: 'L4M5' },
    { title: 'Module 6 : Formulaires Interactifs - Partie 2', moduleNumber: 6, unlockedBy: 'L5M5' },
    { title: 'Module 7 : HTML Sémantique pour la Structure', moduleNumber: 7, unlockedBy: 'L6M5' },
    { title: 'Module 8 : Multimédia et Finalisation', moduleNumber: 8, unlockedBy: 'L7M4' },
    { title: 'Module 9 : Introduction au SEO et aux Métadonnées', moduleNumber: 9, unlockedBy: 'L8M5'},
    { title: 'Module 10 : Les Bases du Responsive Design en HTML', moduleNumber: 10, unlockedBy: 'L9M4'},
    { title: 'Module 11 : Le Web, Comment Ça Marche ?', moduleNumber: 11, unlockedBy: 'L10M5'},
    { title: 'Module 12 : API et Intégrations HTML', moduleNumber: 12, unlockedBy: 'L11M3'}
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
