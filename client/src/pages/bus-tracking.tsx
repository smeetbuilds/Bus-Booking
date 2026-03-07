import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import {
  Navigation,
  MapPin,
  Clock,
  Bus,
  Search,
  Phone,
  Shield,
  ArrowRight,
  Fuel,
  Gauge,
} from "lucide-react";

export default function BusTrackingPage() {
  const [pnr, setPnr] = useState("");
  const [tracking, setTracking] = useState(false);
  const [progress, setProgress] = useState(42);

  useEffect(() => {
    if (!tracking) return;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) return 42;
        return prev + Math.random() * 2;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [tracking]);

  const handleTrack = () => {
    if (!pnr.trim()) return;
    setTracking(true);
  };

  const stops = [
    { name: "Mumbai - Dadar", time: "21:00", status: "passed" },
    { name: "Mumbai - Vashi", time: "21:30", status: "passed" },
    { name: "Panvel", time: "22:00", status: "passed" },
    { name: "Mahad", time: "00:30", status: "current" },
    { name: "Ratnagiri", time: "02:30", status: "upcoming" },
    { name: "Mapusa", time: "04:00", status: "upcoming" },
    { name: "Panjim", time: "04:30", status: "upcoming" },
    { name: "Margao", time: "05:00", status: "upcoming" },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col pb-mobile-nav md:pb-0">
      <Navbar showBack />

      <div
        className="py-10 px-4 text-center"
        style={{
          background: "linear-gradient(135deg, hsl(357 62% 55%) 0%, hsl(357 62% 35%) 100%)",
        }}
      >
        <Navigation className="h-10 w-10 text-white mx-auto mb-3" />
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-2" data-testid="text-tracking-title">
          Live Bus Tracking
        </h1>
        <p className="text-white/80 mb-6">Track your bus in real-time</p>
        {!tracking && (
          <div className="max-w-md mx-auto flex gap-2">
            <Input
              data-testid="input-tracking-pnr"
              placeholder="Enter PNR number"
              className="bg-white dark:bg-card"
              value={pnr}
              onChange={(e) => setPnr(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleTrack()}
            />
            <Button onClick={handleTrack} data-testid="button-track">
              <Search className="h-4 w-4" />
              Track
            </Button>
          </div>
        )}
      </div>

      <div className="flex-1 max-w-4xl mx-auto px-4 py-8 w-full">
        {!tracking ? (
          <Card>
            <CardContent className="p-8 text-center">
              <Bus className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
              <p className="font-medium" data-testid="text-enter-pnr-tracking">
                Enter your PNR to track your bus
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                GPS tracking is available for all buses on our platform
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Bus className="h-5 w-5" />
                Volvo Multi-Axle A/C Sleeper
              </h2>
              <Badge variant="secondary" className="no-default-hover-elevate" data-testid="badge-tracking-status">
                <div className="w-2 h-2 rounded-full bg-green-500 mr-1.5 animate-pulse" />
                Live Tracking
              </Badge>
            </div>

            <Card data-testid="card-map-placeholder">
              <CardContent className="p-0 relative">
                <div
                  className="h-64 md:h-80 bg-muted rounded-md flex items-center justify-center relative overflow-hidden"
                  data-testid="map-container"
                >
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-1/4 left-1/6 w-3 h-3 rounded-full bg-primary animate-ping" />
                    <svg className="w-full h-full" viewBox="0 0 400 300" fill="none">
                      <path
                        d="M50,250 C100,200 150,180 200,150 S300,100 350,50"
                        stroke="hsl(357 62% 55%)"
                        strokeWidth="3"
                        strokeDasharray="8,4"
                        fill="none"
                      />
                      <circle cx="50" cy="250" r="6" fill="hsl(174 57% 55%)" />
                      <circle cx="350" cy="50" r="6" fill="hsl(357 62% 55%)" />
                      <circle cx="175" cy="165" r="8" fill="hsl(357 62% 55%)" className="animate-pulse" />
                    </svg>
                  </div>
                  <div className="text-center relative z-10">
                    <Navigation className="h-8 w-8 text-primary mx-auto mb-2" />
                    <p className="text-sm font-medium">Live Map View</p>
                    <p className="text-xs text-muted-foreground">Bus is near Mahad on NH66</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card data-testid="card-journey-progress">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Journey Progress</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Mumbai</span>
                    <span className="text-muted-foreground">Goa</span>
                  </div>
                  <Progress value={progress} className="h-2" data-testid="progress-journey" />
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{Math.round(progress)}% completed</span>
                    <span className="text-muted-foreground">ETA: 05:00 AM</span>
                  </div>
                  <Separator />
                  <div className="grid grid-cols-3 gap-2 text-center text-sm">
                    <div>
                      <Gauge className="h-4 w-4 mx-auto text-muted-foreground mb-1" />
                      <p className="font-medium">65 km/h</p>
                      <p className="text-xs text-muted-foreground">Speed</p>
                    </div>
                    <div>
                      <MapPin className="h-4 w-4 mx-auto text-muted-foreground mb-1" />
                      <p className="font-medium">248 km</p>
                      <p className="text-xs text-muted-foreground">Covered</p>
                    </div>
                    <div>
                      <Clock className="h-4 w-4 mx-auto text-muted-foreground mb-1" />
                      <p className="font-medium">3h 45m</p>
                      <p className="text-xs text-muted-foreground">Remaining</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card data-testid="card-route-stops">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Route Stops</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {stops.map((stop, i) => (
                      <div key={i} className="flex items-start gap-3" data-testid={`stop-${i}`}>
                        <div className="flex flex-col items-center mt-0.5">
                          <div
                            className={`w-3 h-3 rounded-full ${
                              stop.status === "passed"
                                ? "bg-green-600 dark:bg-green-500"
                                : stop.status === "current"
                                ? "bg-primary animate-pulse"
                                : "bg-muted border border-border"
                            }`}
                          />
                          {i < stops.length - 1 && (
                            <div
                              className={`w-0.5 h-5 mt-0.5 ${
                                stop.status === "passed"
                                  ? "bg-green-600 dark:bg-green-500"
                                  : "bg-muted"
                              }`}
                            />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm ${stop.status === "current" ? "font-semibold" : ""}`}>
                            {stop.name}
                            {stop.status === "current" && (
                              <Badge variant="secondary" className="ml-2 text-xs no-default-hover-elevate">
                                Current
                              </Badge>
                            )}
                          </p>
                          <p className="text-xs text-muted-foreground">{stop.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card data-testid="card-driver-info">
              <CardContent className="p-4">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                      <Bus className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">VRL Travels</p>
                      <p className="text-xs text-muted-foreground">Vehicle: MH 12 AB 1234</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="no-default-hover-elevate">
                      <Shield className="h-3 w-3 mr-1 text-green-600 dark:text-green-400" />
                      Verified
                    </Badge>
                    <Button variant="outline" size="sm" data-testid="button-call-driver">
                      <Phone className="h-4 w-4" />
                      Call
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
