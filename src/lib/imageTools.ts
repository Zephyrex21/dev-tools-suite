export type ImageResult={url:string;size:number;name:string;palette?:string[];note?:string};
export async function imageOperation(id:string,file:File,option:string):Promise<ImageResult>{
 if(file.size>40*1024*1024)throw Error("Choose an image smaller than 40 MB.");
 if(!/^image\/(png|jpeg|webp|gif|bmp|avif)$/.test(file.type))throw Error("Unsupported image type. Choose a raster image.");
 const img=await createImageBitmap(file);
 try {
  if(img.width*img.height>32_000_000)throw Error("Image exceeds 32 million pixels.");
  const canvas=document.createElement("canvas");
  const ctx=canvas.getContext("2d",{willReadFrequently:id==="palette"});
  if(!ctx)throw Error("Canvas unavailable.");
  let w=img.width,h=img.height;let type="image/png";
  let quality=.92;let palette:string[]|undefined;let note:string|undefined;
  if(id==="image-size"){const n=Number(option);if(!Number.isInteger(n)||n<1||n>4096)throw Error("Width must be 1–4096 px.");w=n;h=Math.max(1,Math.round(img.height*w/img.width));}
  if(id==="favicon"){w=32;h=32;}
  if(id==="palette"){w=Math.min(96,w);h=Math.min(96,h);}
  if(id==="image-convert"){if(!["image/png","image/jpeg","image/webp"].includes(option))throw Error("Select PNG, JPEG or WebP.");type=option;}
  if(id==="image-compress")type="image/jpeg";
  let pad=0;if(id==="screenshot"){pad=Number(option);if(!Number.isInteger(pad)||pad<0||pad>200)throw Error("Padding must be 0–200 px.");}
  if((w+2*pad)*(h+2*pad)>32_000_000||w>8192||h>8192)throw Error("Output exceeds device-friendly limits.");
  function draw(){
    canvas.width=w+2*pad;canvas.height=h+2*pad;
    if(pad){const gradient=ctx!.createLinearGradient(0,0,canvas.width,canvas.height);gradient.addColorStop(0,"#6e5cff");gradient.addColorStop(1,"#20b8d9");ctx!.fillStyle=gradient;ctx!.fillRect(0,0,canvas.width,canvas.height);ctx!.shadowBlur=pad/2;ctx!.shadowColor="#17143788";}
    if(type==="image/jpeg"){ctx!.fillStyle="#fff";ctx!.fillRect(0,0,w,h);}
    if(id==="favicon"){const scale=Math.min(w/img.width,h/img.height);const dw=img.width*scale,dh=img.height*scale;ctx!.drawImage(img,(w-dw)/2,(h-dh)/2,dw,dh);}else ctx!.drawImage(img,pad,pad,w,h);
  }
  draw();
  if(id==="palette"){
    const n=Number(option);if(!Number.isInteger(n)||n<1||n>20)throw Error("Select 1–20 colors.");
    const pixels=ctx.getImageData(0,0,w,h).data,counts=new Map<string,number>();for(let i=0;i<pixels.length;i+=4){if(pixels[i+3]<128)continue;const color="#"+[pixels[i],pixels[i+1],pixels[i+2]].map(x=>Math.min(255,Math.round(x/16)*16).toString(16).padStart(2,"0")).join("");counts.set(color,(counts.get(color)??0)+1);}palette=[...counts].sort((a,b)=>b[1]-a[1]).slice(0,n).map(([c])=>c);
  }
  const encode=()=>new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error("Image encoding failed.")),type,quality));
  let blob=await encode();
  if(id==="image-compress"){
    const target=Number(option)*1000;if(!Number.isFinite(target)||target<1000||target>40e6)throw Error("Select target KB between 1 and 40000.");
    for(let attempt=0;blob.size>target&&attempt<35;attempt++){if(quality>.2)quality=Math.max(.2,quality-.1);else{if(w<=1&&h<=1)break;w=Math.max(1,Math.floor(w*.8));h=Math.max(1,Math.floor(h*.8));quality=.85;draw();}blob=await encode();}
    note=blob.size<=target?"Target achieved.":"Target could not be reached within the processing limit.";
  }
  return {url:URL.createObjectURL(blob),size:blob.size,name:file.name.replace(/\.[^.]+$/,"")+"-syntra."+ (blob.type.split("/")[1]||"png").replace("jpeg","jpg"),palette,note};
 } finally{img.close();}
}
