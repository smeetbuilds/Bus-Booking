import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { useTheme } from "@/components/theme-provider";
import {
  Bus,
  Menu,
  Sun,
  Moon,
  Settings,
  Ticket,
  HelpCircle,
  User,
  Search,
  Info,
  Phone,
  X as XIcon,
  ArrowLeft,
} from "lucide-react";

const navLinks = [
  { href: "/track", label: "Track PNR", icon: Search },
  { href: "/help", label: "Help", icon: HelpCircle },
  { href: "/login", label: "Login", icon: User },
];

export default function Navbar({ showBack }: { showBack?: boolean }) {
  const [location, setLocation] = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isAdmin = location.startsWith("/admin");

  return (
    <nav
      className="bg-white dark:bg-card border-b sticky top-0 z-50"
      data-testid="main-navbar"
    >
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between gap-4 h-14">
        <div className="flex items-center gap-2">
          {showBack && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => window.history.back()}
              data-testid="button-back"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
          )}
          <Link
            href="/"
            className="flex items-center gap-2"
            data-testid="link-home-logo"
          >
            <Bus className="w-6 h-6 text-primary" />
            <span className="font-sans font-bold text-lg">BusBooking</span>
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <Button
                variant="ghost"
                size="sm"
                data-testid={`link-nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </Button>
            </Link>
          ))}
          <Link href="/admin">
            <Button
              variant="ghost"
              size="sm"
              data-testid="link-admin-panel"
            >
              <Settings className="h-4 w-4" />
              Admin
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            data-testid="button-theme-toggle"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            data-testid="button-theme-toggle-mobile"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                data-testid="button-mobile-menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetTitle className="flex items-center gap-2">
                <Bus className="w-5 h-5 text-primary" />
                BusBooking
              </SheetTitle>
              <div className="mt-6 space-y-1">
                <Link href="/" onClick={() => setMobileOpen(false)}>
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    data-testid="mobile-link-home"
                  >
                    <Bus className="h-4 w-4" />
                    Home
                  </Button>
                </Link>
                <Link href="/track" onClick={() => setMobileOpen(false)}>
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    data-testid="mobile-link-track"
                  >
                    <Search className="h-4 w-4" />
                    Track PNR
                  </Button>
                </Link>
                <Link href="/help" onClick={() => setMobileOpen(false)}>
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    data-testid="mobile-link-help"
                  >
                    <HelpCircle className="h-4 w-4" />
                    Help / FAQ
                  </Button>
                </Link>
                <Link href="/about" onClick={() => setMobileOpen(false)}>
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    data-testid="mobile-link-about"
                  >
                    <Info className="h-4 w-4" />
                    About Us
                  </Button>
                </Link>
                <Link href="/contact" onClick={() => setMobileOpen(false)}>
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    data-testid="mobile-link-contact"
                  >
                    <Phone className="h-4 w-4" />
                    Contact Us
                  </Button>
                </Link>
                <Link href="/login" onClick={() => setMobileOpen(false)}>
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    data-testid="mobile-link-login"
                  >
                    <User className="h-4 w-4" />
                    Login / Sign Up
                  </Button>
                </Link>
                <Link href="/admin" onClick={() => setMobileOpen(false)}>
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    data-testid="mobile-link-admin"
                  >
                    <Settings className="h-4 w-4" />
                    Admin Panel
                  </Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
