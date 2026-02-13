import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  loyaltyPoints: number;
  referralCode: string;
  bookingCount: number;
  joinedAt: string;
}

interface AuthContextType {
  user: UserProfile | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => boolean;
  signup: (name: string, email: string, phone: string, password: string) => boolean;
  logout: () => void;
  updateUser: (updates: Partial<UserProfile>) => void;
  addLoyaltyPoints: (points: number) => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoggedIn: false,
  login: () => false,
  signup: () => false,
  logout: () => {},
  updateUser: () => {},
  addLoyaltyPoints: () => {},
});

function generateId() {
  return "u_" + Math.random().toString(36).slice(2, 10);
}

function generateReferralCode(name: string) {
  return name.slice(0, 3).toUpperCase() + Math.random().toString(36).slice(2, 6).toUpperCase();
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const stored = localStorage.getItem("bb_user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("bb_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("bb_user");
    }
  }, [user]);

  const login = (email: string, _password: string): boolean => {
    const storedUsers = JSON.parse(localStorage.getItem("bb_users") || "[]");
    const found = storedUsers.find((u: any) => u.email === email);
    if (found) {
      setUser(found);
      return true;
    }
    const mockUser: UserProfile = {
      id: generateId(),
      name: email.split("@")[0],
      email,
      phone: "+91 9876543210",
      loyaltyPoints: 150,
      referralCode: generateReferralCode(email.split("@")[0]),
      bookingCount: 3,
      joinedAt: new Date().toISOString(),
    };
    setUser(mockUser);
    return true;
  };

  const signup = (name: string, email: string, phone: string, _password: string): boolean => {
    const newUser: UserProfile = {
      id: generateId(),
      name,
      email,
      phone,
      loyaltyPoints: 50,
      referralCode: generateReferralCode(name),
      bookingCount: 0,
      joinedAt: new Date().toISOString(),
    };
    const storedUsers = JSON.parse(localStorage.getItem("bb_users") || "[]");
    storedUsers.push(newUser);
    localStorage.setItem("bb_users", JSON.stringify(storedUsers));
    setUser(newUser);
    return true;
  };

  const logout = () => setUser(null);

  const updateUser = (updates: Partial<UserProfile>) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : null));
  };

  const addLoyaltyPoints = (points: number) => {
    setUser((prev) => (prev ? { ...prev, loyaltyPoints: prev.loyaltyPoints + points } : null));
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, signup, logout, updateUser, addLoyaltyPoints }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
