import { NavigationProvider, useNavigation } from "./components/Navigation";
import { AuthProvider } from "./components/AuthContext";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { GalleryPage } from "./pages/GalleryPage";
import { FeaturesPage } from "./pages/FeaturesPage";
import { PricingPage } from "./pages/PricingPage";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { Toaster } from "./components/ui/sonner";

function AppContent() {
  const { currentPage } = useNavigation();

  return (
    <div className="min-h-screen bg-white">
      <Header />
      {currentPage === "home" && <HomePage />}
      {currentPage === "gallery" && <GalleryPage />}
      {currentPage === "features" && <FeaturesPage />}
      {currentPage === "pricing" && <PricingPage />}
      {currentPage === "login" && <LoginPage />}
      {currentPage === "register" && <RegisterPage />}
      <Footer />
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <NavigationProvider>
        <AppContent />
      </NavigationProvider>
    </AuthProvider>
  );
}