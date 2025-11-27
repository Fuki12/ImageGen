import { Sparkles, Menu, X, User, LogOut } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import { useNavigation } from "./Navigation";
import { useAuth } from "./AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { currentPage, navigateTo } = useNavigation();
  const { user, isAuthenticated, logout } = useAuth();

  const handleNavClick = (page: "home" | "gallery" | "features" | "pricing" | "login" | "register") => {
    navigateTo(page);
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigateTo("home");
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <button onClick={() => navigateTo("home")} className="flex items-center gap-2">
            <Sparkles className="size-8 text-purple-600" />
            <span className="text-xl">AI ImageGen</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => handleNavClick("home")}
              className={`transition-colors ${
                currentPage === "home" ? "text-purple-600" : "text-gray-700 hover:text-purple-600"
              }`}
            >
              Главная
            </button>
            <button
              onClick={() => handleNavClick("gallery")}
              className={`transition-colors ${
                currentPage === "gallery" ? "text-purple-600" : "text-gray-700 hover:text-purple-600"
              }`}
            >
              Галерея
            </button>
            <button
              onClick={() => handleNavClick("features")}
              className={`transition-colors ${
                currentPage === "features" ? "text-purple-600" : "text-gray-700 hover:text-purple-600"
              }`}
            >
              Возможности
            </button>
            <button
              onClick={() => handleNavClick("pricing")}
              className={`transition-colors ${
                currentPage === "pricing" ? "text-purple-600" : "text-gray-700 hover:text-purple-600"
              }`}
            >
              Цены
            </button>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2">
                    <User className="size-4" />
                    {user?.name}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuLabel>Мой аккаунт</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <User className="size-4 mr-2" />
                    Профиль
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="size-4 mr-2" />
                    Выйти
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Button variant="ghost" onClick={() => handleNavClick("login")}>
                  Войти
                </Button>
                <Button onClick={() => handleNavClick("register")}>Начать бесплатно</Button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="size-6" />
            ) : (
              <Menu className="size-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden flex flex-col gap-4 mt-4 pb-4">
            <button
              onClick={() => handleNavClick("home")}
              className={`text-left transition-colors ${
                currentPage === "home" ? "text-purple-600" : "text-gray-700 hover:text-purple-600"
              }`}
            >
              Главная
            </button>
            <button
              onClick={() => handleNavClick("gallery")}
              className={`text-left transition-colors ${
                currentPage === "gallery" ? "text-purple-600" : "text-gray-700 hover:text-purple-600"
              }`}
            >
              Галерея
            </button>
            <button
              onClick={() => handleNavClick("features")}
              className={`text-left transition-colors ${
                currentPage === "features" ? "text-purple-600" : "text-gray-700 hover:text-purple-600"
              }`}
            >
              Возможности
            </button>
            <button
              onClick={() => handleNavClick("pricing")}
              className={`text-left transition-colors ${
                currentPage === "pricing" ? "text-purple-600" : "text-gray-700 hover:text-purple-600"
              }`}
            >
              Цены
            </button>
            <div className="flex flex-col gap-2 mt-2">
              {isAuthenticated ? (
                <>
                  <div className="px-3 py-2 text-sm text-gray-600">
                    Привет, {user?.name}!
                  </div>
                  <Button variant="ghost" onClick={handleLogout}>
                    <LogOut className="size-4 mr-2" />
                    Выйти
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="ghost" onClick={() => handleNavClick("login")}>
                    Войти
                  </Button>
                  <Button onClick={() => handleNavClick("register")}>Начать бесплатно</Button>
                </>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}