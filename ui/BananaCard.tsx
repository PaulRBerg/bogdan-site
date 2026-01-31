import { Globe, Lightbulb, Sparkles } from "lucide-react";
import type { Banana } from "@/lib/bananas";

type BananaCardProps = {
  banana: Banana;
};

export function BananaCard({ banana }: BananaCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border-2 border-yellow-300 bg-gradient-to-br from-yellow-50 to-amber-50 p-5 shadow-md transition-all duration-300 hover:scale-[1.02] hover:shadow-xl">
      {/* Decorative banana emoji */}
      <div className="absolute top-3 right-3 text-4xl opacity-20 transition-opacity group-hover:opacity-40">
        {banana.id === "red-banana" ? "🍌" : "🍌"}
      </div>

      {/* Color indicator */}
      <div
        className="mb-3 h-2 w-16 rounded-full"
        style={{ backgroundColor: banana.color }}
        title={`Culoarea: ${banana.color}`}
      />

      {/* Title */}
      <h3 className="mb-1 font-bold text-xl text-yellow-900">{banana.name}</h3>

      {/* Scientific name */}
      <p className="mb-3 font-mono text-xs text-yellow-700 italic">{banana.scientificName}</p>

      {/* Origin */}
      <div className="mb-3 flex items-center gap-2 text-amber-700 text-sm">
        <Globe className="h-4 w-4" />
        <span>{banana.origin}</span>
      </div>

      {/* Description */}
      <p className="mb-4 text-sm text-yellow-800 leading-relaxed">{banana.description}</p>

      {/* Fun fact */}
      <div className="rounded-xl bg-yellow-100/80 p-3">
        <div className="mb-1 flex items-center gap-2 font-semibold text-amber-800 text-xs">
          <Lightbulb className="h-4 w-4 text-yellow-600" />
          <span>Știai că?</span>
          <Sparkles className="h-3 w-3 text-yellow-500" />
        </div>
        <p className="text-amber-700 text-xs leading-relaxed">{banana.funFact}</p>
      </div>
    </div>
  );
}
