import { processTool } from "./expansion";
self.onmessage = (e:MessageEvent<{id:string;a:string;b:string}>)=>{try{self.postMessage({value:processTool(e.data.id,e.data.a,e.data.b)});}catch(error){self.postMessage({error:error instanceof Error?error.message:String(error)});}};
