import { Blocks, LayoutGrid, Terminal } from "lucide-react";

const PRINCIPLE_ICONS = [Blocks, LayoutGrid, Terminal] as const;

export interface PrincipleItem {
  title: string;
  detail: string;
}

interface EngineeringPrinciplesPanelProps {
  items: readonly PrincipleItem[];
  eyebrow?: string;
  className?: string;
}

export function EngineeringPrinciplesPanel({
  items,
  eyebrow,
  className = "",
}: EngineeringPrinciplesPanelProps) {
  return (
    <div
      className={`rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] p-6 sm:p-8 ${className}`}
    >
      {eyebrow && (
        <p className="font-mono text-xs text-[#737373]">{eyebrow}</p>
      )}
      <div
        className={`grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8 ${
          eyebrow ? "mt-5" : ""
        }`}
      >
        {items.map((principle, index) => {
          const Icon = PRINCIPLE_ICONS[index] ?? Blocks;
          return (
            <div
              key={principle.title}
              className="-m-3.5 rounded-lg border border-transparent p-3.5 transition-colors duration-200 hover:border-[#EAEAEA] hover:bg-white"
            >
              <div className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#EAEAEA] bg-white text-[#0A0A0A]">
                <Icon className="h-4 w-4" strokeWidth={1.5} />
              </div>
              <h4 className="mt-3 text-sm font-semibold text-[#0A0A0A]">
                {principle.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#525252]">
                {principle.detail}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
