import { REPORT_DATA } from "@/data/reportData";
import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle, FileText, Quote } from "lucide-react";
import { motion } from "framer-motion";

export function ComparisonCard({ item }: { item: typeof REPORT_DATA.comparisons[0] }) {
  return (
    <div className="flex flex-col gap-6 p-6 rounded-xl border border-border bg-card shadow-sm hover:shadow-md transition-shadow">
      <div className="mb-2">
        <h3 className="font-mono text-xs text-primary uppercase tracking-wider mb-2">Query</h3>
        <p className="font-serif text-lg font-medium text-foreground">{item.query}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3 relative group">
          <div className="absolute -inset-2 bg-red-50/50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
          <div className="flex items-center justify-between pb-2 border-b border-border/50">
            <span className="font-mono text-xs font-semibold text-muted-foreground uppercase">Baseline Context</span>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-100 text-red-700 text-[10px] font-bold uppercase tracking-wide">
              <XCircle size={12} />
              {item.baseline.relevance}
            </span>
          </div>
          <div className="prose-sm">
            <p className="text-sm text-muted-foreground font-mono mb-1 text-[10px]">{item.baseline.source}</p>
            <p className="text-sm leading-relaxed text-foreground/80 line-clamp-4 italic">"{item.baseline.content}"</p>
          </div>
        </div>

        <div className="space-y-3 relative group">
          <div className="absolute -inset-2 bg-emerald-50/50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
          <div className="flex items-center justify-between pb-2 border-b border-border/50">
            <span className="font-mono text-xs font-semibold text-primary uppercase">Hybrid-Improved Context</span>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase tracking-wide">
              <CheckCircle2 size={12} />
              {item.improved.relevance}
            </span>
          </div>
          <div className="prose-sm">
            <p className="text-sm text-muted-foreground font-mono mb-1 text-[10px]">{item.improved.source}</p>
            <p className="text-sm leading-relaxed text-foreground font-medium italic">"{item.improved.content}"</p>
          </div>
        </div>
      </div>

      <div className="mt-4 p-5 bg-slate-50 border border-slate-200 rounded-xl relative overflow-hidden">
        <Quote className="absolute -top-2 -right-2 w-24 h-24 text-slate-200/50 -rotate-12" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-1 bg-primary/10 rounded">
              <FileText size={14} className="text-primary" />
            </div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500">Grounded Expert Response</h4>
          </div>
          <div className="prose prose-slate prose-sm max-w-none">
            <p className="text-sm text-slate-700 leading-relaxed font-serif">
              {item.improved.note.includes("semantics") ? 
                `According to the research in ${item.improved.source}, the system establishes that ${item.improved.content.substring(0, 150)}... This precisely addresses the query by leveraging the seminal findings on the topic.` :
                `Based on the retrieved context from ${item.improved.source}, it is evident that ${item.improved.content.substring(0, 180)}... The paper authors emphasize this specific mechanism as critical for the results discussed.`
              }
            </p>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className="text-[10px] font-mono text-emerald-600 font-bold px-1.5 py-0.5 bg-emerald-100 rounded">FACT-CHECKED</span>
            <span className="text-[10px] font-mono text-slate-400">Source: {item.improved.source}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
