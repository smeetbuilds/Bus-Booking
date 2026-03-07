import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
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
  Home,
  MapPin,
  ChevronRight,
  X,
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

  const drawerLinks = [
    { href: "/", label: t("nav.home"), icon: Home, description: "Book bus tickets" },
    { href: "/track", label: t("nav.trackPnr"), icon: Search, description: "Track your booking" },
    { href: "/help", label: t("nav.help"), icon: HelpCircle, description: "FAQs & support" },
    { href: "/about", label: t("nav.about"), icon: Info, description: "About BusBooking" },
    { href: "/contact", label: t("nav.contact"), icon: Phone, description: "Get in touch" },
    { href: "/loyalty", label: t("loyalty.title"), icon: Star, description: "Earn & redeem points" },
    { href: "/referral", label: t("referral.title"), icon: Gift, description: "Refer & earn rewards" },
    { href: "/admin", label: t("nav.admin"), icon: Settings, description: "Admin panel" },
  ];

  // Bottom navigation items for mobile
  const bottomNavItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/search", label: "Search", icon: Search },
    { href: "/track", label: "Tickets", icon: Ticket },
    { href: "/login", label: isLoggedIn ? "Profile" : "Login", icon: User },
  ];

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href);
  };

  return (
    <>
      <nav
        className="bg-white/95 dark:bg-card/95 border-b sticky top-0 z-50 backdrop-blur-md"
        data-testid="main-navbar"
        role="navigation"
        aria-label="Main navigation"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:rounded-md"
          data-testid="skip-to-content"
        >
          Skip to content
        </a>
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between gap-4 h-14">
          {/* Left: Logo / Back */}
          <div className="flex items-center gap-2">
            {showBack && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => window.history.back()}
                data-testid="button-back"
                aria-label="Go back"
                className="shrink-0"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
            )}
            <Link href="/" className="flex items-center gap-2 group" data-testid="link-home-logo" aria-label="Go to homepage">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
                <Bus className="w-4 h-4 text-white" />
              </div>
              <span className="font-sans font-bold text-lg hidden xs:block">BusBooking</span>
            </Link>
          </div>

          {/* Center: Desktop nav */}
          <div className="hidden md:flex items-center gap-1 flex-1 justify-center">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Button
                  variant={isActive(link.href) ? "secondary" : "ghost"}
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
                variant={isActive("/admin") ? "secondary" : "ghost"}
                size="sm"
                data-testid="link-admin-panel"
              >
                <Settings className="h-4 w-4" />
                {t("nav.admin")}
              </Button>
            </Link>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-1">
            {/* Desktop only */}
            <div className="hidden md:flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setLanguage(language === "en" ? "hi" : "en")}
                data-testid="button-language-toggle"
                aria-label="Toggle language"
              >
                <Globe className="h-4 w-4" />
              </Button>
              <NotificationCenter />
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                data-testid="button-theme-toggle"
                aria-label="Toggle dark mode"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
              {isLoggedIn ? (
                <Link href="/login">
                  <Button variant="ghost" size="sm" data-testid="link-nav-profile" className="gap-2">
                    <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                      {user?.name?.[0]?.toUpperCase() || "U"}
                    </div>
                    {user?.name?.split(" ")[0] || "Profile"}
                  </Button>
                </Link>
              ) : (
                <Link href="/login">
                  <Button variant="default" size="sm" data-testid="link-nav-login" className="gap-1.5">
                    <User className="h-3.5 w-3.5" />
                    {t("nav.login")}
                  </Button>
                </Link>
              )}
            </div>

            {/* Mobile only */}
            <div className="flex items-center gap-1 md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                data-testid="button-theme-toggle-mobile"
                aria-label="Toggle dark mode"
                className="h-9 w-9"
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
              <NotificationCenter />
              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    data-testid="button-mobile-menu"
                    aria-label="Open menu"
                    className="h-9 w-9"
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] p-0 flex flex-col">
                  {/* Drawer Header */}
                  <div
                    className="px-5 pt-6 pb-4"
                    style={{ background: "linear-gradient(135deg, hsl(357 62% 55%) 0%, hsl(357 62% 40%) 100%)" }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <SheetTitle className="text-white flex items-center gap-2">
                        <Bus className="w-5 h-5" />
                        BusBooking
                      </SheetTitle>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-white hover:bg-white/20 h-8 w-8"
                        onClick={() => setMobileOpen(false)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>

                    {/* User profile section */}
                    {isLoggedIn && user ? (
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-lg">
                          {user.name[0]?.toUpperCase()}
                        </div>
                        <div>
                          <p className="text-white font-semibold text-sm">{user.name}</p>
                          <p className="text-white/70 text-xs">{user.email}</p>
                          <div className="flex items-center gap-1 mt-0.5">
                            <Star className="h-3 w-3 text-yellow-300 fill-yellow-300" />
                            <span className="text-white/90 text-xs font-medium">{user.loyaltyPoints} pts</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                          <User className="w-6 h-6 text-white/80" />
                        </div>
                        <div>
                          <p className="text-white font-semibold text-sm">Welcome!</p>
                          <Link href="/login" onClick={() => setMobileOpen(false)}>
                            <span className="text-white/80 text-xs underline underline-offset-2">Login or Sign up</span>
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Language + notifications */}
                  <div className="px-5 py-3 flex items-center gap-2 border-b">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 gap-1.5 text-xs"
                      onClick={() => setLanguage(language === "en" ? "hi" : "en")}
                      data-testid="button-language-toggle-mobile"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      {language === "en" ? "हिंदी" : "English"}
                    </Button>
                  </div>

                  {/* Nav Links */}
                  <div className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
                    {drawerLinks.map((link) => (
                      <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
                        <div
                          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-colors group ${
                            isActive(link.href)
                              ? "bg-primary/10 text-primary"
                              : "hover:bg-muted"
                          }`}
                          data-testid={`mobile-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                        >
                          <div className={`w-8 h-8 rounded-md flex items-center justify-center shrink-0 ${
                            isActive(link.href)
                              ? "bg-primary text-white"
                              : "bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary"
                          }`}>
                            <link.icon className="h-4 w-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{link.label}</p>
                            <p className="text-xs text-muted-foreground truncate">{link.description}</p>
                          </div>
                          <ChevronRight className={`h-4 w-4 shrink-0 transition-colors ${
                            isActive(link.href) ? "text-primary" : "text-muted-foreground/50"
                          }`} />
                        </div>
                      </Link>
                    ))}
                  </div>

                  {/* Footer actions */}
                  <div className="px-5 py-4 border-t space-y-2">
                    {isLoggedIn ? (
                      <Button
                        variant="outline"
                        className="w-full justify-start gap-2 text-destructive border-destructive/30 hover:bg-destructive/10"
                        onClick={() => { logout(); setMobileOpen(false); }}
                        data-testid="mobile-link-logout"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </Button>
                    ) : (
                      <Link href="/login" onClick={() => setMobileOpen(false)}>
                        <Button className="w-full gap-2">
                          <User className="h-4 w-4" />
                          Login / Sign Up
                        </Button>
                      </Link>
                    )}
                    <p className="text-xs text-muted-foreground text-center">v1.0 · BusBooking India</p>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        className="bottom-nav md:hidden"
        role="navigation"
        aria-label="Mobile bottom navigation"
        data-testid="mobile-bottom-nav"
      >
        <div className="flex items-stretch h-full">
          {bottomNavItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex-1"
              >
                <div
                  className={`relative flex flex-col items-center justify-center h-full gap-0.5 transition-colors cursor-pointer ${
                    active ? "text-primary" : "text-muted-foreground"
                  }`}
                  data-testid={`bottom-nav-${item.label.toLowerCase()}`}
                >
                  {active && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full bg-primary" />
                  )}
                  <div className={`p-1.5 rounded-lg transition-colors ${active ? "bg-primary/10" : ""}`}>
                    <item.icon className={`h-5 w-5 transition-all ${active ? "scale-110" : "scale-100"}`} />
                  </div>
                  <span className={`text-[10px] font-medium transition-all ${active ? "font-semibold" : ""}`}>
                    {item.label}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
