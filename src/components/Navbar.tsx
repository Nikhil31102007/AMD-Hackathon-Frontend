import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const links = [
  { label: "Home", path: "/", comingSoon: false },
  { label: "Laptop Recommendation", path: "/recommend", comingSoon: false },
  { label: "Smartphone Advisor", path: "#", comingSoon: true },
  { label: "GPU Selector", path: "#", comingSoon: true },
  { label: "Cloud Planner", path: "#", comingSoon: true },
  { label: "DevOps Stack Advisor", path: "#", comingSoon: true },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { toast } = useToast();

  const handleComingSoon = (e: React.MouseEvent) => {
    e.preventDefault();
    toast({
      title: "Module under development",
      description: "This module is coming soon. Stay tuned!",
    });
  };

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/60 border-b border-border/40">
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2">
            <span className="gradient-text text-xl font-bold tracking-tight">
              Tech Navigator
            </span>
          </Link>

          {/* Desktop */}
          <div className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.label}
                to={link.comingSoon ? "#" : link.path}
                onClick={link.comingSoon ? handleComingSoon : undefined}
                className={`nav-link-underline pb-1 text-sm font-medium transition-colors duration-200 ${
                  location.pathname === link.path && !link.comingSoon
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
                {link.comingSoon && (
                  <span className="ml-1.5 text-[10px] rounded-full px-1.5 py-0.5 bg-muted text-muted-foreground font-medium">
                    Soon
                  </span>
                )}
              </Link>
            ))}
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden text-foreground p-2"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={22} />
          </button>
        </div>
      </nav>

      {/* Spacer to prevent content going under navbar */}
      <div className="h-16" />

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile panel */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-72 backdrop-blur-xl bg-background/70 border-l border-border transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-6">
          <span className="gradient-text text-lg font-bold">Menu</span>
          <button
            onClick={() => setMobileOpen(false)}
            className="text-foreground"
          >
            <X size={22} />
          </button>
        </div>

        <div className="flex flex-col gap-2 px-6">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.comingSoon ? "#" : link.path}
              onClick={(e) => {
                if (link.comingSoon) {
                  handleComingSoon(e);
                } else {
                  setMobileOpen(false);
                }
              }}
              className={`py-3 px-3 rounded-md text-sm font-medium transition-colors ${
                location.pathname === link.path && !link.comingSoon
                  ? "text-foreground bg-muted"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
            >
              {link.label}
              {link.comingSoon && (
                <span className="ml-2 text-[10px] rounded-full px-1.5 py-0.5 bg-muted text-muted-foreground">
                  Soon
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navbar;