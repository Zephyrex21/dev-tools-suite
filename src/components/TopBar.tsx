import { Link } from "react-router-dom";
import { Menu, Search, Lock } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export function TopBar({onMenuClick,onSearchClick}:{onMenuClick:()=>void;onSearchClick:()=>void}) {
  return <header className="mast">
    <div className="bar mx-auto h-14 max-w-[1560px] px-4 md:px-7">
      <button aria-label="Open menu" className="md:hidden" onClick={onMenuClick}><Menu size={20}/></button>
      <Link to="/" className="syntra-brand" aria-label="SYNTRA home"><img src="/favicon.svg" width="36" height="36" alt=""/><span>SYNTRA</span></Link>
      <Link to="/app" className="hidden sm:block">Workspace</Link>
      <button className="lookup mx-auto max-w-md" onClick={onSearchClick}><Search size={16}/><span className="sr-only sm:not-sr-only">Search tools</span><kbd>Ctrl / ⌘ K</kbd></button>
      <span className="hidden items-center gap-2 text-xs lg:flex"><Lock size={13}/> Local only</span>
      <ThemeToggle/>
    </div>
  </header>;
}
