import * as yaml from "js-yaml";
import Papa from "papaparse";

const json = (x:unknown) => JSON.stringify(x,null,2);
const lines = (s:string) => s.replace(/\r\n/g,"\n").split("\n");
const numbers = (s:string) => {
  if (!s.trim()) throw Error("Enter numbers.");
  const a=s.trim().split(/[\s,]+/).map(Number);
  if(a.some(v=>!Number.isFinite(v))) throw Error("Enter finite numbers separated by commas or spaces.");
  return a;
};
const bounded = (s:string,min:number,max:number) => {const n=Number(s);if(!Number.isFinite(n)||n<min||n>max)throw Error("Enter a value between "+min+" and "+max);return n;};
const integer = (s:string,min:number,max:number) => {const n=bounded(s,min,max);if(!Number.isInteger(n))throw Error("Enter an integer.");return n;};
const record = (x:unknown):Record<string,unknown> => {if(!x||typeof x!=="object"||Array.isArray(x))throw Error("Expected an object.");return x as Record<string,unknown>;};
const parse = (s:string):unknown => JSON.parse(s,(_k,v:unknown)=>{if(typeof v==='number' && (!Number.isFinite(v)||(Number.isInteger(v)&&!Number.isSafeInteger(v))))throw Error('Unsafe numeric precision. Use strings for large IDs.');return v;});
const words=(s:string)=>s.replace(/([a-z0-9])([A-Z])/g,"$1 $2").match(/[\p{L}\p{N}]+/gu)?.map(x=>x.toLowerCase())??[];
const capitalize=(s:string)=>s.charAt(0).toUpperCase()+s.slice(1);
const shell=(s:string)=>"'"+s.replace(/'/g,"'\\''")+"'";
const rgb=(s:string)=>{
  const v=s.trim();
  const m=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(v);
  if(m){const h=m[1].length===3?[...m[1]].map(x=>x+x).join(""):m[1];return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16));}
  const r=/^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/i.exec(v);
  if(r)return r.slice(1).map(x=>integer(x,0,255));
  throw Error("Use #RGB, #RRGGBB or rgb(r,g,b).");
};
const hex=(r:number[])=>"#"+r.map(x=>Math.round(x).toString(16).padStart(2,"0")).join("");
const csv=(s:string)=>{const result=Papa.parse<string[]>(s,{skipEmptyLines:true});if(result.errors.length)throw Error(result.errors[0].message);return result.data;};
function inferred(v:unknown,lang:"ts"|"py"|"zod",depth=0):string {
  if(depth>20)throw Error("Sample nested too deeply.");
  const next=(x:unknown)=>inferred(x,lang,depth+1);
  if(v===null)return lang==="ts"?"null":lang==="py"?"None":"z.null()";
  if(Array.isArray(v)){const variants=[...new Set(v.slice(0,100).map(next))];if(lang==="py")return "list["+ (variants.join(" | ")||"Any")+"]";if(lang==="ts")return "Array<"+(variants.join(" | ")||"unknown")+">";return "z.array("+(variants.length>1?"z.union(["+variants.join(", ")+"])":variants[0]||"z.unknown()")+")";}
  if(typeof v==="object"){const pairs=Object.entries(record(v)).map(([k,x])=>JSON.stringify(k)+": "+next(x));return lang==="ts"?"{ "+pairs.join("; ")+" }":lang==="zod"?"z.object({ "+pairs.join(", ")+" })":"dict[str, Any]";}
  const t=typeof v;
  return lang==="ts"?t:lang==="zod"?"z."+t+"()":t==="number"?(Number.isInteger(v)?"int":"float"):t==="string"?"str":"bool";
}
const statuses:Record<string,string>={"100":"Continue","101":"Switching Protocols","200":"OK","201":"Created","202":"Accepted","204":"No Content","206":"Partial Content","301":"Moved Permanently","302":"Found","303":"See Other","304":"Not Modified","307":"Temporary Redirect","308":"Permanent Redirect","400":"Bad Request","401":"Unauthorized","403":"Forbidden","404":"Not Found","405":"Method Not Allowed","408":"Request Timeout","409":"Conflict","410":"Gone","413":"Content Too Large","415":"Unsupported Media Type","418":"I'm a teapot","422":"Unprocessable Content","429":"Too Many Requests","500":"Internal Server Error","501":"Not Implemented","502":"Bad Gateway","503":"Service Unavailable","504":"Gateway Timeout"};
const mimes:Record<string,string>={json:"application/json",js:"text/javascript",ts:"text/plain",html:"text/html",css:"text/css",xml:"application/xml",txt:"text/plain",csv:"text/csv",pdf:"application/pdf",png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",svg:"image/svg+xml",zip:"application/zip",wasm:"application/wasm",mp4:"video/mp4",mp3:"audio/mpeg",woff2:"font/woff2"};
function renderDiff(a:string,b:string){
 const x=lines(a),y=lines(b);if(x.length*y.length>500000)throw Error("Limit comparison to smaller texts.");
 const d=Array.from({length:x.length+1},()=>new Uint32Array(y.length+1));
 for(let i=x.length-1;i>=0;i--)for(let j=y.length-1;j>=0;j--)d[i][j]=x[i]===y[j]?1+d[i+1][j+1]:Math.max(d[i+1][j],d[i][j+1]);
 let i=0,j=0;const out:string[]=[];while(i<x.length||j<y.length){if(i<x.length&&j<y.length&&x[i]===y[j]){out.push("  "+x[i++]);j++;}else if(j===y.length||i<x.length&&d[i+1][j]>=d[i][j+1])out.push("- "+x[i++]);else out.push("+ "+y[j++]);}return out.join("\n");
}
function markup(s:string,xml:boolean){if(/<!DOCTYPE|<!ENTITY/i.test(s))throw Error("Document type declarations are excluded.");if(xml){const doc=new DOMParser().parseFromString(s,"application/xml");if(doc.querySelector("parsererror"))throw Error("Invalid XML.");return doc;}const t=document.createElement("template");t.innerHTML=s;return t.content;}
export function processTool(id:string,a:string,b:string):string{
 if(a.length+b.length>1_000_000)throw Error("Input is limited to 1 million characters.");
 switch(id){
 case "timestamp":{const n=/^-?\d+(\.\d+)?$/.test(a.trim())?Number(a):NaN;const d=new Date(Number.isNaN(n)?a:Math.abs(n)<1e11?n*1000:n);if(!Number.isFinite(d.getTime()))throw Error("Invalid date.");return json({iso:d.toISOString(),seconds:d.getTime()/1000,milliseconds:d.getTime()});}
 case "case":{const w=words(a);return json({camelCase:w.map((x,i)=>i?capitalize(x):x).join(""),PascalCase:w.map(capitalize).join(""),snake_case:w.join("_"),kebab_case:w.join("-"),SCREAMING_SNAKE_CASE:w.join("_").toUpperCase(),upper:a.toUpperCase(),lower:a.toLowerCase()});}
 case "count":return json({words:words(a).length,codePoints:[...a].length,utf16Units:a.length,lines:a?lines(a).length:0,utf8Bytes:new TextEncoder().encode(a).length});
 case "text-diff":return renderDiff(a,b);
 case "dedupe":return [...new Set(lines(a))].join("\n");
 case "sort-lines":return lines(a).sort((x,y)=>x.localeCompare(y,undefined,{numeric:true})*(b==="descending"?-1:1)).join("\n");
 case "number-base":{const radix=integer(b,2,36),s=a.trim().toLowerCase(),negative=s.startsWith("-");let n=0n;const body=s.replace(/^[+-]/,"");if(!body||body.length>2048)throw Error("Enter up to 2048 digits.");for(const x of body){const k=parseInt(x,36);if(!Number.isInteger(k)||k>=radix)throw Error("Invalid digit.");n=n*BigInt(radix)+BigInt(k);}if(negative)n=-n;return json({binary:n.toString(2),octal:n.toString(8),decimal:n.toString(10),hex:n.toString(16),base36:n.toString(36)});}
 case "slug":return a.normalize("NFKD").replace(/\p{M}/gu,"").toLowerCase().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-|-$/g,"");
 case "color":{const r=rgb(a),[x,y,z]=r.map(n=>n/255),max=Math.max(x,y,z),min=Math.min(x,y,z),d=max-min,l=(max+min)/2;let h=0;if(d)h=60*(max===x?(y-z)/d%6:max===y?(z-x)/d+2:(x-y)/d+4);return json({hex:hex(r),rgb:"rgb("+r.join(", ")+")",hsl:"hsl("+Math.round((h+360)%360)+", "+Math.round((d?d/(1-Math.abs(2*l-1)):0)*100)+"%, "+Math.round(l*100)+"%)"});}
 case "unit":{const n=bounded(a,-1e6,1e6),root=bounded(b,1,1000);return json({px:n,rem:n/root,em:n/root,pt:n*.75});}
 case "random":{const n=integer(a,1,8192),alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";let out="";while(out.length<n){for(const x of crypto.getRandomValues(new Uint8Array(256))){if(x<248)out+=alphabet[x%62];if(out.length===n)break;}}return out;}
 case "unicode":return [...a].slice(0,10000).map(x=>x+"  U+"+x.codePointAt(0)!.toString(16).toUpperCase().padStart(4,"0")+"  "+Array.from(new TextEncoder().encode(x)).map(y=>y.toString(16).padStart(2,"0")).join(" ")).join("\n");
 case "html":case "xml":case "svg":{const doc=markup(a,id!=="html");const tags=Array.from(doc.querySelectorAll("*")).map(x=>x.tagName);return json({elements:tags.length,tags:[...new Set(tags)].map(t=>({tag:t,count:tags.filter(v=>v===t).length})),viewBox:id==="svg"?doc.querySelector("svg")?.getAttribute("viewBox"):undefined});}
 case "css-gradient":{const colors=a.split(",").map(x=>hex(rgb(x)));if(colors.length<2)throw Error("Enter two or more comma-separated hex colors.");return "background: linear-gradient("+bounded(b,0,360)+"deg, "+colors.join(", ")+");";}
 case "shadow":{const v=numbers(a);if(v.length!==4||v[2]<0)throw Error("Use x, y, blur, spread (blur ≥ 0).");return "box-shadow: "+v.map(n=>n+"px").join(" ")+" "+hex(rgb(b))+";";}
 case "glass":return "background: rgba(130, 120, 255, "+bounded(b,0,1)+");\nbackdrop-filter: blur("+bounded(a,0,100)+"px);\nborder: 1px solid rgba(255,255,255,.3);";
 case "radius":{const v=numbers(a);if(![1,2,3,4].includes(v.length)||v.some(x=>x<0))throw Error("Use 1–4 nonnegative radii.");return "border-radius: "+v.map(x=>x+"px").join(" ")+";";}
 case "animation":return "@keyframes syntra-enter {\n  from { opacity: 0; transform: translateY("+bounded(b,-500,500)+"px); }\n  to { opacity: 1; transform: translateY(0); }\n}\nanimation: syntra-enter "+bounded(a,100,10000)+"ms ease both;";
 case "flex":{if(!["start","end","center","stretch","baseline"].includes(a)||!["start","end","center","space-between","space-around","space-evenly"].includes(b))throw Error("Use standard align-items and justify-content values.");return "display: flex;\nalign-items: "+a+";\njustify-content: "+b+";\ngap: 12px;";}
 case "grid":return "display: grid;\ngrid-template-columns: repeat("+integer(a,1,12)+", minmax(0, 1fr));\ngap: "+bounded(b,0,100)+"px;";
 case "contrast":{const lum=(s:string)=>rgb(s).map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((sum,x,i)=>sum+x*[.2126,.7152,.0722][i],0);const l=[lum(a),lum(b)].sort((x,y)=>y-x),ratio=(l[0]+.05)/(l[1]+.05);return json({ratio:ratio.toFixed(2)+":1",AA_normal:ratio>=4.5,AA_large:ratio>=3,AAA_normal:ratio>=7});}
 case "markdown":return a;
 case "sql":return a.replace(/--[^\n]*|\/\*[\s\S]*?\*\/|'(?:''|[^'])*'|"(?:[^"]|"")*"|[\w$]+/g,x=>/^(select|from|where|and|or|order|by|group|having|join|left|right|inner|outer|on|as|limit|offset|insert|into|values|update|set|delete|create|table|distinct|union|all|is|null|not|in|like|asc|desc)$/i.test(x)?x.toUpperCase():x);
 case "csv":return json(csv(a));
 case "profile":{const [head=[],...rows]=csv(a);return json({rows:rows.length,columns:head.map((name,i)=>{const v=rows.map(r=>r[i]??""),valid=v.filter(x=>x.trim()),nums=valid.map(Number).filter(Number.isFinite);return {name,missing:v.length-valid.length,distinct:new Set(valid).size,numeric:nums.length===valid.length&&nums.length>0?{mean:nums.reduce((x,y)=>x+y,0)/nums.length,min:nums.reduce((x,y)=>Math.min(x,y)),max:nums.reduce((x,y)=>Math.max(x,y))}:null};})});}
 case "typescript":case "python":{const name=b.trim()||"Root";if(!/^[A-Za-z_]\w*$/.test(name))throw Error("Enter a valid identifier.");const v=parse(a);if(id==="typescript")return "export type "+name+" = "+inferred(v,"ts")+";";return "from typing import TypedDict, Any\n\n"+name+" = TypedDict("+JSON.stringify(name)+", {"+Object.entries(record(v)).map(([k,x])=>JSON.stringify(k)+": "+inferred(x,"py")).join(", ")+"})";}
 case "zod":return 'import { z } from "zod";\nexport const schema = '+inferred(parse(a),"zod")+";";
 case "yaml":return yaml.dump(yaml.load(a),{lineWidth:100});
 case "mock":return json(Array.from({length:integer(a,1,1000)},(_,i)=>({id:i+1,name:"User "+(i+1),email:"user"+(i+1)+"@example.test",score:Math.floor(Math.random()*101)})));
 case "chart":{const rows=csv(a);return json(rows.map(([label,val])=>({label,value:bounded(val,-1e12,1e12)})));}
 case "stats":{const v=numbers(a).sort((x,y)=>x-y),n=v.length,mean=v.reduce((x,y)=>x+y,0)/n,variance=v.reduce((x,y)=>x+(y-mean)**2,0)/n;return json({count:n,min:v[0],max:v[n-1],mean,median:(v[Math.floor((n-1)/2)]+v[Math.floor(n/2)])/2,variance,stddev:Math.sqrt(variance)});}
 case "http":return statuses[a.trim()]??"Unknown or unlisted status code.";
 case "headers":{const pairs=lines(a).filter(x=>x.trim()).map(l=>{const i=l.indexOf(":");if(i<1)throw Error("Expected Name: value.");return [l.slice(0,i).trim(),l.slice(i+1).trim()];});return json(pairs);}
 case "curl":{const url=new URL(a);if(!["https:","http:"].includes(url.protocol))throw Error("Use HTTP or HTTPS.");const method=b.trim().toUpperCase();if(!/^(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)$/.test(method))throw Error("Unsupported method.");return "curl -X "+method+" -- "+shell(url.href);}
 case "response":{const v=parse(a);return json({type:Array.isArray(v)?"array":typeof v,bytes:new TextEncoder().encode(a).length,data:v});}
 case "openapi":{const v=record(yaml.load(a));return json(Object.entries(record(v.paths)).flatMap(([path,item])=>Object.entries(record(item)).filter(([m])=>/^(get|post|put|patch|delete|head|options|trace)$/.test(m)).map(([method,op])=>({method:method.toUpperCase(),path,summary:record(op).summary??""}))));}
 case "env":return json(lines(a).flatMap((line,i)=>{if(!line.trim()||line.trim().startsWith("#"))return [];const m=/^\s*(?:export\s+)?([A-Za-z_]\w*)\s*=/.exec(line);return [{line:i+1,name:m?.[1]??null,valid:!!m}];}));
 case "cron":{const m=/^(\d{1,2}):(\d{2})$/.exec(a);if(!m)throw Error("Enter HH:MM.");const day=b.trim();if(!/^(\*|[0-6])$/.test(day))throw Error("Day must be * or 0–6.");return integer(m[2],0,59)+" "+integer(m[1],0,23)+" * * "+day;}
 case "timezone":{const d=new Date(a);return new Intl.DateTimeFormat("en-GB",{dateStyle:"full",timeStyle:"long",timeZone:b}).format(d);}
 case "mime":return mimes[a.split(".").pop()?.toLowerCase()??""]??"application/octet-stream (fallback)";
 case "git-command":{if(!/^[A-Za-z0-9][A-Za-z0-9._/-]*$/.test(a)||a.includes(".."))throw Error("Invalid branch name.");switch(b){case "switch":return "git switch "+shell(a);case "create":return "git switch -c "+shell(a);case "log":return "git log --oneline "+shell(a)+" --";default:throw Error("Use switch, create or log.");}}
 case "gitignore":{const rules:Record<string,string>={node:"node_modules/\ndist/\n.env\n",python:"__pycache__/\n.venv/\n*.pyc\n.env\n",java:"target/\n*.class\n",rust:"target/\n",windows:"Thumbs.db\n",mac:".DS_Store\n"};const types=a.split(",").map(x=>x.trim().toLowerCase());if(types.some(x=>!rules[x]))throw Error("Choose node, python, java, rust, windows, mac.");return [...new Set(types.flatMap(x=>lines(rules[x])))].join("\n");}
 case "commit":{if(!/^(feat|fix|docs|style|refactor|perf|test|build|ci|chore)(\([\w-]+\))?!?$/.test(b))throw Error("Use a conventional type, optional scope and !.");return b+": "+a.trim().replace(/\s+/g," ");}
 case "readme":return "# "+a+"\n\n"+b+"\n\n## Getting started\n\nDocument installation and usage here.\n\n## Features\n\n- List key features.\n\n## Contributing\n\nDescribe your contribution process.\n";
 case "md-table":{const [h=[],...rows]=csv(a);const clean=(s:string)=>s.replace(/\|/g,"\\|").replace(/\n/g," ");const row=(r:string[])=>"| "+h.map((_,i)=>clean(r[i]??"")).join(" | ")+" |";return [row(h),row(h.map(()=> "---")),...rows.map(row)].join("\n");}
 case "semver":{const m=/^(\d+)\.(\d+)\.(\d+)$/.exec(a);if(!m)throw Error("Use major.minor.patch.");let [major,minor,patch]=m.slice(1).map(BigInt);if(b==="major"){major++;minor=0n;patch=0n;}else if(b==="minor"){minor++;patch=0n;}else if(b==="patch")patch++;else throw Error("Use major, minor or patch.");return [major,minor,patch].join(".");}
 case "changelog":return "## ["+b+"] - "+new Date().toISOString().slice(0,10)+"\n\n"+lines(a).filter(x=>x.trim()).map(x=>"- "+x).join("\n");
 case "tokens":return json({estimatedTokens:Math.ceil([...a].length/bounded(b,.5,20)),method:"Character ratio estimate; actual tokenizer results vary."});
 case "cost":{const [input,output]=numbers(a),[inRate,outRate]=numbers(b);if([input,output,inRate,outRate].some(x=>!Number.isFinite(x)||x<0))throw Error("Enter two nonnegative token counts and two rates.");return json({inputCost:input*inRate/1e6,outputCost:output*outRate/1e6,total: (input*inRate+output*outRate)/1e6,currency:"Same as rates"});}
 case "prompt":case "template":{const v=record(parse(b)),keys=[...new Set([...a.matchAll(/\{\{\s*([\w.-]+)\s*\}\}/g)].map(m=>m[1]))];const missing=keys.filter(k=>!Object.hasOwn(v,k));if(id==="template")return json({variables:keys,missing});if(missing.length)throw Error("Missing: "+missing.join(", "));return a.replace(/\{\{\s*([\w.-]+)\s*\}\}/g,(_,k:string)=>String(v[k]));}
 case "context":{const capacity=integer(a,1,10000000),[input,output]=numbers(b);if(!Number.isFinite(output)||input<0||output<0)throw Error("Enter nonnegative input and output counts.");return json({capacity,input,output,remaining:capacity-input-output,usedPercent:100*(input+output)/capacity});}
 case "chunks":{const [size,overlap]=numbers(b);if(!Number.isInteger(size)||!Number.isInteger(overlap)||size<1||overlap<0||overlap>=size)throw Error("Use size > overlap ≥ 0.");if(a.length/(size-overlap)>5000)throw Error("Too many chunks.");const out=[];for(let i=0;i<a.length;i+=size-overlap){out.push({start:i,end:Math.min(i+size,a.length),text:a.slice(i,i+size)});if(i+size>=a.length)break;}return json(out);}
 case "jsonl":return lines(a).filter(x=>x.trim()).map((x,i)=>{try{return JSON.stringify(parse(x));}catch{throw Error("Invalid JSON on nonempty line "+(i+1));}}).join("\n");
 case "vector":{const x=numbers(a),y=numbers(b);if(x.length!==y.length)throw Error("Vectors must have same dimensions.");const dot=x.reduce((s,v,i)=>s+v*y[i],0),norm=Math.sqrt(x.reduce((s,v)=>s+v*v,0)*y.reduce((s,v)=>s+v*v,0));return json({dot,cosine:norm?dot/norm:null,distance:Math.sqrt(x.reduce((s,v,i)=>s+(v-y[i])**2,0))});}
 case "html-entities":{const t=document.createElement("textarea");t.innerHTML=a.replace(/</g,"&lt;");return json([...a.matchAll(/&(?:#[0-9]+|#x[0-9a-fA-F]+|[a-zA-Z][a-zA-Z0-9]*);/g)].slice(0,1000).map(m=>{t.innerHTML=m[0];return {reference:m[0],decoded:t.value,codePoints:[...t.value].map(x=>"U+"+x.codePointAt(0)!.toString(16).toUpperCase())};}));}
 case "json-pointer":{let v=parse(a);if(!b)return json(v);if(!b.startsWith("/"))throw Error("Pointer must start with /.");for(const item of b.slice(1).split("/")){const key=item.replace(/~1/g,"/").replace(/~0/g,"~");if(!v||typeof v!=="object"||!Object.hasOwn(v,key))throw Error("Pointer not found.");v=(v as Record<string,unknown>)[key];}return json(v);}
 case "hex-bytes":{if(b==="encode")return Array.from(new TextEncoder().encode(a),x=>x.toString(16).padStart(2,"0")).join(" ");const h=a.replace(/\s/g,"");if(!/^(?:[0-9a-f]{2})*$/i.test(h))throw Error("Enter complete hexadecimal bytes.");return new TextDecoder("utf-8",{fatal:true}).decode(Uint8Array.from(h.match(/../g)??[],x=>parseInt(x,16)));}
 case "epoch-difference":{const ms=new Date(b).getTime()-new Date(a).getTime();if(!Number.isFinite(ms))throw Error("Enter valid dates.");return json({milliseconds:ms,hours:ms/3600000,days:ms/86400000});}
 case "base64url":{if(b==="encode")return btoa(Array.from(new TextEncoder().encode(a),x=>String.fromCharCode(x)).join("")).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");const s=a.replace(/-/g,"+").replace(/_/g,"/");return new TextDecoder("utf-8",{fatal:true}).decode(Uint8Array.from(atob(s),x=>x.charCodeAt(0)));}
 case "http-query":return new URLSearchParams(Object.entries(record(parse(a))).flatMap(([k,v])=>Array.isArray(v)?v.map(x=>[k,String(x)] as [string,string]):[[k,String(v)] as [string,string]])).toString();
 default:throw Error("Unsupported operation.");
 }
}
