"use client";

import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

type CodeSnippetProps = {
    language: string;
    children: string;
};

export default function CodeSnippet({ language, children }: CodeSnippetProps) {
    // This ensures that newline characters from JSON are correctly interpreted.
    const formattedCode = String(children).replace(/\\n/g, '\n');

    return (
        <div className="my-4 rounded-md overflow-hidden text-sm">
            <SyntaxHighlighter 
                language={language} 
                style={vscDarkPlus} 
                showLineNumbers
                wrapLines={true}
                wrapLongLines={true}
            >
                {formattedCode}
            </SyntaxHighlighter>
        </div>
    );
}
