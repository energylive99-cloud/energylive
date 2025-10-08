import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Zap, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const services = [
  { name: "PV Genset Controller", href: "/services#pv-genset" },
  { name: "Battery Management System", href: "/services#bms" },
  { name: "Cloud-Based O&M System", href: "/services#cloud-om" },
  { name: "All-in-One Li-ion Solution", href: "/services#all-in-one" },
  { name: "Thermal Imaging", href: "/services#thermal" },
  { name: "Solar Monitoring System", href: "/services#monitoring" },
];

export default function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === "/" && location === "/") return true;
    if (path !== "/" && location.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md" data-testid="navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3" data-testid="link-home">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-display font-bold text-primary">Energy Live</h1>
              <p className="text-xs text-muted-foreground">Engineering Beyond Limits</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link 
              href="/"
              className={`font-medium transition-colors ${
                isActive("/") ? "text-primary" : "text-foreground hover:text-primary"
              }`}
              data-testid="nav-home"
            >
              Home
            </Link>
            
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center text-foreground hover:text-primary transition-colors font-medium" data-testid="nav-services">
                Services
                <ChevronDown className="w-4 h-4 ml-1" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-64">
                {services.map((service) => (
                  <DropdownMenuItem key={service.name} asChild>
                    <a href={service.href} className="block w-full" data-testid={`service-${service.name.toLowerCase().replace(/\s+/g, "-")}`}>
                      {service.name}
                    </a>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link 
              href="/products"
              className={`font-medium transition-colors ${
                isActive("/products") ? "text-primary" : "text-foreground hover:text-primary"
              }`}
              data-testid="nav-products"
            >
              Products
            </Link>
            <Link 
              href="/clients"
              className={`font-medium transition-colors ${
                isActive("/clients") ? "text-primary" : "text-foreground hover:text-primary"
              }`}
              data-testid="nav-clients"
            >
              Clients
            </Link>
            <Link 
              href="/about"
              className={`font-medium transition-colors ${
                isActive("/about") ? "text-primary" : "text-foreground hover:text-primary"
              }`}
              data-testid="nav-about"
            >
              About
            </Link>
            <Link 
              href="/contact"
              className={`font-medium transition-colors ${
                isActive("/contact") ? "text-primary" : "text-foreground hover:text-primary"
              }`}
              data-testid="nav-contact"
            >
              Contact
            </Link>
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg" data-testid="button-get-quote">
              <a href="https://wa.me/923124752852" target="_blank" rel="noopener noreferrer">
                Get a Quote
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" data-testid="button-mobile-menu">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="flex flex-col space-y-6 mt-6">
                <Link href="/" onClick={() => setIsOpen(false)} className="text-lg font-medium" data-testid="mobile-nav-home">
                  Home
                </Link>
                <div className="space-y-2">
                  <p className="text-lg font-medium">Services</p>
                  <div className="pl-4 space-y-2">
                    {services.map((service) => (
                      <a
                        key={service.name}
                        href={service.href}
                        onClick={() => setIsOpen(false)}
                        className="block text-muted-foreground hover:text-primary"
                        data-testid={`mobile-service-${service.name.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        {service.name}
                      </a>
                    ))}
                  </div>
                </div>
                <Link href="/products" onClick={() => setIsOpen(false)} className="text-lg font-medium" data-testid="mobile-nav-products">
                  Products
                </Link>
                <Link href="/clients" onClick={() => setIsOpen(false)} className="text-lg font-medium" data-testid="mobile-nav-clients">
                  Clients
                </Link>
                <Link href="/about" onClick={() => setIsOpen(false)} className="text-lg font-medium" data-testid="mobile-nav-about">
                  About
                </Link>
                <Link href="/contact" onClick={() => setIsOpen(false)} className="text-lg font-medium" data-testid="mobile-nav-contact">
                  Contact
                </Link>
                <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground mt-4" data-testid="mobile-button-get-quote">
                  <a href="https://wa.me/923124752852" target="_blank" rel="noopener noreferrer">
                    Get a Quote
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
