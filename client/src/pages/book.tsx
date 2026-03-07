import { useState, useMemo } from "react";
import { useParams, useLocation } from "wouter";
import { buses, generateSeats, routes, type Seat } from "@/lib/mock-data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import BookingStepper from "@/components/booking-stepper";
import RouteMap from "@/components/route-map";
import { useLanguage } from "@/lib/language-context";
import { useToast } from "@/hooks/use-toast";
import {
  ArrowRight,
  Clock,
  MapPin,
  Star,
  Bus,
  CircleDot,
  X,
  ShieldCheck,
  AlertCircle,
  ThumbsUp,
  User,
  Bell,
  Mail,
} from "lucide-react";

const MAX_SEATS = 6;

function SeatLegend() {
  return (
    <div className="flex flex-wrap items-center gap-4 text-sm" data-testid="seat-legend">
      <div className="flex items-center gap-1.5">
        <div className="w-5 h-5 rounded-sm border border-border bg-background" />
        <span className="text-muted-foreground">Available</span>
      </div>
      <div className="flex items-center gap-1.5">
        <div className="w-5 h-5 rounded-sm" style={{ backgroundColor: "#4ECDC4" }} />
        <span className="text-muted-foreground">Selected</span>
      </div>
      <div className="flex items-center gap-1.5">
        <div className="w-5 h-5 rounded-sm bg-muted border border-border" />
        <span className="text-muted-foreground">Booked (Male)</span>
      </div>
      <div className="flex items-center gap-1.5">
        <div className="w-5 h-5 rounded-sm border border-pink-300 dark:border-pink-700" style={{ backgroundColor: "rgb(251 207 232)" }} />
        <span className="text-muted-foreground">Booked (Female)</span>
      </div>
    </div>
  );
}

function SteeringWheel() {
  return (
    <div className="flex justify-end pr-2 pb-2 mb-2 border-b border-border">
      <div className="w-8 h-8 rounded-full border-2 border-muted-foreground flex items-center justify-center">
        <CircleDot className="w-4 h-4 text-muted-foreground" />
      </div>
    </div>
  );
}

