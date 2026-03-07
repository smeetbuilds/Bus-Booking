import { useState } from "react";
import { useLocation, Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { useBookingStore } from "@/lib/booking-store";
import { useLanguage } from "@/lib/language-context";
import { useAuth } from "@/lib/auth-context";
import {
  Bus,
  MapPin,
  Calendar,
  Shield,
  Clock,
  IndianRupee,
  ArrowRight,
  Headphones,
  Tag,
  Ticket,
  ArrowLeftRight,
  History,
  X,
  Star,
  TrendingUp,
  Zap,
  Users,
  Award,
  ChevronRight,
} from "lucide-react";
import { popularCities, popularRoutes, offers } from "@/lib/mock-data";

function getDefaultDate() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split("T")[0];
}

function getDatePriceHint(dateStr: string): { label: string; color: string } | null {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  const day = d.getDay();
  if (day === 0 || day === 5 || day === 6) return { label: "Weekend - prices may be higher", color: "text-orange-600 dark:text-orange-400" };
  return { label: "Weekday - best prices", color: "text-green-600 dark:text-green-400" };
}

export default function Home() {
  const [, setLocation] = useLocation();
  const { t } = useLanguage();
  const { recentSearches, clearRecentSearches } = useBookingStore();
  const { isLoggedIn, user } = useAuth();
  const [fromCity, setFromCity] = useState("");
  const [toCity, setToCity] = useState("");
  const [date, setDate] = useState(getDefaultDate());

  const dateHint = getDatePriceHint(date);

  function handleSearch() {
    if (!fromCity || !toCity || !date) return;
    setLocation(`/search?from=${encodeURIComponent(fromCity)}&to=${encodeURIComponent(toCity)}&date=${encodeURIComponent(date)}`);
  }

  function handleSwapCities() {
    setFromCity(toCity);
    setToCity(fromCity);
  }

  function handleRouteClick(from: string, to: string) {
    setLocation(`/search?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${encodeURIComponent(date)}`);
  }

  function handleCityChipClick(city: string) {
    if (!fromCity) {
      setFromCity(city);
    } else if (!toCity) {
      setToCity(city);
    } else {
      setFromCity(city);
    }
  }

  const stats = [
    { icon: Users, value: "10M+", label: "Happy Travelers" },
    { icon: Bus, value: "2500+", label: "Cities Covered" },
    { icon: Award, value: "4.8★", label: "App Rating" },
    { icon: Zap, value: "30s", label: "Booking Time" },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col pb-mobile-nav md:pb-0" id="main-content">
      <Navbar />

      {/* Hero Section */}
      <section
        data-testid="hero-section"
        className="relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, hsl(357 62% 48%) 0%, hsl(357 62% 30%) 60%, hsl(357 70% 25%) 100%)" }}
      >
        {/* Background decoration */}
        <div className="hero-pattern absolute inset-0" />
        <div className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-48 h-48 md:w-72 md:h-72 rounded-full bg-black/10 translate-y-1/2 -translate-x-1/3" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 pt-8 pb-6 md:pt-16 md:pb-12">
          {/* Personalized greeting */}
          {isLoggedIn && user && (
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-3 py-1.5 mb-4 text-white/90 text-xs font-medium">
              <span>👋</span>
              <span>Welcome back, {user.name.split(" ")[0]}! {user.loyaltyPoints} pts</span>
            </div>
          )}

          <h1
            data-testid="text-hero-title"
            className="font-sans text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 leading-tight"
          >
            {t("home.title")}
          </h1>
          <p
            data-testid="text-hero-subtitle"
            className="text-white/80 text-sm sm:text-base md:text-lg mb-6 max-w-xl"
          >
            {t("home.subtitle")}
          </p>

          {/* Search Form Card */}
          <Card data-testid="search-form-card" className="max-w-4xl shadow-2xl border-0">
            <CardContent className="p-4 md:p-6">
              {/* Mobile: stacked, Desktop: grid row */}
              <div className="space-y-3 md:space-y-0 md:grid md:grid-cols-[1fr_auto_1fr_1fr_auto] md:gap-3 md:items-end">
                {/* From City */}
                <div className="space-y-1.5">
                  <label htmlFor="from-city" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                    {t("home.from")}
                  </label>
                  <Input
                    id="from-city"
                    data-testid="input-from-city"
                    list="from-cities"
                    placeholder="From city"
                    value={fromCity}
                    onChange={(e) => setFromCity(e.target.value)}
                    className="h-11 text-base font-medium"
                  />
                  <datalist id="from-cities">{popularCities.map((city) => (<option key={city} value={city} />))}</datalist>
                </div>

                {/* Swap Button */}
                <div className="flex items-end justify-center md:mb-0">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleSwapCities}
                    data-testid="button-swap-cities"
                    aria-label="Swap cities"
                    className="h-11 w-11 rounded-full border-2 hover:border-primary hover:text-primary transition-colors rotate-90 md:rotate-0"
                  >
                    <ArrowLeftRight className="h-4 w-4" />
                  </Button>
                </div>

                {/* To City */}
                <div className="space-y-1.5">
                  <label htmlFor="to-city" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-accent" />
                    {t("home.to")}
                  </label>
                  <Input
                    id="to-city"
                    data-testid="input-to-city"
                    list="to-cities"
                    placeholder="To city"
                    value={toCity}
                    onChange={(e) => setToCity(e.target.value)}
                    className="h-11 text-base font-medium"
                  />
                  <datalist id="to-cities">{popularCities.map((city) => (<option key={city} value={city} />))}</datalist>
                </div>

                {/* Date */}
                <div className="space-y-1.5">
                  <label htmlFor="travel-date" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                    {t("home.date")}
                  </label>
                  <Input
                    id="travel-date"
                    data-testid="input-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    className="h-11 text-base"
                  />
                  {dateHint && (
                    <div className={`flex items-center gap-1 text-[10px] ${dateHint.color}`} data-testid="date-price-hint">
                      <TrendingUp className="h-2.5 w-2.5" />
                      {dateHint.label}
                    </div>
                  )}
                </div>

                {/* Search Button */}
                <Button
                  data-testid="button-search"
                  className="w-full h-11 text-base font-semibold shadow-lg"
                  onClick={handleSearch}
                  disabled={!fromCity || !toCity || !date}
                >
                  <Bus className="w-4 h-4" />
                  {t("home.search")}
                </Button>
              </div>

              {/* Quick city chips */}
              <div className="mt-4 pt-4 border-t">
                <p className="text-xs text-muted-foreground mb-2 font-medium">Popular Cities</p>
                <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
                  {popularCities.slice(0, 10).map((city) => (
                    <button
                      key={city}
                      onClick={() => handleCityChipClick(city)}
                      className="shrink-0 px-3 py-1 rounded-full border text-xs font-medium transition-colors hover:bg-primary hover:text-white hover:border-primary active:scale-95"
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats bar */}
        <div className="relative z-10 border-t border-white/10">
          <div className="max-w-5xl mx-auto px-4 py-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <div key={i} className="flex items-center gap-2.5 text-white">
                  <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                    <stat.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-sm leading-tight">{stat.value}</p>
                    <p className="text-white/65 text-[10px] leading-tight">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recent Searches */}
      {recentSearches.length > 0 && (
        <section data-testid="recent-searches-section" className="max-w-6xl mx-auto px-4 pt-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-sans text-sm font-semibold flex items-center gap-2 text-muted-foreground">
              <History className="w-3.5 h-3.5" />
              {t("home.recentSearches")}
            </h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={clearRecentSearches}
              data-testid="button-clear-recent"
              className="text-xs h-7 gap-1"
            >
              <X className="h-3 w-3" />
              Clear
            </Button>
          </div>
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-2">
            {recentSearches.map((s, i) => (
              <Button
                key={i}
                variant="outline"
                size="sm"
                className="shrink-0 gap-1.5 text-xs h-8 rounded-full"
                onClick={() => handleRouteClick(s.from, s.to)}
                data-testid={`button-recent-search-${i}`}
              >
                <MapPin className="h-3 w-3" />
                {s.from} → {s.to}
              </Button>
            ))}
          </div>
        </section>
      )}

      {/* Popular Routes */}
      <section data-testid="popular-routes-section" className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <div className="flex items-center justify-between mb-2">
          <h2 data-testid="text-popular-routes-title" className="section-title">
            {t("home.popularRoutes")}
          </h2>
        </div>
        <p className="section-subtitle">Most booked bus routes across India</p>

        {/* Mobile: horizontal scroll, Desktop: grid */}
        <div className="md:hidden flex gap-3 overflow-x-auto scrollbar-hide pb-3 -mx-4 px-4 snap-scroll-x">
          {popularRoutes.map((route, index) => (
            <Card
              key={index}
              data-testid={`card-route-${index}`}
              className="shrink-0 w-56 cursor-pointer mobile-press snap-start border hover:border-primary/30 transition-colors"
              onClick={() => handleRouteClick(route.from, route.to)}
            >
              <CardContent className="p-3.5">
                <div className="flex items-center gap-1.5 mb-2.5">
                  <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                    <Bus className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span data-testid={`text-route-from-${index}`} className="font-semibold text-sm truncate">{route.from}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 text-muted-foreground" />
                  <span data-testid={`text-route-to-${index}`} className="font-semibold text-sm truncate">{route.to}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground" data-testid={`text-route-buses-${index}`}>{route.buses} buses</span>
                  <div className="flex items-center gap-0.5 text-primary font-bold text-sm">
                    <IndianRupee className="w-3 h-3" />
                    <span data-testid={`text-route-price-${index}`}>{route.price}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Desktop: grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-4">
          {popularRoutes.map((route, index) => (
            <Card
              key={index}
              data-testid={`card-route-${index}`}
              className="cursor-pointer hover-elevate overflow-visible group border hover:border-primary/30 transition-all hover:shadow-md"
              onClick={() => handleRouteClick(route.from, route.to)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                      <Bus className="w-4 h-4 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <span data-testid={`text-route-from-${index}`} className="font-semibold truncate">{route.from}</span>
                    <ArrowRight className="w-4 h-4 shrink-0 text-muted-foreground" />
                    <span data-testid={`text-route-to-${index}`} className="font-semibold truncate">{route.to}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 group-hover:text-primary transition-colors" />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-muted-foreground text-sm">
                    <Bus className="w-3.5 h-3.5" />
                    <span data-testid={`text-route-buses-${index}`}>{route.buses} buses</span>
                  </div>
                  <div className="flex items-center gap-0.5 font-bold text-primary text-sm">
                    <IndianRupee className="w-3.5 h-3.5" />
                    <span data-testid={`text-route-price-${index}`}>{route.price}</span>
                    <span className="text-muted-foreground font-normal ml-0.5 text-xs">onwards</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Offers */}
      <section data-testid="offers-section" className="bg-gradient-to-br from-muted/50 to-muted/30 py-8 md:py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 data-testid="text-offers-title" className="section-title">{t("home.offers")}</h2>
          <p className="section-subtitle">Save more on your bus bookings</p>

          {/* Mobile: horizontal scroll, Desktop: grid */}
          <div className="md:hidden flex gap-3 overflow-x-auto scrollbar-hide pb-3 -mx-4 px-4 snap-scroll-x">
            {offers.map((offer, index) => (
              <Card key={index} data-testid={`card-offer-${index}`} className="shrink-0 w-64 snap-start overflow-visible border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Tag className="w-4 h-4 text-primary" />
                    </div>
                    <Badge data-testid={`badge-offer-discount-${index}`} className="text-xs">{offer.discount}</Badge>
                  </div>
                  <p data-testid={`text-offer-description-${index}`} className="text-sm font-medium mb-1">{offer.description}</p>
                  <div className="flex items-center justify-between mt-3">
                    <code className="text-xs font-mono bg-muted px-2 py-1 rounded font-bold" data-testid={`text-offer-code-${index}`}>{offer.code}</code>
                    <span className="text-xs text-muted-foreground">Min. Rs.{offer.minAmount}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Desktop: grid */}
          <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-4">
            {offers.map((offer, index) => (
              <Card key={index} data-testid={`card-offer-${index}`} className="overflow-visible border hover:border-primary/20 hover:shadow-md transition-all group">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-3 flex-wrap">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Tag className="w-5 h-5 text-primary" />
                      </div>
                      <Badge data-testid={`badge-offer-discount-${index}`} className="text-sm">{offer.discount}</Badge>
                    </div>
                    <code
                      className="text-sm font-mono font-bold bg-muted px-2 py-1 rounded border cursor-pointer hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-colors"
                      data-testid={`text-offer-code-${index}`}
                      title="Click to copy"
                    >
                      {offer.code}
                    </code>
                  </div>
                  <p data-testid={`text-offer-description-${index}`} className="text-sm text-foreground font-medium mb-2">{offer.description}</p>
                  <p className="text-xs text-muted-foreground">Min. booking: Rs.{offer.minAmount}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section data-testid="features-section" className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <h2 data-testid="text-features-title" className="section-title text-center">Why Travel With Us</h2>
        <p className="section-subtitle text-center">Trusted by millions of travellers across India</p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {[
            {
              icon: Shield,
              title: "Safe Travel",
              description: "Verified operators with safety ratings and GPS tracking on all buses.",
              color: "text-green-600 dark:text-green-400",
              bg: "bg-green-50 dark:bg-green-950/30",
            },
            {
              icon: IndianRupee,
              title: "Lowest Prices",
              description: "Best fares guaranteed with exclusive discounts and cashback.",
              color: "text-blue-600 dark:text-blue-400",
              bg: "bg-blue-50 dark:bg-blue-950/30",
            },
            {
              icon: Ticket,
              title: "Easy Booking",
              description: "Book in seconds with instant confirmation and e-ticket.",
              color: "text-primary",
              bg: "bg-primary/10",
            },
            {
              icon: Headphones,
              title: "24/7 Support",
              description: "Round the clock customer support for hassle-free travel.",
              color: "text-purple-600 dark:text-purple-400",
              bg: "bg-purple-50 dark:bg-purple-950/30",
            },
          ].map((feature, index) => (
            <Card
              key={index}
              data-testid={`card-feature-${index}`}
              className="overflow-visible border-0 shadow-sm hover:shadow-md transition-all"
            >
              <CardContent className="p-4 md:p-5 text-center">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${feature.bg} ${feature.color} mb-3 md:mb-4`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 data-testid={`text-feature-title-${index}`} className="font-sans font-bold text-sm md:text-base mb-1.5">{feature.title}</h3>
                <p data-testid={`text-feature-description-${index}`} className="text-xs md:text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      {!isLoggedIn && (
        <section className="max-w-6xl mx-auto px-4 pb-8 md:pb-12">
          <div
            className="rounded-2xl p-6 md:p-10 text-center overflow-hidden relative"
            style={{ background: "linear-gradient(135deg, hsl(174 57% 45%) 0%, hsl(174 57% 30%) 100%)" }}
          >
            <div className="absolute inset-0 hero-pattern" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-3 py-1 text-white/90 text-xs font-medium mb-4">
                <Star className="h-3.5 w-3.5 fill-yellow-300 text-yellow-300" />
                New users get 50 bonus loyalty points
              </div>
              <h3 className="text-white font-bold text-xl md:text-2xl mb-2">Start Your Journey Today</h3>
              <p className="text-white/80 text-sm mb-6 max-w-md mx-auto">
                Create a free account and get exclusive deals, track your bookings, and earn loyalty rewards.
              </p>
              <div className="flex items-center justify-center gap-3 flex-wrap">
                <Link href="/login">
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-bold shadow-lg">
                    Sign Up Free
                  </Button>
                </Link>
                <Link href="/search">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-semibold">
                    Browse Buses
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
