
"use client";

import {
  Card,
  CardContent,
} from '@/components/ui/card';
import InteractiveEditor from './interactive-editor';
import { type Lesson, LessonContentBlock } from '@/lib/lessons-data';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Info } from 'lucide-react';
import QuizView from './quiz-view';
import CodeSnippet from './code-snippet';
import BoxModelDiagram from './diagrams/box-model-diagram';
import HtmlTagDiagram from './diagrams/html-tag-diagram';
import HtmlStructureDiagram from './diagrams/html-structure-diagram';
import InfoBlock from './info-block';
import ZoomBlock from './zoom-block';
import { useEffect, useState } from 'react';
import AnalogyBlock from './analogy-block';

type LessonViewProps = {
    lesson: Lesson | undefined;
}

const DICTIONARY = {
    "box-model": <BoxModelDiagram />,
    "html-tag": <HtmlTagDiagram />,
    "html-structure": <HtmlStructureDiagram />,
}

function renderContentBlock(block: LessonContentBlock, index: number) {
    const key = `block-${index}`;
    switch (block.type) {
        case 'heading':
            return <h2 key={key} dangerouslySetInnerHTML={{ __html: block.content }} />;
        case 'paragraph':
            return <p key={key} dangerouslySetInnerHTML={{ __html: block.content }} />;
        case 'code':
            return <CodeSnippet key={key} language={block.language || 'html'}>{block.content}</CodeSnippet>;
        case 'diagram':
            const DiagramComponent = DICTIONARY[block.name as keyof typeof DICTIONARY];
            return DiagramComponent ? <div key={key}>{DiagramComponent}</div> : null;
        case 'info':
            return <InfoBlock key={key} title={block.title}><div className='prose dark:prose-invert' dangerouslySetInnerHTML={{ __html: block.content }} /></InfoBlock>;
        case 'zoom':
             return <ZoomBlock key={key} title={block.title}><div className='prose dark:prose-invert' dangerouslySetInnerHTML={{ __html: block.content }} /></ZoomBlock>;
        case 'analogy':
            return <AnalogyBlock key={key} title={block.title} items={block.items} />;
        default:
            return null;
    }
}


export default function LessonView({ lesson }: LessonViewProps) {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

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
    
    if (lesson.type === 'practice') {
       return (
            <div className="max-w-6xl mx-auto px-4">
                <header className="text-center p-4 md:p-8 bg-gradient-to-br from-primary to-accent rounded-lg shadow-lg text-white relative overflow-hidden mb-8 md:mb-12">
                     <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                        <div className="absolute top-0 -left-full h-full w-1/2 
                                        bg-gradient-to-r from-transparent via-white/20 to-transparent 
                                        animate-[highlight_5s_ease-in-out_infinite]">
                        </div>
                    </div>
                    <div className="relative z-10">
                        <h1 className="font-headline text-2xl md:text-4xl font-bold">{lesson.title}</h1>
                        <p className="text-md md:text-lg opacity-90 mt-2">{lesson.duration}</p>
                    </div>
                </header>
                <InteractiveEditor
                lessonId={lesson.id}
                initialCode={lesson.initialCode!}
                solution={lesson.solution!}
                />
            </div>
       )
    }

  // Default to lesson type
  return (
    <div className="max-w-4xl mx-auto">
        <header className="text-center p-4 md:p-8 bg-gradient-to-br from-primary to-accent rounded-lg shadow-lg text-white relative overflow-hidden mb-8 md:mb-12">
             <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute top-0 -left-full h-full w-1/2 
                                bg-gradient-to-r from-transparent via-white/20 to-transparent 
                                animate-[highlight_5s_ease-in-out_infinite]">
                </div>
            </div>
            <div className="relative z-10">
                <h1 className="font-headline text-3xl md:text-4xl font-bold">{lesson.title}</h1>
                <p className="text-lg opacity-90 mt-2">{lesson.duration}</p>
            </div>
        </header>

        <Card>
            <CardContent className="prose dark:prose-invert max-w-none p-4 md:p-8">
                {isClient ? (
                    lesson.content?.map(renderContentBlock)
                ) : (
                    <div className='min-h-[20rem] animate-pulse rounded-lg bg-muted'/>
                )}
            </CardContent>
        </Card>
    </div>
  );
}
