import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { mockBookings } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import {
  RotateCcw,
  Search,
  Bus,
  MapPin,
  Clock,
  IndianRupee,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Info,
} from "lucide-react";

const cancellationReasons = [
  "Change in travel plans",
  "Found a better option",
  "Personal emergency",
  "Wrong date/route selected",
  "Bus operator issue",
  "Other",
];

const policyTable = [
  { window: "More than 24 hours before departure", fee: "10%", refund: "90%" },
  { window: "12-24 hours before departure", fee: "25%", refund: "75%" },
  { window: "6-12 hours before departure", fee: "50%", refund: "50%" },
  { window: "Less than 6 hours before departure", fee: "100%", refund: "0%" },
];

export default function CancelBookingPage() {
  const { toast } = useToast();
  const [pnr, setPnr] = useState("");
  const [booking, setBooking] = useState<typeof mockBookings[0] | null>(null);
  const [searched, setSearched] = useState(false);
  const [reason, setReason] = useState("");
  const [comments, setComments] = useState("");
  const [cancelled, setCancelled] = useState(false);

  const handleSearch = () => {
    if (!pnr.trim()) return;
    const found = mockBookings.find(
      (b) => b.pnr.toLowerCase() === pnr.trim().toLowerCase() && b.status === "confirmed"
    );
    setBooking(found || null);
    setSearched(true);
    setCancelled(false);
  };

  const refundPercent = 75;
  const refundAmount = booking ? Math.round(booking.totalAmount * (refundPercent / 100)) : 0;
  const cancellationFee = booking ? booking.totalAmount - refundAmount : 0;

  const handleCancel = () => {
    if (!reason) {
      toast({ title: "Please select a cancellation reason", variant: "destructive" });
      return;
    }
    setCancelled(true);
    toast({ title: "Booking cancelled successfully", description: `Refund of Rs. ${refundAmount} will be processed within 5-7 days.` });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col pb-mobile-nav md:pb-0">
      <Navbar showBack />

      <div
        className="py-10 px-4 text-center"
        style={{
          background: "linear-gradient(135deg, hsl(357 62% 55%) 0%, hsl(357 62% 35%) 100%)",
        }}
      >
        <RotateCcw className="h-10 w-10 text-white mx-auto mb-3" />
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-2" data-testid="text-cancel-title">
          Cancel Booking
        </h1>
        <p className="text-white/80 mb-6">Enter your PNR to cancel and get a refund</p>
        <div className="max-w-md mx-auto flex gap-2">
          <Input
            data-testid="input-cancel-pnr"
            placeholder="Enter PNR number"
            className="bg-white dark:bg-card"
            value={pnr}
            onChange={(e) => setPnr(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <Button onClick={handleSearch} data-testid="button-find-booking">
            <Search className="h-4 w-4" />
            Find
          </Button>
        </div>
      </div>

      <div className="flex-1 max-w-3xl mx-auto px-4 py-8 w-full">
        {searched && !booking && (
          <Card data-testid="card-not-found">
            <CardContent className="p-8 text-center">
              <Search className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
              <p className="font-medium">No eligible booking found</p>
              <p className="text-sm text-muted-foreground mt-1">
                Only confirmed bookings can be cancelled. Check your PNR and try again.
              </p>
            </CardContent>
          </Card>
        )}

        {cancelled && (
          <Card data-testid="card-cancellation-success">
            <CardContent className="p-8 text-center">
              <div className="h-16 w-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-10 w-10 text-green-600 dark:text-green-400" />
              </div>
              <h2 className="text-xl font-bold mb-2">Booking Cancelled</h2>
              <p className="text-muted-foreground text-sm mb-4">
                Your booking has been cancelled successfully
              </p>
              <Card className="max-w-sm mx-auto">
                <CardContent className="p-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">PNR</span>
                    <span className="font-medium">{booking?.pnr}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Refund Amount</span>
                    <span className="font-bold text-green-600 dark:text-green-400">Rs. {refundAmount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Refund To</span>
                    <span>{booking?.paymentMethod}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Timeline</span>
                    <span>5-7 business days</span>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        )}

        {booking && !cancelled && (
          <div className="space-y-4">
            <Card data-testid="card-booking-summary">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2 flex-wrap">
                  <Bus className="h-4 w-4" />
                  Booking Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="font-medium text-sm">{booking.busName}</span>
                  <Badge variant="outline">{booking.pnr}</Badge>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 shrink-0" />
                  <span>{booking.from}</span>
                  <ArrowRight className="h-3 w-3" />
                  <span>{booking.to}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 shrink-0" />
                  <span>{booking.departureTime} - {booking.arrivalTime}</span>
                  <span>| Date: {booking.date}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <IndianRupee className="h-4 w-4 text-muted-foreground" />
                  <span className="font-bold">Rs. {booking.totalAmount}</span>
                </div>
              </CardContent>
            </Card>

            <Card data-testid="card-cancellation-policy">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2 flex-wrap">
                  <Info className="h-4 w-4" />
                  Cancellation Policy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {policyTable.map((row, i) => (
                    <div
                      key={i}
                      className={`flex items-center justify-between text-sm p-2 rounded-md ${
                        i === 1 ? "bg-primary/5 border border-primary/20" : ""
                      }`}
                      data-testid={`policy-row-${i}`}
                    >
                      <span className="text-muted-foreground">{row.window}</span>
                      <div className="flex items-center gap-4">
                        <span className="text-xs">Fee: {row.fee}</span>
                        <Badge variant="outline" className="text-xs no-default-hover-elevate">
                          Refund: {row.refund}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card data-testid="card-refund-calculation">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2 flex-wrap">
                  <IndianRupee className="h-4 w-4" />
                  Refund Calculation
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Ticket Amount</span>
                  <span>Rs. {booking.totalAmount}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Cancellation Fee (25%)</span>
                  <span className="text-red-600 dark:text-red-400">- Rs. {cancellationFee}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold">
                  <span>Refund Amount</span>
                  <span className="text-green-600 dark:text-green-400" data-testid="text-refund-amount">
                    Rs. {refundAmount}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card data-testid="card-cancel-reason">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Reason for Cancellation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <RadioGroup value={reason} onValueChange={setReason}>
                  {cancellationReasons.map((r) => (
                    <div key={r} className="flex items-center gap-2">
                      <RadioGroupItem
                        value={r}
                        id={r.replace(/\s+/g, "-")}
                        data-testid={`radio-reason-${r.replace(/\s+/g, "-").toLowerCase()}`}
                      />
                      <Label htmlFor={r.replace(/\s+/g, "-")} className="font-normal cursor-pointer text-sm">
                        {r}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
                <div className="space-y-2">
                  <Label htmlFor="comments">Additional Comments (optional)</Label>
                  <Textarea
                    id="comments"
                    data-testid="input-cancel-comments"
                    placeholder="Tell us more..."
                    rows={3}
                    value={comments}
                    onChange={(e) => setComments(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            <div className="flex items-start gap-2 text-sm text-muted-foreground bg-muted/50 p-3 rounded-md">
              <AlertTriangle className="h-4 w-4 shrink-0 text-yellow-600 dark:text-yellow-400 mt-0.5" />
              <p>
                Once cancelled, this action cannot be undone. The refund will be processed to your
                original payment method within 5-7 business days.
              </p>
            </div>

            <Button
              variant="destructive"
              className="w-full"
              size="lg"
              onClick={handleCancel}
              data-testid="button-confirm-cancel"
            >
              <RotateCcw className="h-4 w-4" />
              Cancel Booking & Initiate Refund
            </Button>
          </div>
        )}

        {!searched && (
          <Card className="mt-0">
            <CardContent className="p-8 text-center">
              <RotateCcw className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
              <p className="font-medium">Enter your PNR to cancel your booking</p>
              <p className="text-sm text-muted-foreground mt-1">
                Only confirmed bookings can be cancelled
              </p>
              <p className="text-xs text-muted-foreground mt-3">
                Try: PNR2024001 or PNR2024005
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      <Footer />
    </div>
  );
}
