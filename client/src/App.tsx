import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "./context/AuthContext";
import { useAuth } from "@/hooks/useAuth";

// Pages
import Landing from "@/pages/Landing";
import Home from "@/pages/Home";
import Jobs from "@/pages/Jobs";
import ResumeBuilder from "@/pages/ResumeBuilder";
import Solutions from "@/pages/Solutions";
import Products from "@/pages/Products";
import Pricing from "@/pages/Pricing";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";
import FAQ from "@/pages/FAQ";
import NotFound from "@/pages/not-found";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <Switch>
      {isLoading || !isAuthenticated ? (
        <>
          <Route path="/" component={Landing} />
          <Route path="/jobs" component={Jobs} />
          <Route path="/solutions" component={Solutions} />
          <Route path="/products" component={Products} />
          <Route path="/pricing" component={Pricing} />
          <Route path="/about" component={About} />
          <Route path="/contact" component={Contact} />
          <Route path="/privacy-policy" component={Privacy} />
          <Route path="/terms" component={Terms} />
          <Route path="/faqs" component={FAQ} />
        </>
      ) : (
        <>
          <Route path="/" component={Home} />
          <Route path="/jobs" component={Jobs} />
          <Route path="/resume-builder" component={ResumeBuilder} />
          <Route path="/solutions" component={Solutions} />
          <Route path="/products" component={Products} />
          <Route path="/pricing" component={Pricing} />
          <Route path="/about" component={About} />
          <Route path="/contact" component={Contact} />
          <Route path="/privacy-policy" component={Privacy} />
          <Route path="/terms" component={Terms} />
          <Route path="/faqs" component={FAQ} />
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <Toaster />
          <Router />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
