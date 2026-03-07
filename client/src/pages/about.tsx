import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import {
  Bus,
  Users,
  MapPin,
  Shield,
  Target,
  Heart,
  Award,
  TrendingUp,
} from "lucide-react";

const stats = [
  { label: "Cities Covered", value: "2,500+", icon: MapPin },
  { label: "Happy Travellers", value: "10M+", icon: Users },
  { label: "Bus Operators", value: "3,500+", icon: Bus },
  { label: "Years of Service", value: "10+", icon: Award },
];

const values = [
  {
    icon: Shield,
    title: "Safety First",
    description: "Every bus operator on our platform is verified with comprehensive safety audits and GPS tracking on all buses.",
  },
  {
    icon: Heart,
    title: "Customer Centric",
    description: "We put our customers first with 24/7 support, hassle-free cancellations, and instant refunds.",
  },
  {
    icon: Target,
    title: "Innovation",
    description: "Continuous improvement of our platform with features like live tracking, smart seat selection, and instant booking.",
  },
  {
    icon: TrendingUp,
    title: "Reliability",
    description: "99.9% uptime with robust infrastructure ensuring your tickets are always just a click away.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col pb-mobile-nav md:pb-0">
      <Navbar showBack />

      <div
        className="py-12 px-4 text-center"
        style={{
          background: "linear-gradient(135deg, hsl(357 62% 55%) 0%, hsl(357 62% 35%) 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto relative z-10">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3" data-testid="text-about-title">
            About BusBooking
          </h1>
          <p className="text-white/80 text-lg" data-testid="text-about-subtitle">
            India's most trusted bus ticket booking platform, connecting millions of travellers with comfortable and safe bus travel.
          </p>
        </div>
      </div>

      <div className="flex-1 max-w-5xl mx-auto px-4 py-10 w-full space-y-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Card key={stat.label} data-testid={`card-stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}>
              <CardContent className="p-5 text-center">
                <stat.icon className="h-6 w-6 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-3" data-testid="text-story-title">Our Story</h2>
          <Card>
            <CardContent className="p-6 space-y-4 text-sm text-muted-foreground">
              <p>
                BusBooking was founded with a simple mission: to make bus travel booking as easy and
                accessible as possible for every Indian traveller. What started as a small initiative
                to digitize bus ticketing has grown into one of India's leading bus booking platforms.
              </p>
              <p>
                Today, we connect over 3,500 bus operators across 2,500+ cities, serving millions of
                travellers every month. From luxury Volvo coaches to affordable state transport buses,
                we offer the widest selection of bus services across the country.
              </p>
              <p>
                Our technology-driven approach focuses on providing a seamless booking experience with
                features like real-time seat selection, live bus tracking, multiple payment options,
                and instant e-tickets. We are committed to making bus travel the preferred choice
                for intercity commuters across India.
              </p>
            </CardContent>
          </Card>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-3" data-testid="text-values-title">Our Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map((value) => (
              <Card key={value.title} data-testid={`card-value-${value.title.toLowerCase().replace(/\s+/g, "-")}`}>
                <CardContent className="p-5">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-primary/10 text-primary mb-3">
                    <value.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold mb-1">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
