import { Link } from 'wouter';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '@/lib/mock-data';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const yearRange = currentYear > 2024 ? `2024-${currentYear}` : '2024';
  
  return (
    <footer className="border-t border-border bg-background/80 backdrop-blur-sm py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-display font-bold text-xl tracking-tight text-foreground">
              {PERSONAL_INFO.name.split(' ')[0]}<span className="text-cyan-400">.dev</span>
            </span>
            <p className="text-sm text-muted-foreground">
              &copy; {yearRange} All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a 
              href={PERSONAL_INFO.socials.github} 
              target="_blank" 
              rel="noreferrer" 
              className="text-muted-foreground hover:text-foreground transition-all duration-200 hover:-translate-y-1 transform"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href={PERSONAL_INFO.socials.linkedin} 
              target="_blank" 
              rel="noreferrer" 
              className="text-muted-foreground hover:text-cyan-400 transition-all duration-200 hover:-translate-y-1 transform"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a 
              href={PERSONAL_INFO.socials.twitter} 
              target="_blank" 
              rel="noreferrer" 
              className="text-muted-foreground hover:text-blue-400 transition-all duration-200 hover:-translate-y-1 transform"
              aria-label="Twitter Profile"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a 
              href={`mailto:${PERSONAL_INFO.email}`} 
              className="text-muted-foreground hover:text-purple-400 transition-all duration-200 hover:-translate-y-1 transform"
              aria-label="Send Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}
