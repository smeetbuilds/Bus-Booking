import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export interface StoredBooking {
  id: string;
  pnr: string;
  busId: string;
  busName: string;
  operator: string;
  from: string;
  to: string;
  date: string;
  departureTime: string;
  arrivalTime: string;
  seatNumbers: string[];
  passengers: { name: string; age: number; gender: string; seatNumber: string }[];
  totalAmount: number;
  discount: number;
  couponCode: string;
  paymentMethod: string;
  status: "confirmed" | "cancelled" | "pending" | "completed";
  bookedAt: string;
  loyaltyPointsEarned: number;
}

interface BookingStoreContextType {
  bookings: StoredBooking[];
  addBooking: (booking: Omit<StoredBooking, "id" | "pnr" | "bookedAt" | "status">) => StoredBooking;
  cancelBooking: (pnr: string) => { success: boolean; refundAmount: number };
  getBookingByPnr: (pnr: string) => StoredBooking | undefined;
  recentSearches: { from: string; to: string; date: string; timestamp: number }[];
  addRecentSearch: (from: string, to: string, date: string) => void;
  clearRecentSearches: () => void;
}

const BookingStoreContext = createContext<BookingStoreContextType>({
  bookings: [],
  addBooking: () => ({} as StoredBooking),
  cancelBooking: () => ({ success: false, refundAmount: 0 }),
  getBookingByPnr: () => undefined,
  recentSearches: [],
  addRecentSearch: () => {},
  clearRecentSearches: () => {},
});

function generatePnr() {
  return "PNR" + Date.now().toString().slice(-6) + Math.random().toString(36).slice(2, 5).toUpperCase();
}

export function BookingStoreProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<StoredBooking[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("bb_bookings") || "[]");
    } catch {
      return [];
    }
  });

  const [recentSearches, setRecentSearches] = useState<{ from: string; to: string; date: string; timestamp: number }[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("bb_recent_searches") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("bb_bookings", JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem("bb_recent_searches", JSON.stringify(recentSearches));
  }, [recentSearches]);

  const addBooking = (data: Omit<StoredBooking, "id" | "pnr" | "bookedAt" | "status">): StoredBooking => {
    const booking: StoredBooking = {
      ...data,
      id: "bk_" + Math.random().toString(36).slice(2, 10),
      pnr: generatePnr(),
      bookedAt: new Date().toISOString(),
      status: "confirmed",
    };
    setBookings((prev) => [booking, ...prev]);
    return booking;
  };

  const cancelBooking = (pnr: string) => {
    const booking = bookings.find((b) => b.pnr === pnr);
    if (!booking || booking.status === "cancelled") {
      return { success: false, refundAmount: 0 };
    }
    const hoursUntilDeparture = 48;
    let refundPercent = 0;
    if (hoursUntilDeparture > 24) refundPercent = 95;
    else if (hoursUntilDeparture > 12) refundPercent = 50;
    else refundPercent = 0;

    const refundAmount = Math.round((booking.totalAmount * refundPercent) / 100);
    setBookings((prev) =>
      prev.map((b) => (b.pnr === pnr ? { ...b, status: "cancelled" as const } : b))
    );
    return { success: true, refundAmount };
  };

  const getBookingByPnr = (pnr: string) => bookings.find((b) => b.pnr === pnr);

  const addRecentSearch = (from: string, to: string, date: string) => {
    setRecentSearches((prev) => {
      const filtered = prev.filter((s) => !(s.from === from && s.to === to));
      return [{ from, to, date, timestamp: Date.now() }, ...filtered].slice(0, 5);
    });
  };

  const clearRecentSearches = () => setRecentSearches([]);

  return (
    <BookingStoreContext.Provider value={{ bookings, addBooking, cancelBooking, getBookingByPnr, recentSearches, addRecentSearch, clearRecentSearches }}>
      {children}
    </BookingStoreContext.Provider>
  );
}

export function useBookingStore() {
  return useContext(BookingStoreContext);
}
