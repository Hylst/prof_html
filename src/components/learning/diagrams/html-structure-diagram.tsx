
"use client";

import { cn } from "@/lib/utils";

export default function HtmlStructureDiagram() {
  return (
    <div className="my-8 flex justify-center p-2">
      <svg
        width="500"
        height="320"
        viewBox="0 0 500 320"
        className="w-full max-w-xl"
        aria-labelledby="diagram-title"
      >
        <title id="diagram-title">Diagramme de la structure d'une page HTML</title>
        
        {/* Doctype */}
        <text x="10" y="20" className="font-mono text-sm fill-muted-foreground">&lt;!DOCTYPE html&gt;</text>
        
        {/* HTML Element */}
        <g>
          <rect x="0" y="40" width="500" height="280" rx="8" className="fill-muted/20 stroke-border stroke-2" />
          <text x="10" y="60" className="font-mono font-bold fill-primary">&lt;html lang="fr"&gt;</text>
          
          {/* Head Element */}
          <g>
            <rect x="15" y="75" width="470" height="90" rx="6" className="fill-secondary/50 stroke-secondary stroke-1 stroke-dashed" />
            <text x="25" y="95" className="font-mono font-bold fill-foreground">&lt;head&gt;</text>
            
            <text x="45" y="120" className="font-mono text-sm fill-muted-foreground">&lt;meta charset="UTF-8"&gt;</text>
            <text x="45" y="140" className="font-mono text-sm fill-muted-foreground">&lt;title&gt;Titre de la page&lt;/title&gt;</text>
            
            <text x="25" y="155" className="font-mono font-bold fill-foreground">&lt;/head&gt;</text>
            <text x="350" y="95" className="text-xs font-semibold fill-muted-foreground uppercase tracking-wider">[Non visible sur la page]</text>
          </g>

          {/* Body Element */}
          <g>
            <rect x="15" y="180" width="470" height="125" rx="6" className="fill-accent/10 stroke-accent stroke-1" />
            <text x="25" y="200" className="font-mono font-bold fill-accent-foreground/90">&lt;body&gt;</text>
            
            <text x="45" y="225" className="font-mono text-sm fill-muted-foreground">&lt;h1&gt;Titre visible&lt;/h1&gt;</text>
            <text x="45" y="245" className="font-mono text-sm fill-muted-foreground">&lt;p&gt;Contenu visible...&lt;/p&gt;</text>
            
            <text x="25" y="295" className="font-mono font-bold fill-accent-foreground/90">&lt;/body&gt;</text>
            <text x="350" y="200" className="text-xs font-semibold fill-muted-foreground uppercase tracking-wider">[Visible sur la page]</text>
          </g>
          
          <text x="10" y="315" className="font-mono font-bold fill-primary">&lt;/html&gt;</text>
        </g>
      </svg>
    </div>
  );
}
