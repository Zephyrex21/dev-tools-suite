import { useState } from "react";
import { pins,recent } from "../lib/workspace";
import { ToolHeader } from "../components/ToolHeader";

export default function Preferences(){
 const [message,setMessage]=useState("");
 return <div><ToolHeader name="Preferences" description="Manage local workspace data and offline access."/>
 <div className="space-y-5 rounded-xl border border-[var(--line)] bg-[var(--paper)] p-5">
 <h2 className="font-semibold">Privacy and storage</h2><p>Only pinned and recently opened tool identifiers and preferences are saved. Inputs are not stored automatically.</p>
 <div className="flex gap-3 flex-wrap"><button className="primary-link" onClick={()=>{recent.clear();setMessage("Recent tools cleared.");}}>Clear recent tools</button><button className="primary-link" onClick={()=>{pins.clear();setMessage("Pinned tools cleared.");}}>Clear pins</button></div>
 <h2 className="font-semibold">Offline access</h2><p>Previously loaded app assets can be cached by your browser. New tools may need a connection on first use. Use your browser's install option when available.</p>
 <button className="primary-link" onClick={async()=>{try{if(!("caches" in window))throw Error("Cache storage unavailable.");for(const key of await caches.keys())if(key.startsWith("syntra-"))await caches.delete(key);setMessage("SYNTRA offline cache cleared.");}catch(e){setMessage(String(e));}}}>Clear offline cache</button>
 <p role="status">{message}</p></div></div>;
}