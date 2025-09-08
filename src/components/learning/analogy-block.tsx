
"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Binary, Paintbrush, Zap } from "lucide-react";

type AnalogyItem = {
    title: string;
    icon: string;
    description: string;
    variant: 'html' | 'css' | 'js';
}

type Props = {
    title: string;
    items: AnalogyItem[];
}

const icons: Record<string, React.ReactNode> = {
    Binary: <Binary />,
    Paintbrush: <Paintbrush />,
    Zap: <Zap />,
}

const variants = {
    html: 'border-t-orange-500 text-orange-500',
    css: 'border-t-blue-500 text-blue-500',
    js: 'border-t-yellow-500 text-yellow-500',
}

export default function AnalogyBlock({ title, items }: Props) {
    return (
        <div className="my-6 rounded-lg border bg-muted/30 p-4 md:p-6">
            <h3 className="text-xl font-headline font-semibold mb-4">{title}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {items.map((item, index) => (
                    <Card key={index} className={cn("border-t-4 transition-all hover:shadow-lg hover:-translate-y-1", variants[item.variant])}>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-3 text-lg">
                                <span className={cn("flex h-8 w-8 items-center justify-center rounded-full bg-muted", variants[item.variant])}>
                                    {icons[item.icon]}
                                </span>
                                <span>{item.title}</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
