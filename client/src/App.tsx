import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import StayDetail from "./pages/StayDetail";
import Trips, { Account } from "./pages/Trips";
import Host from "./pages/Host";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";
import InfoPage from "./pages/InfoPage";
import Contact from "./pages/Contact";
import Safety from "./pages/Safety";
import BookingSuccess from "./pages/BookingSuccess";

function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location]);

  return null;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/explore" component={Explore} />
      <Route path="/stays/:slug" component={StayDetail} />
      <Route path="/trips" component={Trips} />
      <Route path="/account" component={Account} />
      <Route path="/host" component={Host} />
      <Route path="/admin" component={Admin} />
      <Route path="/contact" component={Contact} />
      <Route path="/safety" component={Safety} />
      <Route path="/booking/success" component={BookingSuccess} />
      <Route path="/404" component={NotFound} />
      <Route path="/:page" component={InfoPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <ScrollToTop />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
