import { Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/NavLink";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Scale className="h-8 w-8 text-primary" />
            <div className="flex flex-col">
              <span className="text-xl font-bold text-foreground">ApnaChallan</span>
              <span className="text-xs text-primary">Har Challan ka Samadhan</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <NavLink to="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Home
            </NavLink>
            <NavLink to="/about" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              About
            </NavLink>
            <NavLink to="/services" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Challan Services
            </NavLink>
            <NavLink to="/debt-solution" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Debt Solution
            </NavLink>
            <NavLink to="/lawyers" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Lawyers
            </NavLink>
            <NavLink to="/resources" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Resources
            </NavLink>
            <NavLink to="/contact" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Contact
            </NavLink>
          </nav>

          <Button variant="default" className="bg-accent hover:bg-accent/90">
            Check Challan
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
