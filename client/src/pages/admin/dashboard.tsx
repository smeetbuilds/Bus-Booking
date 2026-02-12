import { useState } from "react";
import { Ticket, IndianRupee, MapPin, Bus as BusIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { mockBookings, routes, buses } from "@/lib/mock-data";
import AdminLayout from "./admin-layout";

const statusColors: Record<string, string> = {
  confirmed: "bg-green-600 text-white no-default-hover-elevate",
  cancelled: "bg-red-600 text-white no-default-hover-elevate",
  pending: "bg-yellow-500 text-white no-default-hover-elevate",
  completed: "bg-blue-600 text-white no-default-hover-elevate",
};

const totalRevenue = mockBookings.reduce((sum, b) => sum + b.totalAmount, 0);

const stats = [
  { title: "Total Bookings", value: mockBookings.length.toString(), icon: Ticket },
  { title: "Total Revenue", value: `Rs. ${totalRevenue.toLocaleString("en-IN")}`, icon: IndianRupee },
  { title: "Active Routes", value: routes.length.toString(), icon: MapPin },
  { title: "Active Buses", value: buses.length.toString(), icon: BusIcon },
];

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <div data-testid="admin-dashboard">
        <h2 className="text-2xl font-bold mb-6" data-testid="text-dashboard-title">Dashboard Overview</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <Card key={stat.title} data-testid={`card-stat-${stat.title.toLowerCase().replace(/\s+/g, "-")}`}>
              <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <stat.icon className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold" data-testid={`text-stat-value-${stat.title.toLowerCase().replace(/\s+/g, "-")}`}>
                  {stat.value}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card data-testid="card-recent-bookings">
          <CardHeader>
            <CardTitle className="text-lg">Recent Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>PNR</TableHead>
                  <TableHead>Bus</TableHead>
                  <TableHead>Route</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockBookings.map((booking) => (
                  <TableRow key={booking.id} data-testid={`row-booking-${booking.id}`}>
                    <TableCell className="font-mono" data-testid={`text-pnr-${booking.id}`}>{booking.pnr}</TableCell>
                    <TableCell data-testid={`text-bus-${booking.id}`}>{booking.busName}</TableCell>
                    <TableCell data-testid={`text-route-${booking.id}`}>{booking.from} - {booking.to}</TableCell>
                    <TableCell data-testid={`text-date-${booking.id}`}>{booking.date}</TableCell>
                    <TableCell data-testid={`text-amount-${booking.id}`}>Rs. {booking.totalAmount.toLocaleString("en-IN")}</TableCell>
                    <TableCell>
                      <Badge className={statusColors[booking.status]} data-testid={`badge-status-${booking.id}`}>
                        {booking.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
