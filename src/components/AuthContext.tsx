import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const register = async (
    name: string,
    email: string,
    password: string
  ): Promise<{ success: boolean; error?: string }> => {
    // Get existing users
    const usersJson = localStorage.getItem("users");
    const users = usersJson ? JSON.parse(usersJson) : {};

    // Check if user already exists
    if (users[email]) {
      return { success: false, error: "Пользователь с таким email уже существует" };
    }

    // Validate inputs
    if (!name || name.length < 2) {
      return { success: false, error: "Имя должно содержать минимум 2 символа" };
    }

    if (!email || !email.includes("@")) {
      return { success: false, error: "Введите корректный email" };
    }

    if (!password || password.length < 6) {
      return { success: false, error: "Пароль должен содержать минимум 6 символов" };
    }

    // Save new user
    users[email] = { name, password };
    localStorage.setItem("users", JSON.stringify(users));

    // Auto login
    const newUser = { email, name };
    setUser(newUser);
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    return { success: true };
  };

  const login = async (
    email: string,
    password: string
  ): Promise<{ success: boolean; error?: string }> => {
    // Get existing users
    const usersJson = localStorage.getItem("users");
    const users = usersJson ? JSON.parse(usersJson) : {};

    // Check if user exists
    if (!users[email]) {
      return { success: false, error: "Пользователь не найден" };
    }

    // Check password
    if (users[email].password !== password) {
      return { success: false, error: "Неверный пароль" };
    }

    // Login successful
    const loggedInUser = { email, name: users[email].name };
    setUser(loggedInUser);
    localStorage.setItem("currentUser", JSON.stringify(loggedInUser));

    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("currentUser");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
