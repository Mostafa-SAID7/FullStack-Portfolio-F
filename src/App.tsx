import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createContext, useContext, useEffect, useState, lazy, Suspense } from "react";
import { Toaster } from "sonner";

import { Layout } from "@/components/layout/Layout";
import { Skeleton } from "@/components/ui/skeleton";

const Home         = lazy(() => import("@/pages/home"));
const Education    = lazy(() => import("@/pages/education"));
const EducationCat = lazy(() => import("@/pages/education/category"));
const Projects     = lazy(() => import("@/pages/projects"));
const ProjectDetail = lazy(() => import("@/pages/project-detail"));
const ProjectsAll  = lazy(() => import("@/pages/projects-all"));
const Blog         = lazy(() => import("@/pages/blog"));
const Contact      = lazy(() => import("@/pages/contact"));
const NotFoundPage = lazy(() => import("@/pages/not-found"));

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 1000 * 60 * 5 } },
});

export const ThemeContext = createContext<{
  isDark: boolean;
  toggleTheme: () => void;
}>({ isDark: true, toggleTheme: () => {} });

export const useTheme = () => useContext(ThemeContext);

export const LangContext = createContext<{
  lang: 'en' | 'ar';
  toggleLang: () => void;
}>({ lang: 'en', toggleLang: () => {} });

export const useLang = () => useContext(LangContext);

function PageFallback() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-6">
      <Skeleton className="h-10 w-1/3" />
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-4 w-1/2" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">
        <Skeleton className="h-48 rounded-2xl" />
        <Skeleton className="h-48 rounded-2xl" />
      </div>
    </div>
  );
}

function Router() {
  return (
    <Layout>
      <Suspense fallback={<PageFallback />}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/education" component={Education} />
          <Route path="/education/:category" component={EducationCat} />
          <Route path="/projects" component={Projects} />
          <Route path="/projects/all" component={ProjectsAll} />
          <Route path="/projects/:slug" component={ProjectDetail} />
          <Route path="/blog" component={Blog} />
          <Route path="/contact" component={Contact} />
          <Route component={NotFoundPage} />
        </Switch>
      </Suspense>
    </Layout>
  );
}

function App() {
  const [isDark, setIsDark] = useState(true);
  const [lang, setLang] = useState<'en' | 'ar'>('en');

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [isDark]);

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleTheme = () => setIsDark(prev => !prev);
  const toggleLang = () => setLang(prev => prev === 'en' ? 'ar' : 'en');

  return (
    <LangContext.Provider value={{ lang, toggleLang }}>
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      <QueryClientProvider client={queryClient}>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster
          theme={isDark ? "dark" : "light"}
          position="bottom-right"
          toastOptions={{
            style: {
              background: isDark ? "hsl(0 0% 10%)" : "hsl(0 0% 98%)",
              border: "1px solid hsl(0 8% 18%)",
              color: isDark ? "hsl(0 0% 95%)" : "hsl(0 0% 6%)",
              borderRadius: "0.75rem",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "13px",
            },
          }}
        />
      </QueryClientProvider>
    </ThemeContext.Provider>
    </LangContext.Provider>
  );
}

export default App;
