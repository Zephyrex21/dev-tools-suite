import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export function LandingNav() {
  return <header className="mast">
    <div className="frame bar">
      <Link to="/" aria-label="SYNTRA home"><img width="43" height="43" src="/favicon.svg" alt="" /></Link>
      <nav className="desktop-links">
        <a href="#features">Tools</a><a href="#faq">FAQ</a>
        <a href="https://github.com/Zephyrex21/dev-tools-suite">GitHub ↗</a>
      </nav>
      <ThemeToggle />
      <Link className="primary-link" to="/app">Open workspace <ArrowUpRight size={16}/></Link>
    </div>
  </header>;
}
