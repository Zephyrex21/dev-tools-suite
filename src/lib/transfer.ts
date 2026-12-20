let draft:{path:string;value:string}|undefined;
export function sendDraft(path:string,value:string){draft={path,value};}
export function readDraft(path:string){return draft?.path===path?draft.value:undefined;}
export function clearDraft(){draft=undefined;}
