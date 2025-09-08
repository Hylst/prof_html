"use client";

import { Search } from "lucide-react";

type Props = {
    title: string;
    children: React.ReactNode;
}

export default function ZoomBlock({ title, children }: Props) {
     return (
        <div className="relative my-6 rounded-xl border border-accent/20 bg-gradient-to-tr from-accent/5 via-white to-accent/10 p-1 shadow-md transition-all duration-300 hover:shadow-accent/20 dark:from-accent/10 dark:via-background dark:to-accent/10">
            <div className="h-full w-full rounded-lg bg-background/80 p-5 backdrop-blur-sm">
                <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent">
                        <Search className="h-6 w-6" />
                    </div>
                    <h4 className="text-lg font-bold font-headline text-accent">{title}</h4>
                </div>
                <div className="prose prose-sm max-w-none dark:prose-invert">
                    {children}
                </div>
            </div>
        </div>
    )
}
