import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { categories, tools } from "../lib/tools";
import { pins, recent, toolName } from "../lib/workspace";
import { ToolCards } from "../components/ToolCards";

export default function Home() {
  const [params] = useSearchParams();
  const [query,setQuery] = useState("");
  const [sample,setSample]=useState("");
  const [showAssist,setShowAssist]=useState(false);
  const trimmed=sample.trim();
  const suggested=trimmed.startsWith("{")||trimmed.startsWith("[")?["/json/formatter","/json/validator","/tools/typescript","/tools/zod"]:/^https?:\/\//i.test(trimmed)?["/resources/url-parser","/tools/curl"]:/^eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]*$/.test(trimmed)?["/jwt/validator","/jwt/formatter"]:/^\d{10,13}$/.test(trimmed)?["/tools/timestamp","/tools/number-base"]:trimmed?["/tools/count","/tools/case","/tools/slug"]:[];
  const pinned = pins.useIds();
  const visited = recent.useIds();
  const selected = params.get("category");
  const group = categories.find(c=>c.id===selected);
  const ids = selected==="pinned"?pinned:selected==="recent"?visited:null;
  const source = ids ? ids.flatMap(id=>tools.filter(t=>t.id===id)) : tools.filter(t=>!group||group.id===t.category);
  const matches = source.filter(t=>query.trim().toLowerCase().split(/\s+/).every(word=>
    (toolName(t)+" "+t.path+" "+t.description).toLowerCase().includes(word)));
  const tabs = [{id:"",shortLabel:"All tools"},{id:"pinned",shortLabel:"Pinned"},{id:"recent",shortLabel:"Recent"},...categories];
  return <div>
    <div className="eyeline">SYNTRA / LIBRARY</div>
    <h1 className="my-3 text-4xl font-semibold tracking-tight">Workspace</h1>
    <label className="lookup my-5"><Search size={18}/>
      <input aria-label="Filter tools" type="search" placeholder="Filter by name or task…" className="min-w-0 flex-1 outline-none" value={query} onChange={e=>setQuery(e.target.value)}/>
    </label>
    <div className="mb-5">
    <button className="text-sm font-medium text-[var(--violet)]" onClick={()=>{setShowAssist(x=>!x);setSample("");}}>{showAssist?"Close tool finder":"Find tools by input type"}</button>
    {showAssist&&<div className="rounded-xl border border-[var(--line)] bg-[var(--paper)] p-4 mt-2">
      <textarea aria-label="Sample input for local tool detection" className="lookup min-h-20" placeholder="Paste a small sample of JSON, a URL, timestamp or text…" maxLength={20000} value={sample} onChange={e=>setSample(e.target.value)}/>
      <div className="chip-row mt-3">{suggested.map(path=>{const t=tools.find(x=>x.path===path);return t?<Link key={path} to={path}>{toolName(t)}</Link>:null;})}</div>
      <p className="text-xs text-[var(--muted)] mt-2">Recommendations run locally. Sample input is cleared when this page closes.</p>
    </div>}
    </div>
    <div className="chip-row">{tabs.map(c=><Link key={c.id} aria-current={(selected??"")===c.id?"page":undefined}
      onClick={()=>setQuery("")} to={c.id?"/app?category="+c.id:"/app"}>{c.shortLabel}</Link>)}</div>
    <div className="section-line mt-8"><strong>{matches.length} {matches.length===1?"tool":"tools"}</strong>
      {selected==="recent" && visited.length>0 && <button onClick={recent.clear}>Clear recent tools</button>}</div>
    <ToolCards items={matches}/>
    {!matches.length && <p className="py-8">{query?"No matches. Try a shorter search.":selected==="pinned"?"Use the star on a tool to pin it here.":"Tools you open will appear here."}</p>}
  </div>;
}
