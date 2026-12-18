import { Braces, Hash, Terminal, LockKeyhole } from "lucide-react";
import "./HeroCore.css";

const nodes = [
  {x:78,y:115,Icon:Braces}, {x:522,y:115,Icon:Terminal},
  {x:78,y:385,Icon:Hash}, {x:522,y:385,Icon:LockKeyhole},
];
const diamond = "M-154 -9 L-18 -85 Q0 -95 18 -85 L154 -9 Q171 0 154 9 L18 85 Q0 95 -18 85 L-154 9 Q-171 0 -154 -9Z";
const edge = "M-162.5 0 Q-162.5 4 -154 9 L-18 85 Q0 95 18 85 L154 9 Q162.5 4 162.5 0 V20 Q162.5 24 154 29 L18 105 Q0 115 -18 105 L-154 29 Q-162.5 24 -162.5 20Z";

export function HeroCore() {
  return <div className="core-art" aria-hidden="true"
    onPointerMove={e=>{
      if(e.pointerType!=="mouse") return;
      const r=e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--dx", ((e.clientX-r.left)/r.width-.5)*26+"px");
      e.currentTarget.style.setProperty("--dy", ((e.clientY-r.top)/r.height-.5)*22+"px");
    }}
    onPointerLeave={e=>{e.currentTarget.style.removeProperty("--dx");e.currentTarget.style.removeProperty("--dy")}}>
    <svg viewBox="0 0 600 500" fill="none">
      <defs>
        <linearGradient id="crystal" x2=".93" y2=".42">
          <stop stopColor="#76eeff"/><stop offset=".27" stopColor="#639aff"/>
          <stop offset=".58" stopColor="#6040ef"/><stop offset=".84" stopColor="#9563ff"/><stop offset="1" stopColor="#edbeff"/>
        </linearGradient>
        <linearGradient id="rim">
          {["#8eeaff","#4588ff","#643ae8","#b6cfff","#5733dc","#3722a9","#aa7aff"].map((s,i)=>
            <stop key={s} stopColor={s} offset={i/6}/>)}
        </linearGradient>
        <linearGradient id="glass" x2=".25" y2="1">
          <stop stopColor="#f6ffff" stopOpacity=".97"/><stop offset=".48" stopColor="#b4ccff" stopOpacity=".66"/>
          <stop offset="1" stopColor="#8c81ff" stopOpacity=".82"/>
        </linearGradient>
        <radialGradient id="aura"><stop stopColor="#846cff" stopOpacity=".5"/><stop offset="1" stopColor="#6291ff" stopOpacity="0"/></radialGradient>
        <pattern id="lattice" width="56" height="32" patternUnits="userSpaceOnUse">
          <path d="M0 16 28 0 56 16 28 32Z" stroke="#818cf8" strokeWidth=".65"/>
        </pattern>
        <radialGradient id="fade"><stop stopColor="white"/><stop offset="1" stopColor="white" stopOpacity="0"/></radialGradient>
        <mask id="grid-fade"><ellipse cx="300" cy="260" rx="310" ry="245" fill="url(#fade)"/></mask>
      </defs>
      <rect width="600" height="500" fill="url(#lattice)" mask="url(#grid-fade)" opacity=".6"/>
      <ellipse cx="300" cy="338" rx="227" ry="120" fill="url(#aura)"/>
      {nodes.map(({x,y,Icon},i)=><g key={i}>
        <g transform={"translate(300 250) scale("+(x<300?1:-1)+" "+(y<250?1:-1)+")"}>
          {["M-222 -135 V-85 L-112 -22","M-284 -53 H-209 L-134 -10","M-126 -189 V-154 L-52 -112 V-43"].map((d,j)=>
            <g key={d}>
              <path d={d} stroke="#8782eb" strokeOpacity=".52" strokeWidth="1.4"/>
              <path d={d} className="signal" stroke={i%2?"#09bbf0":"#9052ff"} strokeWidth="2.8" strokeLinecap="round" pathLength="100"
                style={{animationDelay:-(i*.65+j*.87)+"s"}}/>
            </g>)}
          <circle cx="-284" cy="-53" r="3" fill="#8d87fc"/><circle cx="-126" cy="-189" r="3" fill="#66bfff"/>
        </g>
        <g transform={"translate("+x+" "+y+")"}>
          <g className="satellite" style={{animationDelay:-i*1.1+"s"}}>
            <rect x="-28" y="-28" width="56" height="56" rx="17" fill="var(--paper)" stroke="var(--line)"/>
            <Icon x="-12" y="-12" size={24} strokeWidth={1.8} color="var(--violet)"/>
          </g>
        </g>
      </g>)}
      <g className="core-stack">
        {[312,247,182].map((y,i)=><g key={y} transform={"translate(300 "+y+")"}>
          <g className={"wafer wafer-"+i}>
            <path d={edge} fill="url(#rim)" opacity={i === 1 ? 0.72 : 1} stroke="#d1eaff"/>
            <path d={diamond} fill={i===2?"url(#crystal)":"url(#glass)"} stroke="#fff" strokeWidth="2"/>
            <path d={diamond} transform="scale(.91)" stroke="white" strokeOpacity=".5"/>
            <path className="glint" d={diamond} pathLength="100" stroke="white" strokeWidth="3" strokeLinecap="round"/>
            {i<2 ? <path d={diamond} transform="scale(.73)" fill="url(#crystal)" className="energy"/> :
              <g transform="matrix(1 .54 -1 .54 0 0)" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M-22 -19 -41 0 -22 19 M22 -19 41 0 22 19 M8 -30 -8 30"/>
              </g>}
          </g>
        </g>)}
      </g>
    </svg>
  </div>;
}
