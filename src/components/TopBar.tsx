import { Link } from "react-router-dom";
import { Menu, Search, Lock } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

export function TopBar({onMenuClick,onSearchClick}:{onMenuClick:()=>void;onSearchClick:()=>void}) {
  return <header className="mast">
    <div className="bar mx-auto h-14 max-w-[1560px] px-4 md:px-7">
      <button aria-label="Open menu" className="md:hidden" onClick={onMenuClick}><Menu size={20}/></button>
      <Link to="/" aria-label="SYNTRA home"><img src="/favicon.svg" width="36" height="36" alt=""/></Link>
      <Link to="/app" className="hidden sm:block">Workspace</Link>
      <button className="lookup mx-auto max-w-md" onClick={onSearchClick}><Search size={16}/>Search tools<kbd>Ctrl / ⌘ K</kbd></button>
      <span className="hidden items-center gap-2 text-xs lg:flex"><Lock size={13}/> Local only</span>
      <ThemeToggle/>
    </div>
  </header>;
}
