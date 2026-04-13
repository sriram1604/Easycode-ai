import React from 'react';
import { ThemeToggle } from '@/components/theme-toggle';
import { Show, SignIn, SignUp, UserButton } from '@clerk/nextjs';
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from '@/components/ui/dialog';
import { 
  FolderClosed, 
  Search, 
  GitBranch, 
  Play, 
  LayoutGrid, 
  Settings, 
  Files, 
  Code2
} from 'lucide-react';

export default function WorkspacePage() {
  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-background text-foreground transition-colors duration-300 font-sans">
      
      {/* Titlebar / Navbar */}
      <header className="flex h-10 shrink-0 items-center justify-between border-b border-border px-3 bg-background">
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-red-400"></div>
            <div className="h-3 w-3 rounded-full bg-yellow-400"></div>
            <div className="h-3 w-3 rounded-full bg-green-400"></div>
          </div>
          <nav className="hidden sm:flex gap-4 text-muted-foreground ml-2">
            <button className="hover:text-foreground transition-colors cursor-pointer">File</button>
            <button className="hover:text-foreground transition-colors cursor-pointer">Edit</button>
            <button className="hover:text-foreground transition-colors cursor-pointer">Selection</button>
            <button className="hover:text-foreground transition-colors cursor-pointer">View</button>
            <button className="hover:text-foreground transition-colors cursor-pointer">Go</button>
            <button className="hover:text-foreground transition-colors cursor-pointer">Run</button>
            <button className="hover:text-foreground transition-colors cursor-pointer">Terminal</button>
            <button className="hover:text-foreground transition-colors cursor-pointer">Help</button>
          </nav>
        </div>
        <div className="text-xs text-muted-foreground font-medium hidden md:block">
          easycode - Workspace Layout Preview
        </div>
        <div className="flex items-center gap-3 pr-2">
          <Show when="signed-out">
            <Dialog>
              <DialogTrigger asChild>
                <button className="text-[11px] font-bold px-3 py-1.5 rounded-sm hover:bg-accent hover:text-accent-foreground border border-border transition-colors cursor-pointer shadow-sm">
                  Sign In
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-[400px] border-none bg-transparent shadow-none p-0 flex justify-center">
                <DialogTitle className="sr-only">Sign In</DialogTitle>
                <SignIn routing="hash" />
              </DialogContent>
            </Dialog>

            <Dialog>
              <DialogTrigger asChild>
                <button className="text-[11px] font-bold px-3 py-1.5 rounded-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-colors cursor-pointer shadow-sm">
                  Sign Up
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-[400px] border-none bg-transparent shadow-none p-0 flex justify-center">
                <DialogTitle className="sr-only">Sign Up</DialogTitle>
                <SignUp routing="hash" />
              </DialogContent>
            </Dialog>
          </Show>
          <Show when="signed-in">
            <div className="flex items-center justify-center">
              <UserButton appearance={{ elements: { userButtonAvatarBox: "w-6 h-6 rounded-sm" } }} />
            </div>
          </Show>
          <div className="h-4 w-[1px] bg-border mx-1"></div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Layout Workspace */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Activity Bar (Icon sidebar) */}
        <div className="w-12 shrink-0 flex flex-col items-center justify-between py-4 border-r border-border bg-background">
          <div className="flex flex-col gap-6 w-full items-center text-muted-foreground">
            <button className="p-2 text-foreground border-l-2 border-accent transition-colors"><Files className="h-6 w-6 stroke-[1.5]" /></button>
            <button className="p-2 hover:text-foreground transition-colors cursor-pointer"><Search className="h-6 w-6 stroke-[1.5]" /></button>
            <button className="p-2 hover:text-foreground transition-colors cursor-pointer"><GitBranch className="h-6 w-6 stroke-[1.5]" /></button>
            <button className="p-2 hover:text-foreground transition-colors cursor-pointer"><Play className="h-6 w-6 stroke-[1.5]" /></button>
            <button className="p-2 hover:text-foreground transition-colors cursor-pointer"><LayoutGrid className="h-6 w-6 stroke-[1.5]" /></button>
          </div>
          <div className="flex flex-col gap-6 w-full items-center text-muted-foreground">
            <button className="p-2 hover:text-foreground transition-colors cursor-pointer"><Settings className="h-6 w-6 stroke-[1.5]" /></button>
          </div>
        </div>

        {/* Primary Sidebar (Explorer) */}
        <aside className="w-64 flex-shrink-0 flex flex-col border-r border-border bg-sidebar text-sidebar-foreground transition-colors duration-300">
          <div className="flex h-9 items-center px-4 font-bold text-[11px] uppercase tracking-wider text-muted-foreground">
            Explorer
          </div>
          <div className="flex flex-col py-2">
            <div className="px-2">
              <button className="flex w-full items-center gap-1.5 px-2 py-1 text-sm font-bold text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rounded-sm transition-colors cursor-pointer">
                <FolderClosed className="h-4 w-4" />
                <span>EASYCODE</span>
              </button>
              <div className="ml-4 mt-1 flex flex-col pl-2 border-l border-border/50 font-sans text-sm leading-6">
                <button className="flex items-center gap-2 px-2 py-1 bg-accent/10 text-accent rounded-sm font-semibold transition-colors cursor-pointer w-full">
                  <Code2 className="h-4 w-4 text-accent" />
                  page.tsx
                </button>
                <button className="flex items-center gap-2 px-2 py-1 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rounded-sm font-medium transition-colors cursor-pointer w-full">
                  <Code2 className="h-4 w-4" />
                  layout.tsx
                </button>
                <button className="flex items-center gap-2 px-2 py-1 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rounded-sm font-medium transition-colors cursor-pointer w-full">
                  <Code2 className="h-4 w-4" />
                  globals.css
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Editor Area */}
        <main className="flex-1 flex flex-col bg-editor text-editor-foreground transition-colors duration-300 overflow-hidden relative">
          
          {/* Tabs */}
          <div className="flex h-10 border-b border-border bg-background transition-colors duration-300 overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-2 px-4 border-r border-border bg-editor text-accent font-semibold border-t-2 border-t-accent transition-colors pt-[2px] cursor-pointer">
              <Code2 className="h-4 w-4" />
              <span className="text-sm">page.tsx</span>
            </div>
            <div className="flex items-center gap-2 px-4 border-r border-border text-muted-foreground hover:bg-sidebar-accent transition-colors pt-[2px] cursor-pointer font-medium">
              <Code2 className="h-4 w-4" />
              <span className="text-sm">globals.css</span>
            </div>
          </div>

          {/* Breadcrumbs */}
          <div className="flex items-center h-8 px-4 border-b border-border text-[13px] text-muted-foreground gap-1 bg-editor transition-colors duration-300 font-medium">
            <span className="hover:text-foreground cursor-pointer transition-colors">easycode</span>
            <span>/</span>
            <span className="hover:text-foreground cursor-pointer transition-colors">app</span>
            <span>/</span>
            <span className="text-foreground font-semibold">page.tsx</span>
          </div>

          {/* Code Content Area (Scrollable with Line Numbers) */}
          <div className="flex-1 flex bg-editor transition-colors duration-300 overflow-auto">
            {/* Line Numbers */}
            <div className="flex flex-col text-right text-muted-foreground/60 select-none pr-4 bg-editor font-mono text-[14px] leading-[1.6] py-6 pl-4 border-r border-border/50 transition-colors duration-300">
              {Array.from({ length: 14 }).map((_, i) => (
                <span key={i}>{i + 1}</span>
              ))}
            </div>

            {/* Syntax Code Block */}
            <div className="flex-1 p-6 font-mono text-[14px] leading-[1.6] whitespace-pre text-syntax-punctuation overflow-auto">
