
import L1M1 from '@/content/module-1/L1M1.json';
import L2M1 from '@/content/module-1/L2M1.json';
import L3M1 from '@/content/module-1/L3M1.json';
import L4M1 from '@/content/module-1/L4M1.json';

import L1M2 from '@/content/module-2/L1M2.json';
import L2M2 from '@/content/module-2/L2M2.json';
import L3M2 from '@/content/module-2/L3M2.json';
import L4M2 from '@/content/module-2/L4M2.json';
import L5M2 from '@/content/module-2/L5M2.json';

import L1M3 from '@/content/module-3/L1M3.json';
import L2M3 from '@/content/module-3/L2M3.json';
import L3M3 from '@/content/module-3/L3M3.json';
import L4M3 from '@/content/module-3/L4M3.json';
import L5M3 from '@/content/module-3/L5M3.json';

import L1M4 from '@/content/module-4/L1M4.json';
import L2M4 from '@/content/module-4/L2M4.json';
import L3M4 from '@/content/module-4/L3M4.json';
import L4M4 from '@/content/module-4/L4M4.json';
import L5M4 from '@/content/module-4/L5M4.json';

import L1M5 from '@/content/module-5/L1M5.json';
import L2M5 from '@/content/module-5/L2M5.json';
import L3M5 from '@/content/module-5/L3M5.json';
import L4M5 from '@/content/module-5/L4M5.json';
import L5M5 from '@/content/module-5/L5M5.json';

import L1M6 from '@/content/module-6/L1M6.json';
import L2M6 from '@/content/module-6/L2M6.json';
import L3M6 from '@/content/module-6/L3M6.json';
import L4M6 from '@/content/module-6/L4M6.json';
import L5M6 from '@/content/module-6/L5M6.json';

import L1M7 from '@/content/module-7/L1M7.json';
import L2M7 from '@/content/module-7/L2M7.json';
import L3M7 from '@/content/module-7/L3M7.json';
import L4M7 from '@/content/module-7/L4M7.json';

import L1M8 from '@/content/module-8/L1M8.json';
import L2M8 from '@/content/module-8/L2M8.json';
import L3M8 from '@/content/module-8/L3M8.json';
import L4M8 from '@/content/module-8/L4M8.json';
import L5M8 from '@/content/module-8/L5M8.json';

import L1M9 from '@/content/module-9/L1M9.json';
import L2M9 from '@/content/module-9/L2M9.json';
import L3M9 from '@/content/module-9/L3M9.json';
import L4M9 from '@/content/module-9/L4M9.json';

import L1M10 from '@/content/module-10/L1M10.json';
import L2M10 from '@/content/module-10/L2M10.json';
import L3M10 from '@/content/module-10/L3M10.json';
import L4M10 from '@/content/module-10/L4M10.json';
import L5M10 from '@/content/module-10/L5M10.json';

import L1M11 from '@/content/module-11/L1M11.json';
import L2M11 from '@/content/module-11/L2M11.json';
import L3M11 from '@/content/module-11/L3M11.json';

import L1M12 from '@/content/module-12/L1M12.json';
import L2M12 from '@/content/module-12/L2M12.json';
import L3M12 from '@/content/module-12/L3M12.json';

import L1M13 from '@/content/module-13/L1M13.json';

export type LessonType = 'lesson' | 'quiz' | 'practice';

export type LessonContentBlock = 
    | { type: 'heading'; content: string }
    | { type: 'paragraph'; content: string }
    | { type: 'code'; content: string; language?: string }
    | { type: 'diagram'; name: string }
    | { type: 'info'; title: string; content: string }
    | { type: 'zoom'; title: string; content: string }
    | { type: 'analogy'; title: string; items: { title: string; icon: string; description: string; variant: 'html' | 'css' | 'js' }[] };

export type Lesson = {
  id: string;
  type: LessonType;
  title: string;
  duration: string;
  level: number;
  module: number;
  unlockedBy?: string;
  content?: LessonContentBlock[]; // Updated from string to array of blocks
  instructions?: string;
  initialCode?: string;
  solution?: string;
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

const lessonObjects = {
    L1M1, L2M1, L3M1, L4M1,
    L1M2, L2M2, L3M2, L4M2, L5M2,
    L1M3, L2M3, L3M3, L4M3, L5M3,
    L1M4, L2M4, L3M4, L4M4, L5M4,
    L1M5, L2M5, L3M5, L4M5, L5M5,
    L1M6, L2M6, L3M6, L4M6, L5M6,
    L1M7, L2M7, L3M7, L4M7,
    L1M8, L2M8, L3M8, L4M8, L5M8,
    L1M9, L2M9, L3M9, L4M9,
    L1M10, L2M10, L3M10, L4M10, L5M10,
    L1M11, L2M11, L3M11,
    L1M12, L2M12, L3M12,
    L1M13
};

export const lessonsData: Lesson[] = Object.entries(lessonObjects).map(([importName, lessonContent]) => {
    const content = lessonContent as any;
    // Simple migration: if content is a string, wrap it in a paragraph block
    if (typeof content.content === 'string') {
        content.content = [{ type: 'paragraph', content: content.content }];
    }
    return {
        ...content,
        id: importName
    }
}).filter(lesson => lesson.title);


const moduleDefinitions: Omit<Module, 'lessons'>[] = [
    { title: 'Module 1 : Les Fondations du HTML', moduleNumber: 1 },
    { title: 'Module 2 : Liens et Images', moduleNumber: 2, unlockedBy: 'L4M1' },
    { title: 'Module 3 : Listes et Sémantique de Base', moduleNumber: 3, unlockedBy: 'L5M2' },
    { title: 'Module 4 : Tableaux de Données', moduleNumber: 4, unlockedBy: 'L5M3' },
    { title: 'Module 5 : Formulaires Interactifs - Partie 1', moduleNumber: 5, unlockedBy: 'L5M4' },
    { title: 'Module 6 : Formulaires Interactifs - Partie 2', moduleNumber: 6, unlockedBy: 'L5M5' },
    { title: 'Module 7 : HTML Sémantique pour la Structure', moduleNumber: 7, unlockedBy: 'L5M6' },
    { title: 'Module 8 : Multimédia et Finalisation', moduleNumber: 8, unlockedBy: 'L4M7' },
    { title: 'Module 9 : Introduction au SEO et aux Métadonnées', moduleNumber: 9, unlockedBy: 'L5M8'},
    { title: 'Module 10 : Les Bases du Responsive Design en HTML', moduleNumber: 10, unlockedBy: 'L4M9'},
    { title: 'Module 11 : Le Web, Comment Ça Marche ?', moduleNumber: 11, unlockedBy: 'L5M10'},
    { title: 'Module 12 : API et Intégrations HTML', moduleNumber: 12, unlockedBy: 'L3M11'},
    { title: 'Module 13 : Concepts de Mise en Page CSS', moduleNumber: 13, unlockedBy: 'L3M12'}
];

export const modulesData: Module[] = moduleDefinitions.map(moduleDef => {
    const moduleLessons = lessonsData
        .filter(lesson => lesson.module === moduleDef.moduleNumber)
        .sort((a, b) => {
            const lessonA_num = parseInt(a.id.substring(1, a.id.indexOf('M')));
            const lessonB_num = parseInt(b.id.substring(1, b.id.indexOf('M')));
            return lessonA_num - lessonB_num;
        });

    return {
        ...moduleDef,
        lessons: moduleLessons,
    };
});
