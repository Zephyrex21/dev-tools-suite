import { useState } from "react";
import { pins,recent } from "../lib/workspace";
import { ToolHeader } from "../components/ToolHeader";

export default function Preferences(){
 const [message,setMessage]=useState("");
 const [accent,setAccent]=useState(()=>document.documentElement.dataset.accent??"iris");
 const [size,setSize]=useState(()=>document.documentElement.style.getPropertyValue("--editor-size").replace("px","")||"13");
 const [motion,setMotion]=useState(()=>document.documentElement.dataset.motion==="reduced");
 const save=(key:string,value:string)=>{try{localStorage.setItem("syntra."+key,value);}catch{/* preference applies for this session */}};

 return <div><ToolHeader name="Preferences" description="Manage local workspace data and offline access."/>
 <div className="space-y-5 rounded-xl border border-[var(--line)] bg-[var(--paper)] p-5">
 <h2 className="font-semibold">Appearance</h2>
 <label className="block">Accent<select className="lookup mt-2 max-w-sm" value={accent} onChange={e=>{setAccent(e.target.value);document.documentElement.dataset.accent=e.target.value;save("accent",e.target.value);}}><option value="iris">Iris violet</option><option value="ocean">Ocean blue</option><option value="emerald">Emerald</option></select></label>
 <label className="block">Editor font size<select className="lookup mt-2 max-w-sm" value={size} onChange={e=>{setSize(e.target.value);document.documentElement.style.setProperty("--editor-size",e.target.value+"px");save("editor-size",e.target.value);}}>{["12","13","14","16","18"].map(x=><option key={x}>{x}</option>)}</select></label>
 <label className="flex gap-3"><input type="checkbox" checked={motion} onChange={e=>{setMotion(e.target.checked);document.documentElement.dataset.motion=e.target.checked?"reduced":"normal";save("motion",document.documentElement.dataset.motion);}}/>Reduce motion</label>
 <h2 className="font-semibold">Privacy and storage</h2><p>Only pinned and recently opened tool identifiers and preferences are saved. Inputs are not stored automatically.</p>
 <div className="flex gap-3 flex-wrap"><button className="primary-link" onClick={()=>{recent.clear();setMessage("Recent tools cleared.");}}>Clear recent tools</button><button className="primary-link" onClick={()=>{pins.clear();setMessage("Pinned tools cleared.");}}>Clear pins</button></div>
 <h2 className="font-semibold">Offline access</h2><p>Previously loaded app assets can be cached by your browser. New tools may need a connection on first use. Use your browser's install option when available.</p>
 <button className="primary-link" onClick={async()=>{try{if(!("caches" in window))throw Error("Cache storage unavailable.");for(const key of await caches.keys())if(key.startsWith("syntra-"))await caches.delete(key);setMessage("SYNTRA offline cache cleared.");}catch(e){setMessage(String(e));}}}>Clear offline cache</button>
 <p role="status">{message}</p></div></div>;
}