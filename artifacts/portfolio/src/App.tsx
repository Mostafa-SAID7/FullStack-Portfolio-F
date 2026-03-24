import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createContext, useContext, useEffect, useState } from "react";
import { Toaster } from "sonner";

import { Layout } from "@/components/layout/Layout";
import Home from "@/pages/home";
import Education from "@/pages/education";
import Projects from "@/pages/projects";
import ProjectDetail from "@/pages/project-detail";
import ProjectsAll from "@/pages/projects-all";
import Blog from "@/pages/blog";
import Contact from "@/pages/contact";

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

function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center">
      <h1 className="text-6xl font-black font-display text-primary mb-4">404</h1>
      <h2 className="text-2xl font-semibold mb-6">Page Not Found</h2>
      <p className="text-muted-foreground mb-8 max-w-md text-lg">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <a href="/" className="btn-primary">Return Home</a>
    </div>
  );
}

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/education" component={Education} />
        <Route path="/projects" component={Projects} />
        <Route path="/projects/all" component={ProjectsAll} />
        <Route path="/projects/:slug" component={ProjectDetail} />
        <Route path="/blog" component={Blog} />
        <Route path="/contact" component={Contact} />
        <Route component={NotFound} />
      </Switch>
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
