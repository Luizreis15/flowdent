import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import { useState } from "react";
import { SubscriptionProvider } from "./contexts/SubscriptionContext";
import { AuthProvider } from "./contexts/AuthContext";
import DomainRouter from "./components/DomainRouter";
import { isAppDomain } from "./config/domains";
import ErrorBoundary from "./components/ErrorBoundary";
import RastreamentoFunil from "./components/RastreamentoFunil";

function AppContent() {
  // Only wrap with AuthProvider on app domain (dashboard routes need it)
  if (isAppDomain()) {
    return (
      <AuthProvider>
        <SubscriptionProvider>
          <DomainRouter />
        </SubscriptionProvider>
      </AuthProvider>
    );
  }

  return <DomainRouter />;
}

function App() {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60 * 5, // 5 minutes
        refetchOnWindowFocus: false,
      },
    },
  }));

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <RastreamentoFunil />
            <AppContent />
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
