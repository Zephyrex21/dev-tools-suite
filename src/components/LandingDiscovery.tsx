import { ArrowUpRight, ArrowRight, Braces, KeyRound, Palette, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { categories, tools, type ToolMeta } from "../lib/tools";
import { categoryIcons } from "../lib/categoryIcons";

type CategoryId = ToolMeta["category"];
const groups: { name: string; ids: CategoryId[]; tone: string }[] = [
  {name:"Build & debug", ids:["json","data","api","frontend","git"], tone:"build"},
  {name:"Security & identity", ids:["jwt","crypto","security","identity","encoding"], tone:"secure"},
  {name:"Everyday essentials", ids:["text","time","resources","ai","files"], tone:"everyday"},
];
const descriptions: Record<CategoryId, string> = {
  json:"Format, validate & inspect", data:"Transform data formats", api:"Test & inspect requests", frontend:"Design, format & prototype", git:"Ship with version control",
  jwt:"Decode & verify tokens", crypto:"Generate secure keys", security:"Encrypt, hash & verify", identity:"Passwords & identifiers", encoding:"Encode & decode data",
  text:"Clean & manipulate text", time:"Dates, timers & conversions", resources:"Web content essentials", ai:"Tokens, prompts & context", files:"Images, QR codes & archives",
};
const labels: Partial<Record<CategoryId,string>> = {json:"JSON",data:"Data & formats",api:"API development",frontend:"Frontend",git:"Git & workflow",jwt:"JWT",crypto:"Cryptography",security:"Encryption",identity:"Passwords & IDs",encoding:"Encoding",text:"Text & strings",time:"Date & time",resources:"Web resources",ai:"AI engineering",files:"Images & files"};
const workflows: {title:string;description:string;icon:LucideIcon;tone:string;steps:{name:string;path:string}[]}[] = [
  {title:"Debug an API response",description:"Inspect a payload, check its structure, then generate types for your application.",icon:Braces,tone:"build",steps:[{name:"Format JSON",path:"/json/formatter"},{name:"Validate JSON",path:"/json/validator"},{name:"Generate TypeScript",path:"/tools/typescript"}]},
  {title:"Secure your application",description:"Create strong credentials and inspect tokens before integrating authentication.",icon:KeyRound,tone:"secure",steps:[{name:"Generate a key",path:"/crypto/api-key"},{name:"Create a password",path:"/identity/password"},{name:"Inspect a JWT",path:"/jwt/validator"}]},
  {title:"Polish your interface",description:"Choose a color direction, check readable contrast, and craft a responsive layout.",icon:Palette,tone:"everyday",steps:[{name:"Create a palette",path:"/tools/palette-gen"},{name:"Check contrast",path:"/tools/contrast"},{name:"Build a CSS grid",path:"/tools/grid"}]},
];

export function LandingCategories() {
  return <section className="frame shelf" id="categories">
    <div className="section-line discovery-heading"><div><h2>Explore by category</h2><p className="text-sm text-[var(--muted)] mt-2">{categories.length} categories, organized around the way you work.</p></div><Link to="/app">Browse workspace <ArrowRight size={16}/></Link></div>
    <div className="category-groups">
      {groups.map(group=><div key={group.name} className="category-group" data-tone={group.tone}>
        <div className="category-group-heading"><h3>{group.name}</h3><span>{tools.filter(t=>group.ids.includes(t.category)).length} tools</span></div>
        <div className="category-grid">{group.ids.map(id=>{
          const category=categories.find(c=>c.id===id)!;
          const Icon=categoryIcons[id];
          const count=tools.filter(t=>t.category===id).length;
          return <Link className="category-tile" key={id} to={"/app?category="+id}>
            <div className="category-tile-top"><span className="tile-icon" data-group={id}><Icon size={21} strokeWidth={1.8}/></span><span className="category-count">{count} tools</span></div>
            <div className="category-tile-body"><strong>{labels[id]??category.shortLabel}</strong><small>{descriptions[id]}</small></div>
            <ArrowUpRight className="category-arrow" size={16} aria-hidden="true"/>
          </Link>;
        })}</div>
      </div>)}
    </div>
  </section>;
}

export function LandingWorkflows() {
  return <section className="frame shelf" id="workflows">
    <div className="section-line discovery-heading"><div><h2>From idea to done.</h2><p className="text-sm text-[var(--muted)] mt-2">Start with a task. Open the right tools, one step at a time.</p></div><Link to="/app">Open workspace <ArrowRight size={16}/></Link></div>
    <div className="workflow-grid">{workflows.map(({title,description,icon:Icon,tone,steps})=><article className="workflow-card" data-tone={tone} key={title}>
      <div className="workflow-icon"><Icon size={24} strokeWidth={1.7}/></div>
      <h3>{title}</h3><p>{description}</p>
      <ol className="workflow-steps">{steps.map(step=><li key={step.path}><Link to={step.path}><span className="workflow-dot"/>{step.name}<ArrowRight size={15}/></Link></li>)}</ol>
    </article>)}</div>
  </section>;
}
