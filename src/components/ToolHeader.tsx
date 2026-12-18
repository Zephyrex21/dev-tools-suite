import { Pin } from "./ToolCards";
import { Link, useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { categories, toolByPath } from "../lib/tools";

const categoryLabel = Object.fromEntries(categories.map((c) => [c.id, c.label]));

export function ToolHeader({ name, description }: { name: string; description: string }) {
  const { pathname } = useLocation();
  const tool = toolByPath(pathname);

  return (
    <div className="mb-6">
      {tool && (
        <div className="mb-4 flex flex-wrap items-center gap-1.5 text-[12.5px] text-[var(--color-ink-faint)]">
          <Link to="/app" className="hover:text-[var(--color-ink-dim)]">
            Workspace
          </Link>
          <ChevronRight size={12} />
          <Link to={"/app?category="+tool.category}>{categoryLabel[tool.category]}</Link>
          <ChevronRight size={12} />
          <span className="text-[var(--color-ink-dim)]">{tool.name}</span>
        </div>
      )}
      <div className="flex items-center gap-3"><h1 className="text-3xl font-semibold tracking-tight">{name}</h1>{tool && <Pin tool={tool}/>}</div>
      <p className="mt-1 text-[15px] text-[var(--color-ink-dim)]">{description}</p>
    </div>
  );
}
