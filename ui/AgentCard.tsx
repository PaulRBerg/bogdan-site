import type { CSSProperties } from "react";
import type { VariantProps } from "tailwind-variants";
import { tv } from "tailwind-variants";

import type { Agent } from "@/lib/agents";
import { cn } from "@/lib/cn";
import { Badge } from "@/ui/Badge";
import { SmartLink } from "@/ui/SmartLink";

const cardVariants = tv({
  base: "group relative overflow-hidden rounded-2xl border border-neutral-600 bg-neutral-800 transition-all duration-300 hover:border-[var(--agent-color)]/60 hover:bg-neutral-700",
  variants: {
    size: {
      compact: "p-4",
      featured: "p-6 sm:p-8",
      standard: "p-5 sm:p-6",
    },
  },
  defaultVariants: {
    size: "standard",
  },
});

export type AgentCardProps = VariantProps<typeof cardVariants> & {
  agent: Agent;
  className?: string;
  index?: number;
  style?: CSSProperties;
};

function getTitleSizeClass(size: AgentCardProps["size"]): string {
  if (size === "featured") {
    return "text-xl";
  }
  if (size === "standard") {
    return "text-lg";
  }
  return "text-base";
}

export function AgentCard({ agent, className, index = 0, size, style }: AgentCardProps) {
  const isCompact = size === "compact";
  const titleSizeClass = getTitleSizeClass(size);

  return (
    <SmartLink
      href={agent.url}
      className={cn(cardVariants({ size }), "block animate-fade-in-up", className)}
      style={
        {
          "--agent-color": agent.color,
          "--animation-delay": `${index * 100}ms`,
          ...style,
        } as CSSProperties
      }
    >
      {/* Gradient glow on hover */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(600px circle at 50% 0%, ${agent.color}15, transparent 40%)`,
        }}
      />

      {/* Content */}
      <div className="relative">
        {/* Header */}
        <div className={cn("flex items-start gap-3", isCompact ? "mb-1" : "mb-4")}>
          <span
            className="mt-1.5 size-2.5 shrink-0 rounded-full"
            style={{ backgroundColor: agent.color }}
          />
          <div className="min-w-0 flex-1">
            <h3 className={cn("font-semibold text-white", titleSizeClass)}>
              {agent.name}
            </h3>
            <p className="text-neutral-400 text-sm">{agent.tagline}</p>
          </div>
        </div>

        {/* Description (not shown in compact) */}
        {!isCompact && (
          <p
            className={cn(
              "mb-4 text-neutral-300",
              size === "featured" ? "text-base leading-relaxed" : "text-sm"
            )}
          >
            {agent.description}
          </p>
        )}

        {/* Pros and Cons (not shown in compact) */}
        {!isCompact && (
          <div className="flex flex-wrap gap-2">
            {agent.pros.map((pro) => (
              <Badge key={pro} variant="pro">
                {pro}
              </Badge>
            ))}
            {agent.cons.map((con) => (
              <Badge key={con} variant="con">
                {con}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </SmartLink>
  );
}
