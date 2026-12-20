import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export function LandingNav() {
  return <header className="mast">
    <div className="frame bar">
      <Link to="/" className="syntra-brand" aria-label="SYNTRA home"><img width="43" height="43" src="/favicon.svg" alt="" /><span>SYNTRA</span></Link>
      <nav className="desktop-links">
        <a href="#features">Tools</a><a href="#categories">Categories</a><a href="#workflows">Workflows</a><a href="#faq">FAQ</a>
        <a href="https://github.com/Zephyrex21/dev-tools-suite">GitHub ↗</a>
      </nav>
      <ThemeToggle />
      <Link className="primary-link" to="/app"><span className="hidden sm:inline">Open workspace</span><span className="sm:hidden">Workspace</span> <ArrowUpRight size={16}/></Link>
    </div>
  </header>;
}

