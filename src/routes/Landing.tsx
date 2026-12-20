import { HeroCore } from "../components/HeroCore";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight, Lock, RefreshCw, ArrowUpRight } from "lucide-react";
import { categories, tools } from "../lib/tools";
import { categoryIcons } from "../lib/categoryIcons";
import { siteConfig } from "../lib/siteConfig";
import { LandingNav } from "../components/LandingNav";
import { CommandPalette } from "../components/CommandPalette";
import { ToolCards } from "../components/ToolCards";
import { FaqItem } from "../components/FaqItem";

const featured = ["/json/formatter","/jwt/validator","/encoding/base64","/identity/uuid","/encoding/regex","/security/hash"]
  .flatMap(path=>tools.filter(t=>t.path===path));

function recommend(previous: string[] = []) {
  const pool=tools.filter(t=>!previous.includes(t.id));
  const groups=[...new Set(pool.map(t=>t.category))];
  for(let i=groups.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[groups[i],groups[j]]=[groups[j],groups[i]];}
  return groups.slice(0,6).map(c=>{const options=pool.filter(t=>t.category===c);return options[Math.floor(Math.random()*options.length)]});
}

const faqs = [
  {
    q: "Is SYNTRA actually free?",
    a: "Yes — entirely. It's a static site with no backend, so there's no server cost tied to your usage and nothing to subscribe to.",
  },
  {
    q: "Does any of my data get sent to a server?",
    a: "Your local tools process files and text on your device. The optional API Request Playground is the exception: it sends an HTTP request to your selected destination only when you explicitly run it.",
  },
  {
    q: "What is the JWT Fuzzer, and is it safe to use?",
    a: "It generates mutated tokens covering known JWT attack vectors (alg:none, RS/HS confusion, jku injection, and more) so you can test whether your own verifier rejects them. It's a defensive testing tool, intended for your own systems.",
  },
  {
    q: "What JWT algorithms are supported?",
    a: "HS256/384/512 for HMAC signing and verification, plus RS256/384/512 and ES256/384/512 for RSA/EC key pairs — generated with the Web Crypto API.",
  },
  {
    q: "Can I self-host this?",
    a: "Yes. It's a static Vite build with no environment variables or API keys required — deploy the dist/ folder anywhere that serves static files.",
  },
  {
    q: "Should I use this for production secrets?",
    a: "The cryptography itself uses standard, audited primitives (Web Crypto API), but always evaluate any client-side tool against your own security requirements before handling highly sensitive production secrets.",
  },
];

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
      <section className="frame shelf" id="categories">
        <div className="section-line"><div><h2>Explore by category</h2><p className="text-sm text-[var(--muted)] mt-2">Find the right workspace for your next task.</p></div><Link to="/app">Browse workspace <ArrowRight size={16}/></Link></div>
        <div className="category-grid">{categories.map(c=>{const Icon=categoryIcons[c.id];return <Link className="category-tile" key={c.id} to={"/app?category="+c.id}><span className="tile-icon" data-group={c.id}><Icon size={20}/></span><span><strong>{c.shortLabel}</strong><small>{tools.filter(t=>t.category===c.id).length} tools</small></span><ArrowUpRight size={15} className="ml-auto opacity-50"/></Link>})}</div>
      </section>
      <section id="faq" className="frame shelf faq-grid">
        <h2>Common questions</h2>
        <div>{faqs.map(f=><FaqItem key={f.q} question={f.q} answer={f.a}/>)}</div>
      </section>
    </main>
    <footer className="frame bar py-7">
      <img src="/favicon.svg" alt="SYNTRA" width="32" height="32"/>
      <a href={siteConfig.authorUrl}>Built by {siteConfig.authorName}</a>
      <Link className="ml-auto" to="/app">All tools →</Link>
    </footer>
  </div>;
}

