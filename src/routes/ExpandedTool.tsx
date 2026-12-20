import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { sendDraft, readDraft, clearDraft } from "../lib/transfer";
import { newTools } from "../lib/expansionCatalog";
import { processTool } from "../lib/expansion";
import { imageOperation, type ImageResult } from "../lib/imageTools";
import { ToolHeader } from "../components/ToolHeader";
import { Panel } from "../components/Panel";

import Special160 from "./Special160";
import {specialIds} from "../lib/expansion160";

const imageIds = ["image-size","image-compress","image-convert","favicon","screenshot","palette"];
const choices:Record<string,string[]>={"sort-lines":["ascending","descending"],"image-convert":["image/png","image/jpeg","image/webp"],"semver":["major","minor","patch"],"hex-bytes":["encode","decode"],"base64url":["encode","decode"],"git-command":["switch","create","log"],"curl":["GET","POST","PUT","PATCH","DELETE","HEAD","OPTIONS"]};
const labels:Record<string,[string,string]>={timestamp:["Timestamp or date",""],"text-diff":["Original text","Modified text"],"sort-lines":["Lines","Order"],"number-base":["Integer","Input base"],"unit":["Pixels","Reference font size (px)"],"random":["Length",""],"css-gradient":["HEX colors, separated by commas","Angle (degrees)"],shadow:["X, Y, blur, spread (px)","Color"],glass:["Blur (px)","Opacity (0–1)"],radius:["Corner radii (px)",""],animation:["Duration (ms)","Slide distance (px)"],flex:["Align items","Justify content"],grid:["Columns","Gap (px)"],contrast:["Foreground","Background"],typescript:["JSON sample","Type name"],python:["JSON sample","Type name"],mock:["Record count",""],curl:["URL","Method"],cron:["Time (HH:MM)","Weekday (0–6 or *)"],timezone:["ISO timestamp (include offset)","Destination IANA timezone"],"git-command":["Branch","Action"],commit:["Description","Type (optional scope)"],readme:["Project name","Description"],semver:["Version","Bump"],changelog:["Changes","Release version"],tokens:["Text","Characters per token"],cost:["Input, output tokens","Input, output price per million"],prompt:["Template","Variables (JSON)"],context:["Context window","Input, output tokens"],chunks:["Text","Chunk size, overlap (characters)"],vector:["Vector A","Vector B"],template:["Template","Variables (JSON)"],"image-size":["Width (px)",""],"image-compress":["Target KB",""],"image-convert":["Format",""],screenshot:["Padding (px)",""],palette:["Number of colors",""],"json-pointer":["JSON","Pointer"],"epoch-difference":["Start date","End date"]};
Object.assign(choices,{whitespace:["collapse","trim","remove"],morse:["encode","decode"],"binary-text":["encode","decode"],toml:["toml-to-json","json-to-toml"],"true-tokens":["cl100k_base","o200k_base"],"license-gen":["MIT","BSD-3-Clause","Apache-2.0"]});
Object.assign(labels,{whitespace:["Text","Whitespace mode"],reverse:["Text",""],repeat:["Text","Repeat count"],truncate:["Text","Grapheme limit"],prefix:["Lines","Prefix, suffix"],sentences:["Text",""],"random-number":["Minimum (inclusive)","Maximum (inclusive)"],roman:["Integer or Roman numeral",""],storage:["Bytes",""],percentage:["First value (%)","Second value"],age:["Birth date (YYYY-MM-DD)","As-of date (YYYY-MM-DD)"],"palette-gen":["HEX color",""],shades:["HEX color",""],clamp:["Minimum, maximum font size (px)","Minimum, maximum viewport (px)"],breakpoints:["Breakpoints (px)",""],triangle:["Size (px)","HEX color"],clip:["Polygon x y points (%)",""],transform:["Translate x, y (px)","Rotation (°), scale"],"type-scale":["Base size (px)","Scale ratio"],aspect:["Original width, height","New width"],"meta-tags":["Page title","Description"],toml:["Source","Conversion direction"],subnet:["IPv4 / prefix",""],cidr:["IPv4 / prefix",""],"ip-valid":["IP address",""],"semver-compare":["Version A","Version B"],hmac:["Message","Secret key"],caesar:["Text","Shift"],morse:["Input","Direction"],"binary-text":["Input","Direction"],passphrase:["Word count","Separator"],"go-struct":["JSON object","Struct name"],"rust-struct":["JSON object","Struct name"],"java-class":["JSON object","Class name"],"csharp-class":["JSON object","Class name"],"true-tokens":["Text","Encoding"],"license-gen":["Year and copyright holder","License"]});
const visualIds=["palette-gen","shades","css-gradient","shadow","glass","radius","animation","flex","grid","contrast","chart","context","markdown","csv","color"];
const extraIds = new Set<string>(newTools.map(t=>t.path));
function Preview({id,output,a,b}:{id:string;output:string;a:string;b:string}){
 if(!visualIds.includes(id)||!output)return null;
 try{
  let body;
  if(id==="markdown"){body=<article className="space-y-2 text-sm">{output.split("\n").map((line,i)=>{const h=/^(#{1,6})\s+(.*)$/.exec(line);return h?<div key={i} className={h[1].length===1?"text-2xl font-bold":"text-lg font-semibold"}>{h[2]}</div>:<div key={i} className="whitespace-pre-wrap">{line.replace(/^[-*]\s/,"• ").split(/(\*\*[^*]+\*\*)/g).map((x,j)=>x.startsWith("**")?<strong key={j}>{x.slice(2,-2)}</strong>:x)}</div>;})}</article>;}
  else if(id==="csv"){const rows=JSON.parse(output) as string[][];body=<div className="overflow-auto max-h-80"><table className="w-full text-sm"><tbody>{rows.slice(0,100).map((row,i)=><tr key={i} className="border-b border-[var(--line)]">{row.map((cell,j)=><td key={j} className="p-2">{cell}</td>)}</tr>)}</tbody></table><p>Showing up to 100 rows.</p></div>;}
  else if(id==="chart"){const rows=JSON.parse(output) as {label:string;value:number}[];const max=Math.max(1,...rows.slice(0,100).map(x=>Math.abs(x.value)));body=<div className="space-y-2">{rows.slice(0,100).map((row,i)=><div className="grid grid-cols-[80px_1fr_65px] items-center gap-2" key={i}><span>{row.label}</span><div className="h-5 rounded bg-[var(--color-accent-soft)]"><div className="h-full rounded bg-[var(--violet)]" style={{width:Math.abs(row.value)/max*100+"%"}}/></div><span>{row.value}</span></div>)}</div>;}
  else if(id==="context"){const x=JSON.parse(output);body=<><div className="flex overflow-hidden rounded-lg h-6 bg-[var(--color-surface-2)]"><div className="bg-violet-500" style={{width:Math.min(100,x.input/x.capacity*100)+"%"}}/><div className="bg-cyan-500" style={{width:Math.min(100,x.output/x.capacity*100)+"%"}}/></div><p className="mt-2">{x.remaining<0?"Over capacity":"Remaining tokens"}: {Math.abs(x.remaining)} · Violet = input · Cyan = output</p></>;}
  else if(id==="palette-gen"||id==="shades"){body=<div className="flex flex-wrap gap-2">{(JSON.parse(output) as string[]).map((c,i)=><button key={i} className="p-2 rounded-lg border" onClick={()=>navigator.clipboard.writeText(c)}><span className="block h-12 w-16 rounded" style={{background:c}}/>{c}</button>)}</div>;}
  else if(id==="color"){const x=JSON.parse(output);body=<div style={{background:x.hex}} className="h-28 rounded-xl"/>;}
  else if(id==="contrast"){body=<div style={{color:a,background:b}} className="p-8 text-xl rounded-xl">Sample text</div>;}
  else if(id==="animation"){body=<div key={output} className="syntra-demo-motion rounded-xl bg-[var(--color-accent-soft)] p-8" style={{animationDuration:Number(a)+"ms", "--demo-y":Number(b)+"px"} as CSSProperties}>Motion preview</div>;}
  else {const css:Record<string,string>={};for(const line of output.split("\n")){const i=line.indexOf(":");if(i>0)css[line.slice(0,i).replace(/-([a-z])/g,(_,c)=>c.toUpperCase())]=line.slice(i+1).trim().replace(/;$/,"");}body=<div className="min-h-28 rounded-xl bg-[var(--color-accent-soft)] p-5" style={css as CSSProperties}>{["grid","flex"].includes(id)?[1,2,3].map(x=><div key={x} className="rounded-lg bg-[var(--paper)] p-4 text-center">{x}</div>):"Live preview"}</div>;}
  return <section className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-5 mt-4"><h2 className="mb-4 font-semibold">Preview</h2>{body}</section>;
 }catch{return null;}
}
export default function ExpandedTool(){const {id=""}=useParams();const tool=newTools.find(t=>t.path==="/tools/"+id);return tool&&specialIds.has(id)?<Special160 key={id} id={id} tool={tool}/>:<GenericExpandedTool key={id}/>;}
function GenericExpandedTool(){
 const {id=""}=useParams(), tool=newTools.find(t=>t.path==="/tools/"+id);
 const navigate=useNavigate();
 const transferred=readDraft("/tools/"+id);const [a,setA]=useState(typeof transferred==="string"?transferred:tool?.input??"");
 const [b,setB]=useState<string>(tool?.option??"");const [output,setOutput]=useState("");const [error,setError]=useState("");const [busy,setBusy]=useState(false);const [result,setResult]=useState<ImageResult>();
 const [file,setFile]=useState<File>();const [destination,setDestination]=useState("");const [summary,setSummary]=useState<{a:string;b:string}|null>(null);
 const worker=useRef<Worker|null>(null);
 const image=imageIds.includes(id), [label,optionLabel]=labels[id]??["Input","Option"];
 useEffect(()=>()=>{if(result)URL.revokeObjectURL(result.url);},[result]);
 useEffect(()=>{clearDraft();return ()=>worker.current?.terminate();},[]);
 if(!tool)return <div><h1>Tool not found</h1><Link to="/app">Browse tools</Link></div>;
 const run=async()=>{
  setError("");setOutput("");setResult(undefined);setBusy(true);setSummary(null);
  try {
   if(image){if(!file)throw Error("Select an image first.");setResult(await imageOperation(id,file,a));}
   else{
    let value:string;
    if(["html","xml","svg","html-entities"].includes(id))value=processTool(id,a,b);
    else {
      value=await new Promise<string>((resolve,reject)=>{
        const w=new Worker(new URL("../lib/expansion.worker.ts",import.meta.url),{type:"module"});worker.current=w;
        const timeout=setTimeout(()=>{w.terminate();reject(Error("Processing time limit exceeded."));},30000);
        w.onmessage=e=>{clearTimeout(timeout);w.terminate();worker.current=null;if(e.data.error)reject(Error(e.data.error));else resolve(e.data.value);};
        w.onerror=()=>{clearTimeout(timeout);w.terminate();worker.current=null;reject(Error("Unable to run worker."));};w.postMessage({id,a,b});
      });
    }
    setOutput(value);setSummary({a,b});
   }
  }catch(e){setError(e instanceof Error?e.message:String(e));}finally{setBusy(false);}
 };
 const reset=()=>{setA(tool.input);setB(tool.option);setOutput("");setError("");setResult(undefined);setSummary(null);setFile(undefined);};
 const option=(value:string,set:(s:string)=>void,title:string,items?:string[])=>items?<label className="block text-sm">{title}<select value={value} onChange={e=>set(e.target.value)} className="lookup mt-2">{items.map(x=><option key={x}>{x}</option>)}</select></label>:<label className="block text-sm">{title}<input value={value} onChange={e=>set(e.target.value)} className="lookup mt-2"/></label>;
 return <div>
  <ToolHeader name={tool.name} description={tool.description}/>
  {image?<div className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-5 space-y-4"><label className="block">Local image<input className="lookup mt-2" type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/bmp,image/avif" onChange={e=>{setFile(e.target.files?.[0]);setResult(undefined);}}/></label>{id!=="favicon"&&option(a,setA,label,choices[id])}</div>:
  <div className="grid gap-4 md:grid-cols-2">
    <Panel label={label} value={a} onChange={setA} minHeight="min-h-[280px]"/>
    {tool.option ? <Panel label={optionLabel||"Option"} value={b} onChange={setB} minHeight="min-h-[280px]"/> : <Panel label="Output" value={output} readOnly error={error||undefined} downloadFilename={id+".txt"} minHeight="min-h-[280px]"/>}
  </div>}
  {!image&&choices[id]&&<div className="max-w-sm mt-3">{option(b,setB,optionLabel||"Option",choices[id])}</div>}
  <div className="flex items-center gap-3 mt-4 flex-wrap"><button disabled={busy} onClick={run} className="primary-link">{busy?"Processing…":"Run tool"}</button><button disabled={busy} onClick={reset} className="rounded-xl border border-[var(--line)] px-5 py-3">Reset</button><span className="text-xs text-[var(--muted)]" role="status">{busy?"Working locally":output||result?"Result ready":""}</span></div>
  {error&&<p role="alert" className="mt-4 text-[var(--color-bad)]">{error}</p>}
  {!image&&tool.option&&<div className="mt-4"><Panel label="Output" value={output} readOnly downloadFilename={id+".txt"} minHeight="min-h-[220px]"/></div>}
  {summary&&<Preview id={id} output={output} a={summary.a} b={summary.b}/>}
  {result&&<div className="rounded-xl border border-[var(--line)] p-4 mt-4"><img alt="Processed result" src={result.url} className="max-h-96 max-w-full rounded-lg object-contain"/><p>{(result.size/1000).toFixed(2)} KB · {result.note}</p>{result.palette&&<div className="flex flex-wrap gap-2 my-3">{result.palette.map(c=><button key={c} type="button" onClick={()=>navigator.clipboard.writeText(c)} className="border rounded-lg p-3" style={{borderColor:c}}><span className="block h-8 rounded" style={{background:c}}/>{c}</button>)}</div>}<a className="primary-link mt-3 w-fit" href={result.url} download={result.name}>Download result</a></div>}
  {output&&<div className="flex flex-wrap items-center gap-3 mt-5"><select aria-label="Send output to tool" value={destination} onChange={e=>setDestination(e.target.value)} className="lookup max-w-xs"><option value="">Send output to…</option>{newTools.filter(t=>t.path!==tool.path&&!imageIds.includes(t.path.slice(7))&&!specialIds.has(t.path.slice(7))).map(t=><option key={t.id} value={t.path}>{t.name}</option>)}</select><button disabled={!extraIds.has(destination)} className="primary-link" onClick={()=>{sendDraft(destination,output);navigate(destination);}}>Continue</button></div>}
 </div>;
}

