import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { CartProvider } from "./contexts/CartContext";
import Home from "./pages/Home";
import FAQPage from "./pages/FAQPage";
import TrackOrder from "./pages/TrackOrder";

import Cart from "./pages/Cart";
import ConsultationRequest from "./pages/ConsultationRequest";
import AdminOrders from "./pages/AdminOrders";
import Videos from "./pages/Videos";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import AdminBlog from "./pages/AdminBlog";
import ArcadeAssistant from "./pages/ArcadeAssistant";
import EmulationGuides from "./pages/EmulationGuides";
import RetroArchGuide from "./pages/RetroArchGuide";
import MAMEGuide from "./pages/MAMEGuide";
import DuckStationGuide from "./pages/DuckStationGuide";
import DolphinGuide from "./pages/DolphinGuide";
import PPSSPPGuide from "./pages/PPSSPPGuide";
import PCSX2Guide from "./pages/PCSX2Guide";
import RPCS3Guide from "./pages/RPCS3Guide";
import FlycastGuide from "./pages/FlycastGuide";
import TeknoParrotGuide from "./pages/TeknoParrotGuide";
import XeniaGuide from "./pages/XeniaGuide";
import CemuGuide from "./pages/CemuGuide";
import CitraGuide from "./pages/CitraGuide";
import SupermodelGuide from "./pages/SupermodelGuide";
import Model2Guide from "./pages/Model2Guide";
import RedreamGuide from "./pages/RedreamGuide";
import ScummVMGuide from "./pages/ScummVMGuide";
import OpenBORGuide from "./pages/OpenBORGuide";
import MAMERetroArchGuide from "./pages/MAMERetroArchGuide";
import FBNeoGuide from "./pages/FBNeoGuide";
import Project64Guide from "./pages/Project64Guide";
import DaphneGuide from "./pages/DaphneGuide";
import BusinessPage from "./pages/BusinessPage";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Configure from "./pages/Configure";
import Services from "./pages/Services";
import ArcadeChatbot from "./components/ArcadeChatbot";
import LiveChatDashboard from "./pages/LiveChatDashboard";
import FreeGuide from "./pages/FreeGuide";
import Login from "./pages/Login";
import AdminLeads from "./pages/AdminLeads";
import Sitemap from "./pages/Sitemap";
import Analytics from "./pages/Analytics";
import Unsubscribe from "./pages/Unsubscribe";
import Financing from "./pages/Financing";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path="/faq" component={FAQPage} />
      <Route path="/track" component={TrackOrder} />
      <Route path="/track-order" component={TrackOrder} />
      <Route path="/videos" component={Videos} />
      <Route path="/blog" component={Blog} />
      <Route path="/blog/:slug" component={BlogPost} />
      <Route path="/admin/blog" component={AdminBlog} />
      <Route path="/admin/orders" component={AdminOrders} />
      <Route path="/arcade-assistant" component={ArcadeAssistant} />
      <Route path="/emulation-guides" component={EmulationGuides} />
      <Route path="/emulation-guides/retroarch" component={RetroArchGuide} />
      <Route path="/emulation-guides/mame" component={MAMEGuide} />
      <Route path="/emulation-guides/duckstation" component={DuckStationGuide} />
      <Route path="/emulation-guides/dolphin" component={DolphinGuide} />
      <Route path="/emulation-guides/ppsspp" component={PPSSPPGuide} />
      <Route path="/emulation-guides/pcsx2" component={PCSX2Guide} />
      <Route path="/emulation-guides/rpcs3" component={RPCS3Guide} />
      <Route path="/emulation-guides/flycast" component={FlycastGuide} />
      <Route path="/emulation-guides/teknoparrot" component={TeknoParrotGuide} />
      <Route path="/emulation-guides/xenia" component={XeniaGuide} />
      <Route path="/emulation-guides/cemu" component={CemuGuide} />
      <Route path="/emulation-guides/citra" component={CitraGuide} />
      <Route path="/emulation-guides/supermodel" component={SupermodelGuide} />
      <Route path="/emulation-guides/model2" component={Model2Guide} />
      <Route path="/emulation-guides/redream" component={RedreamGuide} />
      <Route path="/emulation-guides/scummvm" component={ScummVMGuide} />
      <Route path="/emulation-guides/openbor" component={OpenBORGuide} />
      <Route path="/emulation-guides/mame-retroarch" component={MAMERetroArchGuide} />
      <Route path="/emulation-guides/fbneo" component={FBNeoGuide} />
      <Route path="/emulation-guides/project64" component={Project64Guide} />
      <Route path="/emulation-guides/daphne-hypseus" component={DaphneGuide} />
      <Route path="/business" component={BusinessPage} />
      <Route path="/gallery" component={Gallery} />
      <Route path="/contact" component={Contact} />
      <Route path="/configure" component={Configure} />
      <Route path="/services" component={Services} />
      <Route path="/admin/live-chat" component={LiveChatDashboard} />
      <Route path="/free-guide" component={FreeGuide} />
      <Route path="/sitemap" component={Sitemap} />
      <Route path="/login" component={Login} />
      <Route path="/analytics" component={Analytics} />
      <Route path="/unsubscribe" component={Unsubscribe} />
      <Route path="/financing" component={Financing} />
      <Route path="/privacy" component={PrivacyPolicy} />
      <Route path="/terms" component={TermsOfService} />



      <Route path={"/cart"} component={Cart} />
      <Route path={"/consultation"} component={ConsultationRequest} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
        // switchable
      >
        <CartProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
            <ArcadeChatbot />
          </TooltipProvider>
        </CartProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
