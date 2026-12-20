import { useRef, useState, type ReactNode } from "react";
import { UploadCloud, Maximize2, Minimize2 } from "lucide-react";
import { CopyButton } from "./CopyButton";
import { DownloadButton } from "./DownloadButton";
import { CodeArea } from "./CodeArea";

interface PanelProps {
  label: string;
  value: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
  placeholder?: string;
  rightSlot?: ReactNode;
  monospace?: boolean;
  minHeight?: string;
  error?: string;
  /** Enables JSON-aware color syntax highlighting (monospace panels only). */
  language?: "json";
  /** Defaults to the value of `monospace` — set false to hide the gutter on short single-line panels. */
  showLineNumbers?: boolean;
  /** Shows a Download button next to Copy when provided. */
  downloadFilename?: string;
}

export function Panel({
  label,
  value,
  onChange,
  readOnly = false,
  placeholder,
  rightSlot,
  monospace = true,
  minHeight = "min-h-[220px]",
  error,
  language,
  showLineNumbers,
  downloadFilename,
}: PanelProps) {
  const [find,setFind]=useState("");
  const [replacement,setReplacement]=useState("");
  const [fileError,setFileError]=useState("");
  const [expanded, setExpanded] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isEditable = !readOnly && !!onChange;

  function loadFile(file: File) {
    setFileError("");
    if(file.size>5*1024*1024){setFileError("Text file exceeds 5 MB.");return;}
    const reader = new FileReader();
    reader.onerror=()=>setFileError("Unable to read file.");
    reader.onload = () => {
      if (typeof reader.result === "string") onChange?.(reader.result);
    };
    reader.readAsText(file);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) loadFile(file);
  }

  return (
    <div
      onDragOver={isEditable ? (e) => { e.preventDefault(); setIsDragging(true); } : undefined}
      onDragLeave={isEditable ? () => setIsDragging(false) : undefined}
      onDrop={isEditable ? handleDrop : undefined}
      className={`editor-panel relative flex flex-col rounded-2xl border bg-[var(--color-surface)] shadow-[var(--shadow-card)] overflow-hidden transition-colors ${
        isDragging ? "border-[var(--color-accent)]" : "border-[var(--color-border)]"
      }`}
    >
      <div className="flex flex-wrap gap-2 items-center justify-between border-b border-[var(--color-border)] px-4 py-2.5">
        <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-dim)]">
          {label}
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {rightSlot}
          {isEditable && (
            <>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,.txt,.jwt,.pem,.csv,.yaml,.yml,.xml"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) loadFile(file);
                  e.target.value = "";
                }}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Upload a file"
                aria-label="Upload a file"
                className="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink-dim)] transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-ink)]"
              >
                <UploadCloud size={13} />
              </button>
            </>
          )}
          {downloadFilename && <DownloadButton value={value} filename={downloadFilename} />}
          <CopyButton value={value} />
          <button className="pin-control" type="button" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}
            aria-label={(expanded?"Shrink ":"Expand ")+label} title={expanded?"Shrink editor":"Expand editor"}>
            {expanded?<Minimize2 size={15}/>:<Maximize2 size={15}/>}
          </button>
        </div>
      </div>

      <details className="border-b border-[var(--line)] px-3 py-2 text-xs">
        <summary className="cursor-pointer">Find {isEditable?"and replace":""}</summary>
        <div className="flex flex-wrap gap-2 mt-2 items-center">
          <input className="lookup max-w-[200px]" aria-label={"Find in "+label} placeholder="Find text" value={find} onChange={e=>setFind(e.target.value)}/>
          {find && <span>{value.split(find).length-1} matches</span>}
          {isEditable && <><input className="lookup max-w-[200px]" aria-label={"Replacement in "+label} placeholder="Replacement" value={replacement} onChange={e=>setReplacement(e.target.value)}/>
          <button type="button" disabled={!find} onClick={()=>{if(find)onChange?.(value.split(find).join(replacement));}} className="rounded-lg border border-[var(--line)] px-3 py-2">Replace all</button></>}
        </div>
      </details>
      {fileError&&<p role="alert" className="p-3 text-[var(--color-bad)]">{fileError}</p>}
      {monospace ? (
        <div className={"syntra-resize "+(expanded?"h-[65dvh]":minHeight.replace(/^min-h-/, "h-"))}>
          <CodeArea label={label}
            value={value}
            onChange={onChange}
            readOnly={readOnly}
            placeholder={placeholder}
            highlight={language === "json"}
            showLineNumbers={showLineNumbers ?? true}
          />
        </div>
      ) : (
        <textarea aria-label={label}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          readOnly={readOnly}
          placeholder={placeholder}
          spellCheck={false}
          className={`focus-ring w-full flex-1 resize-none bg-transparent px-4 py-3 text-[13px] leading-relaxed text-[var(--color-ink)] placeholder:text-[var(--color-ink-faint)] font-sans ${expanded?"min-h-[65dvh]":minHeight}`}
        />
      )}

      {language==="json" && <div className="editor-meta">{readOnly?"OUTPUT":"INPUT"} · {value.length.toLocaleString()} chars</div>}
      {isDragging && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[var(--color-accent-soft)]/90">
          <span className="text-[13px] font-semibold text-[var(--color-accent)]">Drop file to load</span>
        </div>
      )}

      {error && (
        <div role="alert" className="border-t border-[var(--color-bad)]/20 bg-[var(--color-bad-soft)] px-4 py-2 text-xs text-[var(--color-bad)]">
          {error}
        </div>
      )}
    </div>
  );
}