<span className="text-syntax-keyword">import</span> {'{'} <span className="text-syntax-component">ThemeToggle</span> {'}'} <span className="text-syntax-keyword">from</span> <span className="text-syntax-string">'@/components/theme-toggle'</span>;
<span className="text-syntax-keyword">import</span> <span className="text-syntax-component">React</span> <span className="text-syntax-keyword">from</span> <span className="text-syntax-string">'react'</span>;

<span className="text-syntax-keyword">export default function</span> <span className="text-syntax-function">WorkspacePage</span>() {'{'}
  <span className="text-syntax-keyword">return</span> (
    &lt;<span className="text-syntax-component">div</span> className=<span className="text-syntax-string">"flex flex-col h-screen"</span>&gt;
      <span className="text-syntax-comment">{"// The dynamic syntax highlights adapt perfectly to light/dark"}</span>
      <span className="text-syntax-comment">{"// Line numbers and font-mono provide that editor feel!"}</span>
      &lt;<span className="text-syntax-component">ThemeToggle</span> /&gt;
    &lt;/<span className="text-syntax-component">div</span>&gt;
  );
{'}'}
            </div>
          </div>

          {/* Bottom Panel (Terminal mockup) */}
          <div className="h-56 shrink-0 border-t border-border flex flex-col bg-background transition-colors duration-300 overflow-hidden">
            <div className="flex h-9 border-b border-border px-4 items-center gap-4 text-[11px] uppercase tracking-widest text-muted-foreground font-bold shrink-0">
              <button className="hover:text-foreground transition-colors cursor-pointer">Problems</button>
              <button className="hover:text-foreground transition-colors cursor-pointer">Output</button>
              <button className="hover:text-foreground transition-colors cursor-pointer">Debug Console</button>
              <button className="text-foreground border-b border-foreground h-full relative top-[1px] cursor-pointer">Terminal</button>
            </div>
            <div className="p-4 font-mono text-sm flex-1 overflow-auto bg-editor break-words selection:bg-accent/30 leading-snug text-syntax-punctuation">
              <div className="mb-1"><span className="text-term-green font-bold">easycode@antigravity</span><span className="text-syntax-punctuation">:</span><span className="text-term-blue font-bold">~/desktop/easycode</span><span className="text-syntax-punctuation">$</span> npm run dev</div>
              <div className="text-muted-foreground">&gt; easycode@0.1.0 dev</div>
              <div className="text-muted-foreground">&gt; next dev</div>
              <br/>
              <div className="text-term-green font-semibold">ready - started server on [::]:3000, url: http://localhost:3000</div>
              <div className="text-foreground mt-1">event - compiled client and server successfully in 1250 ms (154 modules)</div>
              <div className="text-foreground mt-1 animate-pulse font-bold">_</div>
            </div>
          </div>
        </main>
      </div>

      {/* Status Bar */}
      <footer className="flex h-6 shrink-0 items-center justify-between bg-primary text-primary-foreground px-3 text-[11px] font-semibold transition-colors duration-300">
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-1 hover:bg-white/20 px-1 rounded transition-colors cursor-pointer"><GitBranch className="h-3 w-3" /> main</button>
          <button className="flex items-center gap-1 hover:bg-white/20 px-1 rounded transition-colors cursor-pointer">0 Errors 0 Warnings</button>
        </div>
        <div className="flex items-center gap-3">
          <button className="hover:bg-white/20 px-1 rounded transition-colors cursor-pointer hidden sm:block">Ln 14, Col 2</button>
          <button className="hover:bg-white/20 px-1 rounded transition-colors cursor-pointer hidden sm:block">Spaces: 2</button>
          <button className="hover:bg-white/20 px-1 rounded transition-colors cursor-pointer hidden sm:block">UTF-8</button>
          <button className="hover:bg-white/20 px-1 rounded transition-colors cursor-pointer">TypeScript React</button>
          <button className="hover:bg-white/20 px-1 rounded transition-colors cursor-pointer">Prettier</button>
        </div>
      </footer>
    </div>
  );
}