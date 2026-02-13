import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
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
  Settings,
} from "lucide-react";
import { popularCities, popularRoutes, offers } from "@/lib/mock-data";

function getDefaultDate() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split("T")[0];
}

export default function Home() {
  const [, setLocation] = useLocation();
  const [fromCity, setFromCity] = useState("");
  const [toCity, setToCity] = useState("");
  const [date, setDate] = useState(getDefaultDate());

  function handleSearch() {
    if (!fromCity || !toCity || !date) return;
    setLocation(
      `/search?from=${encodeURIComponent(fromCity)}&to=${encodeURIComponent(toCity)}&date=${encodeURIComponent(date)}`
    );
  }

  function handleRouteClick(from: string, to: string) {
    setLocation(
      `/search?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${encodeURIComponent(date)}`
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-white dark:bg-card border-b sticky top-0 z-50" data-testid="main-navbar">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between gap-4 h-14">
          <Link href="/" className="flex items-center gap-2" data-testid="link-home-logo">
            <Bus className="w-6 h-6 text-primary" />
            <span className="font-sans font-bold text-lg">BusBooking</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/admin">
              <Button variant="ghost" size="sm" data-testid="link-admin-panel">
                <Settings className="h-4 w-4" />
                Admin
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <section
        data-testid="hero-section"
        className="relative py-12 md:py-20 px-4"
        style={{
          background:
            "linear-gradient(135deg, hsl(357 62% 55%) 0%, hsl(357 62% 35%) 100%)",
        }}
      >
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <h1
            data-testid="text-hero-title"
            className="font-sans text-3xl md:text-5xl font-bold text-white mb-3"
          >
            Book Bus Tickets Online
          </h1>
          <p
            data-testid="text-hero-subtitle"
            className="text-white/80 text-base md:text-lg mb-8 max-w-xl mx-auto"
          >
            Travel across India with comfort and safety. Compare prices, choose
            seats, and book instantly.
          </p>

          <Card
            data-testid="search-form-card"
            className="max-w-4xl mx-auto"
          >
            <CardContent className="p-4 md:p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
                <div className="space-y-1.5">
                  <label
                    htmlFor="from-city"
                    className="text-sm font-medium text-foreground flex items-center gap-1.5"
                  >
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    From
                  </label>
                  <Input
                    id="from-city"
                    data-testid="input-from-city"
                    list="from-cities"
                    placeholder="Enter source city"
                    value={fromCity}
                    onChange={(e) => setFromCity(e.target.value)}
                  />
                  <datalist id="from-cities">
                    {popularCities.map((city) => (
                      <option key={city} value={city} />
                    ))}
                  </datalist>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="to-city"
                    className="text-sm font-medium text-foreground flex items-center gap-1.5"
                  >
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    To
                  </label>
                  <Input
                    id="to-city"
                    data-testid="input-to-city"
                    list="to-cities"
                    placeholder="Enter destination city"
                    value={toCity}
                    onChange={(e) => setToCity(e.target.value)}
                  />
                  <datalist id="to-cities">
                    {popularCities.map((city) => (
                      <option key={city} value={city} />
                    ))}
                  </datalist>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="travel-date"
                    className="text-sm font-medium text-foreground flex items-center gap-1.5"
                  >
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    Date
                  </label>
                  <Input
                    id="travel-date"
                    data-testid="input-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                  />
                </div>

                <Button
                  data-testid="button-search"
                  className="w-full md:mt-0"
                  onClick={handleSearch}
                >
                  <Bus className="w-4 h-4" />
                  Search Buses
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section
        data-testid="popular-routes-section"
        className="max-w-6xl mx-auto px-4 py-12"
      >
        <h2
          data-testid="text-popular-routes-title"
          className="font-sans text-2xl md:text-3xl font-bold mb-2"
        >
          Popular Routes
        </h2>
        <p className="text-muted-foreground mb-6">
          Most booked bus routes across India
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {popularRoutes.map((route, index) => (
            <Card
              key={index}
              data-testid={`card-route-${index}`}
              className="cursor-pointer hover-elevate overflow-visible"
              onClick={() => handleRouteClick(route.from, route.to)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      data-testid={`text-route-from-${index}`}
                      className="font-semibold truncate"
                    >
                      {route.from}
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0 text-muted-foreground" />
                    <span
                      data-testid={`text-route-to-${index}`}
                      className="font-semibold truncate"
                    >
                      {route.to}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1 text-muted-foreground text-sm">
                    <Bus className="w-3.5 h-3.5" />
                    <span data-testid={`text-route-buses-${index}`}>
                      {route.buses} buses
                    </span>
                  </div>
                  <div className="flex items-center gap-0.5 font-semibold text-sm">
                    <IndianRupee className="w-3.5 h-3.5" />
                    <span data-testid={`text-route-price-${index}`}>
                      {route.price}
                    </span>
                    <span className="text-muted-foreground font-normal ml-0.5">
                      onwards
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section
        data-testid="offers-section"
        className="bg-muted/50 py-12"
      >
        <div className="max-w-6xl mx-auto px-4">
          <h2
            data-testid="text-offers-title"
            className="font-sans text-2xl md:text-3xl font-bold mb-2"
          >
            Offers and Deals
          </h2>
          <p className="text-muted-foreground mb-6">
            Save more on your bus bookings
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {offers.map((offer, index) => (
              <Card
                key={index}
                data-testid={`card-offer-${index}`}
                className="overflow-visible"
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-3 flex-wrap">
                    <Badge data-testid={`badge-offer-discount-${index}`}>
                      {offer.discount}
                    </Badge>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Tag className="w-3.5 h-3.5" />
                      <span
                        data-testid={`text-offer-code-${index}`}
                        className="text-sm font-mono font-semibold"
                      >
                        {offer.code}
                      </span>
                    </div>
                  </div>
                  <p
                    data-testid={`text-offer-description-${index}`}
                    className="text-sm text-foreground mb-2"
                  >
                    {offer.description}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Min. booking amount: Rs.{offer.minAmount}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section
        data-testid="features-section"
        className="max-w-6xl mx-auto px-4 py-12"
      >
        <h2
          data-testid="text-features-title"
          className="font-sans text-2xl md:text-3xl font-bold mb-2 text-center"
        >
          Why Travel With Us
        </h2>
        <p className="text-muted-foreground mb-8 text-center">
          Trusted by millions of travellers across India
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: Shield,
              title: "Safe Travel",
              description:
                "Verified operators with safety ratings and GPS tracking on all buses.",
            },
            {
              icon: IndianRupee,
              title: "Lowest Prices",
              description:
                "Best fares guaranteed with exclusive discounts and cashback offers.",
            },
            {
              icon: Ticket,
              title: "Easy Booking",
              description:
                "Book in seconds with instant confirmation and e-ticket on your phone.",
            },
            {
              icon: Headphones,
              title: "24/7 Support",
              description:
                "Round the clock customer support for hassle-free travel experience.",
            },
          ].map((feature, index) => (
            <Card
              key={index}
              data-testid={`card-feature-${index}`}
              className="overflow-visible"
            >
              <CardContent className="p-5 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-md bg-primary/10 text-primary mb-4">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3
                  data-testid={`text-feature-title-${index}`}
                  className="font-sans font-semibold mb-2"
                >
                  {feature.title}
                </h3>
                <p
                  data-testid={`text-feature-description-${index}`}
                  className="text-sm text-muted-foreground"
                >
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <footer
        data-testid="footer-section"
        className="border-t py-8 mt-4"
      >
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Bus className="w-5 h-5 text-primary" />
            <span className="font-sans font-bold text-lg">BusBooking</span>
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            Book bus tickets online across 2500+ cities in India
          </p>
          <Link href="/admin" className="text-sm text-muted-foreground underline" data-testid="link-footer-admin">
            Admin Panel
          </Link>
        </div>
      </footer>
    </div>
  );
}
