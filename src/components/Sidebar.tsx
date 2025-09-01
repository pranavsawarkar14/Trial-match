import { 
  Home, 
  FlaskConical, 
  Search, 
  BarChart3, 
  Settings, 
  Sparkles,
  Menu,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Link, useLocation } from "wouter";
import { useState } from "react";

const sidebarItems = [
  { 
    icon: Home, 
    label: "Dashboard", 
    path: "/dashboard"
  },
  { 
    icon: FlaskConical, 
    label: "My Trials", 
    path: "/my-trials"
  },
  { 
    icon: Search, 
    label: "Search", 
    path: "/search"
  },
  { 
    icon: BarChart3, 
    label: "Analytics", 
    path: "/analytics"
  },
  { 
    icon: Settings, 
    label: "Settings", 
    path: "/settings"
  },
];

const Sidebar = () => {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-card border rounded-lg shadow-md"
      >
        {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={cn(
        "bg-card border-r shadow-card h-screen p-6 transition-transform duration-300 ease-in-out z-40",
        "lg:w-64 lg:translate-x-0 lg:static lg:block",
        "fixed w-64 top-0 left-0",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 mb-8 mt-12 lg:mt-0">
          <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-foreground">TrialMatch AI</span>
        </Link>

        {/* Navigation */}
        <nav className="space-y-2">
          {sidebarItems.map((item, index) => {
            const isActive = location === item.path;
            return (
              <Link
                key={index}
                href={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-elevated"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
};

export default Sidebar;