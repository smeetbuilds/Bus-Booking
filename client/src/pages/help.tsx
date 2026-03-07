import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import {
  Search,
  HelpCircle,
  Ticket,
  CreditCard,
  RotateCcw,
  Shield,
  Clock,
  Bus,
  Phone,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const faqCategories = [
  {
    title: "Booking",
    icon: Ticket,
    faqs: [
      {
        q: "How do I book a bus ticket?",
        a: "Search for your route using the search bar on the homepage. Select a bus from the results, choose your seats, fill in passenger details, and complete the payment. You will receive a confirmation with your PNR number.",
      },
      {
        q: "Can I book tickets for multiple passengers?",
        a: "Yes, you can book up to 6 seats in a single booking. Each seat requires passenger details including name, age, and gender.",
      },
      {
        q: "How do I choose my seat?",
        a: "After selecting a bus, you will see an interactive seat layout. Available seats are shown in white, booked seats in grey. Click on available seats to select them. The seat layout shows both lower and upper deck options.",
      },
      {
        q: "Is there a booking fee?",
        a: "A nominal service charge of Rs. 25 per seat is applied along with applicable GST (5%). The total amount including all charges is shown before payment.",
      },
    ],
  },
  {
    title: "Payment",
    icon: CreditCard,
    faqs: [
      {
        q: "What payment methods are accepted?",
        a: "We accept Credit/Debit Cards, UPI (GPay, PhonePe, Paytm, BHIM), Net Banking from all major banks, and digital wallets like Paytm Wallet, Amazon Pay, and Mobikwik.",
      },
      {
        q: "Is my payment secure?",
        a: "Yes, all payments are processed through secure, PCI-DSS compliant payment gateways with 256-bit SSL encryption. We never store your card details on our servers.",
      },
      {
        q: "Can I apply coupon codes?",
        a: "Yes, you can apply valid coupon codes on the payment page. Enter the code and click Apply to see the discounted amount. Only one coupon can be used per booking.",
      },
    ],
  },
  {
    title: "Cancellation & Refund",
    icon: RotateCcw,
    faqs: [
      {
        q: "How do I cancel my booking?",
        a: "Go to the Cancel Booking page, enter your PNR number or booking details, and follow the cancellation process. Refund amount depends on cancellation timing.",
      },
      {
        q: "What is the cancellation policy?",
        a: "Cancellation charges vary based on timing: More than 24 hours before departure: 10% cancellation fee. 12-24 hours before: 25% fee. 6-12 hours before: 50% fee. Less than 6 hours: No refund.",
      },
      {
        q: "How long does the refund take?",
        a: "Refunds are processed within 5-7 business days for card/net banking payments, and 24-48 hours for UPI and wallet payments. The refund will be credited to the original payment method.",
      },
    ],
  },
  {
    title: "Travel",
    icon: Bus,
    faqs: [
      {
        q: "How do I track my bus?",
        a: "Use the Bus Tracking feature from the main menu. Enter your PNR number to see real-time bus location on the map. GPS tracking is available for buses equipped with tracking devices.",
      },
      {
        q: "Where do I find my boarding point?",
        a: "Your boarding point details including exact address and time are mentioned in your booking confirmation. You can also check it by tracking your PNR.",
      },
      {
        q: "What amenities are available on the bus?",
        a: "Amenities vary by bus operator and type. Common amenities include WiFi, charging points, blankets, water bottles, snacks, reading lights, and TV screens. Check the bus details before booking.",
      },
      {
        q: "What if my bus is delayed?",
        a: "Bus timings are approximate and may vary due to traffic conditions. We recommend arriving at the boarding point 15 minutes before the scheduled departure. Use our tracking feature for real-time updates.",
      },
    ],
  },
  {
    title: "Security",
    icon: Shield,
    faqs: [
      {
        q: "Is my personal information safe?",
        a: "Yes, we take data privacy very seriously. Your personal information is encrypted and stored securely. We do not share your data with third parties without your consent.",
      },
      {
        q: "How are bus operators verified?",
        a: "All bus operators on our platform go through a strict verification process including license verification, vehicle inspection, driver background checks, and safety compliance audits.",
      },
    ],
  },
];

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCategories = faqCategories.map((cat) => ({
    ...cat,
    faqs: cat.faqs.filter(
      (faq) =>
        faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.a.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((cat) => cat.faqs.length > 0);

  return (
    <div className="min-h-screen bg-background flex flex-col pb-mobile-nav md:pb-0">
      <Navbar showBack />

      <div
        className="py-10 px-4 text-center"
        style={{
          background: "linear-gradient(135deg, hsl(357 62% 55%) 0%, hsl(357 62% 35%) 100%)",
        }}
      >
        <div className="relative z-10">
          <HelpCircle className="h-10 w-10 text-white mx-auto mb-3" />
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2" data-testid="text-help-title">
            Help Center
          </h1>
          <p className="text-white/80 mb-6">How can we help you today?</p>
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              data-testid="input-faq-search"
              placeholder="Search for help..."
              className="pl-10 bg-white dark:bg-card"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="flex-1 max-w-3xl mx-auto px-4 py-8 w-full">
        {filteredCategories.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <HelpCircle className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
              <p className="font-medium" data-testid="text-no-faq-results">
                No results found
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Try a different search term
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {filteredCategories.map((category) => (
              <div key={category.title}>
                <div className="flex items-center gap-2 mb-3">
                  <category.icon className="h-5 w-5 text-primary" />
                  <h2 className="font-semibold text-lg" data-testid={`text-faq-category-${category.title.toLowerCase()}`}>
                    {category.title}
                  </h2>
                </div>
                <Card>
                  <CardContent className="p-0">
                    <Accordion type="single" collapsible>
                      {category.faqs.map((faq, index) => (
                        <AccordionItem
                          key={index}
                          value={`${category.title}-${index}`}
                          data-testid={`faq-item-${category.title.toLowerCase()}-${index}`}
                        >
                          <AccordionTrigger className="px-4 text-left text-sm">
                            {faq.q}
                          </AccordionTrigger>
                          <AccordionContent className="px-4 pb-4 text-sm text-muted-foreground">
                            {faq.a}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        )}

        <Card className="mt-8" data-testid="card-contact-support">
          <CardContent className="p-6 text-center">
            <h3 className="font-semibold mb-2">Still need help?</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Our support team is available 24/7 to assist you
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <span data-testid="text-support-phone">1800-XXX-XXXX (Toll Free)</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <span data-testid="text-support-email">support@busbooking.in</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
}
