
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import InteractiveEditor from './interactive-editor';
import { type Lesson } from '@/lib/lessons-data';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Info } from 'lucide-react';
import QuizView from './quiz-view';
import CodeSnippet from './code-snippet';
import BoxModelDiagram from './diagrams/box-model-diagram';
import HtmlTagDiagram from './diagrams/html-tag-diagram';
import InfoBlock from './info-block';
import ZoomBlock from './zoom-block';
import { useEffect, useState, useMemo } from 'react';

type LessonViewProps = {
    lesson: Lesson | undefined;
}

const DICTIONARY = {
    "box-model": <BoxModelDiagram />,
    "html-tag": <HtmlTagDiagram />,
}

// A simple parser to transform the lesson content HTML into React components
function parseContent(htmlString: string) {
    if (typeof window === 'undefined') {
        // Return a placeholder or empty array on the server
        return [];
    }
    
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlString, 'text/html');
    const elements = Array.from(doc.body.children);

    return elements.map((el, index) => {
        const key = `el-${index}`;
        if (el.tagName.toLowerCase() === 'pre') {
            const codeEl = el.querySelector('code');
            const codeContent = codeEl ? codeEl.innerText : el.innerText;
            const lang = codeEl?.className.replace('language-', '') || 'html';
            return <CodeSnippet key={key} language={lang}>{codeContent}</CodeSnippet>;
        }
        if (el.tagName.toLowerCase() === 'p') {
            return <p key={key} dangerouslySetInnerHTML={{ __html: el.innerHTML }} className="mb-4 leading-relaxed" />;
        }
        if (el.tagName.toLowerCase() === 'h1') {
            return <h1 key={key} dangerouslySetInnerHTML={{ __html: el.innerHTML }} className="text-3xl font-bold mt-6 mb-3 font-headline" />;
        }
        if (el.tagName.toLowerCase() === 'h2') {
            return <h2 key={key} dangerouslySetInnerHTML={{ __html: el.innerHTML }} className="text-2xl font-semibold mt-6 mb-3 font-headline" />;
        }
        if (el.tagName.toLowerCase() === 'ul') {
            return <ul key={key} dangerouslySetInnerHTML={{ __html: el.innerHTML }} className="list-disc pl-5 mb-4 space-y-2" />;
        }
         if (el.tagName.toLowerCase() === 'ol') {
            return <ol key={key} dangerouslySetInnerHTML={{ __html: el.innerHTML }} className="list-decimal pl-5 mb-4 space-y-2" />;
        }
        if (el.tagName.toLowerCase() === 'div' && el.hasAttribute('data-diagram')) {
            const diagramKey = el.getAttribute('data-diagram') as keyof typeof DICTIONARY;
            if (diagramKey && DICTIONARY[diagramKey]) {
                return <div key={key}>{DICTIONARY[diagramKey]}</div>
            }
        }
         if (el.tagName.toLowerCase() === 'div' && el.getAttribute('data-component') === 'info-block') {
            const title = el.querySelector('h4')?.textContent || 'Le saviez-vous ?';
            const content = el.querySelector('p')?.innerHTML || '';
            return <InfoBlock key={key} title={title}><p dangerouslySetInnerHTML={{ __html: content }} /></InfoBlock>;
        }
        if (el.tagName.toLowerCase() === 'div' && el.getAttribute('data-component') === 'zoom-block') {
            const title = el.querySelector('h4')?.textContent || 'Zoom sur...';
            const content = Array.from(el.children).filter(child => child.tagName.toLowerCase() !== 'h4');
            return (
                <ZoomBlock key={key} title={title}>
                    {content.map((child, i) => (
                        <div key={i} dangerouslySetInnerHTML={{ __html: child.outerHTML }} />
                    ))}
                </ZoomBlock>
            );
        }
        // Fallback for other tags, including styled divs
        return <div key={key} dangerouslySetInnerHTML={{ __html: el.outerHTML }} />;
    });
}


export default function LessonView({ lesson }: LessonViewProps) {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const contentNodes = useMemo(() => {
        if (!lesson?.content) return [];
        return parseContent(lesson.content);
    }, [lesson?.content]);


    if (!lesson) {
        return (
             <Alert variant="destructive">
                <Info className="h-4 w-4" />
                <AlertTitle>Leçon introuvable</AlertTitle>
                <AlertDescription>
                    La leçon que vous cherchez n'existe pas ou a été déplacée.
                </AlertDescription>
            </Alert>
        )
    }

    if (lesson.type === 'quiz') {
      return <QuizView lesson={lesson} />;
    }
    
    if (lesson.type === 'lesson') {
       return (
            <Card>
                <CardHeader>
                    <CardDescription>
                      Leçon {lesson.level}.{lesson.module}
                    </CardDescription>
                    <CardTitle className="font-headline text-3xl gradient-text">{lesson.title}</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm max-w-none dark:prose-invert">
                    {isClient ? contentNodes : <div className='min-h-[20rem] animate-pulse rounded-lg bg-muted'/>}
                </CardContent>
            </Card>
       )
    }

  // Default to practice lesson
  return (
    <Card className="w-full">
      <CardHeader>
        <CardDescription>
          Niveau {lesson.level} - Module {lesson.module}
        </CardDescription>
        <CardTitle className="font-headline text-3xl">{lesson.title}</CardTitle>
        <p className="text-muted-foreground">{lesson.instructions}</p>
      </CardHeader>
      <CardContent>
        <InteractiveEditor
          lessonId={lesson.id}
          initialCode={lesson.initialCode!}
          solution={lesson.solution!}
        />
      </CardContent>
    </Card>
  );
}
