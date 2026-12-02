import { useMemo, useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Check, Copy, Play, Maximize2, X, Code2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

const PREVIEWABLE = new Set(["html", "htm", "css", "svg", "javascript", "js", "jsx", "xml"]);

export function isPreviewable(lang?: string) {
  return !!lang && PREVIEWABLE.has(lang.toLowerCase());
}

/** Build a sandboxed document for the inline preview. */
export function buildSrcDoc(code: string, lang: string): string {
  const l = lang.toLowerCase();
  const shell = (body: string, head = "") => `<!doctype html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
  :root{color-scheme:dark}
  html,body{margin:0;padding:12px;background:#141414;color:#eaeaea;
    font:14px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}
  #__out{white-space:pre-wrap;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12.5px}
  #__out div{padding:2px 0;border-bottom:1px solid rgba(255,255,255,.07)}
</style>${head}</head><body>${body}</body></html>`;

  if (l === "html" || l === "htm") return code;
  if (l === "svg" || l === "xml") return shell(code);
  if (l === "css") {
    return shell(
      `<h1>Heading</h1><p>Paragraph text for preview.</p>
       <button class="btn">Button</button>
       <div class="box card">Box</div>`,
      `<style>${code}</style>`,
    );
  }
  // js / jsx — run it and mirror console output.
  return shell(
    `<div id="__out"></div>
<script>
  (function(){
    var out=document.getElementById('__out');
    function w(kind,args){var d=document.createElement('div');
      d.textContent=(kind==='error'?'⚠ ':'')+Array.from(args).map(function(a){
        try{return typeof a==='string'?a:JSON.stringify(a);}catch(e){return String(a);}}).join(' ');
      if(kind==='error')d.style.color='#ff8080';out.appendChild(d);}
    console.log=function(){w('log',arguments)};
    console.warn=function(){w('log',arguments)};
    console.error=function(){w('error',arguments)};
    window.onerror=function(m){w('error',[m])};
    try{ ${l === "jsx" ? "/* JSX is shown as source only */" : code} }catch(e){w('error',[e && e.message||e])}
    if(!out.childNodes.length){out.textContent='(no console output)';out.style.opacity='.6';}
  })();
<\/script>`,
  );
}

export function CodeBlock({ code, lang }: { code: string; lang: string }) {
  const [copied, setCopied] = useState(false);
  const [view, setView] = useState<"code" | "preview">("code");
  const [full, setFull] = useState(false);
  const canPreview = isPreviewable(lang) && lang.toLowerCase() !== "jsx";
  const srcDoc = useMemo(() => buildSrcDoc(code, lang), [code, lang]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success("Code copied.");
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error("Copy failed.");
    }
  }

  return (
    <>
      <div className="not-prose my-2 overflow-hidden rounded-xl border border-border bg-[#1a1a1a]">
        <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-3 py-1.5">
          <Code2 className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="flex-1 truncate text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
            {lang || "code"}
          </span>
          {canPreview && (
            <div className="flex items-center rounded-md border border-white/10 p-0.5">
              <Button
                type="button"
                variant={view === "code" ? "secondary" : "ghost"}
                size="sm"
                onClick={() => setView("code")}
                aria-pressed={view === "code"}
                className="h-7 px-2 text-[11px]"
              >
                Code
              </Button>
              <Button
                type="button"
                variant={view === "preview" ? "secondary" : "ghost"}
                size="sm"
                onClick={() => setView("preview")}
                aria-pressed={view === "preview"}
                className="h-7 px-2 text-[11px]"
              >
                <Play className="h-3 w-3" /> Preview
              </Button>
            </div>
          )}
          {canPreview && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setFull(true)}
              aria-label="Full screen preview"
              title="Open full screen preview"
              className="h-7 w-7 text-muted-foreground"
            >
              <Maximize2 className="h-3 w-3" />
            </Button>
          )}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={copy}
            aria-label="Copy code"
            title="Copy code"
            className="h-7 px-2 text-[11px] text-muted-foreground"
          >
            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            {copied ? "Copied" : "Copy"}
          </Button>
        </div>
        {view === "preview" && canPreview ? (
          <iframe
            title="Code preview"
            sandbox="allow-scripts"
            srcDoc={srcDoc}
            className="h-64 w-full border-0 bg-[#141414]"
          />
        ) : (
          <div className="max-h-[28rem] overflow-auto">
            <SyntaxHighlighter
              style={oneDark as any}
              language={lang || "text"}
              PreTag="div"
              customStyle={{ margin: 0, borderRadius: 0, background: "transparent", fontSize: 13 }}
            >
              {code.replace(/\n$/, "")}
            </SyntaxHighlighter>
          </div>
        )}
      </div>

      {full && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-background" role="dialog" aria-modal="true">
          <div className="flex items-center gap-2 border-b border-border px-3 py-2">
            <span className="flex-1 text-sm font-semibold">{lang || "Code"} preview</span>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setFull(false)}
              aria-label="Close preview"
              title="Close preview"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <iframe title="Full screen preview" sandbox="allow-scripts" srcDoc={srcDoc} className="flex-1 border-0 bg-white" />
        </div>
      )}
    </>
  );
}
