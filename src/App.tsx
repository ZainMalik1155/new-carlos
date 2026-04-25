import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import Financing from "./pages/Financing";
import Pricing from "./pages/Pricing";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Videos from "./pages/Videos";
import RoofRepair from "./pages/RoofRepair";
import RoofReplacement from "./pages/RoofReplacement";
import RoofInspection from "./pages/RoofInspection";
import RoofMaintenance from "./pages/RoofMaintenance";
import EmergencyRoofing from "./pages/EmergencyRoofing";
import CommercialRoofing from "./pages/CommercialRoofing";
import FlatRoofing from "./pages/FlatRoofing";
import ResidentialRoofing from "./pages/ResidentialRoofing";
import MetalRoofing from "./pages/MetalRoofing";
import CoolRoofing from "./pages/CoolRoofing";
import EcoRoofing from "./pages/EcoRoofing";
import ServiceAreas from "./pages/ServiceAreas";
import LocationPage from "./pages/LocationPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/financing" element={<Financing />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/services" element={<Index />} />
          <Route path="/services/roof-repair" element={<RoofRepair />} />
          <Route path="/services/roof-replacement" element={<RoofReplacement />} />
          <Route path="/services/roof-inspection" element={<RoofInspection />} />
          <Route path="/services/roof-maintenance" element={<RoofMaintenance />} />
          <Route path="/services/emergency-roofing" element={<EmergencyRoofing />} />
          <Route path="/services/commercial-roofing" element={<CommercialRoofing />} />
          <Route path="/services/flat-roofing" element={<FlatRoofing />} />
          <Route path="/services/residential-roofing" element={<ResidentialRoofing />} />
          <Route path="/services/metal-roofing" element={<MetalRoofing />} />
          <Route path="/services/cool-roofing" element={<CoolRoofing />} />
          <Route path="/services/eco-roofing" element={<EcoRoofing />} />
          <Route path="/service-areas" element={<ServiceAreas />} />
          <Route path="/service-areas/:slug" element={<LocationPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
