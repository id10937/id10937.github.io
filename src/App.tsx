import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { FeedProvider } from "@/contexts/FeedContext";
import Index from "./pages/Index";

// Route-level code splitting: keep the landing eager, lazy-load the app shell
// so heavy deps (recharts, etc.) ship only when their page is visited.
const Auth = lazy(() => import("./pages/Auth"));
const Home = lazy(() => import("./pages/Home"));
const Saved = lazy(() => import("./pages/Saved"));
const Reels = lazy(() => import("./pages/Reels"));
const StartupProfile = lazy(() => import("./pages/StartupProfile"));
const EditPitch = lazy(() => import("./pages/EditPitch"));
const Analytics = lazy(() => import("./pages/Analytics"));
const Profile = lazy(() => import("./pages/Profile"));
const Chat = lazy(() => import("./pages/Chat"));
const NotFound = lazy(() => import("./pages/NotFound"));
const MyPitch = lazy(() => import("./pages/MyPitch"));
const Insights = lazy(() => import("./pages/Insights"));
const Notifications = lazy(() => import("./pages/Notifications"));
const AIOverview = lazy(() => import("./pages/AIOverview"));
const Investments = lazy(() => import("./pages/Investments"));

const queryClient = new QueryClient();

function RouteFallback() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center cosmic-bg">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-white/15 border-t-electric" />
    </div>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <FeedProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter basename={import.meta.env.BASE_URL}>
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/home" element={<Home />} />
                <Route path="/saved" element={<Saved />} />
                <Route path="/reels" element={<Reels />} />
                <Route path="/startup/:id" element={<StartupProfile />} />
                <Route path="/edit-pitch" element={<EditPitch />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/chat" element={<Chat />} />
                <Route path="/my-pitch" element={<MyPitch />} />
                <Route path="/insights" element={<Insights />} />
                <Route path="/notifications" element={<Notifications />} />
                <Route path="/ai-overview" element={<AIOverview />} />
                <Route path="/investments" element={<Investments />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </TooltipProvider>
      </FeedProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
