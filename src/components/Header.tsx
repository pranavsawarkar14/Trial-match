import { useState } from "react";
import { Link, useLocation } from "wouter";
import { HeartPulse, Menu, X } from "lucide-react";

// Temporary mock for testing
const useAuth = () => ({
  user: null,
  logout: () => {},
});

export default function Header() {
  const [, setLocation] = useLocation();
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleRoleChange = (role: string) => {
    if (role === "patient") {
      setLocation("/patient-dashboard");
    } else if (role === "organization") {
      setLocation("/organization-dashboard");
    }
  };

  const handleLogout = () => {
    logout();
    setLocation("/");
  };

  return (
    <header className="bg-white border-b border-border shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3" data-testid="link-home">
            <div className="bg-primary text-primary-foreground p-2 rounded-lg">
              <HeartPulse className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Trial Match</h1>
              <p className="text-xs text-muted-foreground">Virtual Patient Recruitment</p>
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="px-3 py-2 rounded-md text-sm font-medium text-foreground hover:text-primary hover:bg-accent transition-colors" data-testid="link-home-nav">
              Home
            </Link>
            <Link href="/trials" className="px-3 py-2 rounded-md text-sm font-medium text-foreground hover:text-primary hover:bg-accent transition-colors" data-testid="link-trials">
              Clinical Trials
            </Link>
            <Link href="/trials" className="px-3 py-2 rounded-md text-sm font-medium text-foreground hover:text-primary hover:bg-accent transition-colors" data-testid="link-contact">
              Contact Us
            </Link>
            <Link href="/about" className="px-3 py-2 rounded-md text-sm font-medium text-foreground hover:text-primary hover:bg-accent transition-colors" data-testid="link-about">
              About
            </Link>
          </nav>
          
          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <button 
                  onClick={handleLogout} 
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                  data-testid="button-logout"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <button 
                    className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900"
                    data-testid="button-signin"
                  >
                    Sign In
                  </button>
                </Link>
                <Link href="/register">
                  <button 
                    className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700"
                    data-testid="button-getstarted"
                  >
                    Get Started
                  </button>
                </Link>
              </>
            )}
            
            {/* Mobile menu button */}
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border py-4">
            <nav className="flex flex-col space-y-2">
              <Link href="/" className="px-3 py-2 text-foreground hover:text-primary" data-testid="link-home-mobile">
                Home
              </Link>
              <Link href="/trials" className="px-3 py-2 text-foreground hover:text-primary" data-testid="link-trials-mobile">
                Clinical Trials
              </Link>
              <Link href="/about" className="px-3 py-2 text-foreground hover:text-primary" data-testid="link-about-mobile">
                About
              </Link>
              {user && (
                <>
                  <Link href="/patient-dashboard" className="px-3 py-2 text-foreground hover:text-primary" data-testid="link-patient-dashboard-mobile">
                    Patient Dashboard
                  </Link>
                  <Link href="/organization-dashboard" className="px-3 py-2 text-foreground hover:text-primary" data-testid="link-org-dashboard-mobile">
                    Organization Dashboard
                  </Link>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
