import { Link, useLocation } from "wouter";
import { LayoutDashboard, FileText, Database, Activity, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Executive Summary", icon: LayoutDashboard },
  { href: "/methodology", label: "Methodology", icon: Database },
  { href: "/analysis", label: "Retrieval Analysis", icon: Activity },
  { href: "/demo", label: "Live Demo", icon: FileText },
];

export function Sidebar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button 
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white border rounded-md shadow-sm"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 bg-secondary/50 border-r border-border backdrop-blur-xl transform transition-transform duration-200 lg:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="h-full flex flex-col p-6">
          <div className="mb-10 pl-2">
            <h1 className="font-serif font-semibold text-xl tracking-tight text-primary">RAG Evaluator</h1>
            <p className="text-xs text-muted-foreground mt-1 font-mono uppercase tracking-wider">Research Edition</p>
          </div>

          <nav className="flex-1 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = location === item.href;
              return (
                <Link key={item.href} href={item.href}>
                  <div className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer group",
                    isActive 
                      ? "bg-white shadow-sm text-primary ring-1 ring-black/5" 
                      : "text-muted-foreground hover:text-foreground hover:bg-black/5"
                  )}>
                    <Icon size={18} className={cn(
                      "transition-colors",
                      isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                    )} />
                    {item.label}
                  </div>
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto pt-6 border-t border-border/50">
            <div className="flex items-center gap-3 px-2">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                AI
              </div>
              <div>
                <p className="text-sm font-medium">Research Team</p>
                <p className="text-xs text-muted-foreground">Logged in</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
