import { useLocation, Link } from "wouter";
import { LayoutDashboard, Route, Bus, Ticket } from "lucide-react";
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  SidebarHeader,
} from "@/components/ui/sidebar";

const navItems = [
  { title: "Dashboard", url: "/admin", icon: LayoutDashboard },
  { title: "Routes", url: "/admin/routes", icon: Route },
  { title: "Buses", url: "/admin/buses", icon: Bus },
  { title: "Bookings", url: "/admin/bookings", icon: Ticket },
];

const style = {
  "--sidebar-width": "16rem",
  "--sidebar-width-icon": "3rem",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full" data-testid="admin-layout">
        <Sidebar data-testid="admin-sidebar">
          <SidebarHeader className="p-4">
            <Link href="/admin" data-testid="link-admin-branding">
              <span className="text-lg font-bold text-sidebar-foreground">BusBooking Admin</span>
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navItems.map((item) => {
                    const isActive = location === item.url || (item.url !== "/admin" && location.startsWith(item.url));
                    const exactActive = item.url === "/admin" ? location === "/admin" : location.startsWith(item.url);
                    return (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton
                          asChild
                          isActive={exactActive}
                          tooltip={item.title}
                          data-testid={`nav-${item.title.toLowerCase()}`}
                        >
                          <Link href={item.url}>
                            <item.icon />
                            <span>{item.title}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <div className="flex flex-col flex-1">
          <header className="flex items-center gap-2 border-b p-3 sticky top-0 z-50 bg-background" data-testid="admin-header">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <h1 className="text-lg font-semibold" data-testid="text-admin-title">Admin Panel</h1>
          </header>
          <main className="flex-1 overflow-auto p-6" data-testid="admin-main-content">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
