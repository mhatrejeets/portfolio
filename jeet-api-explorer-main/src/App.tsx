import { Toaster } from "@/components/ui/toaster";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ApiRoute from "./pages/ApiRoute";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();


const App = () => (
  <HelmetProvider>
    <Helmet>
      <title>Jeet S Mhatre | Portfolio</title>
      <meta name="description" content="Jeet S Mhatre - Backend Developer, CSE Student, API Portfolio. Explore projects, resume, and contact info." />
      <meta name="keywords" content="Jeet, Jeet S Mhatre, Jeet Mhatre, jeetsmhatre, Portfolio, Backend Developer, API, Resume" />
      <link rel="canonical" href="https://jeetsmhatre.xyz/" />
      <meta property="og:title" content="Jeet S Mhatre | Portfolio" />
      <meta property="og:description" content="Portfolio of Jeet S Mhatre, backend developer and CSE student." />
      <meta property="og:url" content="https://jeetsmhatre.xyz/" />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content="Jeet S Mhatre | Portfolio" />
      <meta name="twitter:description" content="Portfolio of Jeet S Mhatre, backend developer and CSE student." />
      {/* Structured Data */}
      <script type="application/ld+json">{`
        {
          "@context": "https://schema.org",
          "@type": "Person",
          "name": "Jeet S Mhatre",
          "url": "https://jeetsmhatre.xyz/",
          "sameAs": [
            "https://github.com/mhatrejeets",
            "https://linkedin.com/in/jeetsmhatre"
          ],
          "jobTitle": "Backend Developer",
          "description": "CSE undergrad, backend developer, API enthusiast."
        }
      `}</script>
      <script type="application/ld+json">{`
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          "url": "https://jeetsmhatre.xyz/",
          "name": "Jeet S Mhatre Portfolio",
          "potentialAction": {
            "@type": "SearchAction",
            "target": "https://jeetsmhatre.xyz/?q={search_term_string}",
            "query-input": "required name=search_term_string"
          }
        }
      `}</script>
    </Helmet>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<ApiRoute />} />
            <Route path="/about" element={<ApiRoute />} />
            <Route path="/projects" element={<ApiRoute />} />
            <Route path="/projects/:slug" element={<ApiRoute />} />
            <Route path="/experience" element={<ApiRoute />} />
            <Route path="/resume" element={<ApiRoute />} />
            <Route path="/resume.json" element={<ApiRoute />} />
            <Route path="/resume.pdf" element={<ApiRoute />} />
            <Route path="/mycontact" element={<ApiRoute />} />
            <Route path="/contact" element={<ApiRoute />} />
            <Route path="/demo" element={<ApiRoute />} />
            <Route path="/docs" element={<ApiRoute />} />
            <Route path="/testimonials" element={<ApiRoute />} />
            <Route path="/help" element={<ApiRoute />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
