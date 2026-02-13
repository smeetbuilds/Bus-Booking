import { useState } from "react";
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
import AdminLayout from "./admin-layout";
import {
  Users,
  Search,
  Shield,
  Ban,
  MoreVertical,
  Mail,
  Phone,
  Star,
  Filter,
  Download,
  UserPlus,
} from "lucide-react";

const mockUsers = [
  { id: "u1", name: "Rajesh Kumar", email: "rajesh@gmail.com", phone: "+91 9876543210", role: "user", status: "active", bookings: 12, loyaltyPoints: 580, joinedAt: "2025-08-15" },
  { id: "u2", name: "Priya Sharma", email: "priya.s@gmail.com", phone: "+91 9123456780", role: "user", status: "active", bookings: 8, loyaltyPoints: 320, joinedAt: "2025-09-20" },
  { id: "u3", name: "Amit Patel", email: "amit.p@yahoo.com", phone: "+91 8765432100", role: "admin", status: "active", bookings: 3, loyaltyPoints: 150, joinedAt: "2025-07-10" },
  { id: "u4", name: "Sneha Reddy", email: "sneha.r@gmail.com", phone: "+91 7654321098", role: "user", status: "suspended", bookings: 1, loyaltyPoints: 50, joinedAt: "2026-01-05" },
  { id: "u5", name: "Vikram Singh", email: "vikram@outlook.com", phone: "+91 9988776655", role: "operator", status: "active", bookings: 0, loyaltyPoints: 0, joinedAt: "2025-11-30" },
  { id: "u6", name: "Meera Iyer", email: "meera.i@gmail.com", phone: "+91 8877665544", role: "user", status: "active", bookings: 15, loyaltyPoints: 890, joinedAt: "2025-06-01" },
  { id: "u7", name: "Karan Desai", email: "karan.d@gmail.com", phone: "+91 7766554433", role: "user", status: "active", bookings: 6, loyaltyPoints: 270, joinedAt: "2025-10-12" },
  { id: "u8", name: "Anita Gupta", email: "anita.g@hotmail.com", phone: "+91 6655443322", role: "user", status: "inactive", bookings: 2, loyaltyPoints: 100, joinedAt: "2025-12-08" },
];

const roleColors: Record<string, string> = {
  admin: "bg-purple-600 text-white no-default-hover-elevate",
  user: "bg-blue-600 text-white no-default-hover-elevate",
  operator: "bg-green-600 text-white no-default-hover-elevate",
};

const statusColors: Record<string, string> = {
  active: "bg-green-600 text-white no-default-hover-elevate",
  suspended: "bg-red-600 text-white no-default-hover-elevate",
  inactive: "bg-yellow-500 text-white no-default-hover-elevate",
};

export default function UserManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");

  const filteredUsers = mockUsers.filter((u) => {
    const matchesSearch = !searchQuery || u.name.toLowerCase().includes(searchQuery.toLowerCase()) || u.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === "all" || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const stats = {
    total: mockUsers.length,
    active: mockUsers.filter((u) => u.status === "active").length,
    admins: mockUsers.filter((u) => u.role === "admin").length,
    operators: mockUsers.filter((u) => u.role === "operator").length,
  };

  return (
    <AdminLayout>
      <div data-testid="admin-user-management">
        <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
          <h2 className="text-2xl font-bold">User Management</h2>
          <Button variant="outline" size="sm" data-testid="button-add-user">
            <UserPlus className="h-4 w-4" />
            Add User
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <Card>
            <CardContent className="p-3">
              <p className="text-xs text-muted-foreground">Total Users</p>
              <p className="text-2xl font-bold">{stats.total}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3">
              <p className="text-xs text-muted-foreground">Active</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.active}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3">
              <p className="text-xs text-muted-foreground">Admins</p>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{stats.admins}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3">
              <p className="text-xs text-muted-foreground">Operators</p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.operators}</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <CardTitle className="text-lg">All Users</CardTitle>
              <div className="flex items-center gap-2 flex-wrap">
                <div className="relative">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search users..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8 pr-3 py-1.5 text-sm rounded-md border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 w-48"
                    data-testid="input-search-users"
                  />
                </div>
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="px-2 py-1.5 text-sm rounded-md border bg-background"
                  data-testid="select-role-filter"
                >
                  <option value="all">All Roles</option>
                  <option value="user">Users</option>
                  <option value="admin">Admins</option>
                  <option value="operator">Operators</option>
                </select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Bookings</TableHead>
                  <TableHead>Points</TableHead>
                  <TableHead>Joined</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id} data-testid={`row-user-${user.id}`}>
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell className="text-sm">{user.email}</TableCell>
                    <TableCell>
                      <Badge className={roleColors[user.role]}>{user.role}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={statusColors[user.status]}>{user.status}</Badge>
                    </TableCell>
                    <TableCell>{user.bookings}</TableCell>
                    <TableCell>{user.loyaltyPoints}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{user.joinedAt}</TableCell>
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
