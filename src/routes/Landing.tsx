import { HeroCore } from "../components/HeroCore";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight, Lock, RefreshCw } from "lucide-react";
import { tools } from "../lib/tools";
import { LandingCategories, LandingWorkflows } from "../components/LandingDiscovery";
import { siteConfig } from "../lib/siteConfig";
import { LandingNav } from "../components/LandingNav";
import { CommandPalette } from "../components/CommandPalette";
import { ToolCards } from "../components/ToolCards";
import { LandingFaq } from "../components/LandingFaq";

const featured = ["/json/formatter","/jwt/validator","/encoding/base64","/identity/uuid","/encoding/regex","/security/hash"]
  .flatMap(path=>tools.filter(t=>t.path===path));

function recommend(previous: string[] = []) {
  const pool=tools.filter(t=>!previous.includes(t.id));
  const groups=[...new Set(pool.map(t=>t.category))];
  for(let i=groups.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[groups[i],groups[j]]=[groups[j],groups[i]];}
  return groups.slice(0,6).map(c=>{const options=pool.filter(t=>t.category===c);return options[Math.floor(Math.random()*options.length)]});
}

export default function Landing() {
  const [open, setOpen] = useState(false);
  const [recommended,setRecommended]=useState(()=>{let previous:string[]=[];try{previous=JSON.parse(sessionStorage.getItem("syntra-recommendations")??"[]")}catch{}return recommend(Array.isArray(previous)?previous:[])});
  useEffect(()=>{try{sessionStorage.setItem("syntra-recommendations",JSON.stringify(recommended.map(t=>t.id)))}catch{}},[recommended]);
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  return <div id="top">
    <LandingNav/>
    <CommandPalette open={open} onClose={()=>setOpen(false)}/>
    <main>
      <section className="launch">
        <div className="frame stage">
          <div className="relative z-10">
            <div className="eyeline"><Lock size={13}/> SYNTRA &nbsp; / &nbsp; LOCAL WORKSPACE</div>
            <h1 className="hero-title">Build smarter.<br/><span className="sr-only">Stay in flow.</span><span className="hero-phrases" aria-hidden="true">
              {["Stay in flow.","Debug faster.","Create freely.","Ship with ease."].map((phrase,index)=><span key={phrase} className="text-premium-gradient hero-phrase" style={{animationDelay:index*4+"s"}}>{phrase}</span>)}
            </span></h1>
            <p>{tools.length} free developer tools to format, debug, convert and create. One private workspace, entirely in your browser.</p>
            <button className="lookup hero-lookup" aria-haspopup="dialog" onClick={()=>setOpen(true)}>
              <Search size={20}/>Find a tool…<kbd>Ctrl / ⌘ K</kbd>
            </button>
            <div className="suggestions">{featured.slice(0,3).map(t=><Link key={t.id} to={t.path}>{t.category==="encoding"?"Base64":t.category.toUpperCase()+" "+t.name}</Link>)}</div>
          </div>
          <HeroCore/>
        </div>
      </section>
      <section className="frame shelf" id="features">
        <div className="section-line"><h2>Discover a tool</h2><div className="flex flex-wrap items-center gap-4"><button className="inline-flex items-center" onClick={()=>setRecommended(recommend(recommended.map(t=>t.id)))}><RefreshCw size={15}/> Shuffle</button><Link to="/app">All {tools.length} tools <ArrowRight size={16}/></Link></div></div>
        <ToolCards items={recommended} preview/>
        </section>
      <LandingCategories/>
      <LandingWorkflows/>
      <LandingFaq/>
    </main>
    <footer className="frame bar py-7">
      <img src="/favicon.svg" alt="SYNTRA" width="32" height="32"/>
      <a href={siteConfig.authorUrl}>Built by {siteConfig.authorName}</a>
      <Link className="ml-auto" to="/app">All tools →</Link>
    </footer>
  </div>;
}

