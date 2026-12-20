import { useState } from "react";
import { ArrowUpRight, CircleHelp, ShieldCheck } from "lucide-react";
import { FaqItem } from "./FaqItem";

const groups = [
  {
    title: "Getting started",
    icon: CircleHelp,
    items: [
      { id: "free", question: "Is SYNTRA actually free?", answer: "Yes. All tools are free to use. There are no subscriptions, accounts, or required API keys." },
      { id: "privacy", question: "Does any of my data get sent to a server?", answer: "Local tools process files and text on your device. The optional API Request Playground is the exception: it contacts the destination you choose, only when you explicitly run a request." },
      { id: "hosting", question: "Can I self-host SYNTRA?", answer: "Yes. SYNTRA is a static Vite application. Build the project and deploy the dist/ folder to any static host. No backend or environment variables are required." },
    ],
  },
  {
    title: "Security & JWT",
    icon: ShieldCheck,
    items: [
      { id: "fuzzer", question: "What is the JWT Fuzzer, and is it safe to use?", answer: "The fuzzer generates test tokens to help you assess whether your own verifier rejects invalid or malicious tokens. Use it only on systems you own or are authorized to test." },
      { id: "algorithms", question: "What JWT algorithms are supported?", answer: "HS256/384/512 for HMAC signing and verification, and RS256/384/512 and ES256/384/512 for RSA and EC key pairs using the Web Crypto API." },
      { id: "secrets", question: "Should I use SYNTRA for production secrets?", answer: "Cryptographic tools use standard Web Crypto primitives, but evaluate the application and your browser environment against your security requirements before handling highly sensitive production material." },
    ],
  },
];

export function LandingFaq() {
  const [open, setOpen] = useState<string | null>("free");
  return (
    <section id="faq" className="frame shelf faq-layout" aria-labelledby="faq-heading">
      <div className="faq-intro">
        <h2 id="faq-heading">Common questions.</h2>
        <p>Understand how SYNTRA works, where your data stays, and how to use it safely.</p>
        <a className="faq-source" href="https://github.com/Zephyrex21/dev-tools-suite">
          View source on GitHub <ArrowUpRight size={15}/>
        </a>
      </div>
      <div className="faq-groups">
        {groups.map(({title, icon: Icon, items}) => (
          <div className="faq-group" key={title}>
            <h3 className="faq-group-title"><Icon size={17} strokeWidth={1.8}/>{title}</h3>
            <div className="faq-group-items">
              {items.map(item => <FaqItem key={item.id} question={item.question} answer={item.answer} open={open === item.id} onToggle={() => setOpen(current => current === item.id ? null : item.id)}/>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
