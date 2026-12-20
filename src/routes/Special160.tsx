import {useEffect,useState,useRef} from "react";
import {ToolHeader} from "../components/ToolHeader";
import {Panel} from "../components/Panel";
import {runSpecial} from "../lib/special160";
type Tool={name:string;description:string;input:string;option:string};
const fileIds=new Set(["checksum","crop","rotate-image","watermark-image","metadata","strip-image","qr-read","rename","zip"]);
const multi=new Set(["rename","zip"]);
const options:Record<string,string[]>={checksum:["SHA-256","SHA-384","SHA-512"],"rotate-image":["90","180","270","flip-h","flip-v"]};
const noText=new Set(["metadata","strip-image","qr-read"]);
export default function Special160({id,tool}:{id:string;tool:Tool}){
 const [a,setA]=useState(tool.input),[b,setB]=useState(tool.option),[files,setFiles]=useState<File[]>([]),[busy,setBusy]=useState(false),[error,setError]=useState(""),[out,setOut]=useState(""),[download,setDownload]=useState<{url:string;name:string;type:string}>(),[remaining,setRemaining]=useState<number|null>(null);
 const deadline=useRef<number>(0);
 useEffect(()=>{if(remaining===null||remaining===0)return;const t=setInterval(()=>setRemaining(Math.max(0,Math.ceil((deadline.current-Date.now())/1000))),200);return ()=>clearInterval(t)},[remaining]);
 useEffect(()=>()=>{if(download)URL.revokeObjectURL(download.url)},[download]);
 const run=async()=>{setError("");setOut("");setDownload(undefined);if(id==="countdown"){const n=Number(a);if(!Number.isInteger(n)||n<1||n>86400){setError("Enter 1–86400 seconds.");return}deadline.current=Date.now()+n*1000;setRemaining(n);return}setBusy(true);try{const r=await runSpecial(id,a,b,files);setOut(r.text??"");if(r.blob)setDownload({url:URL.createObjectURL(r.blob),name:r.name??"result",type:r.blob.type})}catch(e){setError(e instanceof Error?e.message:String(e))}finally{setBusy(false)}};
 return <div><ToolHeader name={tool.name} description={tool.description}/>
 <div className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-5 space-y-4">
 {fileIds.has(id)&&<label className="block text-sm">Select local {multi.has(id)?"files":"file"}<input type="file" multiple={multi.has(id)} accept={multi.has(id)||id==="checksum"?undefined:"image/png,image/jpeg,image/webp,image/gif,image/bmp,image/avif"} onChange={e=>setFiles(Array.from(e.target.files??[]))} className="lookup mt-2"/></label>}
 {!noText.has(id)&&(options[id]?<label>Option<select className="lookup mt-2" value={a} onChange={e=>setA(e.target.value)}>{options[id].map(v=><option key={v}>{v}</option>)}</select></label>:<Panel label={id==="crop"?"Crop: x, y, width, height":id==="countdown"?"Seconds":id==="api-request"?"Request URL":"Input"} value={a} onChange={setA} minHeight={["code-play","mermaid"].includes(id)?"min-h-[240px]":"min-h-[90px]"}/>)}
 {id==="api-request"&&<><select className="lookup" aria-label="HTTP method" value={b} onChange={e=>setB(e.target.value)}><option>GET</option><option>HEAD</option></select><p className="text-sm text-[var(--muted)]">This optional tool sends a request to the URL you enter only when you click Send. The destination must permit CORS; credentials are omitted.</p></>}
 <div className="flex gap-3 items-center"><button className="primary-link" disabled={busy} onClick={run}>{busy?"Processing…":id==="countdown"?"Start / restart":id==="api-request"?"Send request":"Run tool"}</button><button className="rounded-xl border border-[var(--line)] px-4 py-3" disabled={busy} onClick={()=>{setRemaining(null);setOut("");setDownload(undefined);setError("");setA(tool.input);setB(tool.option)}}>Reset</button></div>
 {error&&<p role="alert" className="text-[var(--color-bad)]">{error}</p>}
 </div>
 {id==="countdown"&&remaining!==null&&<div role="status" className="my-6 text-5xl font-mono tabular-nums">{remaining===0?"Time’s up":new Date(remaining*1000).toISOString().slice(11,19)}</div>}
 {out&&id==="code-play"?<iframe title="Isolated code preview" sandbox="allow-scripts" srcDoc={out} className="w-full h-96 mt-4 border rounded-xl bg-white"/>:out&&<div className="mt-4"><Panel label="Output" value={out} readOnly minHeight="min-h-[140px]" downloadFilename={id+".txt"}/></div>}
 {download&&<div className="mt-4 p-4 rounded-xl border border-[var(--line)]">{download.type.startsWith("image/")&&<img alt="Generated result" className="max-w-full max-h-96 object-contain" src={download.url}/>}<a className="primary-link mt-3 w-fit" download={download.name} href={download.url}>Download {download.name}</a></div>}
 </div>
}
