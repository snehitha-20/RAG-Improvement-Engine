import { REPORT_DATA } from "@/data/reportData";
import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function ComparisonCard({ item }: { item: typeof REPORT_DATA.comparisons[0] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 rounded-xl border border-border bg-card shadow-sm hover:shadow-md transition-shadow">
      <div className="md:col-span-2 mb-2">
        <h3 className="font-mono text-xs text-primary uppercase tracking-wider mb-2">Query</h3>
        <p className="font-serif text-lg font-medium text-foreground">{item.query}</p>
      </div>

      <div className="space-y-3 relative group">
        <div className="absolute -inset-2 bg-red-50/50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
        <div className="flex items-center justify-between pb-2 border-b border-border/50">
          <span className="font-mono text-xs font-semibold text-muted-foreground uppercase">Baseline Strategy</span>
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-100 text-red-700 text-[10px] font-bold uppercase tracking-wide">
            <XCircle size={12} />
            {item.baseline.relevance}
          </span>
        </div>
        <div className="prose-sm">
          <p className="text-sm text-muted-foreground font-mono mb-1 text-[10px]">{item.baseline.source}</p>
          <p className="text-sm leading-relaxed text-foreground/80 line-clamp-4 italic">"{item.baseline.content}"</p>
        </div>
        <div className="pt-2">
          <p className="text-xs text-red-600/80 bg-red-50 p-2 rounded border border-red-100/50">
            <span className="font-semibold">Analysis:</span> {item.baseline.note}
          </p>
        </div>
      </div>

      <div className="space-y-3 relative group">
        <div className="absolute -inset-2 bg-emerald-50/50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
        <div className="flex items-center justify-between pb-2 border-b border-border/50">
          <span className="font-mono text-xs font-semibold text-primary uppercase">Improved Strategy</span>
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase tracking-wide">
            <CheckCircle2 size={12} />
            {item.improved.relevance}
          </span>
        </div>
        <div className="prose-sm">
          <p className="text-sm text-muted-foreground font-mono mb-1 text-[10px]">{item.improved.source}</p>
          <p className="text-sm leading-relaxed text-foreground font-medium italic">"{item.improved.content}"</p>
        </div>
        <div className="pt-2">
          <p className="text-xs text-emerald-700/80 bg-emerald-50 p-2 rounded border border-emerald-100/50">
            <span className="font-semibold">Analysis:</span> {item.improved.note}
          </p>
        </div>
      </div>
    </div>
  );
}
