import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import LightControl from "./pages/LightControl";
import MusicControl from "./pages/MusicControl";
import Settings from "./pages/Settings";
import DeviceConnect from "./pages/DeviceConnect";
import Profiles from "./pages/Profiles";
import NotFound from "./pages/NotFound";
import BottomNav from "./components/BottomNav";
import AppHeader from "./components/AppHeader";

const queryClient = new QueryClient();

const PAGE_TITLES: Record<string, string> = {
  "/": "IÅŸÄ±k KontrolÃ¼",
  "/music": "MÃ¼zik",
  "/connect": "Cihaz BaÄŸlantÄ±sÄ±",
  "/profiles": "Profiller",
  "/settings": "Ayarlar",
};

const AppLayout = () => {
  const location = useLocation();
  const title = PAGE_TITLES[location.pathname] || "LOP Mirror";

  return (
    <div className="min-h-screen flex flex-col">
      <AppHeader title={title} />
      <main className="flex-1 overflow-y-auto">
        <Routes>
          <Route path="/" element={<LightControl />} />
          <Route path="/music" element={<MusicControl />} />
          <Route path="/connect" element={<DeviceConnect />} />
          <Route path="/profiles" element={<Profiles />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <BottomNav />
    </div>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