function WaitlistCard({ busName }: { busName: string }) {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const handleJoinWaitlist = () => {
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast({ title: "Please enter a valid email", variant: "destructive" });
      return;
    }
    setJoined(true);
    toast({ title: "You're on the waitlist!", description: `We'll notify you at ${email} when seats become available.` });
  };

  if (joined) {
    return (
      <Card data-testid="waitlist-card">
        <CardContent className="p-4 text-center">
          <Bell className="h-8 w-8 text-primary mx-auto mb-2" />
          <p className="font-medium text-sm">You're on the waitlist!</p>
          <p className="text-xs text-muted-foreground mt-1">We'll email you when seats open up for {busName}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card data-testid="waitlist-card">
      <CardContent className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <Bell className="h-4 w-4 text-primary" />
          <span className="font-medium text-sm">Bus fully booked? Join the waitlist!</span>
        </div>
        <p className="text-xs text-muted-foreground mb-3">Get notified when seats become available</p>
        <div className="flex gap-2">
          <Input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} data-testid="input-waitlist-email" />
          <Button size="sm" onClick={handleJoinWaitlist} data-testid="button-join-waitlist">
            <Mail className="h-3.5 w-3.5" />
            Notify Me
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function BookPage() {
  const params = useParams<{ busId: string }>();
  const [, setLocation] = useLocation();
  const { t } = useLanguage();
  const { toast } = useToast();

  const bus = buses.find((b) => b.id === params.busId);

  const allSeats = useMemo(() => {
    if (!bus) return [];
    return generateSeats(bus);
  }, [bus?.id]);

  const [selectedSeatIds, setSelectedSeatIds] = useState<string[]>([]);
  const [boardingPoint, setBoardingPoint] = useState<string>("");
  const [droppingPoint, setDroppingPoint] = useState<string>("");

  if (!bus) {
    return (
      <div className="flex items-center justify-center min-h-screen" data-testid="bus-not-found">
        <Card>
          <CardContent className="p-6">
            <p className="text-lg font-medium">Bus not found</p>
            <Button
              variant="outline"
              className="mt-4"
              data-testid="button-go-back"
              onClick={() => setLocation("/")}
            >
              Go Back
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const isSleeper = bus.type.includes("Sleeper");
  const cols = isSleeper ? 4 : 5;
  const aisleCol = 2;

  const lowerSeats = allSeats.filter((s) => s.deck === "lower");
  const upperSeats = allSeats.filter((s) => s.deck === "upper");

  const selectedSeats = allSeats.filter((s) => selectedSeatIds.includes(s.id));
  const totalPrice = selectedSeats.reduce((sum, s) => sum + s.price, 0);

  function toggleSeat(seat: Seat) {
    if (seat.status === "booked" || seat.status === "blocked") return;

    setSelectedSeatIds((prev) => {
      if (prev.includes(seat.id)) {
        return prev.filter((id) => id !== seat.id);
      }
      if (prev.length >= MAX_SEATS) return prev;
      return [...prev, seat.id];
    });
  }

  function removeSeat(seatId: string) {
    setSelectedSeatIds((prev) => prev.filter((id) => id !== seatId));
  }

  function handleContinue() {
    if (!bus) return;
    const seatNumbers = selectedSeats.map((s) => s.number).join(",");
    const seatPrices = selectedSeats.map((s) => s.price).join(",");
    const seatIds = selectedSeats.map((s) => s.id).join(",");
    const searchParams = new URLSearchParams({
      busId: bus.id,
      seats: seatNumbers,
      seatIds: seatIds,
      prices: seatPrices,
      total: totalPrice.toString(),
      boarding: boardingPoint,
      dropping: droppingPoint,
    });
    setLocation(`/passenger-details?${searchParams.toString()}`);
  }

  function getSeatStyle(seat: Seat) {
    const isSelected = selectedSeatIds.includes(seat.id);

    if (isSelected) {
      return {
        backgroundColor: "#4ECDC4",
        color: "#ffffff",
        borderColor: "#3dbdb5",
        cursor: "pointer",
      };
    }

    if (seat.status === "booked") {
      if (seat.gender === "female") {
        return {
          backgroundColor: "rgb(251 207 232)",
          color: "rgb(157 23 77)",
          borderColor: "rgb(244 114 182)",
          cursor: "not-allowed",
        };
      }
      return {
        backgroundColor: "var(--color-muted, #e5e7eb)",
        color: "var(--color-muted-foreground, #9ca3af)",
        borderColor: "var(--color-border, #d1d5db)",
        cursor: "not-allowed",
      };
    }

    return {
      backgroundColor: "var(--color-background, #ffffff)",
      borderColor: "var(--color-border, #d1d5db)",
      cursor: "pointer",
    };
  }

  function renderSeatGrid(seats: Seat[], deck: "lower" | "upper") {
    const maxRow = seats.length > 0 ? Math.max(...seats.map((s) => s.row)) : 0;

    const rows: Seat[][] = [];
    for (let r = 0; r <= maxRow; r++) {
      const rowSeats: Seat[] = [];
      for (let c = 0; c < cols; c++) {
        if (c === aisleCol) continue;
        const seat = seats.find((s) => s.row === r && s.col === c);
        if (seat) rowSeats.push(seat);
      }
      rows.push(rowSeats);
    }

    const leftCols = Array.from({ length: aisleCol }, (_, i) => i);
    const rightCols = Array.from({ length: cols - aisleCol - 1 }, (_, i) => i + aisleCol + 1);

    return (
      <div className="overflow-x-auto" data-testid={`seat-grid-${deck}`}>
        <div
          className="inline-block rounded-md border border-border p-3 min-w-[280px]"
          style={{ backgroundColor: "var(--color-card, #fff)" }}
        >
          <SteeringWheel />

          <div className="space-y-1.5">
            {rows.map((_, rowIdx) => (
              <div key={rowIdx} className="flex items-center gap-1">
                {leftCols.map((colIdx) => {
                  const seat = seats.find(
                    (s) => s.row === rowIdx && s.col === colIdx
                  );
                  if (!seat) return <div key={colIdx} className={isSleeper ? "w-16 h-10" : "w-10 h-10"} />;
                  return renderSingleSeat(seat);
                })}

                <div className={isSleeper ? "w-6" : "w-8"} />

                {rightCols.map((colIdx) => {
                  const seat = seats.find(
                    (s) => s.row === rowIdx && s.col === colIdx
                  );
                  if (!seat) return <div key={colIdx} className={isSleeper ? "w-16 h-10" : "w-10 h-10"} />;
                  return renderSingleSeat(seat);
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  function renderSingleSeat(seat: Seat) {
    const isSelected = selectedSeatIds.includes(seat.id);
    const isBooked = seat.status === "booked" || seat.status === "blocked";
    const style = getSeatStyle(seat);

    return (
      <button
        key={seat.id}
        data-testid={`seat-${seat.number}`}
        className={`
          flex items-center justify-center rounded-sm border text-xs font-medium
          transition-colors select-none
          ${isSleeper ? "w-16 h-10" : "w-10 h-10"}
          ${isBooked ? "opacity-80" : ""}
        `}
        style={style}
        disabled={isBooked}
        onClick={() => toggleSeat(seat)}
        title={
          isBooked
            ? `Seat ${seat.number} - Booked`
            : isSelected
              ? `Seat ${seat.number} - Selected`
              : `Seat ${seat.number} - Rs.${seat.price}`
        }
      >
        {seat.number}
      </button>
    );
  }

  const mockReviews = [
    { name: "Rahul M.", rating: 5, comment: "Very comfortable journey. Clean bus and on-time departure.", date: "2 days ago" },
    { name: "Priya S.", rating: 4, comment: "Good service. Slightly delayed but comfortable seats.", date: "1 week ago" },
    { name: "Amit K.", rating: 5, comment: "Best bus operator on this route. Highly recommended!", date: "2 weeks ago" },
    { name: "Sneha R.", rating: 3, comment: "Average experience. AC could have been better.", date: "3 weeks ago" },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col pb-mobile-nav md:pb-0" data-testid="page-book">
      <Navbar showBack />
      <div className="max-w-6xl mx-auto p-4 space-y-4 w-full flex-1">
        <BookingStepper currentStep={0} />
        <Card data-testid="bus-info-header">
          <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-4 pb-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <Bus className="w-5 h-5 text-muted-foreground" />
                <CardTitle className="text-xl" data-testid="text-bus-name">
                  {bus.name}
                </CardTitle>
              </div>
              <p className="text-sm text-muted-foreground" data-testid="text-bus-operator">
                {bus.operator}
              </p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="secondary" data-testid="badge-bus-type">
                {bus.type}
              </Badge>
              <Badge variant="outline" data-testid="badge-bus-rating">
                <Star className="w-3 h-3 mr-1 fill-current" />
                {bus.rating}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-center gap-3 flex-wrap text-sm">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span data-testid="text-route-from">{bus.from}</span>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground" />
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span data-testid="text-route-to">{bus.to}</span>
              </div>
              <div className="flex items-center gap-1.5 ml-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span data-testid="text-departure">{bus.departureTime}</span>
                <span className="text-muted-foreground">-</span>
                <span data-testid="text-arrival">{bus.arrivalTime}</span>
                <span className="text-muted-foreground">({bus.duration})</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-4">
            <Card>
              <CardContent className="p-4 space-y-4">
                <SeatLegend />

                {bus.hasUpperDeck ? (
                  <Tabs defaultValue="lower" data-testid="deck-tabs">
                    <TabsList data-testid="deck-tabs-list">
                      <TabsTrigger value="lower" data-testid="tab-lower-deck">
                        Lower Deck
                      </TabsTrigger>
                      <TabsTrigger value="upper" data-testid="tab-upper-deck">
                        Upper Deck
                      </TabsTrigger>
                    </TabsList>
                    <TabsContent value="lower">
                      {renderSeatGrid(lowerSeats, "lower")}
                    </TabsContent>
                    <TabsContent value="upper">
                      {renderSeatGrid(upperSeats, "upper")}
                    </TabsContent>
                  </Tabs>
                ) : (
                  <div>
                    <p className="text-sm font-medium mb-2 text-muted-foreground">
                      Lower Deck
                    </p>
                    {renderSeatGrid(lowerSeats, "lower")}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card data-testid="boarding-dropping-card">
              <CardContent className="p-4 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Boarding Point</label>
                    <Select
                      value={boardingPoint}
                      onValueChange={setBoardingPoint}
                    >
                      <SelectTrigger data-testid="select-boarding-point">
                        <SelectValue placeholder="Select boarding point" />
                      </SelectTrigger>
                      <SelectContent>
                        {bus.boardingPoints.map((point) => (
                          <SelectItem
                            key={point}
                            value={point}
                            data-testid={`boarding-option-${point}`}
                          >
                            {point}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Dropping Point</label>
                    <Select
                      value={droppingPoint}
                      onValueChange={setDroppingPoint}
                    >
                      <SelectTrigger data-testid="select-dropping-point">
                        <SelectValue placeholder="Select dropping point" />
                      </SelectTrigger>
                      <SelectContent>
                        {bus.droppingPoints.map((point) => (
                          <SelectItem
                            key={point}
                            value={point}
                            data-testid={`dropping-option-${point}`}
                          >
                            {point}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-32 hidden lg:block" data-testid="selected-seats-panel">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Selected Seats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedSeats.length === 0 ? (
                  <p
                    className="text-sm text-muted-foreground"
                    data-testid="text-no-seats-selected"
                  >
                    No seats selected. Click on available seats to select
                    (max {MAX_SEATS}).
                  </p>
                ) : (
                  <div className="space-y-2">
                    {selectedSeats.map((seat) => (
                      <div
                        key={seat.id}
                        className="flex items-center justify-between gap-2 rounded-md border border-border p-2"
                        data-testid={`selected-seat-${seat.number}`}
                      >
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="outline"
                            style={{
                              backgroundColor: "#4ECDC4",
                              color: "#fff",
                              borderColor: "#3dbdb5",
                            }}
                          >
                            {seat.number}
                          </Badge>
                          <span className="text-sm capitalize text-muted-foreground">
                            {seat.type}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">
                            Rs.{seat.price}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeSeat(seat.id)}
                            data-testid={`button-remove-seat-${seat.number}`}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {selectedSeats.length > 0 && (
                  <div className="space-y-3 pt-2 border-t border-border">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm text-muted-foreground">
                        {selectedSeats.length} Seat{selectedSeats.length > 1 ? "s" : ""}
                      </span>
                      <span
                        className="text-lg font-semibold"
                        data-testid="text-total-price"
                      >
                        Rs.{totalPrice}
                      </span>
                    </div>
                    <Button
                      className="w-full"
                      disabled={!boardingPoint || !droppingPoint}
                      onClick={handleContinue}
                      data-testid="button-continue"
                    >
                      Continue
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                    {(!boardingPoint || !droppingPoint) && (
                      <p className="text-xs text-muted-foreground text-center">
                        Please select boarding and dropping points
                      </p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        <Card data-testid="cancellation-policy">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-muted-foreground" />
              Cancellation Policy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-sm">
                <AlertCircle className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium">Before 24 hours of departure</p>
                  <p className="text-muted-foreground">Full refund (minus Rs.50 processing fee)</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <AlertCircle className="w-4 h-4 text-yellow-600 dark:text-yellow-400 mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium">12-24 hours before departure</p>
                  <p className="text-muted-foreground">50% refund of ticket fare</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium">Less than 12 hours before departure</p>
                  <p className="text-muted-foreground">No refund applicable</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <RouteMap
          from={bus.from}
          to={bus.to}
          boardingPoints={bus.boardingPoints}
          droppingPoints={bus.droppingPoints}
          duration={bus.duration}
        />

        <WaitlistCard busName={bus.name} />

        {/* Mobile sticky bottom bar */}
        {selectedSeats.length > 0 && (
          <div className="md:hidden fixed bottom-[calc(var(--bottom-nav-height)+env(safe-area-inset-bottom))] left-0 right-0 z-30 px-4 pb-2">
            <div className="bg-card border rounded-xl shadow-xl p-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-muted-foreground">{selectedSeats.length} seat{selectedSeats.length > 1 ? "s" : ""} · {selectedSeats.map(s => s.number).join(", ")}</p>
                <p className="font-bold text-lg text-primary" data-testid="text-total-price-mobile">Rs.{totalPrice}</p>
              </div>
              <Button
                className="font-semibold gap-1"
                disabled={!boardingPoint || !droppingPoint}
                onClick={handleContinue}
                data-testid="button-continue-mobile"
              >
                Continue
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
            {(!boardingPoint || !droppingPoint) && (
              <p className="text-[10px] text-muted-foreground text-center mt-1">Select boarding and dropping points first</p>
            )}
          </div>
        )}

        <Card data-testid="reviews-section">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <CardTitle className="text-lg flex items-center gap-2">
                <ThumbsUp className="w-5 h-5 text-muted-foreground" />
                Passenger Reviews
              </CardTitle>
              <Badge variant="secondary">
                <Star className="w-3 h-3 mr-1 fill-current" />
                {bus.rating} / 5
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockReviews.map((review, idx) => (
                <div key={idx} className="flex gap-3" data-testid={`review-${idx}`}>
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0">
                    <User className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-medium">{review.name}</span>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">{review.date}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{review.comment}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
}
