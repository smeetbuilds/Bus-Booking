import { useState } from "react";
import AdminLayout from "./admin-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Settings as SettingsIcon, Save, Bell, CreditCard, Calendar, Shield } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function SettingsPage() {
  const { toast } = useToast();

  const [appName, setAppName] = useState("BusBooking India");
  const [supportEmail, setSupportEmail] = useState("");
  const [supportPhone, setSupportPhone] = useState("");
  const [currencySymbol, setCurrencySymbol] = useState("Rs.");

  const [maxSeats, setMaxSeats] = useState(6);
  const [advanceBookingDays, setAdvanceBookingDays] = useState(30);
  const [cancellationAllowed, setCancellationAllowed] = useState(true);
  const [cancellationWindowHours, setCancellationWindowHours] = useState(4);
  const [refundPercentage, setRefundPercentage] = useState(85);

  const [enableUpi, setEnableUpi] = useState(true);
  const [enableCard, setEnableCard] = useState(true);
  const [enableNetBanking, setEnableNetBanking] = useState(true);
  const [enableWallet, setEnableWallet] = useState(true);

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [bookingConfirmationEmail, setBookingConfirmationEmail] = useState(true);
  const [cancellationAlert, setCancellationAlert] = useState(true);

  function handleSave() {
    toast({
      title: "Settings saved",
      description: "Your changes have been saved successfully.",
    });
  }

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-3xl" data-testid="settings-page">
        <div className="flex items-center gap-2 flex-wrap" data-testid="settings-header">
          <SettingsIcon className="h-6 w-6" />
          <h2 className="text-2xl font-bold" data-testid="text-settings-title">Settings</h2>
        </div>

        <Card data-testid="card-general-settings">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 flex-wrap text-lg">
              <Shield className="h-5 w-5" />
              General Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <Label htmlFor="appName" data-testid="label-app-name">App Name</Label>
              <Input
                id="appName"
                value={appName}
                onChange={(e) => setAppName(e.target.value)}
                className="sm:max-w-[280px]"
                data-testid="input-app-name"
              />
            </div>
            <Separator />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <Label htmlFor="supportEmail" data-testid="label-support-email">Support Email</Label>
              <Input
                id="supportEmail"
                type="email"
                value={supportEmail}
                onChange={(e) => setSupportEmail(e.target.value)}
                placeholder="support@example.com"
                className="sm:max-w-[280px]"
                data-testid="input-support-email"
              />
            </div>
            <Separator />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <Label htmlFor="supportPhone" data-testid="label-support-phone">Support Phone</Label>
              <Input
                id="supportPhone"
                value={supportPhone}
                onChange={(e) => setSupportPhone(e.target.value)}
                placeholder="+91 XXXXX XXXXX"
                className="sm:max-w-[280px]"
                data-testid="input-support-phone"
              />
            </div>
            <Separator />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <Label htmlFor="currencySymbol" data-testid="label-currency-symbol">Currency Symbol</Label>
              <Input
                id="currencySymbol"
                value={currencySymbol}
                onChange={(e) => setCurrencySymbol(e.target.value)}
                className="sm:max-w-[280px]"
                data-testid="input-currency-symbol"
              />
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-booking-settings">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 flex-wrap text-lg">
              <Calendar className="h-5 w-5" />
              Booking Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <Label htmlFor="maxSeats" data-testid="label-max-seats">Max Seats Per Booking</Label>
              <Input
                id="maxSeats"
                type="number"
                value={maxSeats}
                onChange={(e) => setMaxSeats(Number(e.target.value))}
                className="sm:max-w-[280px]"
                data-testid="input-max-seats"
              />
            </div>
            <Separator />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <Label htmlFor="advanceBookingDays" data-testid="label-advance-booking-days">Advance Booking Days</Label>
              <Input
                id="advanceBookingDays"
                type="number"
                value={advanceBookingDays}
                onChange={(e) => setAdvanceBookingDays(Number(e.target.value))}
                className="sm:max-w-[280px]"
                data-testid="input-advance-booking-days"
              />
            </div>
            <Separator />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <Label htmlFor="cancellationAllowed" data-testid="label-cancellation-allowed">Cancellation Allowed</Label>
              <Switch
                id="cancellationAllowed"
                checked={cancellationAllowed}
                onCheckedChange={setCancellationAllowed}
                data-testid="switch-cancellation-allowed"
              />
            </div>
            <Separator />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <Label htmlFor="cancellationWindowHours" data-testid="label-cancellation-window">Cancellation Window Hours</Label>
              <Input
                id="cancellationWindowHours"
                type="number"
                value={cancellationWindowHours}
                onChange={(e) => setCancellationWindowHours(Number(e.target.value))}
                className="sm:max-w-[280px]"
                data-testid="input-cancellation-window"
              />
            </div>
            <Separator />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <Label htmlFor="refundPercentage" data-testid="label-refund-percentage">Refund Percentage</Label>
              <Input
                id="refundPercentage"
                type="number"
                value={refundPercentage}
                onChange={(e) => setRefundPercentage(Number(e.target.value))}
                className="sm:max-w-[280px]"
                data-testid="input-refund-percentage"
              />
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-payment-settings">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 flex-wrap text-lg">
              <CreditCard className="h-5 w-5" />
              Payment Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <Label htmlFor="enableUpi" data-testid="label-enable-upi">Enable UPI</Label>
              <Switch
                id="enableUpi"
                checked={enableUpi}
                onCheckedChange={setEnableUpi}
                data-testid="switch-enable-upi"
              />
            </div>
            <Separator />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <Label htmlFor="enableCard" data-testid="label-enable-card">Enable Credit/Debit Card</Label>
              <Switch
                id="enableCard"
                checked={enableCard}
                onCheckedChange={setEnableCard}
                data-testid="switch-enable-card"
              />
            </div>
            <Separator />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <Label htmlFor="enableNetBanking" data-testid="label-enable-net-banking">Enable Net Banking</Label>
              <Switch
                id="enableNetBanking"
                checked={enableNetBanking}
                onCheckedChange={setEnableNetBanking}
                data-testid="switch-enable-net-banking"
              />
            </div>
            <Separator />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <Label htmlFor="enableWallet" data-testid="label-enable-wallet">Enable Wallet</Label>
              <Switch
                id="enableWallet"
                checked={enableWallet}
                onCheckedChange={setEnableWallet}
                data-testid="switch-enable-wallet"
              />
            </div>
            <Separator />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <Label htmlFor="paymentGateway" data-testid="label-payment-gateway">Payment Gateway</Label>
              <Input
                id="paymentGateway"
                value="Stripe"
                readOnly
                className="sm:max-w-[280px]"
                data-testid="input-payment-gateway"
              />
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-notification-settings">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 flex-wrap text-lg">
              <Bell className="h-5 w-5" />
              Notification Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <Label htmlFor="emailNotifications" data-testid="label-email-notifications">Email Notifications</Label>
              <Switch
                id="emailNotifications"
                checked={emailNotifications}
                onCheckedChange={setEmailNotifications}
                data-testid="switch-email-notifications"
              />
            </div>
            <Separator />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <Label htmlFor="smsNotifications" data-testid="label-sms-notifications">SMS Notifications</Label>
              <Switch
                id="smsNotifications"
                checked={smsNotifications}
                onCheckedChange={setSmsNotifications}
                data-testid="switch-sms-notifications"
              />
            </div>
            <Separator />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <Label htmlFor="bookingConfirmationEmail" data-testid="label-booking-confirmation">Booking Confirmation Email</Label>
              <Switch
                id="bookingConfirmationEmail"
                checked={bookingConfirmationEmail}
                onCheckedChange={setBookingConfirmationEmail}
                data-testid="switch-booking-confirmation"
              />
            </div>
            <Separator />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <Label htmlFor="cancellationAlert" data-testid="label-cancellation-alert">Cancellation Alert</Label>
              <Switch
                id="cancellationAlert"
                checked={cancellationAlert}
                onCheckedChange={setCancellationAlert}
                data-testid="switch-cancellation-alert"
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button onClick={handleSave} data-testid="button-save-settings">
            <Save className="h-4 w-4" />
            Save Changes
          </Button>
        </div>
      </div>
    </AdminLayout>
  );
}
