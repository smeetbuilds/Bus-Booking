import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { mockBookings } from "@/lib/mock-data";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import {
  Search,
  Ticket,
  Bus,
  MapPin,
  Clock,
  User,
  Armchair,
  ArrowRight,
  IndianRupee,
  CheckCircle,
  XCircle,
  AlertCircle,
  RotateCcw,
} from "lucide-react";
import { useLocation } from "wouter";

const statusConfig: Record<string, { icon: typeof CheckCircle; color: string; label: string }> = {
  confirmed: { icon: CheckCircle, color: "text-green-600 dark:text-green-400", label: "Confirmed" },
  completed: { icon: CheckCircle, color: "text-blue-600 dark:text-blue-400", label: "Completed" },
  cancelled: { icon: XCircle, color: "text-red-600 dark:text-red-400", label: "Cancelled" },
  pending: { icon: AlertCircle, color: "text-yellow-600 dark:text-yellow-400", label: "Pending" },
};

export default function TrackPNRPage() {
  const [pnr, setPnr] = useState("");
  const [searchedBooking, setSearchedBooking] = useState<typeof mockBookings[0] | null>(null);
  const [searched, setSearched] = useState(false);
  const [, setLocation] = useLocation();

  const handleSearch = () => {
    if (!pnr.trim()) return;
    const found = mockBookings.find(
      (b) => b.pnr.toLowerCase() === pnr.trim().toLowerCase()
    );
    setSearchedBooking(found || null);
    setSearched(true);
  };

  const StatusIcon = searchedBooking
    ? statusConfig[searchedBooking.status]?.icon || AlertCircle
    : AlertCircle;

  return (
    <div className="min-h-screen bg-background flex flex-col pb-mobile-nav md:pb-0">
      <Navbar showBack />

      <div
        className="py-10 px-4 text-center"
        style={{
          background: "linear-gradient(135deg, hsl(357 62% 55%) 0%, hsl(357 62% 35%) 100%)",
        }}
      >
        <Ticket className="h-10 w-10 text-white mx-auto mb-3" />
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-2" data-testid="text-track-title">
          Track Your Booking
        </h1>
        <p className="text-white/80 mb-6">Enter your PNR number to check booking status</p>
        <div className="max-w-md mx-auto flex gap-2">
          <Input
            data-testid="input-pnr"
            placeholder="Enter PNR number (e.g., PNR2024001)"
            className="bg-white dark:bg-card"
            value={pnr}
            onChange={(e) => setPnr(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <Button onClick={handleSearch} data-testid="button-search-pnr">
            <Search className="h-4 w-4" />
            Track
          </Button>
        </div>
      </div>

      <div className="flex-1 max-w-3xl mx-auto px-4 py-8 w-full">
        {searched && !searchedBooking && (
          <Card data-testid="card-pnr-not-found">
            <CardContent className="p-8 text-center">
              <Search className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
              <p className="font-medium">No booking found</p>
              <p className="text-sm text-muted-foreground mt-1">
                Please check your PNR number and try again
              </p>
              <p className="text-xs text-muted-foreground mt-3">
                Try: PNR2024001, PNR2024002, PNR2024003, PNR2024004, PNR2024005
              </p>
            </CardContent>
          </Card>
        )}

        {searchedBooking && (
          <div className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Ticket className="h-5 w-5" />
                Booking Details
              </h2>
              <Badge
                variant={searchedBooking.status === "cancelled" ? "destructive" : "secondary"}
                className="no-default-hover-elevate"
                data-testid="badge-booking-status"
              >
                <StatusIcon className={`h-3.5 w-3.5 mr-1 ${statusConfig[searchedBooking.status]?.color}`} />
                {statusConfig[searchedBooking.status]?.label}
              </Badge>
            </div>

            <Card data-testid="card-booking-info">
              <CardContent className="p-5 space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <Badge variant="outline" data-testid="text-pnr">
                    {searchedBooking.pnr}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    Booked: {new Date(searchedBooking.bookedAt).toLocaleDateString("en-IN")}
                  </span>
                </div>

                <Separator />

                <div className="flex items-center gap-2 flex-wrap">
                  <Bus className="text-muted-foreground shrink-0 h-4 w-4" />
                  <span className="font-medium text-sm" data-testid="text-bus-name">
                    {searchedBooking.busName}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    by {searchedBooking.operator}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm flex-wrap">
                  <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
                  <span data-testid="text-route-from">{searchedBooking.from}</span>
                  <ArrowRight className="h-3 w-3 text-muted-foreground" />
                  <span data-testid="text-route-to">{searchedBooking.to}</span>
                </div>

                <div className="flex items-center gap-4 text-sm flex-wrap">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="h-4 w-4 shrink-0" />
                    <span data-testid="text-time">
                      {searchedBooking.departureTime} - {searchedBooking.arrivalTime}
                    </span>
                  </div>
                  <span className="text-muted-foreground" data-testid="text-date">
                    Date: {searchedBooking.date}
                  </span>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">Passengers</span>
                  </div>
                  {searchedBooking.passengers.map((p, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between text-sm pl-6 flex-wrap gap-1"
                      data-testid={`text-passenger-${i}`}
                    >
                      <span>{p.name} ({p.age}, {p.gender})</span>
                      <Badge variant="outline" className="text-xs">
                        Seat {p.seatNumber}
                      </Badge>
                    </div>
                  ))}
                </div>

                <Separator />

                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <IndianRupee className="h-4 w-4" />
                    <span>Total Amount</span>
                  </div>
                  <span className="text-lg font-bold" data-testid="text-total-amount">
                    Rs. {searchedBooking.totalAmount}
                  </span>
                </div>

                <div className="text-xs text-muted-foreground">
                  Payment: {searchedBooking.paymentMethod}
                </div>
              </CardContent>
            </Card>

            {searchedBooking.status === "confirmed" && (
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setLocation("/bus-tracking")}
                  data-testid="button-track-bus"
                >
                  <Bus className="h-4 w-4" />
                  Track Bus
                </Button>
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setLocation("/cancel")}
                  data-testid="button-cancel-booking"
                >
                  <RotateCcw className="h-4 w-4" />
                  Cancel Booking
                </Button>
              </div>
            )}
          </div>
        )}

        {!searched && (
          <Card>
            <CardContent className="p-8 text-center">
              <Search className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
              <p className="font-medium" data-testid="text-enter-pnr">
                Enter your PNR to get started
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Your PNR number was shared via email and SMS at the time of booking
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      <Footer />
    </div>
  );
}
