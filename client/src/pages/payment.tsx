import { useState } from "react";
import { useSearch, useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { buses } from "@/lib/mock-data";
import { useAuth } from "@/lib/auth-context";
import { useNotifications } from "@/lib/notification-context";
import { useLanguage } from "@/lib/language-context";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import BookingStepper from "@/components/booking-stepper";
import {
  CreditCard,
  Smartphone,
  Building2,
  Wallet,
  Lock,
  Shield,
  Tag,
  ArrowRight,
  MapPin,
  Bus,
  Armchair,
  IndianRupee,
  Check,
  X,
  Star,
  Loader2,
} from "lucide-react";

const popularBanks = ["State Bank of India", "HDFC Bank", "ICICI Bank", "Axis Bank", "Kotak Mahindra Bank", "Punjab National Bank"];
const walletOptions = ["Paytm Wallet", "Amazon Pay", "Mobikwik", "Freecharge", "Ola Money", "JioMoney"];

const validCoupons: Record<string, { discount: number; type: "percent" | "flat"; maxDiscount: number; minAmount: number; description: string }> = {
  FIRST50: { discount: 50, type: "percent", maxDiscount: 200, minAmount: 300, description: "50% off up to Rs.200 on first booking" },
  WEEKEND: { discount: 150, type: "flat", maxDiscount: 150, minAmount: 500, description: "Flat Rs.150 off on weekend bookings" },
  SUMMER25: { discount: 25, type: "percent", maxDiscount: 300, minAmount: 400, description: "25% off up to Rs.300" },
  SAVE100: { discount: 100, type: "flat", maxDiscount: 100, minAmount: 200, description: "Flat Rs.100 off" },
  LOYALTY: { discount: 10, type: "percent", maxDiscount: 500, minAmount: 0, description: "10% loyalty discount" },
};

export default function Payment() {
  const search = useSearch();
  const [, setLocation] = useLocation();
  const params = new URLSearchParams(search);
  const { t } = useLanguage();
  const { user, addLoyaltyPoints } = useAuth();
  const { addNotification } = useNotifications();
  const { toast } = useToast();

  const busId = params.get("busId") || "";
  const seatsParam = params.get("seats") || "";
  const totalAmount = parseInt(params.get("totalAmount") || "0");
  const seatNumbers = seatsParam.split(",").filter(Boolean);
  const bus = buses.find((b) => b.id === busId);

  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState("");
  const [selectedBank, setSelectedBank] = useState("");
  const [selectedWallet, setSelectedWallet] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const baseFare = totalAmount;
  const serviceFee = seatNumbers.length * 25;
  const gst = Math.round((baseFare + serviceFee) * 0.05);

  let discount = 0;
  if (appliedCoupon && validCoupons[appliedCoupon]) {
    const coupon = validCoupons[appliedCoupon];
    if (coupon.type === "percent") {
      discount = Math.min(coupon.maxDiscount, Math.round(baseFare * coupon.discount / 100));
    } else {
      discount = coupon.discount;
    }
  }

  const loyaltyDiscount = user ? Math.min(50, Math.floor(user.loyaltyPoints / 10)) : 0;
  const finalAmount = Math.max(0, baseFare + serviceFee + gst - discount - loyaltyDiscount);
  const loyaltyPointsEarned = Math.floor(finalAmount / 10);

  const handleApplyCoupon = () => {
    setCouponError("");
    const code = couponCode.trim().toUpperCase();
    if (!code) { setCouponError("Please enter a coupon code"); return; }
    const coupon = validCoupons[code];
    if (!coupon) { setCouponError("Invalid coupon code. Try FIRST50, WEEKEND, or SUMMER25"); return; }
    if (baseFare < coupon.minAmount) { setCouponError(`Minimum booking amount Rs.${coupon.minAmount} required`); return; }
    setAppliedCoupon(code);
    toast({ title: "Coupon applied!", description: coupon.description });
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode("");
    setCouponError("");
  };

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      if (user) {
        addLoyaltyPoints(loyaltyPointsEarned);
        addNotification("Booking Confirmed!", `Your booking for ${bus?.name || "bus"} is confirmed. You earned ${loyaltyPointsEarned} loyalty points!`, "booking");
      }
      setLocation(`/confirmation?busId=${busId}&seats=${seatsParam}&totalAmount=${finalAmount}&pointsEarned=${loyaltyPointsEarned}`);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col pb-mobile-nav md:pb-0">
      <Navbar showBack />
      <BookingStepper currentStep={2} />

      <div className="flex-1 max-w-3xl mx-auto p-4 space-y-6 w-full">
        <div className="flex items-center gap-2">
          <CreditCard className="text-muted-foreground" />
          <h1 className="text-2xl font-bold" data-testid="text-page-title">{t("payment.title")}</h1>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Shield className="h-4 w-4 text-green-600 dark:text-green-400" />
          <span data-testid="text-secure-badge">100% Secure Payment</span>
          <Lock className="h-4 w-4 text-green-600 dark:text-green-400" />
        </div>

        <Card data-testid="card-order-summary">
          <CardHeader className="pb-3"><CardTitle className="text-base">Order Summary</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {bus && (
              <>
                <div className="flex items-center gap-2 flex-wrap"><Bus className="text-muted-foreground shrink-0" /><span className="font-medium" data-testid="text-bus-name">{bus.name}</span></div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground flex-wrap"><MapPin className="shrink-0" /><span data-testid="text-route">{bus.from} to {bus.to}</span></div>
              </>
            )}
            <div className="flex items-center gap-2 text-sm flex-wrap">
              <Armchair className="text-muted-foreground shrink-0" />
              <span className="text-muted-foreground">Seats:</span>
              <div className="flex gap-1 flex-wrap">{seatNumbers.map((seat) => (<Badge key={seat} variant="outline" data-testid={`badge-seat-${seat}`}>{seat}</Badge>))}</div>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-coupon">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-3">
              <Tag className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium text-sm">{t("payment.apply")} Coupon</span>
            </div>
            {appliedCoupon ? (
              <div className="flex items-center justify-between gap-2 p-2 rounded-md border border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-600 dark:text-green-400" />
                  <div>
                    <p className="text-sm font-medium text-green-700 dark:text-green-300">{appliedCoupon} applied</p>
                    <p className="text-xs text-green-600 dark:text-green-400">You save Rs.{discount}</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={handleRemoveCoupon} data-testid="button-remove-coupon">
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <>
                <div className="flex gap-2">
                  <Input data-testid="input-coupon" placeholder={t("payment.couponPlaceholder")} value={couponCode} onChange={(e) => { setCouponCode(e.target.value); setCouponError(""); }} />
                  <Button data-testid="button-apply-coupon" variant="outline" onClick={handleApplyCoupon}>{t("payment.apply")}</Button>
                </div>
                {couponError && <p className="text-xs text-red-500 mt-1" data-testid="text-coupon-error">{couponError}</p>}
                <div className="flex gap-1.5 mt-2 flex-wrap">
                  {Object.entries(validCoupons).slice(0, 3).map(([code, info]) => (
                    <Badge key={code} variant="outline" className="cursor-pointer text-[10px]" onClick={() => { setCouponCode(code); setCouponError(""); }} data-testid={`badge-coupon-${code}`}>
                      {code} - {info.description.split(" ").slice(0, 3).join(" ")}
                    </Badge>
                  ))}
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <Card data-testid="card-price-breakdown">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2 flex-wrap"><IndianRupee className="h-4 w-4" />Price Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Base Fare ({seatNumbers.length} seat{seatNumbers.length > 1 ? "s" : ""})</span><span data-testid="text-base-fare">Rs. {baseFare}</span></div>
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Service Fee (Rs. 25 x {seatNumbers.length})</span><span data-testid="text-service-fee">Rs. {serviceFee}</span></div>
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">GST (5%)</span><span data-testid="text-gst">Rs. {gst}</span></div>
            {discount > 0 && (<div className="flex justify-between text-sm text-green-600 dark:text-green-400"><span>Coupon Discount ({appliedCoupon})</span><span data-testid="text-discount">- Rs. {discount}</span></div>)}
            {loyaltyDiscount > 0 && (<div className="flex justify-between text-sm text-green-600 dark:text-green-400"><span>Loyalty Discount</span><span data-testid="text-loyalty-discount">- Rs. {loyaltyDiscount}</span></div>)}
            <Separator />
            <div className="flex justify-between font-bold"><span>Total Amount</span><span data-testid="text-total-amount">Rs. {finalAmount}</span></div>
            {user && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                <Star className="h-3 w-3 text-yellow-500" />
                You'll earn {loyaltyPointsEarned} loyalty points
              </div>
            )}
          </CardContent>
        </Card>

        <Card data-testid="card-payment-methods">
          <CardHeader className="pb-3"><CardTitle className="text-base">Payment Method</CardTitle></CardHeader>
          <CardContent>
            <Tabs defaultValue="card" className="w-full">
              <TabsList className="w-full grid grid-cols-4" data-testid="tabs-payment">
                <TabsTrigger value="card" data-testid="tab-card"><CreditCard className="h-4 w-4 mr-1 hidden sm:inline" />Card</TabsTrigger>
                <TabsTrigger value="upi" data-testid="tab-upi"><Smartphone className="h-4 w-4 mr-1 hidden sm:inline" />UPI</TabsTrigger>
                <TabsTrigger value="netbanking" data-testid="tab-netbanking"><Building2 className="h-4 w-4 mr-1 hidden sm:inline" />Bank</TabsTrigger>
                <TabsTrigger value="wallet" data-testid="tab-wallet"><Wallet className="h-4 w-4 mr-1 hidden sm:inline" />Wallet</TabsTrigger>
              </TabsList>

              <TabsContent value="card" className="space-y-4 mt-4">
                <div className="space-y-2"><Label htmlFor="card-number">Card Number</Label><Input id="card-number" data-testid="input-card-number" placeholder="1234 5678 9012 3456" maxLength={19} /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><Label htmlFor="expiry">Expiry Date</Label><Input id="expiry" data-testid="input-expiry" placeholder="MM/YY" maxLength={5} /></div>
                  <div className="space-y-2"><Label htmlFor="cvv">CVV</Label><Input id="cvv" data-testid="input-cvv" placeholder="123" maxLength={4} type="password" /></div>
                </div>
                <div className="space-y-2"><Label htmlFor="card-name">Name on Card</Label><Input id="card-name" data-testid="input-card-name" placeholder="Enter name as on card" /></div>
              </TabsContent>

              <TabsContent value="upi" className="space-y-4 mt-4">
                <div className="space-y-2"><Label htmlFor="upi-id">UPI ID</Label><Input id="upi-id" data-testid="input-upi-id" placeholder="yourname@upi" /></div>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Or pay using</p>
                  <div className="flex gap-2 flex-wrap">
                    <Badge variant="outline" className="cursor-pointer" data-testid="badge-gpay">GPay</Badge>
                    <Badge variant="outline" className="cursor-pointer" data-testid="badge-phonepe">PhonePe</Badge>
                    <Badge variant="outline" className="cursor-pointer" data-testid="badge-paytm">Paytm</Badge>
                    <Badge variant="outline" className="cursor-pointer" data-testid="badge-bhim">BHIM</Badge>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="netbanking" className="space-y-3 mt-4">
                <p className="text-sm text-muted-foreground">Select your bank</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {popularBanks.map((bank) => (
                    <Card key={bank} className={`cursor-pointer p-3 hover-elevate ${selectedBank === bank ? "ring-2 ring-primary" : ""}`} onClick={() => setSelectedBank(bank)} data-testid={`card-bank-${bank.replace(/\s+/g, "-").toLowerCase()}`}>
                      <div className="flex items-center gap-2"><Building2 className="h-4 w-4 text-muted-foreground shrink-0" /><span className="text-sm">{bank}</span></div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="wallet" className="space-y-3 mt-4">
                <p className="text-sm text-muted-foreground">Select wallet</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {walletOptions.map((wallet) => (
                    <Card key={wallet} className={`cursor-pointer p-3 hover-elevate ${selectedWallet === wallet ? "ring-2 ring-primary" : ""}`} onClick={() => setSelectedWallet(wallet)} data-testid={`card-wallet-${wallet.replace(/\s+/g, "-").toLowerCase()}`}>
                      <div className="flex items-center gap-2"><Wallet className="h-4 w-4 text-muted-foreground shrink-0" /><span className="text-sm">{wallet}</span></div>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Button data-testid="button-pay" className="w-full" size="lg" onClick={handlePay} disabled={isProcessing}>
          {isProcessing ? (<><Loader2 className="mr-1 animate-spin" />Processing Payment...</>) : (<><Lock className="mr-1" />{t("payment.pay")} Rs. {finalAmount}<ArrowRight /></>)}
        </Button>
      </div>

      <Footer />
    </div>
  );
}
