import { useEffect, useState } from "react";
import { CommandPalette } from "../components/CommandPalette";
import { Search } from "lucide-react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ShieldCheck, Zap, Lock as LockIcon, Boxes } from "lucide-react";
import { categories, tools } from "../lib/tools";
import { categoryIcons } from "../lib/categoryIcons";
import { siteConfig } from "../lib/siteConfig";
import { LandingNav } from "../components/LandingNav";
import { FaqItem } from "../components/FaqItem";
import { TokenStrip } from "../components/TokenStrip";

const valueProps = [
  { icon: ShieldCheck, title: "100% free", desc: "No tiers, no paywalls, no \"pro\" version." },
  { icon: LockIcon, title: "Runs in your browser", desc: "Every operation happens on-device. Nothing is ever uploaded." },
  { icon: Zap, title: "No accounts", desc: "No sign-up, no rate limits, no tracking." },
  { icon: Boxes, title: `${tools.length} tools, one workspace`, desc: "Stop juggling tabs across seven different sites." },
];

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
  return (
    <div id="top" className="min-h-screen bg-[var(--color-bg)]">
      <LandingNav />
      <CommandPalette open={open} onClose={() => setOpen(false)} />

      {/* Hero */}
      <section className="syntra-hero relative px-4 pb-8 pt-12 text-center md:pt-16">
        <span className="relative mb-6 inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 text-[12px] font-medium text-[var(--color-ink-dim)]">
          <ShieldCheck size={13} className="text-[var(--color-accent)]" />
          Free · Client-side · {tools.length} tools
        </span>
        <h1 className="relative text-balance text-premium-gradient text-[40px] font-bold leading-[1.1] tracking-tight sm:text-[56px]">
          Developer tools,
          <br />
          right in your browser.
        </h1>
        <p className="relative mx-auto mt-5 max-w-xl text-balance text-[17px] leading-relaxed text-[var(--color-ink-dim)]">
          Format JSON, inspect JWTs and generate keys. Your data stays on your device.
        </p>
        <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog"
          className="syntra-search focus-ring mx-auto mt-7 flex w-full max-w-xl items-center gap-3 rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-5 py-4 text-left text-[var(--color-ink-dim)]">
          <Search size={20} className="text-[var(--color-accent)]" />
          <span className="flex-1">Search {tools.length} tools…</span>
          <kbd className="hidden rounded-md border border-[var(--color-border)] px-2 py-1 text-xs sm:block">Ctrl / ⌘ K</kbd>
        </button>
        <div className="mt-5 flex flex-wrap justify-center gap-4 text-sm font-medium text-[var(--color-accent)]">
          <Link to="/json/formatter">Format JSON</Link>
          <Link to="/jwt/validator">Inspect JWT</Link>
          <Link to="/encoding/base64">Base64</Link>
          <Link to="/app" className="inline-flex items-center gap-1">All tools <ArrowRight size={14} /></Link>
        </div>

        <div className="relative mx-auto mt-9 max-w-2xl text-left">
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-2 shadow-[var(--shadow-raised)]">
            <div className="flex items-center gap-1.5 px-3 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-bad)]/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-warn)]/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-good)]/60" />
              <span className="ml-2 text-[11px] text-[var(--color-ink-faint)]">JWT Validator</span>
            </div>
            <div className="px-3 pb-3">
              <TokenStrip
                headerRaw="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9"
                payloadRaw="eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkFkYSBMb3ZlbGFjZSJ9"
                signatureRaw="nmm0qepYRjhNji3O-jq8Pvcr7l_me1_bomw4EJucQCU"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="border-y border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-4 py-12 md:grid-cols-4 md:px-6">
          {valueProps.map((v) => (
            <div key={v.title} className="flex flex-col items-center gap-2.5 text-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
                <v.icon size={18} />
              </span>
              <div className="text-[14px] font-semibold text-[var(--color-ink)]">{v.title}</div>
              <div className="text-[12.5px] leading-snug text-[var(--color-ink-dim)]">{v.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features: one card per category, no tool listing — click jumps straight into that tool section */}
      <section id="features" className="scroll-mt-16 mx-auto max-w-5xl px-4 py-20 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-premium-gradient text-[30px] font-bold tracking-tight sm:text-[36px]">
            Everything in one place
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-[15px] text-[var(--color-ink-dim)]">
            Seven categories, {tools.length} tools. Pick one to jump straight in.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const Icon = categoryIcons[cat.id];
            const toolCount = tools.filter((t) => t.category === cat.id).length;
            return (
              <Link
                key={cat.id}
                to={`/app?category=${cat.id}`}
                className="focus-ring group flex flex-col gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-card)] transition-transform hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
                    <Icon size={18} />
                  </span>
                  <ArrowRight
                    size={16}
                    className="text-[var(--color-ink-faint)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--color-accent)]"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-[15.5px] font-semibold text-[var(--color-ink)]">{cat.label}</h3>
                    <span className="rounded-full bg-[var(--color-surface-2)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-ink-faint)]">
                      {toolCount}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--color-ink-dim)]">{cat.blurb}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-16 border-t border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="mx-auto max-w-2xl px-4 py-20 md:px-6">
          <h2 className="text-center text-premium-gradient text-[30px] font-bold tracking-tight sm:text-[36px]">
            Frequently asked
          </h2>
          <div className="mt-10">
            {faqs.map((f) => (
              <FaqItem key={f.q} question={f.q} answer={f.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--color-border)]">
        <div className="mx-auto max-w-5xl px-4 py-10 md:px-6">
          <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--color-accent-strong)] text-white">
                <ShieldCheck size={14} />
              </span>
              <span className="text-[14px] font-semibold text-[var(--color-ink)]">{siteConfig.name}</span>
            </div>

            <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px]">
              <a
                href="#features"
                onClick={(e) => { e.preventDefault(); document.getElementById("features")?.scrollIntoView({ behavior: "smooth" }); }}
                className="text-[var(--color-ink-dim)] hover:text-[var(--color-ink)]"
              >
                Features
              </a>
              <a
                href="#faq"
                onClick={(e) => { e.preventDefault(); document.getElementById("faq")?.scrollIntoView({ behavior: "smooth" }); }}
                className="text-[var(--color-ink-dim)] hover:text-[var(--color-ink)]"
              >
                FAQ
              </a>
              <Link to="/app" className="text-[var(--color-ink-dim)] hover:text-[var(--color-ink)]">
                Launch App
              </Link>
            </nav>
          </div>

          <div className="mt-6 flex flex-col items-center gap-2 border-t border-[var(--color-border)] pt-6 text-center md:flex-row md:justify-between md:text-left">
            <p className="text-[12.5px] text-[var(--color-ink-faint)]">
              © {new Date().getFullYear()} {siteConfig.name} · Free forever · Runs entirely in your browser
            </p>
            <p className="text-[12.5px] text-[var(--color-ink-faint)]">
              Built by{" "}
              <a
                href={siteConfig.authorUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-0.5 font-medium text-[var(--color-ink-dim)] hover:text-[var(--color-accent)]"
              >
                {siteConfig.authorName} <ArrowUpRight size={11} />
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
