
"use client";

import { Lightbulb } from "lucide-react";

type Props = {
    title: string;
    children: React.ReactNode;
}

export default function InfoBlock({ title, children }: Props) {
    return (
        <div className="group relative my-6 overflow-hidden rounded-xl bg-gradient-to-tr from-primary/10 via-background to-primary/5 p-px shadow-lg transition-all duration-300 hover:shadow-xl hover:shadow-primary/20">
            <div className="absolute inset-0 -z-10 h-full w-full bg-gradient-to-b from-primary/20 to-primary/5 opacity-30 transition-opacity duration-500 group-hover:opacity-60" />
            <div className="relative h-full w-full rounded-[11px] bg-background/80 p-5 backdrop-blur-sm">
                <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                        <Lightbulb className="h-6 w-6" />
                    </div>
                    <h4 className="text-lg font-bold font-headline text-primary">{title}</h4>
                </div>
                <div className="prose prose-sm max-w-none text-foreground/80 dark:prose-invert">
                    {children}
                </div>
            </div>
        </div>
    )
}
