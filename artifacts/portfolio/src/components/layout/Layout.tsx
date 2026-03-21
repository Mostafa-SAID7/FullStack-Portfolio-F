import { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { motion } from 'framer-motion';
import { MatrixBackground } from '@/components/MatrixBackground';
import { useTheme } from '@/App';

export function Layout({ children }: { children: ReactNode }) {
  const { isDark } = useTheme();

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground relative overflow-x-hidden transition-colors duration-300">
      <MatrixBackground isDark={isDark} />

      <div className="fixed inset-0 pointer-events-none z-[1]"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(220,38,38,0.07) 0%, transparent 70%)'
            : 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(220,38,38,0.05) 0%, transparent 70%)',
        }}
      />

      <Navbar />

      <main className="flex-1 pt-16 pb-12 w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="w-full"
        >
          {children}
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
