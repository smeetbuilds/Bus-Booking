import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import SearchResults from "@/pages/search-results";
import Book from "@/pages/book";
import PassengerDetails from "@/pages/passenger-details";
import Payment from "@/pages/payment";
import Confirmation from "@/pages/confirmation";
import Login from "@/pages/login";
import Help from "@/pages/help";
import About from "@/pages/about";
import Contact from "@/pages/contact";
import TrackPnr from "@/pages/track-pnr";
import BusTracking from "@/pages/bus-tracking";
import CancelBooking from "@/pages/cancel-booking";
import AdminDashboard from "@/pages/admin/dashboard";
import RoutesManagement from "@/pages/admin/routes-management";
import BusesManagement from "@/pages/admin/buses-management";
import BookingsManagement from "@/pages/admin/bookings-management";
import OperatorsManagement from "@/pages/admin/operators-management";
import OffersManagement from "@/pages/admin/offers-management";
import AdminSettings from "@/pages/admin/settings";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/search" component={SearchResults} />
      <Route path="/book/:busId" component={Book} />
      <Route path="/passenger-details" component={PassengerDetails} />
      <Route path="/payment" component={Payment} />
      <Route path="/confirmation" component={Confirmation} />
      <Route path="/login" component={Login} />
      <Route path="/help" component={Help} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/track" component={TrackPnr} />
      <Route path="/bus-tracking" component={BusTracking} />
      <Route path="/cancel" component={CancelBooking} />
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/admin/routes" component={RoutesManagement} />
      <Route path="/admin/buses" component={BusesManagement} />
      <Route path="/admin/bookings" component={BookingsManagement} />
      <Route path="/admin/operators" component={OperatorsManagement} />
      <Route path="/admin/offers" component={OffersManagement} />
      <Route path="/admin/settings" component={AdminSettings} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
