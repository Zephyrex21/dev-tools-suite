
import { describe,it,expect } from "vitest";
import { processTool } from "../expansion";
import { newTools } from "../expansionCatalog";
describe("expanded tools",()=>{
 it("has 130 unique new routes",()=>{expect(newTools.length).toBe(130);expect(new Set(newTools.map(t=>t.path)).size).toBe(130);});
 const browserOnly=["html","xml","svg","html-entities","image-size","image-compress","image-convert","favicon","screenshot","palette"];
 for(const tool of newTools.slice(0,70)){const id=tool.path.slice(7);if(browserOnly.includes(id))continue;
 it(id+" handles its sample",()=>{expect(typeof processTool(id,tool.input,tool.option)).toBe("string");});}
 it("preserves arbitrary-sized integer conversion",()=>expect(JSON.parse(processTool("number-base","9007199254740993","10")).decimal).toBe("9007199254740993"));
 it("rejects unsafe JSON integer",()=>expect(()=>processTool("response",'{"id":9007199254740993}',"")).toThrow());
 it("uses correct contrast",()=>expect(JSON.parse(processTool("contrast","#000","#fff")).ratio).toBe("21.00:1"));
 it("handles UTF-8 base64url",()=>expect(processTool("base64url",processTool("base64url","हैलो","encode"),"decode")).toBe("हैलो"));
});

