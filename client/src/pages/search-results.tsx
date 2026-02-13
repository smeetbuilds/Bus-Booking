import { useState, useMemo, useEffect } from "react";
import { useLocation, useSearch } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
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
} from "lucide-react";
import { buses, popularRoutes, type Bus as BusType } from "@/lib/mock-data";

type SortOption = "price-asc" | "rating" | "departure" | "duration";

const BUS_TYPES = ["AC Sleeper", "AC Seater", "Non-AC", "Semi-Sleeper"];
const DEPARTURE_TIMES = [
  { label: "Morning", sublabel: "6AM - 12PM", value: "morning" },
  { label: "Afternoon", sublabel: "12PM - 6PM", value: "afternoon" },
  { label: "Evening", sublabel: "6PM - 9PM", value: "evening" },
  { label: "Night", sublabel: "9PM - 6AM", value: "night" },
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
    <div className="space-y-6">
      {hasFilters && (
        <Button variant="ghost" size="sm" onClick={onClearAll} className="w-full justify-center text-xs" data-testid="button-clear-filters">
          <XCircle className="h-3.5 w-3.5" />
          Clear All Filters
        </Button>
      )}
      <div>
        <h3 className="font-semibold text-sm mb-3" data-testid="filter-heading-bus-type">Bus Type</h3>
        <div className="space-y-2">
          {BUS_TYPES.map((type) => (
            <label key={type} className="flex items-center gap-2 cursor-pointer" data-testid={`filter-bus-type-${type.toLowerCase().replace(/\s+/g, "-")}`}>
              <Checkbox checked={selectedTypes.includes(type)} onCheckedChange={() => toggleType(type)} data-testid={`checkbox-bus-type-${type.toLowerCase().replace(/\s+/g, "-")}`} />
              <span className="text-sm">{type}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-semibold text-sm mb-3" data-testid="filter-heading-price">Price Range</h3>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <IndianRupee className="h-3.5 w-3.5" />
          <span data-testid="text-price-range">{priceRange.min} - {priceRange.max}</span>
        </div>
      </div>
      <div>
        <h3 className="font-semibold text-sm mb-3" data-testid="filter-heading-departure">Departure Time</h3>
        <div className="space-y-2">
          {DEPARTURE_TIMES.map((time) => (
            <label key={time.value} className="flex items-center gap-2 cursor-pointer" data-testid={`filter-departure-${time.value}`}>
              <Checkbox checked={selectedTimes.includes(time.value)} onCheckedChange={() => toggleTime(time.value)} data-testid={`checkbox-departure-${time.value}`} />
              <div className="text-sm"><span>{time.label}</span><span className="text-muted-foreground ml-1 text-xs">({time.sublabel})</span></div>
            </label>
          ))}
        </div>
      </div>
      <div>
        <h3 className="font-semibold text-sm mb-3" data-testid="filter-heading-rating">Rating</h3>
        <div className="space-y-2">
          {RATING_OPTIONS.map((rating) => (
            <label key={rating} className="flex items-center gap-2 cursor-pointer" data-testid={`filter-rating-${rating}`}>
              <Checkbox checked={minRating === rating} onCheckedChange={() => setMinRating(minRating === rating ? 0 : rating)} data-testid={`checkbox-rating-${rating}`} />
              <div className="flex items-center gap-1 text-sm">
                <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                <span>{rating}+</span>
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

  const sortLabels: Record<SortOption, string> = { "price-asc": "Price: Low to High", rating: "Rating", departure: "Departure Time", duration: "Duration" };
  const clearAllFilters = () => { setSelectedTypes([]); setSelectedTimes([]); setMinRating(0); };

  return (
    <div className="min-h-screen bg-background flex flex-col" data-testid="page-search-results">
      <Navbar showBack />
      <div className="bg-card border-b sticky top-14 z-40">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-sm flex-wrap" data-testid="search-summary">
              <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
              <span className="font-medium" data-testid="text-search-from">{from || "Any"}</span>
              <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />
              <span className="font-medium" data-testid="text-search-to">{to || "Any"}</span>
              {date && (<><span className="text-muted-foreground mx-1">|</span><Clock className="h-4 w-4 text-muted-foreground shrink-0" /><span className="text-muted-foreground" data-testid="text-search-date">{date}</span></>)}
            </div>
            <Button variant="outline" size="sm" onClick={() => setLocation("/")} data-testid="button-modify-search">
              <Search className="h-4 w-4" />
              Modify Search
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
          <p className="text-sm text-muted-foreground" data-testid="text-results-count">
            {filteredBuses.length} {t("search.results")}
          </p>
          <div className="flex items-center gap-2">
            {compareBuses.length > 0 && (
              <Button variant="outline" size="sm" onClick={() => setShowComparison(true)} data-testid="button-compare-selected">
                <GitCompare className="h-4 w-4" />
                {t("search.compare")} ({compareBuses.length})
              </Button>
            )}
            <div className="lg:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" data-testid="button-open-filters">
                    <Filter className="h-4 w-4" />
                    {t("search.filters")}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="overflow-y-auto">
                  <SheetTitle>{t("search.filters")}</SheetTitle>
                  <div className="mt-4">
                    <FilterContent selectedTypes={selectedTypes} setSelectedTypes={setSelectedTypes} selectedTimes={selectedTimes} setSelectedTimes={setSelectedTimes} minRating={minRating} setMinRating={setMinRating} priceRange={priceRange} onClearAll={clearAllFilters} />
                  </div>
                </SheetContent>
              </Sheet>
            </div>
            <div className="relative">
              <Button variant="outline" size="sm" onClick={() => setShowSortMenu(!showSortMenu)} data-testid="button-sort">
                <ArrowUpDown className="h-4 w-4" />
                {sortLabels[sortBy]}
                <ChevronDown className="h-3 w-3" />
              </Button>
              {showSortMenu && (
                <div className="absolute right-0 top-full mt-1 bg-card border rounded-md shadow-lg z-20 min-w-[180px]">
                  {(Object.entries(sortLabels) as [SortOption, string][]).map(([key, label]) => (
                    <button key={key} className={`w-full text-left px-3 py-2 text-sm hover-elevate ${sortBy === key ? "font-semibold" : ""}`} onClick={() => { setSortBy(key); setShowSortMenu(false); }} data-testid={`sort-option-${key}`}>
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <aside className="hidden lg:block w-64 shrink-0" data-testid="filter-sidebar">
            <Card>
              <CardContent className="p-4">
                <h2 className="font-semibold mb-4 flex items-center gap-2"><Filter className="h-4 w-4" />{t("search.filters")}</h2>
                <FilterContent selectedTypes={selectedTypes} setSelectedTypes={setSelectedTypes} selectedTimes={selectedTimes} setSelectedTimes={setSelectedTimes} minRating={minRating} setMinRating={setMinRating} priceRange={priceRange} onClearAll={clearAllFilters} />
              </CardContent>
            </Card>
          </aside>

          <div className="flex-1 space-y-3" data-testid="bus-results-list">
            {isLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <Card key={i} data-testid={`skeleton-bus-${i}`}>
                  <CardContent className="p-4">
                    <div className="animate-pulse space-y-3">
                      <div className="flex items-start justify-between gap-4"><div className="flex-1 space-y-2"><div className="h-4 bg-muted rounded w-2/3" /><div className="h-3 bg-muted rounded w-1/3" /></div><div className="h-6 bg-muted rounded w-16" /></div>
                      <div className="flex items-center gap-4"><div className="h-3 bg-muted rounded w-16" /><div className="h-3 bg-muted rounded w-8" /><div className="h-3 bg-muted rounded w-16" /><div className="h-3 bg-muted rounded w-20" /></div>
                      <div className="flex items-center justify-between"><div className="flex gap-2"><div className="h-3 bg-muted rounded w-12" /><div className="h-3 bg-muted rounded w-12" /></div><div className="h-9 bg-muted rounded w-24" /></div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : filteredBuses.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <Bus className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
                  <p className="font-medium" data-testid="text-no-results">{t("search.noResults")}</p>
                  <p className="text-sm text-muted-foreground mt-1">Try adjusting your search or filters</p>
                  <Button variant="outline" size="sm" className="mt-4" onClick={clearAllFilters} data-testid="button-clear-empty-filters">Clear Filters</Button>
                  <div className="mt-6 text-left">
                    <p className="text-sm font-medium mb-3">Try these popular routes:</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {popularRoutes.slice(0, 4).map((route, i) => (
                        <Button key={i} variant="outline" size="sm" className="justify-start" onClick={() => setLocation(`/search?from=${encodeURIComponent(route.from)}&to=${encodeURIComponent(route.to)}&date=${date}`)} data-testid={`button-suggested-route-${i}`}>
                          <MapPin className="h-3.5 w-3.5 shrink-0" />
                          {route.from} to {route.to}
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
                  <Card key={bus.id} className="hover-elevate" data-testid={`card-bus-${bus.id}`}>
                    <CardContent className="p-4">
                      <div className="flex flex-col md:flex-row md:items-center gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 flex-wrap">
                            <div>
                              <h3 className="font-semibold text-sm truncate" data-testid={`text-bus-name-${bus.id}`}>{bus.name}</h3>
                              <p className="text-xs text-muted-foreground" data-testid={`text-bus-operator-${bus.id}`}>{bus.operator}</p>
                            </div>
                            <div className="flex items-center gap-1">
                              <Badge variant="secondary" className="no-default-hover-elevate shrink-0" data-testid={`badge-bus-type-${bus.id}`}>{bus.type}</Badge>
                              {isLowSeats && (
                                <Badge variant="destructive" className="no-default-hover-elevate shrink-0 text-[10px]" data-testid={`badge-low-seats-${bus.id}`}>
                                  <AlertTriangle className="h-2.5 w-2.5 mr-0.5" />
                                  {bus.seatsAvailable} {t("search.seatsLeft")}
                                </Badge>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-4 mt-3 flex-wrap">
                            <div className="text-center" data-testid={`text-departure-${bus.id}`}>
                              <p className="font-semibold text-lg leading-tight">{bus.departureTime}</p>
                              <p className="text-xs text-muted-foreground">{bus.from}</p>
                            </div>
                            <div className="flex flex-col items-center gap-0.5 text-muted-foreground">
                              <span className="text-xs" data-testid={`text-duration-${bus.id}`}>{bus.duration}</span>
                              <div className="w-16 h-px bg-border" />
                            </div>
                            <div className="text-center" data-testid={`text-arrival-${bus.id}`}>
                              <p className="font-semibold text-lg leading-tight">{bus.arrivalTime}</p>
                              <p className="text-xs text-muted-foreground">{bus.to}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 mt-3 flex-wrap">
                            <div className="flex items-center gap-1" data-testid={`text-rating-${bus.id}`}>
                              <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm font-medium">{bus.rating}</span>
                              <span className="text-xs text-muted-foreground">({bus.totalRatings.toLocaleString()})</span>
                            </div>
                            <div className={`flex items-center gap-1 text-sm ${isLowSeats ? "text-red-500 font-medium" : "text-muted-foreground"}`}>
                              <Armchair className="h-3.5 w-3.5" />
                              <span data-testid={`text-seats-${bus.id}`}>{bus.seatsAvailable} {t("search.seatsLeft")}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 mt-2 flex-wrap">
                            {bus.amenities.map((amenity) => {
                              const IconComponent = amenityIconMap[amenity] || BatteryCharging;
                              return (
                                <div key={amenity} className="flex items-center gap-1 text-xs text-muted-foreground" title={amenity} data-testid={`amenity-${amenity.toLowerCase().replace(/\s+/g, "-")}-${bus.id}`}>
                                  <IconComponent className="h-3 w-3" />
                                  <span className="hidden sm:inline">{amenity}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        <div className="flex md:flex-col items-center md:items-end justify-between gap-2 md:gap-3 shrink-0">
                          <div className="text-right" data-testid={`text-price-${bus.id}`}>
                            {surgeLabel && (
                              <div className="flex items-center gap-1 text-[10px] text-orange-600 dark:text-orange-400 mb-0.5 justify-end">
                                <TrendingUp className="h-2.5 w-2.5" />
                                {surgeLabel}
                              </div>
                            )}
                            <div className="flex items-center gap-0.5">
                              <IndianRupee className="h-4 w-4" />
                              <span className="text-xl font-bold">{dynamicPrice}</span>
                            </div>
                            {surgeLabel && <p className="text-[10px] text-muted-foreground line-through">Rs.{bus.price}</p>}
                          </div>
                          <div className="flex flex-col gap-1">
                            <Button onClick={() => setLocation(`/book/${bus.id}`)} data-testid={`button-view-seats-${bus.id}`}>
                              {t("search.viewSeats")}
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => toggleCompare(bus)}
                              className={isInCompare ? "border-primary" : ""}
                              data-testid={`button-toggle-compare-${bus.id}`}
                            >
                              <GitCompare className="h-3.5 w-3.5" />
                              {isInCompare ? "Added" : t("search.compare")}
                            </Button>
                          </div>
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

      <Footer />
    </div>
  );
}
