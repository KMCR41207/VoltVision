import { Switch, Route, Router as WouterRouter } from "wouter";
  import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
  import { Toaster } from "@/components/ui/toaster";
  import { TooltipProvider } from "@/components/ui/tooltip";
  import { Toaster as SonnerToaster } from "sonner";
  import NotFound from "@/pages/not-found";
  import HomePage from "@/pages/HomePage";

  const queryClient = new QueryClient();

  function Router() {
    return (
      <Switch>
        <Route path="/" component={HomePage} />
        <Route component={NotFound} />
      </Switch>
    );
  }

  function App() {
    return (
      <div className="dark text-foreground bg-background min-h-screen">
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <WouterRouter>
              <Router />
            </WouterRouter>
            <Toaster />
            <SonnerToaster theme="dark" />
          </TooltipProvider>
        </QueryClientProvider>
      </div>
    );
  }
  export default App;