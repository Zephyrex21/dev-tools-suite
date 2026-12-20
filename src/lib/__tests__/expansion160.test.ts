import {it,expect} from "vitest";
import {newTools} from "../expansionCatalog";
import {process160,specialIds} from "../expansion160";
import {sandboxDocument} from "../special160";
for(const t of newTools.slice(70)){const id=t.path.slice(7);if(!specialIds.has(id))it(id+" produces a result",async()=>{expect(await process160(id,t.input,t.option)).toEqual(expect.any(String));expect((await process160(id,t.input,t.option))?.length).toBeGreaterThan(0)})}
it("checks concrete results",async()=>{
 expect(await process160("reverse","a👨‍👩‍👧‍👦","")).toBe("👨‍👩‍👧‍👦a");
 expect(await process160("roman","MCMXCIX","")).toBe("1999");
 expect(await process160("semver-compare","1.0.0-beta.2","1.0.0-beta.11")).toBe("-1");
 expect(JSON.parse((await process160("subnet","192.168.0.42/24",""))!).network).toBe("192.168.0.0");
 expect(await process160("binary-text",(await process160("binary-text","हैलो","encode"))!,"decode")).toBe("हैलो");
 expect(await process160("hmac","hello","secret")).toBe("88aab3ede8d3adf94d26ab90d3bafd4a2083070c3bcce9c014ee04a443847c0b");
 expect(sandboxDocument("test")).toContain("connect-src 'none'");
});
