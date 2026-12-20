import { process160 } from "./expansion160";
import { processTool } from "./expansion";
self.onmessage=async(e:MessageEvent<{id:string;a:string;b:string}>)=>{try{const {id,a,b}=e.data;self.postMessage({value:(await process160(id,a,b))??processTool(id,a,b)})}catch(error){self.postMessage({error:error instanceof Error?error.message:String(error)})}};
