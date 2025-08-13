import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { isAuthenticated, isLoading } = useAuth();

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Jobs", href: "/jobs" },
    { name: "Solutions", href: "/solutions" },
    { name: "Products", href: "/products" },
    { name: "Pricing", href: "/pricing" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-200" data-testid="navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link href="/">
                <a className="text-2xl font-bold text-primary" data-testid="logo">
                  MOAQA
                </a>
              </Link>
            </div>
            <div className="hidden md:block ml-10">
              <div className="flex items-baseline space-x-8">
                {navigation.map((item) => (
                  <Link key={item.name} href={item.href}>
                    <a
                      className={cn(
                        "px-3 py-2 text-sm font-medium transition-colors duration-300",
                        location === item.href
                          ? "text-gray-900 font-semibold"
                          : "text-gray-500 hover:text-primary"
                      )}
                      data-testid={`nav-${item.name.toLowerCase()}`}
                    >
                      {item.name}
                    </a>
                  </Link>
                ))}
                {isAuthenticated && (
                  <Link href="/resume-builder">
                    <a
                      className={cn(
                        "px-3 py-2 text-sm font-medium transition-colors duration-300",
                        location === "/resume-builder"
                          ? "text-gray-900 font-semibold"
                          : "text-gray-500 hover:text-primary"
                      )}
                      data-testid="nav-resume-builder"
                    >
                      Resume Builder
                    </a>
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="flex items-center space-x-4">
              {!isLoading && !isAuthenticated ? (
                <>
                  <Button
                    variant="ghost"
                    onClick={handleLogin}
                    data-testid="login-button"
                  >
                    Login
                  </Button>
                  <Button
                    onClick={handleLogin}
                    className="bg-primary hover:bg-primary/90 text-white"
                    data-testid="register-button"
                  >
                    Register
                  </Button>
                </>
              ) : isAuthenticated ? (
                <Button
                  variant="outline"
                  onClick={handleLogout}
                  data-testid="logout-button"
                >
                  Logout
                </Button>
              ) : null}
            </div>
          </div>

          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="mobile-menu-button"
            >
              <i className="fas fa-bars text-xl" />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200" data-testid="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navigation.map((item) => (
              <Link key={item.name} href={item.href}>
                <a
                  className={cn(
                    "block px-3 py-2 text-base font-medium transition-colors duration-300",
                    location === item.href
                      ? "text-gray-900 font-semibold"
                      : "text-gray-500 hover:text-primary"
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              </Link>
            ))}
            {isAuthenticated && (
              <Link href="/resume-builder">
                <a
                  className={cn(
                    "block px-3 py-2 text-base font-medium transition-colors duration-300",
                    location === "/resume-builder"
                      ? "text-gray-900 font-semibold"
                      : "text-gray-500 hover:text-primary"
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Resume Builder
                </a>
              </Link>
            )}
            <div className="border-t border-gray-200 pt-4 pb-3">
              {!isLoading && !isAuthenticated ? (
                <>
                  <Button
                    variant="ghost"
                    onClick={handleLogin}
                    className="block px-3 py-2 text-base font-medium w-full text-left"
                  >
                    Login
                  </Button>
                  <Button
                    onClick={handleLogin}
                    className="bg-primary hover:bg-primary/90 text-white mx-3 my-2 w-auto"
                  >
                    Register
                  </Button>
                </>
              ) : isAuthenticated ? (
                <Button
                  variant="outline"
                  onClick={handleLogout}
                  className="mx-3 my-2"
                >
                  Logout
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
