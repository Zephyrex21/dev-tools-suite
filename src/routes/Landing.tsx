import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight, Lock } from "lucide-react";
import { categories, tools } from "../lib/tools";
import { siteConfig } from "../lib/siteConfig";
import { LandingNav } from "../components/LandingNav";
import { CommandPalette } from "../components/CommandPalette";
import { ToolCards } from "../components/ToolCards";
import { FaqItem } from "../components/FaqItem";

const featured = ["/json/formatter","/jwt/validator","/encoding/base64","/identity/uuid","/encoding/regex","/security/hash"]
  .flatMap(path=>tools.filter(t=>t.path===path));

// A twisted ring of elliptical cross sections, rendered without a canvas or animation loop.
const sculpture = Array.from({length:128},(_,i)=>{
  const angle = i * 360 / 128;
  const phase = angle * Math.PI / 180;
  return <ellipse key={i} rx={66+18*Math.cos(3*phase)} ry="46"
    transform={"rotate("+angle+") translate(118 0) rotate("+(angle*1.5)+")"}
    stroke={"hsl("+(234+44*Math.sin(phase+1))+" 92% 65%)"}/>;
});

const faqs = [
  {
    q: "Is SYNTRA actually free?",
    a: "Yes — entirely. It's a static site with no backend, so there's no server cost tied to your usage and nothing to subscribe to.",
  },
  {
    q: "Does any of my data get sent to a server?",
    a: "No. Every tool — JWT decoding, encryption, hashing, JSON processing — runs locally in your browser using the Web Crypto API and client-side libraries. Nothing you type is transmitted anywhere.",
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
            <h1>Developer tools.<br/><span className="text-premium-gradient">On your device.</span></h1>
            <p>Format JSON, verify tokens and generate keys with {tools.length} free tools. No uploads or accounts.</p>
            <button className="lookup hero-lookup" aria-haspopup="dialog" onClick={()=>setOpen(true)}>
              <Search size={20}/>Find a tool…<kbd>Ctrl / ⌘ K</kbd>
            </button>
            <div className="suggestions">{featured.slice(0,3).map(t=><Link key={t.id} to={t.path}>{t.category==="encoding"?"Base64":t.category.toUpperCase()+" "+t.name}</Link>)}</div>
          </div>
          <div className="sculpture" aria-hidden="true">
            <svg viewBox="-225 -220 450 440" fill="none" strokeWidth="1.35">{sculpture}</svg>
          </div>
        </div>
      </section>
      <section className="frame shelf" id="features">
        <div className="section-line"><h2>Quick access</h2><Link to="/app">All {tools.length} tools <ArrowRight size={16}/></Link></div>
        <ToolCards items={featured} preview/>
        <div className="chip-row mt-6">{categories.map(c=><Link key={c.id} to={"/app?category="+c.id}>{c.shortLabel} <small>{tools.filter(t=>t.category===c.id).length}</small></Link>)}</div>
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
