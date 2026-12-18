import { Link } from "react-router-dom";
import { Star, ArrowUpRight, Braces, Fingerprint, Binary, Regex, ShieldCheck, Hash } from "lucide-react";
import { categoryIcons } from "../lib/categoryIcons";
import type { ToolMeta } from "../lib/tools";
import { pins, toolName } from "../lib/workspace";

const icons: Partial<Record<string,typeof Star>> = {
  "/json/formatter":Braces, "/jwt/validator":ShieldCheck, "/encoding/base64":Binary,
  "/identity/uuid":Fingerprint, "/encoding/regex":Regex, "/security/hash":Hash
};

export function Pin({tool}:{tool:ToolMeta}) {
  const active = pins.useIds().includes(tool.id);
  const label = (active?"Unpin ":"Pin ")+toolName(tool);
  return <button type="button" className="pin-control" aria-label={label} title={label} aria-pressed={active}
    onClick={()=>pins.toggle(tool.id)}><Star size={16} fill={active?"currentColor":"none"}/></button>;
}

export function ToolCards({items,preview=false}:{items:ToolMeta[];preview?:boolean}) {
  return <div className="tool-cards">{items.map(t=>{
    const Icon = icons[t.path] ?? categoryIcons[t.category];
    return <div key={t.id} className="tool-card">
      <Link to={t.path}>
        <span className="tile-icon" data-group={t.category}><Icon size={20}/></span>
        <div><strong>{toolName(t)}</strong><p>{t.description}</p></div>
        {preview && <ArrowUpRight className="ml-auto shrink-0 opacity-50" size={16}/>}
      </Link>
      {!preview && <Pin tool={t}/>}
    </div>;
  })}</div>;
}
