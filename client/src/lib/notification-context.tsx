import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: "booking" | "offer" | "info" | "loyalty" | "referral";
  read: boolean;
  createdAt: string;
}

interface NotificationContextType {
  notifications: AppNotification[];
  unreadCount: number;
  addNotification: (title: string, message: string, type: AppNotification["type"]) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAll: () => void;
}

const NotificationContext = createContext<NotificationContextType>({
  notifications: [],
  unreadCount: 0,
  addNotification: () => {},
  markAsRead: () => {},
  markAllAsRead: () => {},
  clearAll: () => {},
});

const defaultNotifications: AppNotification[] = [
  { id: "n1", title: "Welcome to BusBooking!", message: "Get 50% off on your first booking with code FIRST50", type: "offer", read: false, createdAt: new Date(Date.now() - 3600000).toISOString() },
  { id: "n2", title: "Weekend Travel Sale", message: "Flat Rs.150 off on weekend bookings. Use code WEEKEND", type: "offer", read: false, createdAt: new Date(Date.now() - 7200000).toISOString() },
  { id: "n3", title: "Earn Loyalty Points", message: "Book now and earn 10 points per Rs.100 spent", type: "loyalty", read: false, createdAt: new Date(Date.now() - 86400000).toISOString() },
  { id: "n4", title: "Refer & Earn", message: "Share your referral code and earn Rs.100 for each friend who books", type: "referral", read: true, createdAt: new Date(Date.now() - 172800000).toISOString() },
];

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    try {
      const stored = localStorage.getItem("bb_notifications");
      return stored ? JSON.parse(stored) : defaultNotifications;
    } catch {
      return defaultNotifications;
    }
  });

  useEffect(() => {
    localStorage.setItem("bb_notifications", JSON.stringify(notifications));
  }, [notifications]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const addNotification = (title: string, message: string, type: AppNotification["type"]) => {
    const notif: AppNotification = {
      id: "n_" + Date.now(),
      title,
      message,
      type,
      read: false,
      createdAt: new Date().toISOString(),
    };
    setNotifications((prev) => [notif, ...prev].slice(0, 20));
  };

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const clearAll = () => setNotifications([]);

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, addNotification, markAsRead, markAllAsRead, clearAll }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  return useContext(NotificationContext);
}
