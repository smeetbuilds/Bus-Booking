import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { useTheme } from "@/components/theme-provider";
import { useAuth } from "@/lib/auth-context";
import { useLanguage } from "@/lib/language-context";
import NotificationCenter from "@/components/notification-center";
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
  ArrowLeft,
  Star,
  Gift,
  Globe,
  LogOut,
} from "lucide-react";

export default function Navbar({ showBack }: { showBack?: boolean }) {
  const [location, setLocation] = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { isLoggedIn, user, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/track", label: t("nav.trackPnr"), icon: Search },
    { href: "/help", label: t("nav.help"), icon: HelpCircle },
  ];

  return (
    <nav className="bg-white dark:bg-card border-b sticky top-0 z-50" data-testid="main-navbar" role="navigation" aria-label="Main navigation">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:rounded-md" data-testid="skip-to-content">
        Skip to content
      </a>
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between gap-4 h-14">
        <div className="flex items-center gap-2">
          {showBack && (
            <Button variant="ghost" size="icon" onClick={() => window.history.back()} data-testid="button-back" aria-label="Go back">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          )}
          <Link href="/" className="flex items-center gap-2" data-testid="link-home-logo" aria-label="Go to homepage">
            <Bus className="w-6 h-6 text-primary" />
            <span className="font-sans font-bold text-lg">BusBooking</span>
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <Button variant="ghost" size="sm" data-testid={`link-nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}>
                <link.icon className="h-4 w-4" />
                {link.label}
              </Button>
            </Link>
          ))}
          <Link href="/admin">
            <Button variant="ghost" size="sm" data-testid="link-admin-panel">
              <Settings className="h-4 w-4" />
              {t("nav.admin")}
            </Button>
          </Link>

          <Button variant="ghost" size="icon" onClick={() => setLanguage(language === "en" ? "hi" : "en")} data-testid="button-language-toggle" aria-label="Toggle language">
            <Globe className="h-4 w-4" />
          </Button>

          <NotificationCenter />

          <Button variant="ghost" size="icon" onClick={toggleTheme} data-testid="button-theme-toggle" aria-label="Toggle dark mode">
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>

          {isLoggedIn ? (
            <Link href="/login">
              <Button variant="ghost" size="sm" data-testid="link-nav-profile">
                <User className="h-4 w-4" />
                {user?.name?.split(" ")[0] || "Profile"}
              </Button>
            </Link>
          ) : (
            <Link href="/login">
              <Button variant="ghost" size="sm" data-testid="link-nav-login">
                <User className="h-4 w-4" />
                {t("nav.login")}
              </Button>
            </Link>
          )}
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <Button variant="ghost" size="icon" onClick={() => setLanguage(language === "en" ? "hi" : "en")} data-testid="button-language-toggle-mobile" aria-label="Toggle language">
            <Globe className="h-4 w-4" />
          </Button>
          <NotificationCenter />
          <Button variant="ghost" size="icon" onClick={toggleTheme} data-testid="button-theme-toggle-mobile" aria-label="Toggle dark mode">
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" data-testid="button-mobile-menu" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetTitle className="flex items-center gap-2">
                <Bus className="w-5 h-5 text-primary" />
                BusBooking
              </SheetTitle>
              <div className="mt-6 space-y-1">
                {[
                  { href: "/", label: t("nav.home"), icon: Bus },
                  { href: "/track", label: t("nav.trackPnr"), icon: Search },
                  { href: "/help", label: t("nav.help"), icon: HelpCircle },
                  { href: "/about", label: t("nav.about"), icon: Info },
                  { href: "/contact", label: t("nav.contact"), icon: Phone },
                  { href: "/loyalty", label: t("loyalty.title"), icon: Star },
                  { href: "/referral", label: t("referral.title"), icon: Gift },
                  { href: "/login", label: isLoggedIn ? (user?.name || "Profile") : t("nav.login"), icon: User },
                  { href: "/admin", label: t("nav.admin"), icon: Settings },
                ].map((link) => (
                  <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start" data-testid={`mobile-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}>
                      <link.icon className="h-4 w-4" />
                      {link.label}
                    </Button>
                  </Link>
                ))}
                {isLoggedIn && (
                  <Button variant="ghost" className="w-full justify-start text-red-500" onClick={() => { logout(); setMobileOpen(false); }} data-testid="mobile-link-logout">
                    <LogOut className="h-4 w-4" />
                    Logout
                  </Button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
