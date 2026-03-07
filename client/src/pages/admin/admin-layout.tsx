import { useLocation, Link } from "wouter";
import { LayoutDashboard, Route, Bus, Ticket, Users, Gift, Settings, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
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
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";

const navItems = [
  { title: "Dashboard", url: "/admin", icon: LayoutDashboard },
  { title: "Routes", url: "/admin/routes", icon: Route },
  { title: "Buses", url: "/admin/buses", icon: Bus },
  { title: "Bookings", url: "/admin/bookings", icon: Ticket },
  { title: "Operators", url: "/admin/operators", icon: Users },
  { title: "Offers", url: "/admin/offers", icon: Gift },
  { title: "Settings", url: "/admin/settings", icon: Settings },
];

const style = {
  "--sidebar-width": "16rem",
  "--sidebar-width-icon": "3rem",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full overflow-hidden" data-testid="admin-layout">
        <Sidebar data-testid="admin-sidebar" collapsible="icon">
          <SidebarHeader className="p-4">
            <Link href="/admin" data-testid="link-admin-branding">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-sm shrink-0">
                  <Bus className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="text-lg font-bold text-sidebar-foreground">BusAdmin</span>
              </div>
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Management</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navItems.map((item) => {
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
          <SidebarFooter className="p-3">
            <Separator className="mb-3" />
            <Link href="/">
              <Button variant="ghost" className="w-full justify-start gap-2" data-testid="link-back-to-site">
                <ArrowLeft className="h-4 w-4" />
                Back to Site
              </Button>
            </Link>
          </SidebarFooter>
        </Sidebar>
        <div className="flex flex-col flex-1 min-w-0">
          <header className="flex items-center gap-2 border-b p-3 sticky top-0 z-50 bg-background/95 backdrop-blur-sm" data-testid="admin-header">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <Separator orientation="vertical" className="h-5" />
            <h1 className="text-sm sm:text-lg font-semibold" data-testid="text-admin-title">Admin Panel</h1>
          </header>
          <main className="flex-1 overflow-auto p-4 md:p-6" data-testid="admin-main-content">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
