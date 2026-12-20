import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

try {
 const accent=localStorage.getItem("syntra.accent"), size=localStorage.getItem("syntra.editor-size"),motion=localStorage.getItem("syntra.motion");
 if(accent && ["iris","ocean","emerald"].includes(accent))document.documentElement.dataset.accent=accent;
 if(size && ["12","13","14","16","18"].includes(size))document.documentElement.style.setProperty("--editor-size",size+"px");
 if(motion==="reduced")document.documentElement.dataset.motion=motion;
} catch { /* default preferences */ }

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load",()=>{void navigator.serviceWorker.register("/sw.js").catch(()=>{});});
}
