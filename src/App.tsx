import { lazy, Suspense, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, Switch, useLocation } from "wouter";
import { Toaster } from "@/components/ui/sonner";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Home from "@/pages/Home";

// Lazy-loaded pages
const ServicesPage = lazy(() => import("@/pages/ServicesPage"));
const IndustriesPage = lazy(() => import("@/pages/IndustriesPage"));
const IndustryDetailPage = lazy(() => import("@/pages/IndustryDetailPage"));
const CaseStudiesPage = lazy(() => import("@/pages/CaseStudiesPage"));
const ReviewsPage = lazy(() => import("@/pages/ReviewsPage"));
const HowItWorksPage = lazy(() => import("@/pages/HowItWorksPage"));
const PricingPage = lazy(() => import("@/pages/PricingPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const LegalPage = lazy(() => import("@/pages/LegalPage"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: false, refetchOnWindowFocus: false },
  },
});

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div
        className="min-h-screen bg-[#030507] text-white"
        style={{ fontFamily: "'Inter', 'Inter Variable', ui-sans-serif, system-ui, sans-serif" }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)",
            backgroundSize: "110px 110px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0"
          style={{
            background:
              "radial-gradient(circle at top, rgba(22,225,181,0.05), transparent 22%), radial-gradient(circle at 85% 16%, rgba(108,149,255,0.06), transparent 18%)",
          }}
        />

        <Header />
        <ScrollToTop />

        <Suspense fallback={null}>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/services" component={ServicesPage} />
            <Route path="/industries" component={IndustriesPage} />
            <Route path="/industries/:slug">
              {(params) => <IndustryDetailPage slug={params?.slug ?? ""} />}
            </Route>
            <Route path="/case-studies" component={CaseStudiesPage} />
            <Route path="/reviews" component={ReviewsPage} />
            <Route path="/how-it-works" component={HowItWorksPage} />
            <Route path="/pricing" component={PricingPage} />
            <Route path="/contact" component={ContactPage} />
            <Route path="/about" component={AboutPage} />
            <Route path="/legal" component={LegalPage} />
          </Switch>
        </Suspense>

        <Footer />
        <Toaster />
      </div>
    </QueryClientProvider>
  );
}
