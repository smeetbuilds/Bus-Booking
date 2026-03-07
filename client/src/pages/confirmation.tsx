import { useMemo } from "react";
import { useSearch, useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { buses } from "@/lib/mock-data";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import BookingStepper from "@/components/booking-stepper";
import {
  CheckCircle,
  Download,
  Bus,
  MapPin,
  Clock,
  Armchair,
  Navigation,
  ArrowRight,
  User,
  IndianRupee,
  Ticket,
} from "lucide-react";

export default function Confirmation() {
  const search = useSearch();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const params = new URLSearchParams(search);

  const busId = params.get("busId") || "";
  const seatsParam = params.get("seats") || "";
  const totalAmount = params.get("totalAmount") || "0";
  const seatNumbers = seatsParam.split(",").filter(Boolean);

  const bus = buses.find((b) => b.id === busId);

  const pnr = useMemo(() => {
    const digits = Math.floor(100000000 + Math.random() * 900000000);
    return `PNR${digits}`;
  }, []);

  const mockPassengers = seatNumbers.map((seat, i) => {
    const names = [
      "Rajesh Kumar",
      "Priya Sharma",
      "Amit Singh",
      "Sneha Reddy",
      "Vikram Patel",
    ];
    return {
      name: names[i % names.length],
      seatNumber: seat,
    };
  });

  const today = new Date();
  const travelDate = new Date(today);
  travelDate.setDate(travelDate.getDate() + 3);
  const formattedDate = travelDate.toLocaleDateString("en-IN", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-background flex flex-col pb-mobile-nav md:pb-0">
      <Navbar />
      <BookingStepper currentStep={3} />

      <div className="flex-1 max-w-3xl mx-auto p-4 space-y-6 w-full">
        <div className="flex flex-col items-center text-center space-y-3 py-6">
          <div className="relative">
            <div className="h-20 w-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center animate-bounce">
              <CheckCircle className="h-12 w-12 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <h1
            className="text-2xl font-bold"
            data-testid="text-booking-confirmed"
          >
            Booking Confirmed!
          </h1>
          <p className="text-muted-foreground" data-testid="text-confirmation-message">
            Your bus ticket has been booked successfully
          </p>
          <Badge variant="secondary" data-testid="badge-pnr">
            {pnr}
          </Badge>
        </div>

        <Card data-testid="card-booking-details">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2 flex-wrap">
              <Ticket className="h-4 w-4" />
              Booking Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {bus && (
              <>
                <div className="flex items-center gap-2 flex-wrap">
                  <Bus className="text-muted-foreground shrink-0" />
                  <div>
                    <p className="font-medium" data-testid="text-bus-name">
                      {bus.name}
                    </p>
                    <p className="text-sm text-muted-foreground" data-testid="text-operator">
                      {bus.operator}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm flex-wrap">
                  <MapPin className="text-muted-foreground shrink-0" />
                  <span data-testid="text-route">
                    {bus.from}
                  </span>
                  <ArrowRight className="h-3 w-3 text-muted-foreground" />
                  <span>{bus.to}</span>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground flex-wrap">
                  <Clock className="shrink-0" />
                  <span data-testid="text-departure">{bus.departureTime}</span>
                  <span>-</span>
                  <span data-testid="text-arrival">{bus.arrivalTime}</span>
                  <span>({bus.duration})</span>
                </div>
              </>
            )}

            <div className="text-sm text-muted-foreground" data-testid="text-date">
              Date: {formattedDate}
            </div>

            <Separator />

            <div className="flex items-center gap-2 text-sm flex-wrap">
              <Armchair className="text-muted-foreground shrink-0" />
              <span className="text-muted-foreground">Seats:</span>
              <div className="flex gap-1 flex-wrap">
                {seatNumbers.map((seat) => (
                  <Badge key={seat} variant="outline" data-testid={`badge-seat-${seat}`}>
                    {seat}
                  </Badge>
                ))}
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <User className="text-muted-foreground shrink-0" />
                <span className="text-muted-foreground font-medium">Passengers</span>
              </div>
              {mockPassengers.map((p, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between text-sm pl-6 flex-wrap gap-1"
                  data-testid={`text-passenger-${i}`}
                >
                  <span>{p.name}</span>
                  <Badge variant="outline" className="text-xs">
                    Seat {p.seatNumber}
                  </Badge>
                </div>
              ))}
            </div>

            <Separator />

            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <IndianRupee className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Total Paid</span>
              </div>
              <span className="text-lg font-bold" data-testid="text-total-amount">
                Rs. {totalAmount}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-dashed border-2" data-testid="card-boarding-pass">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <Ticket className="text-muted-foreground" />
                <span className="font-semibold text-sm">Boarding Pass</span>
              </div>
              <Badge variant="secondary" data-testid="badge-status">
                Confirmed
              </Badge>
            </div>

            {bus && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground text-xs">From</p>
                    <p className="font-medium" data-testid="text-boarding-from">
                      {bus.from}
                    </p>
                    <p className="text-muted-foreground text-xs">
                      {bus.departureTime}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-muted-foreground text-xs">To</p>
                    <p className="font-medium" data-testid="text-boarding-to">
                      {bus.to}
                    </p>
                    <p className="text-muted-foreground text-xs">
                      {bus.arrivalTime}
                    </p>
                  </div>
                </div>

                <Separator className="border-dashed" />

                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground text-xs">PNR</p>
                    <p className="font-medium text-xs" data-testid="text-boarding-pnr">
                      {pnr}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs">Date</p>
                    <p className="font-medium text-xs">{formattedDate}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-muted-foreground text-xs">Seats</p>
                    <p className="font-medium text-xs">
                      {seatNumbers.join(", ")}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            data-testid="button-download-ticket"
            variant="outline"
            className="flex-1"
            onClick={() => toast({ title: "Download feature coming soon!", description: "Your e-ticket will be sent to your registered email." })}
          >
            <Download className="mr-1" />
            Download Ticket
          </Button>
          <Button
            data-testid="button-book-another"
            className="flex-1"
            onClick={() => setLocation("/")}
          >
            Book Another Bus
            <ArrowRight />
          </Button>
        </div>

        <div className="text-center">
          <Button
            data-testid="button-track-bus"
            variant="ghost"
            className="text-muted-foreground"
            onClick={() => setLocation("/bus-tracking")}
          >
            <Navigation className="mr-1" />
            Track your bus
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
