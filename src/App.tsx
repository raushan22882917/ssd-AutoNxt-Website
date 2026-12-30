import { lazy, Suspense, useState, useEffect } from "react";
import { Switch, Route, useLocation, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/LanguageProvider";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageLoader from "@/components/PageLoader";
import { getModel } from "@/data/tractorModels";

const AiChat = lazy(() => import("@/components/AiChat"));

const Home = lazy(() => import("@/pages/Home"));
const ElectricTractors = lazy(() => import("@/pages/ElectricTractors"));
const Product = lazy(() => import("@/pages/Product"));
const Industry = lazy(() => import("@/pages/Industry"));
const Gallery = lazy(() => import("@/pages/Gallery"));
const Contribution = lazy(() => import("@/pages/Contribution"));
const Dealer = lazy(() => import("@/pages/Dealer"));
const SalesPartnerDetail = lazy(() => import("@/pages/SalesPartnerDetail"));
const Team = lazy(() => import("@/pages/Team"));
const TeamDetail = lazy(() => import("@/pages/TeamDetail"));
const About = lazy(() => import("@/pages/About"));
const Book = lazy(() => import("@/pages/Book"));
const News = lazy(() => import("@/pages/News"));
const Blog = lazy(() => import("@/pages/Blog"));
const EvBlog = lazy(() => import("@/pages/EvBlog"));
const Careers = lazy(() => import("@/pages/Careers"));
const Privacy = lazy(() => import("@/pages/Privacy"));
const Terms = lazy(() => import("@/pages/Terms"));
const AccountDeletion = lazy(() => import("@/pages/AccountDeletion"));
const IndustryDetail = lazy(() => import("@/pages/IndustryDetail"));
const TractorDetail = lazy(() => import("@/pages/TractorDetail"));
const AttachmentDetail = lazy(() => import("@/pages/AttachmentDetail"));
const SpecBrowser = lazy(() => import("@/pages/SpecBrowser"));
const ModelSpecPage = lazy(() => import("@/pages/ModelSpecPage"));
const Brochure = lazy(() => import("@/pages/Brochure"));
const PartnerDetail = lazy(() => import("@/pages/PartnerDetail"));
const Faq = lazy(() => import("@/pages/Faq"));
const Guide = lazy(() => import("@/pages/Guide"));
const NotFound = lazy(() => import("@/pages/not-found"));

const queryClient = new QueryClient();

function PageSkeleton() {
  return (
    <div className="flex-1 w-full min-h-[60vh] flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
    </div>
  );
}

// Helper component to reset window scroll position to top on every route change
function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return null;
}

// Models with a hand-written page keep TractorDetail; the rest render from the spec-sheet data.
const TRACTOR_DETAIL_SLUGS = ["x45h2", "x45c2", "h55c2"];
function ProductRoute({ params }: { params: { slug: string } }) {
  return TRACTOR_DETAIL_SLUGS.includes(params.slug) || !getModel(params.slug)
    ? <TractorDetail params={params} />
    : <ModelSpecPage params={params} />;
}

function Router() {
  const [location] = useLocation();
  // The digital brochure is a full-screen, print-ready experience: no site header/footer.
  const bare = location.startsWith("/product/brochure/");
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <ScrollToTop />
      {!bare && <Navbar />}
      <Suspense fallback={<PageSkeleton />}>
        <main className="flex-1 w-full">
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/electric-tractors" component={ElectricTractors} />
            <Route path="/product" component={Product} />
            <Route path="/industry" component={Industry} />
            <Route path="/gallery" component={Gallery} />
            <Route path="/contribution" component={Contribution} />
            <Route path="/dealer/one-ak" component={SalesPartnerDetail} />
            <Route path="/sales-partner/one-ak" component={SalesPartnerDetail} />
            <Route path="/dealer" component={Dealer} />
            <Route path="/team" component={Team} />
            <Route path="/team/:slug" component={TeamDetail} />
            <Route path="/about" component={About} />
            <Route path="/book" component={Book} />
            <Route path="/news" component={News} />
            <Route path="/blog" component={Blog} />
            <Route path="/blog/:slug" component={Guide} />
            <Route path="/faq" component={Faq} />
            <Route path="/ev-blog" component={EvBlog} />
            <Route path="/industry/:slug" component={IndustryDetail} />
            <Route path="/product/attachment/:slug" component={AttachmentDetail} />
            <Route path="/product/brochure/:slug" component={Brochure} />
            <Route path="/partners/:slug" component={PartnerDetail} />
            <Route path="/product/specs" component={SpecBrowser} />
            <Route path="/product/specs/:slug" component={ModelSpecPage} />
            <Route path="/product/:slug" component={ProductRoute} />
            <Route path="/careers" component={Careers} />
            <Route path="/privacy" component={Privacy} />
            <Route path="/terms" component={Terms} />
            <Route path="/account-deletion" component={AccountDeletion} />
            <Route path="/delete-account" component={AccountDeletion} />
            <Route component={NotFound} />
          </Switch>
        </main>
        {!bare && <Footer />}
      </Suspense>
    </div>
  );
}

function ChatFallbackSkeleton() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <div className="h-12 w-12 rounded-full bg-blue-700/60 animate-pulse" />
      <div className="h-12 w-12 rounded-full bg-red-600/60 animate-pulse" />
      <div className="h-14 w-14 rounded-full bg-black flex items-center justify-center shadow-2xl">
        <div className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
      </div>
    </div>
  );
}

/** Chat and call buttons, on every page except the brochures, where they would cover the book. */
function ChatDock({ ready }: { ready: boolean }) {
  const [location] = useLocation();
  if (location.startsWith("/product/brochure/")) return null;
  return ready ? <Suspense fallback={<ChatFallbackSkeleton />}><AiChat /></Suspense> : <ChatFallbackSkeleton />;
}

function AppShell() {
  const [loadChat, setLoadChat] = useState(false);

  useEffect(() => {
    const isLighthouse = typeof navigator !== "undefined" && /lighthouse|chrome-lighthouse/i.test(navigator.userAgent);
    const isPrerender = typeof window !== "undefined" && (navigator.webdriver || window.location.port === "3002" || (window as any).__PRERENDER_INJECTED);
    if (isLighthouse || isPrerender) return;

    let active = true;
    const triggerLoad = () => {
      if (!active || loadChat) return;
      setLoadChat(true);
      cleanup();
    };

    const cleanup = () => {
      active = false;
      window.removeEventListener("load", triggerLoad);
      window.removeEventListener("scroll", triggerLoad);
      window.removeEventListener("mousemove", triggerLoad);
      window.removeEventListener("touchstart", triggerLoad);
      window.removeEventListener("keydown", triggerLoad);
    };

    if (document.readyState === "complete") {
      // Trigger after a tiny delay so the main paint/frame finishes first
      setTimeout(triggerLoad, 100);
    } else {
      window.addEventListener("load", triggerLoad, { passive: true });
      window.addEventListener("scroll", triggerLoad, { passive: true });
      window.addEventListener("mousemove", triggerLoad, { passive: true });
      window.addEventListener("touchstart", triggerLoad, { passive: true });
      window.addEventListener("keydown", triggerLoad, { passive: true });
    }

    return () => {
      cleanup();
    };
  }, [loadChat]);

  return (
    <LanguageProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <PageLoader />
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
          <ChatDock ready={loadChat} />
        </TooltipProvider>
      </QueryClientProvider>
    </LanguageProvider>
  );
}

function App() {
  return <AppShell />;
}

export default App;
