"use client";

import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

type CodeSnippetProps = {
    language: string;
    children: string;
};

export default function CodeSnippet({ language, children }: CodeSnippetProps) {
    return (
        <div className="my-4 rounded-md overflow-hidden">
            <SyntaxHighlighter 
                language={language} 
                style={vscDarkPlus} 
                showLineNumbers
                wrapLines={true}
                wrapLongLines={true}
            >
                {children}
            </SyntaxHighlighter>
        </div>
    );
}
