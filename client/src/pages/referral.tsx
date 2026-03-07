import { useState } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import {
  Users,
  Copy,
  Gift,
  Share2,
  UserPlus,
  IndianRupee,
  Check,
  ArrowRight,
} from "lucide-react";

const referralHistory = [
  { name: "Priya S.", status: "booked", reward: 100, date: "2026-02-05" },
  { name: "Amit K.", status: "signed_up", reward: 0, date: "2026-02-01" },
  { name: "Sneha R.", status: "booked", reward: 100, date: "2026-01-20" },
];

const steps = [
  { title: "Share Your Code", description: "Share your unique referral code with friends", icon: Share2 },
  { title: "Friend Signs Up", description: "They sign up using your referral code", icon: UserPlus },
  { title: "Both Earn Rewards", description: "You get Rs.100 credit, they get Rs.50 off", icon: Gift },
];

export default function ReferralPage() {
  const { user, isLoggedIn } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const referralCode = user?.referralCode || "BUSBOOK";
  const referralLink = `https://busbooking.app/signup?ref=${referralCode}`;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopied(true);
    toast({ title: "Copied!", description: "Referral code copied to clipboard" });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col pb-mobile-nav md:pb-0" data-testid="page-referral">
      <Navbar showBack />
      <div className="max-w-4xl mx-auto px-4 py-6 w-full flex-1 space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Refer & Earn</h1>
          <p className="text-muted-foreground text-sm mt-1">Invite friends and earn rewards for every successful referral</p>
        </div>

        {!isLoggedIn ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Users className="h-12 w-12 mx-auto text-primary mb-3" />
              <p className="font-medium mb-2">Login to get your referral code</p>
              <p className="text-sm text-muted-foreground mb-4">Start earning rewards by inviting friends</p>
              <Button onClick={() => setLocation("/login")} data-testid="button-referral-login">
                Login / Sign Up
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            <Card className="overflow-hidden" data-testid="referral-code-card">
              <div className="bg-gradient-to-r from-primary/90 to-primary p-6 text-white text-center">
                <p className="text-sm opacity-80 mb-2">Your Referral Code</p>
                <div className="flex items-center justify-center gap-3">
                  <span className="text-3xl font-bold tracking-widest" data-testid="text-referral-code">{referralCode}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleCopy(referralCode)}
                    className="bg-white/10 border-white/30 text-white"
                    data-testid="button-copy-code"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
                <p className="text-xs opacity-70 mt-2">Share this code and earn Rs.100 for each friend who books</p>
              </div>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <input
                    readOnly
                    value={referralLink}
                    className="flex-1 text-xs bg-muted px-3 py-2 rounded-md"
                    data-testid="input-referral-link"
                  />
                  <Button variant="outline" size="sm" onClick={() => handleCopy(referralLink)} data-testid="button-copy-link">
                    <Copy className="h-3.5 w-3.5" />
                    Copy Link
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {steps.map((step, i) => (
                <Card key={i} data-testid={`referral-step-${i}`}>
                  <CardContent className="p-4 text-center">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                      <step.icon className="h-5 w-5 text-primary" />
                    </div>
                    <p className="font-semibold text-sm">{step.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{step.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card data-testid="referral-stats">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Your Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between p-2 rounded-md border">
                    <span className="text-sm text-muted-foreground">Total Referrals</span>
                    <span className="font-semibold">3</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-md border">
                    <span className="text-sm text-muted-foreground">Successful Bookings</span>
                    <span className="font-semibold">2</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-md border">
                    <span className="text-sm text-muted-foreground">Total Earned</span>
                    <span className="font-semibold text-green-600 dark:text-green-400">Rs.200</span>
                  </div>
                </CardContent>
              </Card>

              <Card data-testid="referral-history">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Referral History</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {referralHistory.map((ref, i) => (
                    <div key={i} className="flex items-center justify-between gap-2 p-2 rounded-md border" data-testid={`referral-item-${i}`}>
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center">
                          <Users className="h-3.5 w-3.5 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{ref.name}</p>
                          <p className="text-xs text-muted-foreground">{ref.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant={ref.status === "booked" ? "default" : "secondary"} className="text-[10px]">
                          {ref.status === "booked" ? "Booked" : "Signed Up"}
                        </Badge>
                        {ref.reward > 0 && (
                          <p className="text-xs text-green-600 dark:text-green-400 mt-0.5">+Rs.{ref.reward}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </>
        )}
      </div>
      <Footer />
    </div>
  );
}
