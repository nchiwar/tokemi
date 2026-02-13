import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import FloatingPetals from "@/components/FloatingPetals";
import Welcome from "./pages/Welcome";
import Letters from "./pages/Letters";
import Gallery from "./pages/Gallery";
import Affirmations from "./pages/Affirmations";
import Declarations from "./pages/Declarations";
import Reasons from "./pages/Reasons";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Welcome />} />
        <Route path="/letters" element={<Letters />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/affirmations" element={<Affirmations />} />
        <Route path="/declarations" element={<Declarations />} />
        <Route path="/reasons" element={<Reasons />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <FloatingPetals />
        <AnimatedRoutes />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
