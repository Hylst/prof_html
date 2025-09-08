
"use client";

export default function HtmlTagDiagram() {
  return (
    <div className="my-6 flex justify-center p-4 bg-muted/30 rounded-lg border">
      <svg
        width="450"
        height="120"
        viewBox="0 0 450 120"
        className="w-full max-w-lg"
      >
        <defs>
          <marker
            id="arrowhead"
            markerWidth="10"
            markerHeight="7"
            refX="0"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 10 3.5, 0 7" className="fill-muted-foreground" />
          </marker>
        </defs>

        {/* Opening Tag */}
        <rect x="10" y="40" width="40" height="40" rx="5" className="fill-primary/10" />
        <text x="30" y="65" textAnchor="middle" className="font-mono font-bold fill-primary">&lt;p&gt;</text>
        <text x="30" y="100" textAnchor="middle" className="text-xs fill-muted-foreground">Balise ouvrante</text>

        {/* Content */}
        <rect x="70" y="40" width="250" height="40" rx="5" className="fill-accent/10" />
        <text x="195" y="65" textAnchor="middle" className="font-mono fill-accent-foreground/80">Ceci est mon premier paragraphe.</text>
        <text x="195" y="100" textAnchor="middle" className="text-xs fill-muted-foreground">Contenu</text>
        
        {/* Closing Tag */}
        <rect x="340" y="40" width="50" height="40" rx="5" className="fill-primary/10" />
        <text x="365" y="65" textAnchor="middle" className="font-mono font-bold fill-primary">&lt;/p&gt;</text>
        <text x="365" y="100" textAnchor="middle" className="text-xs fill-muted-foreground">Balise fermante</text>

        {/* Element Brace */}
        <path d="M5 20 C 5 5, 5 5, 20 5 L 430 5 C 445 5, 445 5, 445 20" fill="none" className="stroke-muted-foreground" strokeWidth="2" />
        <line x1="225" y1="5" x2="225" y2="0" className="stroke-muted-foreground" strokeWidth="2" markerEnd="url(#arrowhead)" />
        <text x="225" y="-5" textAnchor="middle" className="text-sm font-bold fill-muted-foreground">Élément HTML complet</text>
        
        {/* Plus signs */}
        <text x="60" y="65" textAnchor="middle" className="text-2xl fill-muted-foreground">+</text>
        <text x="330" y="65" textAnchor="middle" className="text-2xl fill-muted-foreground">=</text>

      </svg>
    </div>
  );
}

    