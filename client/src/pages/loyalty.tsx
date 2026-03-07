import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/auth-context";
import { useLocation } from "wouter";
import {
  Star,
  Gift,
  TrendingUp,
  Award,
  Zap,
  Crown,
  ArrowRight,
  IndianRupee,
} from "lucide-react";

const tiers = [
  { name: "Bronze", minPoints: 0, color: "bg-amber-700", benefits: ["5% discount on bookings", "Priority customer support"] },
  { name: "Silver", minPoints: 500, color: "bg-gray-400", benefits: ["10% discount on bookings", "Free cancellation", "Priority boarding"] },
  { name: "Gold", minPoints: 1500, color: "bg-yellow-500", benefits: ["15% discount on bookings", "Free cancellation", "Priority boarding", "Lounge access"] },
  { name: "Platinum", minPoints: 5000, color: "bg-purple-500", benefits: ["20% discount on bookings", "Free cancellation", "Priority boarding", "Lounge access", "Dedicated support"] },
];

const rewardHistory = [
  { date: "2026-02-10", description: "Booking: Mumbai to Pune", points: 95, type: "earned" },
  { date: "2026-02-05", description: "Referral bonus: Priya joined", points: 100, type: "earned" },
  { date: "2026-01-28", description: "Booking: Bangalore to Chennai", points: 75, type: "earned" },
  { date: "2026-01-20", description: "Redeemed: Rs.50 discount", points: -50, type: "redeemed" },
  { date: "2026-01-15", description: "Signup bonus", points: 50, type: "earned" },
];

const redeemOptions = [
  { points: 100, value: "Rs.50 off", icon: IndianRupee },
  { points: 250, value: "Rs.150 off", icon: Gift },
  { points: 500, value: "Free ticket (up to Rs.500)", icon: Zap },
  { points: 1000, value: "Premium upgrade", icon: Crown },
];

export default function LoyaltyPage() {
  const { user, isLoggedIn } = useAuth();
  const [, setLocation] = useLocation();
  const points = user?.loyaltyPoints || 0;
  const currentTier = tiers.reduce((best, tier) => (points >= tier.minPoints ? tier : best), tiers[0]);
  const nextTier = tiers.find((t) => t.minPoints > points);

  return (
    <div className="min-h-screen bg-background flex flex-col pb-mobile-nav md:pb-0" data-testid="page-loyalty">
      <Navbar showBack />
      <div className="max-w-4xl mx-auto px-4 py-6 w-full flex-1 space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Loyalty & Rewards</h1>
          <p className="text-muted-foreground text-sm mt-1">Earn points on every booking and redeem for exciting rewards</p>
        </div>

        {!isLoggedIn ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Star className="h-12 w-12 mx-auto text-yellow-500 mb-3" />
              <p className="font-medium mb-2">Login to view your rewards</p>
              <p className="text-sm text-muted-foreground mb-4">Start earning points on every booking</p>
              <Button onClick={() => setLocation("/login")} data-testid="button-loyalty-login">
                Login / Sign Up
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            <Card className="overflow-hidden" data-testid="loyalty-summary">
              <div className="bg-gradient-to-r from-primary/90 to-primary p-6 text-white">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <p className="text-sm opacity-80">Your Points Balance</p>
                    <p className="text-4xl font-bold">{points}</p>
                    <Badge className={`${currentTier.color} text-white mt-2 no-default-hover-elevate`}>
                      <Award className="h-3 w-3 mr-1" />
                      {currentTier.name} Member
                    </Badge>
                  </div>
                  <div className="text-right">
                    <p className="text-sm opacity-80">Earn Rate</p>
                    <p className="text-lg font-semibold">10 pts / Rs.100</p>
                    {nextTier && (
                      <p className="text-xs opacity-70 mt-1">{nextTier.minPoints - points} pts to {nextTier.name}</p>
                    )}
                  </div>
                </div>
              </div>
              {nextTier && (
                <CardContent className="p-4">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span>{currentTier.name}</span>
                    <span>{nextTier.name}</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all"
                      style={{ width: `${Math.min(100, (points / nextTier.minPoints) * 100)}%` }}
                    />
                  </div>
                </CardContent>
              )}
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card data-testid="redeem-options">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Gift className="h-5 w-5 text-muted-foreground" />
                    Redeem Points
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {redeemOptions.map((opt) => (
                    <div key={opt.points} className="flex items-center justify-between gap-2 p-2 rounded-md border">
                      <div className="flex items-center gap-2">
                        <opt.icon className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium">{opt.value}</p>
                          <p className="text-xs text-muted-foreground">{opt.points} points</p>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={points < opt.points}
                        data-testid={`button-redeem-${opt.points}`}
                      >
                        Redeem
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card data-testid="tier-benefits">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Crown className="h-5 w-5 text-muted-foreground" />
                    Tier Benefits
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {tiers.map((tier) => (
                    <div key={tier.name} className={`p-2 rounded-md border ${tier.name === currentTier.name ? "border-primary bg-primary/5" : ""}`}>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge className={`${tier.color} text-white no-default-hover-elevate`} variant="secondary">{tier.name}</Badge>
                        <span className="text-xs text-muted-foreground">{tier.minPoints}+ pts</span>
                        {tier.name === currentTier.name && <Badge variant="outline" className="text-[10px]">Current</Badge>}
                      </div>
                      <ul className="text-xs text-muted-foreground space-y-0.5 ml-4">
                        {tier.benefits.map((b) => (
                          <li key={b} className="list-disc">{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <Card data-testid="points-history">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-muted-foreground" />
                  Points History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {rewardHistory.map((item, i) => (
                    <div key={i} className="flex items-center justify-between gap-2 p-2 rounded-md border" data-testid={`history-item-${i}`}>
                      <div>
                        <p className="text-sm">{item.description}</p>
                        <p className="text-xs text-muted-foreground">{item.date}</p>
                      </div>
                      <span className={`text-sm font-semibold ${item.type === "earned" ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
                        {item.type === "earned" ? "+" : ""}{item.points} pts
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
      <Footer />
    </div>
  );
}
