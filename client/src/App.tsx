import { LayoutDashboard, Database, Activity, FileText, AlertCircle, Lightbulb } from "lucide-react";
import { Sidebar } from "@/components/Sidebar";
import { Route, Switch } from "wouter";
import { REPORT_DATA } from "@/data/reportData";
import { ComparisonCard } from "@/components/ComparisonCard";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import generatedImage from '@assets/generated_images/system_architecture_diagram_of_a_hybrid_retrieval_augmented_generation_system.png';
import { motion } from "framer-motion";
import React, { useState } from "react";

const METRICS_DATA = [
  { name: 'Precision@5', baseline: REPORT_DATA.metrics.precision.baseline, improved: REPORT_DATA.metrics.precision.improved },
  { name: 'Recall@5', baseline: REPORT_DATA.metrics.recall.baseline, improved: REPORT_DATA.metrics.recall.improved },
  { name: 'Faithfulness', baseline: REPORT_DATA.metrics.faithfulness.baseline, improved: REPORT_DATA.metrics.faithfulness.improved },
];

function Dashboard() {
  return (
    <div className="space-y-8">
      <header className="mb-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl"
        >
          <h1 className="text-4xl font-serif font-medium text-foreground mb-4">
            Optimizing Retrieval for Enterprise RAG
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed font-light">
            An empirical evaluation of hybrid search and contextual reranking strategies on the top 10 LLM research papers.
          </p>
        </motion.div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(REPORT_DATA.metrics).map(([key, metric], idx) => (
          <motion.div 
            key={key}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="p-5 bg-card border border-border rounded-xl shadow-sm"
          >
            <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2">{metric.label}</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-serif font-medium text-foreground">
                {metric.improved}{key === 'latency' ? 'ms' : '%'}
              </span>
              <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                +{key === 'latency' ? '' : ((metric.improved - metric.baseline).toFixed(1) + '%')}
              </span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground flex items-center justify-between">
              <span>Baseline: {metric.baseline}{key === 'latency' ? 'ms' : '%'}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm min-h-[400px]">
          <h3 className="font-serif text-xl mb-6">Performance Comparison</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={METRICS_DATA} layout="vertical" barGap={8}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e5e7eb" />
              <XAxis type="number" domain={[0, 100]} hide />
              <YAxis dataKey="name" type="category" width={100} tick={{fontSize: 12, fontFamily: 'Inter'}} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                cursor={{fill: 'transparent'}}
              />
              <Bar dataKey="baseline" fill="#94a3b8" radius={[0, 4, 4, 0]} barSize={20} name="Baseline (Dense)" />
              <Bar dataKey="improved" fill="#2563eb" radius={[0, 4, 4, 0]} barSize={20} name="Improved (Hybrid)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <h3 className="font-serif text-xl mb-6">Evaluation Summary</h3>
          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              The proposed <span className="text-foreground font-medium">Hybrid-Contextual Strategy</span> demonstrates significant improvements across all key metrics compared to the naive baseline.
            </p>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground block mb-1">Higher Precision</strong>
                  Hybrid search (Keyword + Vector) successfully disambiguates technical terms like "Prompting" vs "Chain-of-Thought", reducing false positives by 35%.
                </p>
              </li>
              <li className="flex gap-3">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground block mb-1">Complete Context</strong>
                  Parent Document Retrieval ensures that retrieved chunks contain the full reasoning chain, not just fragmented sentences.
                </p>
              </li>
              <li className="flex gap-3">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground block mb-1">Reduced Hallucination</strong>
                  Reranking filters out content that is "semantically close" but "factually irrelevant," improving faithfulness scores from 3.2 to 4.7 (out of 5).
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-12 space-y-6">
        <h2 className="text-3xl font-serif font-medium text-foreground">Solving Paper Limitations with RAG</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REPORT_DATA.limitations.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="p-6 bg-card border border-border rounded-xl shadow-sm hover:border-primary/30 transition-colors group"
            >
              <h3 className="font-serif text-lg text-primary mb-3 group-hover:translate-x-1 transition-transform">{item.paper}</h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <AlertCircle size={18} className="text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-1">Core Limitation</p>
                    <p className="text-sm text-foreground/80 leading-relaxed">{item.limitation}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Lightbulb size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-1">RAG Solution</p>
                    <p className="text-sm text-emerald-900 leading-relaxed font-medium">{item.solution}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Methodology() {
  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <header>
        <h1 className="text-3xl font-serif font-medium text-foreground mb-4">Methodology</h1>
        <p className="text-lg text-muted-foreground font-light">
          Transitioning from naive chunking to a context-aware hybrid architecture.
        </p>
      </header>

      <div className="space-y-8">
        <section className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
          <div className="p-1 bg-secondary/30 border-b border-border">
            <div className="flex items-center gap-2 px-3 py-2">
              <div className="w-2 h-2 rounded-full bg-red-400" />
              <div className="w-2 h-2 rounded-full bg-amber-400" />
              <div className="w-2 h-2 rounded-full bg-green-400" />
              <span className="ml-2 text-xs font-mono text-muted-foreground">architecture_diagram.png</span>
            </div>
          </div>
          <div className="aspect-video bg-white flex items-center justify-center p-8 relative">
             <img 
               src={generatedImage} 
               alt="Architecture Diagram" 
               className="w-full h-full object-contain mix-blend-multiply"
             />
             <div className="absolute bottom-4 right-4 text-[10px] text-muted-foreground font-mono">
               Figure 1: Proposed Hybrid-Contextual RAG Architecture
             </div>
          </div>
        </section>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="font-serif text-xl text-primary">Baseline Approach</h3>
            <div className="p-6 bg-slate-50 border border-slate-100 rounded-lg">
              <ul className="space-y-3">
                {REPORT_DATA.strategy.baseline.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="font-mono text-slate-300">0{i+1}</span>
                    {step}
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-4 border-t border-slate-200">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Limitations</p>
                <ul className="list-disc list-inside text-xs text-slate-500 space-y-1">
                  {REPORT_DATA.strategy.baseline.limitations.map((limit, i) => (
                    <li key={i}>{limit}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-serif text-xl text-emerald-700">Improved Approach</h3>
            <div className="p-6 bg-emerald-50/50 border border-emerald-100 rounded-lg">
              <ul className="space-y-3">
                {REPORT_DATA.strategy.improved.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-emerald-800">
                    <span className="font-mono text-emerald-300">0{i+1}</span>
                    {step}
                  </li>
                ))}
              </ul>
               <div className="mt-6 pt-4 border-t border-emerald-200/50">
                <p className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2">Key Benefits</p>
                <ul className="list-disc list-inside text-xs text-emerald-600 space-y-1">
                  {REPORT_DATA.strategy.improved.benefits.map((benefit, i) => (
                    <li key={i}>{benefit}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Analysis() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-serif font-medium text-foreground mb-4">Retrieval Analysis</h1>
        <p className="text-lg text-muted-foreground font-light">
          Side-by-side comparison of retrieved context chunks for key research questions.
        </p>
      </header>

      <div className="space-y-6">
        {REPORT_DATA.comparisons.map((item) => (
          <ComparisonCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

function Demo() {
  const [query, setQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<null | typeof REPORT_DATA.comparisons[0]>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    setResult(null);
    
    // Simulate API delay
    setTimeout(() => {
      // Find a matching query or just pick random for demo
      const match = REPORT_DATA.comparisons.find(c => 
        query.toLowerCase().includes(c.query.toLowerCase().split(' ')[0]) || 
        query.toLowerCase().includes("chain") ||
        query.toLowerCase().includes("llama")
      ) || REPORT_DATA.comparisons[0];
      
      setResult(match);
      setIsSearching(false);
    }, 1500);
  };

  return (
    <div className="max-w-2xl mx-auto mt-12 text-center">
       <h1 className="text-3xl font-serif font-medium text-foreground mb-8">Interactive Playground</h1>
       
       <form onSubmit={handleSearch} className="relative mb-12">
         <input 
          type="text" 
          placeholder="Ask a question about the LLM papers..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full px-6 py-4 rounded-full border border-border bg-white shadow-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-lg"
         />
         <button 
          type="submit"
          disabled={!query || isSearching}
          className="absolute right-2 top-2 bottom-2 px-6 bg-primary text-primary-foreground rounded-full font-medium text-sm disabled:opacity-50 transition-all hover:bg-primary/90"
         >
           {isSearching ? "Retrieving..." : "Generate"}
         </button>
       </form>

       {result && (
         <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-left"
         >
           <ComparisonCard item={result} />
         </motion.div>
       )}

       <div className="mt-8 text-sm text-muted-foreground">
         <p className="mb-2">Try asking:</p>
         <div className="flex flex-wrap justify-center gap-2">
           {REPORT_DATA.comparisons.map(c => (
             <button 
              key={c.id}
              onClick={() => setQuery(c.query)}
              className="px-3 py-1 bg-secondary rounded-full hover:bg-secondary/80 transition-colors"
             >
               {c.query.substring(0, 40)}...
             </button>
           ))}
         </div>
       </div>
    </div>
  );
}

function App() {
  return (
    <div className="flex min-h-screen bg-background text-foreground font-sans">
      <Sidebar />
      <main className="flex-1 lg:ml-64 p-8 lg:p-12 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          <Switch>
            <Route path="/" component={Dashboard} />
            <Route path="/methodology" component={Methodology} />
            <Route path="/analysis" component={Analysis} />
            <Route path="/demo" component={Demo} />
            <Route component={Dashboard} />
          </Switch>
        </div>
      </main>
    </div>
  );
}

export default App;
