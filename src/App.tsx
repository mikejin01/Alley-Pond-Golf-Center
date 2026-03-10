import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import LegacyDesign from "./pages/LegacyDesign.tsx";
import V3Index from "@/v3/pages/Index.tsx";
import ThreeDView from "./pages/ThreeDView.tsx";
import ThreeDView2 from "./pages/ThreeDView2.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<V3Index />} />
          <Route path="/v1" element={<LegacyDesign />} />
          <Route path="/v2" element={<Index />} />
          <Route path="/3d-view" element={<ThreeDView />} />
          <Route path="/3d-view-2" element={<ThreeDView2 />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
