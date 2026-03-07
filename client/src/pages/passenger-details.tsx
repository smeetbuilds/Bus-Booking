import { useState } from "react";
import { useSearch, useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { buses } from "@/lib/mock-data";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import BookingStepper from "@/components/booking-stepper";
import { Bus, MapPin, Clock, Armchair, User, Mail, Phone, ArrowRight, AlertCircle } from "lucide-react";

interface PassengerForm {
  name: string;
  age: string;
  gender: string;
  seatNumber: string;
}

interface FormErrors {
  [key: string]: string;
}

export default function PassengerDetails() {
  const search = useSearch();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const params = new URLSearchParams(search);

  const busId = params.get("busId") || "";
  const seatsParam = params.get("seats") || "";
  const totalAmount = params.get("total") || params.get("totalAmount") || "0";
  const seatNumbers = seatsParam.split(",").filter(Boolean);

  const bus = buses.find((b) => b.id === busId);

  const [passengers, setPassengers] = useState<PassengerForm[]>(
    seatNumbers.map((seat) => ({
      name: "",
      age: "",
      gender: "male",
      seatNumber: seat,
    }))
  );

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  const updatePassenger = (index: number, field: keyof PassengerForm, value: string) => {
    setPassengers((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
    setErrors((prev) => {
      const next = { ...prev };
      delete next[`${field}-${index}`];
      return next;
    });
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    passengers.forEach((p, i) => {
      if (!p.name.trim()) newErrors[`name-${i}`] = "Name is required";
      else if (p.name.trim().length < 2) newErrors[`name-${i}`] = "Name must be at least 2 characters";

      if (!p.age.trim()) newErrors[`age-${i}`] = "Age is required";
      else {
        const age = parseInt(p.age);
        if (isNaN(age) || age < 1 || age > 120) newErrors[`age-${i}`] = "Enter a valid age (1-120)";
      }
    });

    if (!email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = "Enter a valid email";

    if (!phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^\+?[0-9\s-]{10,15}$/.test(phone.replace(/\s/g, "")))
      newErrors.phone = "Enter a valid phone number";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleProceed = () => {
    if (!validate()) {
      toast({ title: "Please fill all required fields correctly", variant: "destructive" });
      return;
    }
    setLocation(
      `/payment?busId=${busId}&seats=${seatsParam}&totalAmount=${totalAmount}`
    );
  };

  if (!bus) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar showBack />
        <div className="flex-1 flex items-center justify-center">
          <Card className="p-6">
            <CardContent>
              <p data-testid="text-bus-not-found" className="text-muted-foreground">
                Bus not found. Please go back and select a bus.
              </p>
              <Button
                data-testid="button-go-back"
                className="mt-4"
                onClick={() => setLocation("/")}
              >
                Go Back
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col pb-mobile-nav md:pb-0">
      <Navbar showBack />
      <BookingStepper currentStep={1} />

      <div className="flex-1 max-w-3xl mx-auto p-4 space-y-6 w-full">
        <div className="flex items-center gap-2">
          <User className="text-muted-foreground" />
          <h1 className="text-2xl font-bold" data-testid="text-page-title">
            Passenger Details
          </h1>
        </div>

        <Card data-testid="card-trip-summary">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Trip Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <Bus className="text-muted-foreground shrink-0" />
              <span className="font-medium" data-testid="text-bus-name">
                {bus.name}
              </span>
              <Badge variant="secondary" data-testid="text-bus-type">
                {bus.type}
              </Badge>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground flex-wrap">
              <MapPin className="shrink-0" />
              <span data-testid="text-route">
                {bus.from} to {bus.to}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground flex-wrap">
              <Clock className="shrink-0" />
              <span data-testid="text-time">
                {bus.departureTime} - {bus.arrivalTime}
              </span>
              <span>({bus.duration})</span>
            </div>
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
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-muted-foreground">Total Amount</span>
              <span className="text-lg font-bold" data-testid="text-total-amount">
                Rs. {totalAmount}
              </span>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Passenger Information</h2>
          {passengers.map((passenger, index) => (
            <Card key={passenger.seatNumber} data-testid={`card-passenger-${index}`}>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center justify-between flex-wrap gap-2">
                  <span>Passenger {index + 1}</span>
                  <Badge variant="outline">Seat {passenger.seatNumber}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor={`name-${index}`}>Full Name *</Label>
                  <Input
                    id={`name-${index}`}
                    data-testid={`input-name-${index}`}
                    placeholder="Enter full name"
                    value={passenger.name}
                    onChange={(e) => updatePassenger(index, "name", e.target.value)}
                    className={errors[`name-${index}`] ? "border-red-500" : ""}
                  />
                  {errors[`name-${index}`] && (
                    <p className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1" data-testid={`error-name-${index}`}>
                      <AlertCircle className="h-3 w-3" />
                      {errors[`name-${index}`]}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor={`age-${index}`}>Age *</Label>
                    <Input
                      id={`age-${index}`}
                      data-testid={`input-age-${index}`}
                      type="number"
                      placeholder="Age"
                      min={1}
                      max={120}
                      value={passenger.age}
                      onChange={(e) => updatePassenger(index, "age", e.target.value)}
                      className={errors[`age-${index}`] ? "border-red-500" : ""}
                    />
                    {errors[`age-${index}`] && (
                      <p className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1" data-testid={`error-age-${index}`}>
                        <AlertCircle className="h-3 w-3" />
                        {errors[`age-${index}`]}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label>Seat Number</Label>
                    <Input
                      data-testid={`input-seat-${index}`}
                      value={passenger.seatNumber}
                      readOnly
                      className="bg-muted"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Gender</Label>
                  <RadioGroup
                    value={passenger.gender}
                    onValueChange={(value) => updatePassenger(index, "gender", value)}
                    className="flex gap-4 flex-wrap"
                    data-testid={`radio-gender-${index}`}
                  >
                    <div className="flex items-center gap-2">
                      <RadioGroupItem
                        value="male"
                        id={`male-${index}`}
                        data-testid={`radio-male-${index}`}
                      />
                      <Label htmlFor={`male-${index}`} className="font-normal cursor-pointer">
                        Male
                      </Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <RadioGroupItem
                        value="female"
                        id={`female-${index}`}
                        data-testid={`radio-female-${index}`}
                      />
                      <Label htmlFor={`female-${index}`} className="font-normal cursor-pointer">
                        Female
                      </Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <RadioGroupItem
                        value="other"
                        id={`other-${index}`}
                        data-testid={`radio-other-${index}`}
                      />
                      <Label htmlFor={`other-${index}`} className="font-normal cursor-pointer">
                        Other
                      </Label>
                    </div>
                  </RadioGroup>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card data-testid="card-contact-info">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Email Address *
              </Label>
              <Input
                id="email"
                data-testid="input-email"
                type="email"
                placeholder="example@email.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors((prev) => { const n = {...prev}; delete n.email; return n; });
                }}
                className={errors.email ? "border-red-500" : ""}
              />
              {errors.email && (
                <p className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1" data-testid="error-email">
                  <AlertCircle className="h-3 w-3" />
                  {errors.email}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone" className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Phone Number *
              </Label>
              <Input
                id="phone"
                data-testid="input-phone"
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setErrors((prev) => { const n = {...prev}; delete n.phone; return n; });
                }}
                className={errors.phone ? "border-red-500" : ""}
              />
              {errors.phone && (
                <p className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1" data-testid="error-phone">
                  <AlertCircle className="h-3 w-3" />
                  {errors.phone}
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        <Button
          data-testid="button-proceed-payment"
          className="w-full"
          size="lg"
          onClick={handleProceed}
        >
          Proceed to Payment
          <ArrowRight />
        </Button>
      </div>

      <Footer />
    </div>
  );
}
