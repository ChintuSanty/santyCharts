type CodeBlockProps = {
  label: string;
  children: string;
};

export function CodeBlock({ label, children }: CodeBlockProps) {
  return (
    <div className="add-shadow-md round-corners-12 overflow-hidden add-border-1 border-color-slate-800 add-margin-y-16">
      <div className="background-slate-950 add-padding-x-16 add-padding-y-10 add-border-bottom-1 border-color-slate-800 color-slate-400 set-text-11 text-semibold letter-space-widest">
        {label}
      </div>
      <pre className="background-slate-900 add-margin-0 add-padding-x-16 add-padding-bottom-16 add-padding-top-12 overflow-x-auto font-mono text-pre-wrap color-slate-100 set-text-13 line-height-snug">
        <code>{children.trim()}</code>
      </pre>
    </div>
  );
}
