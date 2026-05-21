import { useState } from "react";
import Typewriter from "typewriter-effect";
import {
  Plus,
  Mic,
  AudioLines,
  PanelLeft,
  PenSquare,
  Search,
  FolderPlus,
  MoreHorizontal,
  Sparkles,
  Image as ImageIcon,
  Pencil,
  Globe,
  ChevronDown,
  Store,
  ArrowUp,
  Bot,
} from "lucide-react";

const recents = [
  { label: "Branch · Iphone 17", dot: true },
  { label: "New chat" },
  { label: "False iPhone Restart Methods" },
  { label: "IFT 208 Networking Answers" },
];

export default function App() {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    const url = `https://chatgpt.com/?q=${encodeURIComponent(query)}`;
    window.open(url, "_blank");
  };
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [input, setInput] = useState("");

  return (
    <div className="flex h-screen w-full bg-background text-foreground">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-[260px]" : "w-[68px]"
        } shrink-0 border-r border-sidebar-border bg-sidebar transition-all duration-200 flex flex-col`}
      >
        <div className="flex items-center justify-between px-3 py-3">
          <button className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-sidebar-accent">
            <Bot className="h-5 w-5" />
          </button>
          {sidebarOpen && (
            <button
              onClick={() => setSidebarOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-sidebar-accent"
              aria-label="Collapse sidebar"
            >
              <PanelLeft className="h-5 w-5" />
            </button>
          )}
        </div>

        {!sidebarOpen ? (
          <div className="flex flex-col items-center gap-1 px-2">
            <button
              onClick={() => setSidebarOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-md hover:bg-sidebar-accent"
            >
              <PenSquare className="h-5 w-5" />
            </button>
            <button className="flex h-10 w-10 items-center justify-center rounded-md hover:bg-sidebar-accent">
              <Search className="h-5 w-5" />
            </button>
            <button className="flex h-10 w-10 items-center justify-center rounded-md hover:bg-sidebar-accent">
              <Bot className="h-5 w-5" />
            </button>
          </div>
        ) : (
          <>
            <nav className="px-2 space-y-1">
              <SidebarItem icon={<PenSquare className="h-4 w-4" />} label="New chat" active />
              <SidebarItem icon={<Search className="h-4 w-4" />} label="Search chats" />
              <SidebarItem icon={<FolderPlus className="h-4 w-4" />} label="Projects" />
              <SidebarItem icon={<Bot className="h-4 w-4" />} label="Codex" />
              <SidebarItem icon={<MoreHorizontal className="h-4 w-4" />} label="More" />
            </nav>

            <div className="mt-5 flex-1 overflow-y-auto px-2">
              <div className="px-3 py-2 text-xs font-medium text-muted-foreground">Recents</div>
              <div className="space-y-0.5">
                {recents.map((r) => (
                  <button
                    key={r.label}
                    className="group flex w-full items-center justify-between rounded-md px-3 py-2 text-sm text-sidebar-foreground hover:bg-sidebar-accent"
                  >
                    <span className="truncate">{r.label}</span>
                    {r.dot && <span className="ml-2 h-2 w-2 rounded-full bg-[oklch(0.65_0.18_240)]" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-sidebar-border px-3 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-pink-400 to-pink-500 text-xs font-semibold text-white">
                  TY
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="text-sm">Ty</span>
                  <span className="text-xs text-muted-foreground">Free</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button className="rounded-full border border-sidebar-border px-3 py-1 text-xs hover:bg-sidebar-accent">
                  Upgrade
                </button>
                <button className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-sidebar-accent">
                  <Store className="h-4 w-4" />
                </button>
              </div>
            </div>
          </>
        )}
      </aside>

      {/* Main */}
      <main className="flex flex-1 flex-col">
        <header className="flex items-center justify-between px-4 py-3">
          <button className="flex items-center gap-1 rounded-md px-3 py-1.5 text-base font-medium hover:bg-accent">
            ChatGPT
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </button>

          <button className="flex items-center gap-2 rounded-full bg-[oklch(0.42_0.16_280)] px-4 py-2 text-sm font-medium text-white hover:opacity-90">
            <Sparkles className="h-4 w-4" />
            Upgrade
          </button>

          <button className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-accent">
            <div className="h-5 w-5 rounded-sm border-2 border-dashed border-muted-foreground" />
          </button>
        </header>

        <div className="flex flex-1 flex-col items-center justify-center px-4">
          <h1 className="mb-10 text-3xl font-normal">
            <Typewriter
              options={{
              strings: ["Where should we begin?"],
              autoStart: true,
              loop: false,
              deleteSpeed: Infinity,
              cursor: "",
          }}/></h1>

          <div className="w-full max-w-3xl">
            <div className="flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-3">
              <button className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full hover:bg-accent">
                <Plus className="h-5 w-5" />
              </button>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask anything"
                className="flex-1 bg-transparent text-base placeholder:text-muted-foreground focus:outline-none"
              />
              <button className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full hover:bg-accent">
                <Mic className="h-5 w-5" />
              </button>
              <button className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
                {query.trim() ? (
                  <ArrowUp onClick={handleSearch} className="h-5 w-5" />
                  ) : (
                  <AudioLines className="h-5 w-5" />
                )}
              </button>
            </div>

            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <QuickAction icon={<ImageIcon className="h-4 w-4" />} label="Create an image" />
              <QuickAction icon={<Pencil className="h-4 w-4" />} label="Write or edit" />
              <QuickAction icon={<Globe className="h-4 w-4" />} label="Look something up" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function SidebarItem({
  icon,
  label,
  active,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}) {
  return (
    <button
      className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm ${
        active ? "bg-sidebar-accent" : "hover:bg-sidebar-accent"
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

function QuickAction({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button className="flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-2 text-sm hover:bg-accent">
      {icon}
      {label}
    </button>
  );
}
