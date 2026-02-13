import { useState } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  Bus,
  Building2,
  User,
  Mail,
  Phone,
  MapPin,
  FileText,
  Shield,
  Check,
  ArrowRight,
  TrendingUp,
  Users,
  IndianRupee,
} from "lucide-react";

const benefits = [
  { icon: TrendingUp, title: "Grow Your Business", desc: "Reach millions of travelers across India" },
  { icon: Users, title: "More Passengers", desc: "Get access to our large customer base" },
  { icon: IndianRupee, title: "Easy Payments", desc: "Quick and secure payment settlements" },
  { icon: Shield, title: "Insurance Support", desc: "Passenger insurance and safety features" },
];

export default function OperatorRegistration() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    companyName: "",
    ownerName: "",
    email: "",
    phone: "",
    city: "",
    fleetSize: "",
    gstNumber: "",
    permitNumber: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.companyName.trim()) e.companyName = "Company name is required";
    if (!form.ownerName.trim()) e.ownerName = "Owner name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email is required";
    if (!/^[6-9]\d{9}$/.test(form.phone)) e.phone = "Valid 10-digit phone number required";
    if (!form.city.trim()) e.city = "City is required";
    if (!form.fleetSize || parseInt(form.fleetSize) < 1) e.fleetSize = "Fleet size must be at least 1";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setSubmitted(true);
    toast({ title: "Application Submitted!", description: "We will review your application and get back within 48 hours." });
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex flex-col" data-testid="page-operator-registration">
        <Navbar showBack />
        <div className="max-w-2xl mx-auto px-4 py-12 w-full flex-1 text-center">
          <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mx-auto mb-4">
            <Check className="h-8 w-8 text-green-600 dark:text-green-400" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Application Submitted!</h1>
          <p className="text-muted-foreground mb-6">Thank you for registering as an operator. Our team will review your application and contact you within 48 hours.</p>
          <p className="text-sm text-muted-foreground mb-4">Application ID: <span className="font-mono font-semibold">OP-{Date.now().toString().slice(-8)}</span></p>
          <Button onClick={() => setSubmitted(false)} variant="outline" data-testid="button-submit-another">
            Submit Another Application
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col" data-testid="page-operator-registration">
      <Navbar showBack />
      <div className="max-w-4xl mx-auto px-4 py-6 w-full flex-1 space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Become an Operator</h1>
          <p className="text-muted-foreground text-sm mt-1">Register your bus service on our platform and reach millions of travelers</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {benefits.map((b, i) => (
            <Card key={i}>
              <CardContent className="p-3 text-center">
                <b.icon className="h-6 w-6 text-primary mx-auto mb-2" />
                <p className="text-xs font-semibold">{b.title}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{b.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card data-testid="operator-form">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Building2 className="h-5 w-5 text-muted-foreground" />
              Operator Registration Form
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { key: "companyName", label: "Company / Travel Agency Name", icon: Building2, placeholder: "e.g. VRL Travels" },
                { key: "ownerName", label: "Owner / Contact Person", icon: User, placeholder: "Full name" },
                { key: "email", label: "Email Address", icon: Mail, placeholder: "operator@example.com" },
                { key: "phone", label: "Phone Number", icon: Phone, placeholder: "10-digit number" },
                { key: "city", label: "City of Operation", icon: MapPin, placeholder: "e.g. Mumbai" },
                { key: "fleetSize", label: "Fleet Size (Number of Buses)", icon: Bus, placeholder: "e.g. 10", type: "number" },
                { key: "gstNumber", label: "GST Number (Optional)", icon: FileText, placeholder: "GSTIN" },
                { key: "permitNumber", label: "Permit Number (Optional)", icon: Shield, placeholder: "Permit number" },
              ].map((field) => (
                <div key={field.key} className="space-y-1">
                  <label className="text-sm font-medium flex items-center gap-1">
                    <field.icon className="h-3.5 w-3.5 text-muted-foreground" />
                    {field.label}
                  </label>
                  <input
                    type={(field as any).type || "text"}
                    value={(form as any)[field.key]}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    placeholder={field.placeholder}
                    className="w-full px-3 py-2 text-sm rounded-md border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
                    data-testid={`input-${field.key}`}
                  />
                  {errors[field.key] && <p className="text-xs text-red-500">{errors[field.key]}</p>}
                </div>
              ))}
            </div>
            <Button className="w-full" onClick={handleSubmit} data-testid="button-submit-registration">
              Submit Application
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
}
