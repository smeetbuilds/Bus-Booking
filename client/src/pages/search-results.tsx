import { useState, useMemo, useEffect } from "react";
import { useLocation, useSearch } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import BusComparison from "@/components/bus-comparison";
import { useBookingStore } from "@/lib/booking-store";
import { useLanguage } from "@/lib/language-context";
import {
  Star,
  Clock,
  MapPin,
  Wifi,
  BatteryCharging,
  Filter,
  ArrowUpDown,
  Bus,
  IndianRupee,
  ArrowRight,
  Search,
  Armchair,
  Tv,
  Droplets,
  Cookie,
  BookOpen,
  ChevronDown,
  XCircle,
  AlertTriangle,
  GitCompare,
  TrendingUp,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { buses, popularRoutes, type Bus as BusType } from "@/lib/mock-data";

type SortOption = "price-asc" | "rating" | "departure" | "duration";

const BUS_TYPES = ["AC Sleeper", "AC Seater", "Non-AC", "Semi-Sleeper"];
const DEPARTURE_TIMES = [
  { label: "Morning", sublabel: "6AM - 12PM", value: "morning", icon: "🌅" },
  { label: "Afternoon", sublabel: "12PM - 6PM", value: "afternoon", icon: "☀️" },
  { label: "Evening", sublabel: "6PM - 9PM", value: "evening", icon: "🌆" },
  { label: "Night", sublabel: "9PM - 6AM", value: "night", icon: "🌙" },
];
const RATING_OPTIONS = [4, 3, 2];

const amenityIconMap: Record<string, typeof Wifi> = {
  WiFi: Wifi,
  "Charging Point": BatteryCharging,
  Blanket: Droplets,
  "Water Bottle": Droplets,
  Snacks: Cookie,
  TV: Tv,
  "Reading Light": BookOpen,
};

function getTimeSlot(time: string): string {
  const hour = parseInt(time.split(":")[0], 10);
  if (hour >= 6 && hour < 12) return "morning";
  if (hour >= 12 && hour < 18) return "afternoon";
  if (hour >= 18 && hour < 21) return "evening";
  return "night";
}

function parseDuration(duration: string): number {
  const match = duration.match(/(\d+)h\s*(\d+)?m?/);
  if (!match) return 0;
  return parseInt(match[1], 10) * 60 + parseInt(match[2] || "0", 10);
}

function getDynamicPrice(basePrice: number, date: string): { price: number; surgeLabel: string | null } {
  if (!date) return { price: basePrice, surgeLabel: null };
  const d = new Date(date);
  const day = d.getDay();
  const isWeekend = day === 0 || day === 5 || day === 6;
  if (isWeekend) return { price: Math.round(basePrice * 1.15), surgeLabel: "Weekend surge" };
  return { price: basePrice, surgeLabel: null };
}

function FilterContent({
  selectedTypes, setSelectedTypes, selectedTimes, setSelectedTimes, minRating, setMinRating, priceRange, onClearAll,
}: {
  selectedTypes: string[]; setSelectedTypes: (v: string[]) => void;
  selectedTimes: string[]; setSelectedTimes: (v: string[]) => void;
  minRating: number; setMinRating: (v: number) => void;
  priceRange: { min: number; max: number }; onClearAll: () => void;
}) {
  const toggleType = (type: string) => setSelectedTypes(selectedTypes.includes(type) ? selectedTypes.filter((t) => t !== type) : [...selectedTypes, type]);
  const toggleTime = (time: string) => setSelectedTimes(selectedTimes.includes(time) ? selectedTimes.filter((t) => t !== time) : [...selectedTimes, time]);
  const hasFilters = selectedTypes.length > 0 || selectedTimes.length > 0 || minRating > 0;

  return (
    <div className="space-y-5">
      {hasFilters && (
        <Button variant="ghost" size="sm" onClick={onClearAll} className="w-full justify-center text-xs gap-1.5" data-testid="button-clear-filters">
          <XCircle className="h-3.5 w-3.5" />
          Clear All Filters
        </Button>
      )}

      {/* Bus Type */}
      <div>
        <h3 className="font-semibold text-sm mb-3 text-foreground" data-testid="filter-heading-bus-type">Bus Type</h3>
        <div className="space-y-2.5">
          {BUS_TYPES.map((type) => (
            <label key={type} className="flex items-center gap-2.5 cursor-pointer group" data-testid={`filter-bus-type-${type.toLowerCase().replace(/\s+/g, "-")}`}>
              <Checkbox
                checked={selectedTypes.includes(type)}
                onCheckedChange={() => toggleType(type)}
                data-testid={`checkbox-bus-type-${type.toLowerCase().replace(/\s+/g, "-")}`}
              />
              <span className="text-sm group-hover:text-foreground transition-colors">{type}</span>
            </label>
          ))}
        </div>
      </div>

      <Separator />

      {/* Price Range */}
      <div>
        <h3 className="font-semibold text-sm mb-2 text-foreground" data-testid="filter-heading-price">Price Range</h3>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Min</span>
          <div className="flex items-center gap-1 font-semibold text-primary">
            <IndianRupee className="h-3.5 w-3.5" />
            <span data-testid="text-price-range">{priceRange.min} – {priceRange.max}</span>
          </div>
          <span className="text-muted-foreground">Max</span>
        </div>
      </div>

      <Separator />

      {/* Departure Time */}
      <div>
        <h3 className="font-semibold text-sm mb-3 text-foreground" data-testid="filter-heading-departure">Departure Time</h3>
        <div className="grid grid-cols-2 gap-2">
          {DEPARTURE_TIMES.map((time) => (
            <button
              key={time.value}
              onClick={() => toggleTime(time.value)}
              data-testid={`filter-departure-${time.value}`}
              className={`flex flex-col items-start p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                selectedTimes.includes(time.value)
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border hover:border-primary/30"
              }`}
            >
              <div className="flex items-center gap-1.5 mb-0.5">
                <Checkbox
                  checked={selectedTimes.includes(time.value)}
                  onCheckedChange={() => toggleTime(time.value)}
                  data-testid={`checkbox-departure-${time.value}`}
                  className="h-3 w-3"
                />
                <span className="text-xs">{time.icon}</span>
              </div>
              <span className="text-xs font-semibold">{time.label}</span>
              <span className="text-[10px] text-muted-foreground">{time.sublabel}</span>
            </button>
          ))}
        </div>
      </div>

      <Separator />

      {/* Rating */}
      <div>
        <h3 className="font-semibold text-sm mb-3 text-foreground" data-testid="filter-heading-rating">Minimum Rating</h3>
        <div className="space-y-2">
          {RATING_OPTIONS.map((rating) => (
            <label key={rating} className="flex items-center gap-2.5 cursor-pointer group" data-testid={`filter-rating-${rating}`}>
              <Checkbox
                checked={minRating === rating}
                onCheckedChange={() => setMinRating(minRating === rating ? 0 : rating)}
                data-testid={`checkbox-rating-${rating}`}
              />
              <div className="flex items-center gap-1 text-sm group-hover:text-foreground transition-colors">
                {Array.from({ length: rating }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                ))}
                <span className="ml-0.5 text-muted-foreground text-xs">& above</span>
              </div>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SearchResults() {
  const [, setLocation] = useLocation();
  const searchString = useSearch();
  const params = new URLSearchParams(searchString);
  const { t } = useLanguage();
  const { addRecentSearch } = useBookingStore();

  const from = params.get("from") || "";
  const to = params.get("to") || "";
  const date = params.get("date") || "";

  const [isLoading, setIsLoading] = useState(true);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedTimes, setSelectedTimes] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState<SortOption>("price-asc");
  const [showSortMenu, setShowSortMenu] = useState(false);
  const [compareBuses, setCompareBuses] = useState<BusType[]>([]);
  const [showComparison, setShowComparison] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    if (from && to) addRecentSearch(from, to, date);
    return () => clearTimeout(timer);
  }, [from, to, date]);

  const toggleCompare = (bus: BusType) => {
    setCompareBuses((prev) => {
      if (prev.find((b) => b.id === bus.id)) return prev.filter((b) => b.id !== bus.id);
      if (prev.length >= 3) return prev;
      return [...prev, bus];
    });
  };

  const filteredBuses = useMemo(() => {
    let results = buses.filter((bus) => {
      if (from && bus.from.toLowerCase() !== from.toLowerCase()) return false;
      if (to && bus.to.toLowerCase() !== to.toLowerCase()) return false;
      return true;
    });
    if (selectedTypes.length > 0) results = results.filter((bus) => selectedTypes.some((type) => bus.type.toLowerCase().includes(type.toLowerCase())));
    if (selectedTimes.length > 0) results = results.filter((bus) => selectedTimes.includes(getTimeSlot(bus.departureTime)));
    if (minRating > 0) results = results.filter((bus) => bus.rating >= minRating);
    results.sort((a, b) => {
      switch (sortBy) {
        case "price-asc": return a.price - b.price;
        case "rating": return b.rating - a.rating;
        case "departure": return a.departureTime.localeCompare(b.departureTime);
        case "duration": return parseDuration(a.duration) - parseDuration(b.duration);
        default: return 0;
      }
    });
    return results;
  }, [from, to, selectedTypes, selectedTimes, minRating, sortBy]);

  const priceRange = useMemo(() => {
    if (filteredBuses.length === 0) return { min: 0, max: 0 };
    const prices = filteredBuses.map((b) => b.price);
    return { min: Math.min(...prices), max: Math.max(...prices) };
  }, [filteredBuses]);

  const sortLabels: Record<SortOption, string> = {
    "price-asc": "Price: Low to High",
    rating: "Best Rating",
    departure: "Departure Time",
    duration: "Shortest Duration",
  };

  const activeFilterCount = selectedTypes.length + selectedTimes.length + (minRating > 0 ? 1 : 0);
  const clearAllFilters = () => { setSelectedTypes([]); setSelectedTimes([]); setMinRating(0); };

  return (
    <div className="min-h-screen bg-background flex flex-col pb-mobile-nav md:pb-0" data-testid="page-search-results">
      <Navbar showBack />

      {/* Search summary bar */}
      <div className="bg-card border-b sticky top-14 z-40">
        <div className="max-w-7xl mx-auto px-4 py-2.5">
          <div className="flex flex-wrap items-center gap-2 md:gap-3">
            <div className="flex items-center gap-1.5 text-sm flex-1 min-w-0" data-testid="search-summary">
              <div className="flex items-center gap-1 font-semibold truncate">
                <span className="text-foreground" data-testid="text-search-from">{from || "Any"}</span>
                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <span className="text-foreground" data-testid="text-search-to">{to || "Any"}</span>
              </div>
              {date && (
                <div className="flex items-center gap-1 text-muted-foreground text-xs shrink-0">
                  <span>·</span>
                  <Clock className="h-3 w-3 shrink-0" />
                  <span data-testid="text-search-date">{date}</span>
                </div>
              )}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLocation("/")}
              data-testid="button-modify-search"
              className="text-xs h-7 shrink-0"
            >
              <Search className="h-3 w-3" />
              Modify
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4 w-full flex-1">
        {/* Top bar: count + sort + filter toggle */}
        <div className="flex items-center justify-between gap-2 mb-4 flex-wrap">
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium" data-testid="text-results-count">
              <span className="text-primary font-bold">{filteredBuses.length}</span>
              <span className="text-muted-foreground ml-1">{t("search.results")}</span>
            </p>
            {activeFilterCount > 0 && (
              <Badge variant="secondary" className="text-xs gap-1">
                {activeFilterCount} filter{activeFilterCount > 1 ? "s" : ""}
                <button onClick={clearAllFilters} className="ml-0.5 hover:text-destructive">
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-2">
            {compareBuses.length > 0 && (
              <Button variant="outline" size="sm" onClick={() => setShowComparison(true)} data-testid="button-compare-selected" className="text-xs h-8">
                <GitCompare className="h-3.5 w-3.5" />
                Compare ({compareBuses.length})
              </Button>
            )}

            {/* Mobile filter button */}
            <div className="lg:hidden">
              <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" data-testid="button-open-filters" className="h-8 gap-1.5 text-xs">
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    Filters
                    {activeFilterCount > 0 && (
                      <Badge className="h-4 w-4 p-0 text-[10px] flex items-center justify-center">{activeFilterCount}</Badge>
                    )}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[300px] sm:w-[360px] overflow-y-auto p-0">
                  <div className="sticky top-0 bg-card border-b px-5 py-4 z-10">
                    <div className="flex items-center justify-between">
                      <SheetTitle className="flex items-center gap-2">
                        <SlidersHorizontal className="h-4 w-4" />
                        Filters
                      </SheetTitle>
                      {activeFilterCount > 0 && (
                        <Button variant="ghost" size="sm" onClick={clearAllFilters} className="text-xs h-7 text-primary">
                          Clear all
                        </Button>
                      )}
                    </div>
                  </div>
                  <div className="p-5">
                    <FilterContent
                      selectedTypes={selectedTypes}
                      setSelectedTypes={setSelectedTypes}
                      selectedTimes={selectedTimes}
                      setSelectedTimes={setSelectedTimes}
                      minRating={minRating}
                      setMinRating={setMinRating}
                      priceRange={priceRange}
                      onClearAll={clearAllFilters}
                    />
                  </div>
                  <div className="sticky bottom-0 bg-card border-t px-5 py-4">
                    <Button className="w-full" onClick={() => setFilterOpen(false)}>
                      Show {filteredBuses.length} Buses
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {/* Sort dropdown */}
            <div className="relative">
              <Button variant="outline" size="sm" onClick={() => setShowSortMenu(!showSortMenu)} data-testid="button-sort" className="h-8 gap-1.5 text-xs">
                <ArrowUpDown className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{sortLabels[sortBy]}</span>
                <span className="sm:hidden">Sort</span>
                <ChevronDown className="h-3 w-3" />
              </Button>
              {showSortMenu && (
                <div className="absolute right-0 top-full mt-1 bg-card border rounded-xl shadow-xl z-20 min-w-[200px] overflow-hidden">
                  {(Object.entries(sortLabels) as [SortOption, string][]).map(([key, label]) => (
                    <button
                      key={key}
                      className={`w-full text-left px-4 py-2.5 text-sm hover:bg-muted transition-colors flex items-center justify-between gap-2 ${sortBy === key ? "font-semibold text-primary bg-primary/5" : ""}`}
                      onClick={() => { setSortBy(key); setShowSortMenu(false); }}
                      data-testid={`sort-option-${key}`}
                    >
                      {label}
                      {sortBy === key && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          {/* Desktop filter sidebar */}
          <aside className="hidden lg:block w-64 shrink-0" data-testid="filter-sidebar">
            <Card className="sticky top-32">
              <CardContent className="p-4">
                <h2 className="font-semibold mb-4 flex items-center gap-2 text-sm">
                  <Filter className="h-4 w-4" />
                  Filters
                  {activeFilterCount > 0 && (
                    <Badge className="ml-auto text-xs">{activeFilterCount}</Badge>
                  )}
                </h2>
                <FilterContent
                  selectedTypes={selectedTypes}
                  setSelectedTypes={setSelectedTypes}
                  selectedTimes={selectedTimes}
                  setSelectedTimes={setSelectedTimes}
                  minRating={minRating}
                  setMinRating={setMinRating}
                  priceRange={priceRange}
                  onClearAll={clearAllFilters}
                />
              </CardContent>
            </Card>
          </aside>

          {/* Results list */}
          <div className="flex-1 space-y-3 min-w-0" data-testid="bus-results-list">
            {isLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <Card key={i} data-testid={`skeleton-bus-${i}`}>
                  <CardContent className="p-4">
                    <div className="animate-pulse space-y-3">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 space-y-2">
                          <div className="h-4 bg-muted rounded w-2/3" />
                          <div className="h-3 bg-muted rounded w-1/3" />
                        </div>
                        <div className="h-6 bg-muted rounded w-16" />
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="h-3 bg-muted rounded w-16" />
                        <div className="h-3 bg-muted rounded w-8" />
                        <div className="h-3 bg-muted rounded w-16" />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex gap-2">
                          <div className="h-3 bg-muted rounded w-12" />
                          <div className="h-3 bg-muted rounded w-12" />
                        </div>
                        <div className="h-9 bg-muted rounded w-28" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : filteredBuses.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                    <Bus className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <p className="font-semibold text-lg" data-testid="text-no-results">{t("search.noResults")}</p>
                  <p className="text-sm text-muted-foreground mt-1 mb-4">Try adjusting your search or filters</p>
                  {activeFilterCount > 0 && (
                    <Button variant="outline" size="sm" onClick={clearAllFilters} data-testid="button-clear-empty-filters" className="mb-6">
                      <XCircle className="h-4 w-4" />
                      Clear Filters
                    </Button>
                  )}
                  <div className="text-left">
                    <p className="text-sm font-medium mb-3">Try these popular routes:</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {popularRoutes.slice(0, 4).map((route, i) => (
                        <Button
                          key={i}
                          variant="outline"
                          size="sm"
                          className="justify-start text-xs"
                          onClick={() => setLocation(`/search?from=${encodeURIComponent(route.from)}&to=${encodeURIComponent(route.to)}&date=${date}`)}
                          data-testid={`button-suggested-route-${i}`}
                        >
                          <MapPin className="h-3.5 w-3.5 shrink-0" />
                          {route.from} → {route.to}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              filteredBuses.map((bus) => {
                const { price: dynamicPrice, surgeLabel } = getDynamicPrice(bus.price, date);
                const isLowSeats = bus.seatsAvailable <= 5;
                const isInCompare = compareBuses.some((b) => b.id === bus.id);

                return (
                  <Card
                    key={bus.id}
                    className="hover-elevate mobile-press border hover:border-primary/20 hover:shadow-md transition-all"
                    data-testid={`card-bus-${bus.id}`}
                  >
                    <CardContent className="p-4">
                      {/* Mobile Layout */}
                      <div className="block md:hidden">
                        {/* Header row */}
                        <div className="flex items-start justify-between gap-2 mb-3">
                          <div className="min-w-0">
                            <h3 className="font-bold text-sm leading-tight" data-testid={`text-bus-name-${bus.id}`}>{bus.name}</h3>
                            <p className="text-xs text-muted-foreground mt-0.5" data-testid={`text-bus-operator-${bus.id}`}>{bus.operator}</p>
                          </div>
                          <div className="flex flex-col items-end gap-1 shrink-0">
                            <Badge variant="secondary" className="text-[10px] no-default-hover-elevate" data-testid={`badge-bus-type-${bus.id}`}>{bus.type}</Badge>
                            {isLowSeats && (
                              <Badge variant="destructive" className="text-[10px] no-default-hover-elevate" data-testid={`badge-low-seats-${bus.id}`}>
                                <AlertTriangle className="h-2.5 w-2.5" />
                                {bus.seatsAvailable} left
                              </Badge>
                            )}
                          </div>
                        </div>

                        {/* Time row */}
                        <div className="flex items-center gap-3 mb-3 bg-muted/40 rounded-lg p-2.5">
                          <div data-testid={`text-departure-${bus.id}`}>
                            <p className="font-bold text-base leading-tight">{bus.departureTime}</p>
                            <p className="text-[10px] text-muted-foreground">{bus.from}</p>
                          </div>
                          <div className="flex-1 flex flex-col items-center">
                            <span className="text-[10px] text-muted-foreground" data-testid={`text-duration-${bus.id}`}>{bus.duration}</span>
                            <div className="relative w-full flex items-center">
                              <div className="flex-1 h-px bg-border" />
                              <Bus className="h-3 w-3 text-primary mx-1 shrink-0" />
                              <div className="flex-1 h-px bg-border" />
                            </div>
                          </div>
                          <div className="text-right" data-testid={`text-arrival-${bus.id}`}>
                            <p className="font-bold text-base leading-tight">{bus.arrivalTime}</p>
                            <p className="text-[10px] text-muted-foreground">{bus.to}</p>
                          </div>
                        </div>

                        {/* Bottom row: rating + amenities + price + book */}
                        <div className="flex items-center justify-between gap-2">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <div className="flex items-center gap-1" data-testid={`text-rating-${bus.id}`}>
                                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                <span className="text-xs font-semibold">{bus.rating}</span>
                              </div>
                              <div className={`flex items-center gap-0.5 text-xs ${isLowSeats ? "text-red-500 font-medium" : "text-muted-foreground"}`}>
                                <Armchair className="h-3 w-3" />
                                <span data-testid={`text-seats-${bus.id}`}>{bus.seatsAvailable} seats</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5">
                              {bus.amenities.slice(0, 3).map((amenity) => {
                                const IconComponent = amenityIconMap[amenity] || BatteryCharging;
                                return (
                                  <div key={amenity} title={amenity} className="w-5 h-5 rounded bg-muted flex items-center justify-center" data-testid={`amenity-${amenity.toLowerCase().replace(/\s+/g, "-")}-${bus.id}`}>
                                    <IconComponent className="h-3 w-3 text-muted-foreground" />
                                  </div>
                                );
                              })}
                              {bus.amenities.length > 3 && (
                                <span className="text-[10px] text-muted-foreground">+{bus.amenities.length - 3}</span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <div className="text-right">
                              {surgeLabel && (
                                <div className="flex items-center gap-0.5 text-[9px] text-orange-500 mb-0.5 justify-end">
                                  <TrendingUp className="h-2 w-2" />
                                  {surgeLabel}
                                </div>
                              )}
                              <div className="flex items-center gap-0.5 text-primary font-bold" data-testid={`text-price-${bus.id}`}>
                                <IndianRupee className="h-3.5 w-3.5" />
                                <span className="text-lg">{dynamicPrice}</span>
                              </div>
                              {surgeLabel && <p className="text-[10px] text-muted-foreground line-through text-right">Rs.{bus.price}</p>}
                            </div>
                            <Button
                              size="sm"
                              onClick={() => setLocation(`/book/${bus.id}`)}
                              data-testid={`button-view-seats-${bus.id}`}
                              className="h-9 px-3 text-xs font-bold shadow-sm"
                            >
                              Book
                              <ArrowRight className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </div>

                      {/* Desktop Layout */}
                      <div className="hidden md:flex items-center gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 flex-wrap mb-3">
                            <div>
                              <h3 className="font-semibold leading-tight" data-testid={`text-bus-name-${bus.id}`}>{bus.name}</h3>
                              <p className="text-xs text-muted-foreground mt-0.5" data-testid={`text-bus-operator-${bus.id}`}>{bus.operator}</p>
                            </div>
                            <div className="flex items-center gap-1 flex-wrap">
                              <Badge variant="secondary" className="no-default-hover-elevate shrink-0" data-testid={`badge-bus-type-${bus.id}`}>{bus.type}</Badge>
                              {isLowSeats && (
                                <Badge variant="destructive" className="no-default-hover-elevate shrink-0 text-[10px]" data-testid={`badge-low-seats-${bus.id}`}>
                                  <AlertTriangle className="h-2.5 w-2.5 mr-0.5" />
                                  {bus.seatsAvailable} {t("search.seatsLeft")}
                                </Badge>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-6 mb-3">
                            <div data-testid={`text-departure-${bus.id}`}>
                              <p className="font-bold text-xl leading-tight">{bus.departureTime}</p>
                              <p className="text-xs text-muted-foreground">{bus.from}</p>
                            </div>
                            <div className="flex flex-col items-center gap-0.5 flex-1">
                              <span className="text-xs text-muted-foreground" data-testid={`text-duration-${bus.id}`}>{bus.duration}</span>
                              <div className="relative w-full flex items-center">
                                <div className="flex-1 h-px bg-border" />
                                <Bus className="h-3.5 w-3.5 text-primary mx-2 shrink-0" />
                                <div className="flex-1 h-px bg-border" />
                              </div>
                            </div>
                            <div data-testid={`text-arrival-${bus.id}`}>
                              <p className="font-bold text-xl leading-tight">{bus.arrivalTime}</p>
                              <p className="text-xs text-muted-foreground">{bus.to}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 flex-wrap">
                            <div className="flex items-center gap-1" data-testid={`text-rating-${bus.id}`}>
                              <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm font-semibold">{bus.rating}</span>
                              <span className="text-xs text-muted-foreground">({bus.totalRatings.toLocaleString()})</span>
                            </div>
                            <div className={`flex items-center gap-1 text-sm ${isLowSeats ? "text-red-500 font-medium" : "text-muted-foreground"}`}>
                              <Armchair className="h-3.5 w-3.5" />
                              <span data-testid={`text-seats-${bus.id}`}>{bus.seatsAvailable} {t("search.seatsLeft")}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              {bus.amenities.slice(0, 4).map((amenity) => {
                                const IconComponent = amenityIconMap[amenity] || BatteryCharging;
                                return (
                                  <div key={amenity} className="flex items-center gap-1 text-xs text-muted-foreground" title={amenity} data-testid={`amenity-${amenity.toLowerCase().replace(/\s+/g, "-")}-${bus.id}`}>
                                    <IconComponent className="h-3 w-3" />
                                    <span className="hidden lg:inline">{amenity}</span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>

                        <Separator orientation="vertical" className="h-20 shrink-0" />

                        <div className="flex flex-col items-end gap-3 shrink-0">
                          <div className="text-right" data-testid={`text-price-${bus.id}`}>
                            {surgeLabel && (
                              <div className="flex items-center gap-1 text-[10px] text-orange-500 mb-0.5 justify-end">
                                <TrendingUp className="h-2.5 w-2.5" />
                                {surgeLabel}
                              </div>
                            )}
                            <div className="flex items-center gap-0.5 text-primary">
                              <IndianRupee className="h-4 w-4" />
                              <span className="text-2xl font-bold">{dynamicPrice}</span>
                            </div>
                            {surgeLabel && <p className="text-[10px] text-muted-foreground line-through">Rs.{bus.price}</p>}
                            <p className="text-[10px] text-muted-foreground">per seat</p>
                          </div>
                          <Button
                            onClick={() => setLocation(`/book/${bus.id}`)}
                            data-testid={`button-view-seats-${bus.id}`}
                            className="font-semibold"
                          >
                            {t("search.viewSeats")}
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toggleCompare(bus)}
                            className={`text-xs h-7 ${isInCompare ? "border-primary text-primary bg-primary/5" : ""}`}
                            data-testid={`button-toggle-compare-${bus.id}`}
                          >
                            <GitCompare className="h-3 w-3" />
                            {isInCompare ? "Added" : t("search.compare")}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })
            )}
          </div>
        </div>
      </div>

      {showComparison && compareBuses.length > 0 && (
        <BusComparison
          buses={compareBuses}
          onRemove={(id) => setCompareBuses((prev) => prev.filter((b) => b.id !== id))}
          onClose={() => setShowComparison(false)}
          onSelectBus={(id) => { setShowComparison(false); setLocation(`/book/${id}`); }}
        />
      )}

      {/* Mobile: Floating filter+sort bar */}
      {filteredBuses.length > 0 && !isLoading && (
        <div className="md:hidden fixed bottom-[calc(var(--bottom-nav-height)+env(safe-area-inset-bottom))] left-0 right-0 z-30 flex justify-center pb-2 pointer-events-none">
          <div className="flex gap-2 pointer-events-auto">
            <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
              <SheetTrigger asChild>
                <Button
                  size="sm"
                  variant="default"
                  className="rounded-full shadow-lg gap-1.5 px-4 h-9"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Filters
                  {activeFilterCount > 0 && (
                    <Badge variant="secondary" className="h-4 w-4 p-0 text-[9px] flex items-center justify-center bg-white text-primary">
                      {activeFilterCount}
                    </Badge>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] overflow-y-auto p-0">
                <div className="sticky top-0 bg-card border-b px-5 py-4 z-10">
                  <SheetTitle className="flex items-center gap-2">
                    <SlidersHorizontal className="h-4 w-4" />
                    Filters
                  </SheetTitle>
                </div>
                <div className="p-5">
                  <FilterContent
                    selectedTypes={selectedTypes}
                    setSelectedTypes={setSelectedTypes}
                    selectedTimes={selectedTimes}
                    setSelectedTimes={setSelectedTimes}
                    minRating={minRating}
                    setMinRating={setMinRating}
                    priceRange={priceRange}
                    onClearAll={clearAllFilters}
                  />
                </div>
                <div className="sticky bottom-0 bg-card border-t px-5 py-4">
                  <Button className="w-full" onClick={() => setFilterOpen(false)}>
                    Show {filteredBuses.length} Buses
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
