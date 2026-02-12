import { useState } from "react";
import { Search, ChevronDown, ChevronRight, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockBookings } from "@/lib/mock-data";
import AdminLayout from "./admin-layout";

const statusColors: Record<string, string> = {
  confirmed: "bg-green-600 text-white no-default-hover-elevate",
  cancelled: "bg-red-600 text-white no-default-hover-elevate",
  pending: "bg-yellow-500 text-white no-default-hover-elevate",
  completed: "bg-blue-600 text-white no-default-hover-elevate",
};

export default function BookingsManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [expandedBooking, setExpandedBooking] = useState<string | null>(null);

  const filteredBookings = mockBookings.filter((booking) => {
    const matchesSearch =
      searchQuery === "" ||
      booking.pnr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.passengers.some((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    const matchesStatus =
      statusFilter === "all" || booking.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  function toggleExpand(bookingId: string) {
    setExpandedBooking((prev) => (prev === bookingId ? null : bookingId));
  }

  return (
    <AdminLayout>
      <div data-testid="bookings-management">
        <h2 className="text-2xl font-bold mb-6" data-testid="text-bookings-title">Bookings Management</h2>

        <div className="flex items-center gap-4 flex-wrap mb-6">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by PNR or passenger name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
              data-testid="input-search-bookings"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]" data-testid="select-status-filter">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all" data-testid="option-status-all">All Statuses</SelectItem>
              <SelectItem value="confirmed" data-testid="option-status-confirmed">Confirmed</SelectItem>
              <SelectItem value="pending" data-testid="option-status-pending">Pending</SelectItem>
              <SelectItem value="completed" data-testid="option-status-completed">Completed</SelectItem>
              <SelectItem value="cancelled" data-testid="option-status-cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Card data-testid="card-bookings-table">
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[40px]"></TableHead>
                  <TableHead>PNR</TableHead>
                  <TableHead>Bus</TableHead>
                  <TableHead>Route</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Passengers</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBookings.map((booking) => (
                  <>
                    <TableRow
                      key={booking.id}
                      className="cursor-pointer"
                      onClick={() => toggleExpand(booking.id)}
                      data-testid={`row-booking-${booking.id}`}
                    >
                      <TableCell>
                        {expandedBooking === booking.id ? (
                          <ChevronDown className="h-4 w-4" />
                        ) : (
                          <ChevronRight className="h-4 w-4" />
                        )}
                      </TableCell>
                      <TableCell className="font-mono" data-testid={`text-pnr-${booking.id}`}>
                        {booking.pnr}
                      </TableCell>
                      <TableCell data-testid={`text-bus-${booking.id}`}>{booking.busName}</TableCell>
                      <TableCell data-testid={`text-route-${booking.id}`}>
                        {booking.from} - {booking.to}
                      </TableCell>
                      <TableCell data-testid={`text-date-${booking.id}`}>{booking.date}</TableCell>
                      <TableCell data-testid={`text-passengers-${booking.id}`}>
                        {booking.passengers.length}
                      </TableCell>
                      <TableCell data-testid={`text-amount-${booking.id}`}>
                        Rs. {booking.totalAmount.toLocaleString("en-IN")}
                      </TableCell>
                      <TableCell>
                        <Badge className={statusColors[booking.status]} data-testid={`badge-status-${booking.id}`}>
                          {booking.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleExpand(booking.id);
                          }}
                          data-testid={`button-view-${booking.id}`}
                        >
                          <Eye />
                        </Button>
                      </TableCell>
                    </TableRow>
                    {expandedBooking === booking.id && (
                      <TableRow key={`${booking.id}-details`} data-testid={`row-details-${booking.id}`}>
                        <TableCell colSpan={9}>
                          <div className="p-4 bg-muted/30 rounded-md">
                            <h4 className="font-semibold mb-3" data-testid={`text-details-title-${booking.id}`}>
                              Passenger Details
                            </h4>
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>Name</TableHead>
                                  <TableHead>Age</TableHead>
                                  <TableHead>Gender</TableHead>
                                  <TableHead>Seat</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {booking.passengers.map((passenger, idx) => (
                                  <TableRow key={idx} data-testid={`row-passenger-${booking.id}-${idx}`}>
                                    <TableCell data-testid={`text-passenger-name-${booking.id}-${idx}`}>
                                      {passenger.name}
                                    </TableCell>
                                    <TableCell data-testid={`text-passenger-age-${booking.id}-${idx}`}>
                                      {passenger.age}
                                    </TableCell>
                                    <TableCell data-testid={`text-passenger-gender-${booking.id}-${idx}`}>
                                      {passenger.gender}
                                    </TableCell>
                                    <TableCell data-testid={`text-passenger-seat-${booking.id}-${idx}`}>
                                      {passenger.seatNumber}
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                            <div className="mt-3 text-sm text-muted-foreground flex gap-4 flex-wrap">
                              <span data-testid={`text-payment-${booking.id}`}>Payment: {booking.paymentMethod}</span>
                              <span data-testid={`text-booked-at-${booking.id}`}>
                                Booked: {new Date(booking.bookedAt).toLocaleDateString("en-IN")}
                              </span>
                              <span data-testid={`text-seats-${booking.id}`}>
                                Seats: {booking.seatNumbers.join(", ")}
                              </span>
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </>
                ))}
                {filteredBookings.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center py-8 text-muted-foreground" data-testid="text-no-results">
                      No bookings found matching your search criteria.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
