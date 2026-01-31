export type AgentTier = "featured" | "major" | "notable";

export type Agent = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  tier: AgentTier;
  url: string;
  pros: string[];
  cons: string[];
  color: string; // Accent color for the card
};

export const AGENTS: Agent[] = [
  // Tier 1 - Featured
  {
    id: "claude-code",
    name: "Claude Code",
    tagline: "by Anthropic",
    description:
      "The most capable model for deep reasoning, debugging, and architectural changes. Trusted for complex problems and unfamiliar codebases with strong first-pass accuracy.",
    tier: "featured",
    url: "https://docs.anthropic.com/en/docs/claude-code",
    pros: ["Deep reasoning", "High accuracy", "Multi-file refactors", "Parallel agents"],
    cons: ["Higher cost", "Rate limiting"],
    color: "#FF6B35", // Anthropic orange
  },
  {
    id: "codex",
    name: "Codex CLI",
    tagline: "by OpenAI",
    description:
      "Agent-first platform treating coding as autonomous task execution. Deterministic on multi-step tasks with strong repository structure understanding.",
    tier: "featured",
    url: "https://github.com/openai/codex",
    pros: ["Multi-step tasks", "Repo structure", "CLI workflow", "Reliable coordination"],
    cons: ["Lower mindshare", "Opaque pricing"],
    color: "#10A37F", // OpenAI green
  },
  {
    id: "gemini-cli",
    name: "Gemini CLI",
    tagline: "by Google",
    description:
      "Terminal-first agent for repository-level task execution. Fast, minimal-overhead approach effective for debugging and iterative changes.",
    tier: "featured",
    url: "https://github.com/google-gemini/gemini-cli",
    pros: ["Fast execution", "Minimal overhead", "Good for debugging", "Iterative workflow"],
    cons: ["Less reliable on complex refactors", "Inconsistent depth"],
    color: "#4285F4", // Google blue
  },

  // Tier 2 - Major Players
  {
    id: "cursor",
    name: "Cursor",
    tagline: "AI-First IDE",
    description:
      "VS Code fork rebuilt around AI. The closest to having an AI pair programmer that truly understands your project with fast autocomplete and inline suggestions.",
    tier: "major",
    url: "https://cursor.com",
    pros: ["Fast autocomplete", "Project context", "Minimal friction"],
    cons: ["Struggles with large changes", "Looping behavior"],
    color: "#00D1FF", // Cursor cyan
  },
  {
    id: "github-copilot",
    name: "GitHub Copilot",
    tagline: "Industry Standard",
    description:
      "The original AI pair programmer. Pre-installed in many enterprises with seamless Microsoft ecosystem integration and solid inline suggestions.",
    tier: "major",
    url: "https://github.com/features/copilot",
    pros: ["Enterprise adoption", "Fast suggestions", "Low friction"],
    cons: ["Less impressive reasoning", "Usage quotas"],
    color: "#6E40C9", // GitHub purple
  },
  {
    id: "windsurf",
    name: "Windsurf",
    tagline: "Polished IDE",
    description:
      "Polished IDE with cohesive user experience design and thoughtful UI/UX choices for smooth workflow integration.",
    tier: "major",
    url: "https://codeium.com/windsurf",
    pros: ["Thoughtful UX", "Smooth workflow", "Clean interface"],
    cons: ["Debated value prop", "Credit efficiency"],
    color: "#0EA5E9", // Sky blue
  },

  // Tier 3 - Notable Mentions
  {
    id: "cline",
    name: "Cline",
    tagline: "Model Flexible",
    description:
      "VS Code native agent enabling model flexibility and cost control. Choose your own models and providers with fine-grained tuning.",
    tier: "notable",
    url: "https://github.com/cline/cline",
    pros: ["Model flexibility", "Cost control"],
    cons: ["Requires setup", "Steeper learning curve"],
    color: "#F59E0B", // Amber
  },
  {
    id: "aider",
    name: "Aider",
    tagline: "Git Native",
    description:
      "CLI-first agent leveraging git workflows. Integrates with diffs, commits, and branches naturally for structured refactors.",
    tier: "notable",
    url: "https://aider.chat",
    pros: ["Git integration", "Multi-model support"],
    cons: ["Terminal-only", "Requires discipline"],
    color: "#22C55E", // Green
  },
  {
    id: "replit-agent",
    name: "Replit Agent",
    tagline: "Zero Setup",
    description:
      "Browser-based development with AI agents for code generation and one-click deployments across 50+ languages.",
    tier: "notable",
    url: "https://replit.com",
    pros: ["Zero setup", "Instant deploy"],
    cons: ["Basic styling", "Limited customization"],
    color: "#F26207", // Replit orange
  },
  {
    id: "roocode",
    name: "RooCode",
    tagline: "Reliability First",
    description:
      "Reliability-focused agentic tool for major codebase changes. More reliable on large, multi-file changes with predictable behavior.",
    tier: "notable",
    url: "https://roocode.com",
    pros: ["Reliable on large changes", "Predictable"],
    cons: ["Higher cost", "Config required"],
    color: "#EC4899", // Pink
  },
  {
    id: "codegpt",
    name: "CodeGPT",
    tagline: "Agent Marketplace",
    description:
      "Full-stack AI platform with 200+ specialized agents in marketplace. Multi-model compatibility with IDE integrations.",
    tier: "notable",
    url: "https://codegpt.co",
    pros: ["200+ agents", "Multi-model"],
    cons: ["Basic validation", "No accessibility defaults"],
    color: "#8B5CF6", // Violet
  },
  {
    id: "devin",
    name: "Devin",
    tagline: "AI Engineer",
    description:
      "Commercial AI coding agent aiming to function as a complete software engineer with terminal, editor, and web access.",
    tier: "notable",
    url: "https://devin.ai",
    pros: ["Full autonomy", "Complete environment"],
    cons: ["Commercial only", "Learning curve"],
    color: "#06B6D4", // Cyan
  },
];

export const FEATURED_AGENTS = AGENTS.filter((a) => a.tier === "featured");
export const MAJOR_AGENTS = AGENTS.filter((a) => a.tier === "major");
export const NOTABLE_AGENTS = AGENTS.filter((a) => a.tier === "notable");
