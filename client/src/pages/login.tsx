import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/lib/auth-context";
import { useNotifications } from "@/lib/notification-context";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import {
  User,
  Mail,
  Lock,
  Phone,
  Eye,
  EyeOff,
  Smartphone,
  LogOut,
  Star,
  Gift,
  Settings,
  Ticket,
} from "lucide-react";

export default function LoginPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { user, isLoggedIn, login, signup, logout } = useAuth();
  const { addNotification } = useNotifications();
  const [showPassword, setShowPassword] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPhone, setSignupPhone] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [referralCode, setReferralCode] = useState("");

  const handleLogin = () => {
    if (!loginEmail || !loginPassword) {
      toast({ title: "Please fill in all fields", variant: "destructive" });
      return;
    }
    const success = login(loginEmail, loginPassword);
    if (success) {
      toast({ title: "Welcome back!", description: "You have been logged in successfully." });
      addNotification("Login Successful", "Welcome back to BusBooking!", "info");
    }
  };

  const handleSignup = () => {
    if (!signupName || !signupEmail || !signupPhone || !signupPassword) {
      toast({ title: "Please fill in all fields", variant: "destructive" });
      return;
    }
    const success = signup(signupName, signupEmail, signupPhone, signupPassword);
    if (success) {
      toast({ title: "Account created!", description: "You earned 50 welcome bonus points." });
      addNotification("Welcome!", "Your account has been created. You earned 50 bonus loyalty points!", "loyalty");
    }
  };

  if (isLoggedIn && user) {
    return (
      <div className="min-h-screen bg-background flex flex-col pb-mobile-nav md:pb-0">
        <Navbar showBack />
        <div className="flex-1 flex items-center justify-center p-4">
          <Card className="w-full max-w-md" data-testid="card-profile">
            <CardHeader className="text-center pb-3">
              <div className="w-16 h-16 rounded-full bg-primary/10 text-primary mx-auto mb-3 flex items-center justify-center">
                <User className="h-8 w-8" />
              </div>
              <CardTitle className="text-xl">{user.name}</CardTitle>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 rounded-md border">
                  <p className="text-2xl font-bold text-primary">{user.loyaltyPoints}</p>
                  <p className="text-xs text-muted-foreground">Loyalty Points</p>
                </div>
                <div className="text-center p-3 rounded-md border">
                  <p className="text-2xl font-bold">{user.bookingCount}</p>
                  <p className="text-xs text-muted-foreground">Bookings</p>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm p-2 rounded-md border">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{user.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm p-2 rounded-md border">
                  <Gift className="h-4 w-4 text-muted-foreground" />
                  <span>Referral Code: <span className="font-mono font-semibold">{user.referralCode}</span></span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" onClick={() => setLocation("/loyalty")} data-testid="button-my-rewards">
                  <Star className="h-4 w-4" />
                  My Rewards
                </Button>
                <Button variant="outline" onClick={() => setLocation("/track")} data-testid="button-my-bookings">
                  <Ticket className="h-4 w-4" />
                  My Bookings
                </Button>
                <Button variant="outline" onClick={() => setLocation("/referral")} data-testid="button-referrals">
                  <Gift className="h-4 w-4" />
                  Refer & Earn
                </Button>
                <Button variant="outline" onClick={() => toast({ title: "Settings coming soon" })} data-testid="button-settings">
                  <Settings className="h-4 w-4" />
                  Settings
                </Button>
              </div>

              <Button variant="destructive" className="w-full" onClick={() => { logout(); toast({ title: "Logged out" }); }} data-testid="button-logout">
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col pb-mobile-nav md:pb-0">
      <Navbar showBack />
      <div className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-md" data-testid="card-auth">
          <CardHeader className="text-center pb-3">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary mx-auto mb-3">
              <User className="h-7 w-7" />
            </div>
            <CardTitle className="text-xl">Welcome to BusBooking</CardTitle>
            <p className="text-sm text-muted-foreground">Login or create an account to book bus tickets</p>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="login">
              <TabsList className="w-full grid grid-cols-2" data-testid="tabs-auth">
                <TabsTrigger value="login" data-testid="tab-login">Login</TabsTrigger>
                <TabsTrigger value="signup" data-testid="tab-signup">Sign Up</TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="login-email" className="flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5" />
                    Email
                  </Label>
                  <Input id="login-email" data-testid="input-login-email" type="email" placeholder="your@email.com" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="login-password" className="flex items-center gap-1.5">
                    <Lock className="h-3.5 w-3.5" />
                    Password
                  </Label>
                  <div className="relative">
                    <Input id="login-password" data-testid="input-login-password" type={showPassword ? "text" : "password"} placeholder="Enter password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} />
                    <Button variant="ghost" size="icon" className="absolute right-0 top-0" onClick={() => setShowPassword(!showPassword)} data-testid="button-toggle-password">
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
                <Button className="w-full" onClick={handleLogin} data-testid="button-login">Login</Button>

                <div className="relative my-4">
                  <Separator />
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-2 text-xs text-muted-foreground">OR</span>
                </div>

                <Button variant="outline" className="w-full" onClick={() => { login("demo@busbooking.com", "demo"); toast({ title: "Logged in as demo user!" }); }} data-testid="button-demo-login">
                  <Smartphone className="h-4 w-4" />
                  Quick Demo Login
                </Button>
              </TabsContent>

              <TabsContent value="signup" className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="signup-name" className="flex items-center gap-1.5"><User className="h-3.5 w-3.5" />Full Name</Label>
                  <Input id="signup-name" data-testid="input-signup-name" placeholder="Enter your name" value={signupName} onChange={(e) => setSignupName(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-email" className="flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" />Email</Label>
                  <Input id="signup-email" data-testid="input-signup-email" type="email" placeholder="your@email.com" value={signupEmail} onChange={(e) => setSignupEmail(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-phone" className="flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" />Phone Number</Label>
                  <Input id="signup-phone" data-testid="input-signup-phone" type="tel" placeholder="+91 XXXXX XXXXX" value={signupPhone} onChange={(e) => setSignupPhone(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-password" className="flex items-center gap-1.5"><Lock className="h-3.5 w-3.5" />Password</Label>
                  <Input id="signup-password" data-testid="input-signup-password" type="password" placeholder="Min 8 characters" value={signupPassword} onChange={(e) => setSignupPassword(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="referral-code" className="flex items-center gap-1.5"><Gift className="h-3.5 w-3.5" />Referral Code (Optional)</Label>
                  <Input id="referral-code" data-testid="input-referral-code" placeholder="Enter referral code" value={referralCode} onChange={(e) => setReferralCode(e.target.value)} />
                </div>
                <Button className="w-full" onClick={handleSignup} data-testid="button-signup">Create Account</Button>
                <p className="text-xs text-muted-foreground text-center">By signing up, you agree to our Terms of Service and Privacy Policy</p>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
}
