
"use client";

export default function BoxModelDiagram() {
  return (
    <div className="my-6 flex justify-center">
      <svg
        width="300"
        height="200"
        viewBox="0 0 300 200"
        className="w-full max-w-sm"
      >
        {/* Margin */}
        <rect width="300" height="200" fill="hsl(var(--accent) / 0.1)" />
        <text
          x="10"
          y="15"
          className="text-xs font-semibold fill-accent"
        >
          Margin
        </text>

        {/* Border */}
        <rect
          x="25"
          y="25"
          width="250"
          height="150"
          fill="hsl(var(--primary) / 0.1)"
          stroke="hsl(var(--primary))"
          strokeWidth="2"
        />
        <text
          x="35"
          y="40"
          className="text-xs font-semibold fill-primary"
        >
          Border
        </text>

        {/* Padding */}
        <rect
          x="50"
          y="50"
          width="200"
          height="100"
          fill="hsl(var(--accent) / 0.2)"
        />
        <text
          x="60"
          y="65"
          className="text-xs font-semibold fill-accent"
        >
          Padding
        </text>

        {/* Content */}
        <rect
          x="75"
          y="75"
          width="150"
          height="50"
          fill="hsl(var(--card))"
          stroke="hsl(var(--foreground))"
          strokeDasharray="4 2"
        />
        <text
          x="150"
          y="105"
          textAnchor="middle"
          className="text-sm font-bold fill-foreground"
        >
          Content
        </text>
      </svg>
    </div>
  );
}
