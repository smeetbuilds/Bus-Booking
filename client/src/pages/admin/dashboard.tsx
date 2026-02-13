import { Ticket, IndianRupee, MapPin, Bus, Plus, Gift, Settings, ArrowRight, TrendingUp, TrendingDown, Users, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Link } from "wouter";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar,
} from "recharts";
import { mockBookings, routes, buses, popularRoutes } from "@/lib/mock-data";
import AdminLayout from "./admin-layout";

const statusColors: Record<string, string> = {
  confirmed: "bg-green-600 text-white no-default-hover-elevate",
  cancelled: "bg-red-600 text-white no-default-hover-elevate",
  pending: "bg-yellow-500 text-white no-default-hover-elevate",
  completed: "bg-blue-600 text-white no-default-hover-elevate",
};

const totalRevenue = mockBookings.reduce((sum, b) => sum + b.totalAmount, 0);

const stats = [
  { title: "Total Bookings", value: mockBookings.length.toString(), icon: Ticket, change: "+12%", changeLabel: "from last month", up: true },
  { title: "Total Revenue", value: `Rs. ${totalRevenue.toLocaleString("en-IN")}`, icon: IndianRupee, change: "+8%", changeLabel: "from last month", up: true },
  { title: "Active Routes", value: routes.length.toString(), icon: MapPin, change: "+3%", changeLabel: "from last month", up: true },
  { title: "Active Buses", value: buses.length.toString(), icon: Bus, change: "-2%", changeLabel: "from last month", up: false },
];

const monthlyRevenue = [
  { month: "Aug", revenue: 45000 },
  { month: "Sep", revenue: 52000 },
  { month: "Oct", revenue: 48000 },
  { month: "Nov", revenue: 61000 },
  { month: "Dec", revenue: 55000 },
  { month: "Jan", revenue: 72000 },
];

const bookingStatusData = (() => {
  const counts: Record<string, number> = { confirmed: 0, pending: 0, completed: 0, cancelled: 0 };
  mockBookings.forEach((b) => {
    if (counts[b.status] !== undefined) counts[b.status]++;
  });
  return [
    { name: "Confirmed", value: counts.confirmed, color: "#22c55e" },
    { name: "Pending", value: counts.pending, color: "#eab308" },
    { name: "Completed", value: counts.completed, color: "#3b82f6" },
    { name: "Cancelled", value: counts.cancelled, color: "#ef4444" },
  ];
})();

const topRoutes = popularRoutes.slice(0, 5).map((r) => ({
  name: `${r.from} - ${r.to}`,
  bookings: r.buses,
}));

const quickActions = [
  { label: "Add New Route", href: "/admin/routes", icon: Plus },
  { label: "Add New Bus", href: "/admin/buses", icon: Bus },
  { label: "View All Bookings", href: "/admin/bookings", icon: Ticket },
  { label: "Manage Operators", href: "/admin/operators", icon: Users },
  { label: "Manage Offers", href: "/admin/offers", icon: Gift },
];

function exportReportCSV() {
  const headers = ["PNR", "Bus", "Route", "Date", "Amount", "Status"];
  const rows = mockBookings.map((b) => [
    b.pnr,
    b.busName,
    `${b.from} - ${b.to}`,
    b.date,
    b.totalAmount.toString(),
    b.status,
  ]);
  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `bookings-report-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <div data-testid="admin-dashboard">
        <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
          <h2 className="text-2xl font-bold" data-testid="text-dashboard-title">Dashboard Overview</h2>
          <Button variant="outline" size="sm" onClick={exportReportCSV} data-testid="button-export-report">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
        </div>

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
                <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1" data-testid={`text-stat-change-${stat.title.toLowerCase().replace(/\s+/g, "-")}`}>
                  {stat.up ? (
                    <TrendingUp className="h-3 w-3 text-green-500" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-red-500" />
                  )}
                  <span className={stat.up ? "text-green-500" : "text-red-500"}>{stat.change}</span>
                  {stat.changeLabel}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
          <Card data-testid="card-revenue-chart">
            <CardHeader>
              <CardTitle className="text-lg">Monthly Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyRevenue}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value: number) => [`Rs. ${value.toLocaleString("en-IN")}`, "Revenue"]} />
                    <Area type="monotone" dataKey="revenue" stroke="#4ECDC4" fill="#4ECDC4" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-booking-status-chart">
            <CardHeader>
              <CardTitle className="text-lg">Booking Status Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={bookingStatusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                      {bookingStatusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
          <Card data-testid="card-popular-routes-chart">
            <CardHeader>
              <CardTitle className="text-lg">Popular Routes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={topRoutes} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="name" type="category" width={130} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="bookings" fill="hsl(174, 57%, 55%)" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-quick-actions">
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {quickActions.map((action) => (
                  <Link key={action.label} href={action.href}>
                    <Button variant="outline" className="w-full justify-between" data-testid={`button-action-${action.label.toLowerCase().replace(/\s+/g, "-")}`}>
                      <span className="flex items-center gap-2">
                        <action.icon className="h-4 w-4" />
                        {action.label}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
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
                {mockBookings.slice(0, 5).map((booking) => (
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
