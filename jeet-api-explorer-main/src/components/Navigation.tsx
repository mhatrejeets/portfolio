import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { 
  Home, 
  User, 
  FolderOpen, 
  HelpCircle, 
  Monitor, 
  FileText, 
  MessageSquare, 
  Download,
  Menu,
  X,
  Mail,
  Linkedin,
  Github
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const navigationItems = [
  { path: "/", icon: Home, label: "Home", method: "GET" },
  { path: "/about", icon: User, label: "About", method: "GET" },
  { path: "/projects", icon: FolderOpen, label: "Projects", method: "GET" },
  { path: "/experience", icon: MessageSquare, label: "Experience", method: "GET" },
  { path: "/resume", icon: Download, label: "Resume JSON", method: "GET" },
  { path: "/resume.pdf", icon: Download, label: "Resume PDF", method: "GET" },
  { path: "/mycontact", icon: MessageSquare, label: "My Contact", method: "GET" },
  { path: "/contact", icon: MessageSquare, label: "Contact", method: "POST" },
  { path: "/demo", icon: Monitor, label: "Demo", method: "GET" },
  { path: "/docs", icon: FileText, label: "Documentation", method: "GET" },
  { path: "/help", icon: HelpCircle, label: "Help & Routes", method: "GET" },
];


interface NavigationProps {
  onSelect?: (url: string, method: "GET" | "POST") => void;
}

export default function Navigation({ onSelect }: NavigationProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="sm"
        className="md:hidden fixed top-4 left-4 z-50 bg-panel-bg border border-border"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        {isCollapsed ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
      </Button>

      {/* Navigation sidebar */}
      <nav className={cn(
        "fixed left-0 top-0 h-full bg-panel-bg border-r border-border z-40 transition-transform duration-200",
        "w-64 md:translate-x-0",
        isCollapsed ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        {/* Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <img
              src="/favicon.ico"
              alt="Jeet's API Logo"
              className="w-8 h-8 rounded"
            />
            <div>
              <h1 className="font-heading text-lg text-foreground">Jeet's API</h1>
              <p className="text-xs text-muted-foreground">Portfolio as a Service</p>
            </div>
          </div>
        </div>

        {/* Navigation items */}
        <div className="p-2 space-y-1">
          {navigationItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded text-sm transition-colors",
                  isActive 
                    ? "bg-muted text-foreground" 
                    : "text-muted-foreground hover:text-foreground hover:bg-hover-bg"
                )}
                onClick={() => {
                  setIsCollapsed(false);
                  if (onSelect) {
                    onSelect(`https://portfolio.jeetmhatre.dev${item.path}`, item.method as "GET" | "POST");
                  }
                }}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="flex-1 truncate">{item.label}</span>
                <Badge 
                  variant="outline" 
                  className={cn(
                    "text-xs font-mono shrink-0",
                    item.method === "GET" 
                      ? "text-get-primary border-get-primary/30" 
                      : "text-post-primary border-post-primary/30"
                  )}
                >
                  {item.method}
                </Badge>
              </NavLink>
            );
          })}
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border">
          <div className="flex justify-center gap-5 mb-3">
            <a href="mailto:mhatrejeets@gmail.com" target="_blank" rel="noopener noreferrer" aria-label="Email">
              <Mail className="w-7 h-7 text-muted-foreground hover:text-blue-600 transition-colors" />
            </a>
            <a href="https://linkedin.com/in/jeetsmhatre" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin className="w-7 h-7 text-muted-foreground hover:text-blue-600 transition-colors" />
            </a>
            <a href="https://github.com/mhatrejeets" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github className="w-7 h-7 text-muted-foreground hover:text-blue-600 transition-colors" />
            </a>
          </div>
          <div className="text-xs text-muted-foreground text-center space-y-1">
            <p>Built by Jeet Mhatre</p>
            <p className="font-mono">API based Portfolio</p>
          </div>
        </div>
      </nav>

      {/* Overlay for mobile */}
      {isCollapsed && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsCollapsed(false)}
        />
      )}
    </>
  );
}