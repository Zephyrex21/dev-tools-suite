import { Braces, Hash, Terminal, LockKeyhole } from "lucide-react";
import "./HeroCore.css";

const nodes = [
  {x:78,y:115,Icon:Braces}, {x:522,y:115,Icon:Terminal},
  {x:78,y:385,Icon:Hash}, {x:522,y:385,Icon:LockKeyhole},
];
// Each node owns a three-second slot in the twelve-second loop.
const phase = (index: number) => ({ animationDelay: (index * 3 - 12) + "s" });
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
        <linearGradient id="crystal" x2=".94" y2=".54">
          {["shine","sky","blue","purple","rose","peach"].map((tone,i)=>
            <stop key={tone} offset={i/5} stopColor={"var(--"+tone+")"}/>)}
        </linearGradient>
        <linearGradient id="rim">
          {["sky","blue","purple","shine","deep","rose","peach"].map((tone,i)=>
            <stop key={i} offset={i/6} stopColor={"var(--"+tone+")"}/>)}
        </linearGradient>
        <linearGradient id="glass" x2=".2" y2="1">
          <stop stopColor="var(--shine)"/><stop offset=".5" stopColor="var(--blue)" stopOpacity=".37"/>
          <stop offset="1" stopColor="var(--purple)" stopOpacity=".52"/>
        </linearGradient>
        <linearGradient id="reflection" x2="1" y2=".2">
          <stop stopColor="white" stopOpacity="0"/><stop offset=".5" stopColor="white" stopOpacity=".46"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
        <radialGradient id="pearl-reflection" cx=".18" cy=".12" r=".85"><stop stopColor="#fff" stopOpacity=".94"/><stop offset=".47" stopColor="#fff" stopOpacity=".16"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></radialGradient>
        <linearGradient id="polished-edge" x2="1" y2="1"><stop stopColor="var(--shine)"/><stop offset=".25" stopColor="white" stopOpacity=".96"/><stop offset=".54" stopColor="var(--blue)" stopOpacity=".38"/><stop offset=".8" stopColor="white" stopOpacity=".86"/><stop offset="1" stopColor="var(--rose)"/></linearGradient>
        <radialGradient id="floor-light"><stop stopColor="var(--purple)" stopOpacity=".33"/><stop offset=".65" stopColor="var(--sky)" stopOpacity=".17"/><stop offset="1" stopColor="var(--sky)" stopOpacity="0"/></radialGradient>
        <linearGradient id="node-glass" x2=".9" y2="1"><stop stopColor="var(--shine)" stopOpacity=".92"/><stop offset=".55" stopColor="var(--sky)" stopOpacity=".23"/><stop offset="1" stopColor="var(--rose)" stopOpacity=".55"/></linearGradient>
        <clipPath id="chip-face"><path d={diamond}/></clipPath>
        <linearGradient id="beam" x2="0" y2="1">
          <stop stopColor="var(--sky)" stopOpacity="0"/><stop offset="1" stopColor="var(--sky)" stopOpacity=".85"/>
        </linearGradient>
        <radialGradient id="aura"><stop stopColor="var(--deep)" stopOpacity=".5"/><stop offset="1" stopColor="#6291ff" stopOpacity="0"/></radialGradient>
        <pattern id="lattice" width="56" height="32" patternUnits="userSpaceOnUse">
          <path d="M0 16 28 0 56 16 28 32Z" stroke="var(--trace)" strokeWidth=".65"/>
        </pattern>
        <radialGradient id="fade"><stop stopColor="white"/><stop offset="1" stopColor="white" stopOpacity="0"/></radialGradient>
        <mask id="grid-fade"><ellipse cx="300" cy="260" rx="310" ry="245" fill="url(#fade)"/></mask>
      </defs>
      <rect width="600" height="500" fill="url(#lattice)" mask="url(#grid-fade)" opacity=".6"/>
      <ellipse cx="300" cy="338" rx="227" ry="120" fill="url(#aura)"/>
      <ellipse cx="300" cy="418" rx="173" ry="38" fill="url(#floor-light)" className="floor-light"/>
      <g transform="translate(300 250)">
        <g transform="scale(1 .81)">
          <circle r="258" stroke="var(--trace)" opacity=".26" strokeDasharray="2 7"/>
          <g className="orbit">
            {[0,120,240].map(angle=><g key={angle} transform={"rotate("+angle+")"}>
              <path d="M226 -124 A258 258 0 0 1 258 0" stroke="var(--trace)" opacity=".48"/>
              <circle cx="258" r="8" fill="var(--spark)" opacity=".18"/>
              <circle cx="258" r="3.4" fill="var(--spark)"/>
            </g>)}
          </g>
        </g>
        {Array.from({length:24},(_,i)=>{
          const angle=i*Math.PI/12;
          const radius=196+(i*37)%82;
          return <g key={i} transform={"translate("+Math.cos(angle)*radius+" "+Math.sin(angle)*radius*.78+")"}>
            <path className="mote" fill={i%2?"var(--spark)":"var(--purple)"} style={{animationDelay:-i*.83+"s"}}
              d={i%3?"M-2 0 0 -2 2 0 0 2Z":"M0 -7 Q0 0 6 0 Q0 0 0 7 Q0 0 -6 0 Q0 0 0 -7"}/>
          </g>;
        })}
      </g>
      {nodes.map(({x,y,Icon},i)=><g key={i}>
        <g transform={"translate(300 250) scale("+(x<300?1:-1)+" "+(y<250?1:-1)+")"}>
          {["M-222 -135 V-85 L-112 -22","M-284 -53 H-209 L-134 -10","M-126 -189 V-154 L-52 -112 V-43"].map((d,j)=>
            <g key={d}>
              <path d={d} stroke="var(--trace)" strokeOpacity=".52" strokeWidth="1.4"/>
              <path d={d} className={j===0?"packet":"signal"} stroke={i%2?"var(--spark)":"var(--purple)"} strokeWidth="2.8" strokeLinecap="round" pathLength="100"
                style={j===0?phase(i):{animationDelay:-(i*.65+j*.87)+"s"}}/>
            </g>)}
          <circle cx="-284" cy="-53" r="3" fill="var(--purple)"/><circle cx="-126" cy="-189" r="3" fill="var(--spark)"/>
        </g>
        <g transform={"translate("+x+" "+y+")"}>
          <g className="satellite" style={{animationDelay:-i*1.1+"s"}}>
            <circle className="node-wave" style={phase(i)} r="29" stroke="var(--spark)" strokeWidth="2"/>
            <rect x="-28" y="-28" width="56" height="56" rx="17" fill="url(#node-glass)" stroke="url(#polished-edge)" strokeWidth="1.5"/>
            <rect className="node-on" style={phase(i)} x="-28" y="-28" width="56" height="56" rx="17" fill="url(#crystal)" stroke="url(#polished-edge)"/>
            <Icon x="-12" y="-12" size={24} strokeWidth={1.8} className="node-icon" style={phase(i)}/>
          </g>
        </g>
      </g>)}
      <g className="core-stack">
        {[312,247,182].map((y,i)=><g key={y} transform={"translate(300 "+y+")"}>
          <g className={"wafer wafer-"+i}>
            <path d={edge} fill="url(#rim)" opacity={i === 1 ? 0.72 : 1} stroke="url(#polished-edge)" strokeWidth="1.4"/>
            <path d={diamond} fill={i===2?"url(#crystal)":"url(#glass)"} stroke="url(#polished-edge)" strokeWidth="2"/>
            <path d={diamond} fill="url(#pearl-reflection)" className="surface-reflection"/>
            <path d={diamond} transform="scale(.91)" stroke="white" strokeOpacity=".72"/>
            <path d={diamond} transform="scale(.96)" stroke="var(--shine)" strokeOpacity=".74" strokeWidth=".7"/>
            <path className="glint" d={diamond} pathLength="100" stroke="white" strokeWidth="3" strokeLinecap="round"/>
            {i<2 ? <path d={diamond} transform="scale(.73)" fill="url(#glass)" stroke="url(#polished-edge)" className="energy"/> :
              <g>
                <g clipPath="url(#chip-face)">
                  <rect className="sheen" x="-300" y="-95" width="120" height="190" fill="url(#reflection)"/>
                  <path d={diamond} className="echo-ring" stroke="var(--shine)" strokeWidth="2"/>
                </g>
                <g transform="matrix(1 .54 -1 .54 0 0)">
                  {nodes.map(({Icon},index)=><g key={index} className="glyph" style={phase(index)}>
                    <Icon x="-37" y="-37" size={74} color="var(--glyph)" strokeWidth={2.15}/>
                  </g>)}
                </g>
              </g>}
            {i<2 && <g className="bridge">
              <path d="M-122 -85H122V0L0 69 -122 0Z" fill="url(#beam)" opacity=".55"/>
              {[-116,-87,-58,-29,0,29,58,87,116].map((x,k)=>
                <path key={x} className="ray" style={{animationDelay:-k*.29+"s"}} stroke="var(--sky)" strokeWidth="1.5"
                  d={"M"+x+" "+(67-Math.abs(x)*.56)+"v-65"}/>)}
            </g>}
          </g>
        </g>)}
      </g>
    </svg>
  </div>;
}
