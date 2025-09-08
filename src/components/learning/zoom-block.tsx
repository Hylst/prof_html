
"use client";

import { Search } from "lucide-react";

type Props = {
    title: string;
    children: React.ReactNode;
}

export default function ZoomBlock({ title, children }: Props) {
     return (
        <div className="group relative my-6 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300
                        bg-gradient-to-br from-accent to-orange-400
                        dark:from-accent dark:to-orange-500
                        hover:from-yellow-400 hover:to-orange-500
                        dark:hover:from-yellow-500 dark:hover:to-orange-600">
            
            {/* Highlight Animation */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
                <div className="absolute top-0 -left-full h-full w-1/2 
                                bg-gradient-to-r from-transparent via-white/30 to-transparent 
                                group-hover:animate-[highlight_1.5s_ease-in-out_infinite] opacity-50 group-hover:opacity-100">
                </div>
            </div>
            
            <div className="relative z-10 p-5">
                <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white transition-transform duration-300 group-hover:scale-110">
                        <Search className="h-6 w-6" />
                    </div>
                    <h4 className="text-lg font-bold font-headline text-white">{title}</h4>
                </div>
                <div className="prose prose-sm max-w-none text-white/90 dark:prose-invert prose-p:text-white/90 prose-strong:text-white prose-code:text-white/90">
                    {children}
                </div>
            </div>
        </div>
    )
}
