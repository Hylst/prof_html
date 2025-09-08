"use client";

import { Lightbulb } from "lucide-react";

type Props = {
    title: string;
    children: React.ReactNode;
}

export default function InfoBlock({ title, children }: Props) {
    return (
        <div className="relative my-6 rounded-xl border border-primary/20 bg-gradient-to-tr from-primary/5 via-white to-primary/10 p-1 shadow-md transition-all duration-300 hover:shadow-primary/20 dark:from-primary/10 dark:via-background dark:to-primary/10">
            <div className="h-full w-full rounded-lg bg-background/80 p-5 backdrop-blur-sm">
                <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Lightbulb className="h-6 w-6" />
                    </div>
                    <h4 className="text-lg font-bold font-headline text-primary">{title}</h4>
                </div>
                <div className="prose prose-sm max-w-none dark:prose-invert">
                    {children}
                </div>
            </div>
        </div>
    )
}
