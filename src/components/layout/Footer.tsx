import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { SiDevdotto, SiStackoverflow } from 'react-icons/si';
import { PERSONAL_INFO } from '@/data';
import { useTranslation } from '@/hooks/use-translation';

export function Footer() {
  const { getLocalized, t } = useTranslation();
  const currentYear = new Date().getFullYear();
  const yearRange = currentYear > 2024 ? `2024-${currentYear}` : '2024';

  return (
    <footer className="border-t border-border bg-background/80 backdrop-blur-sm py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-display font-bold text-xl tracking-tight text-foreground">
              {PERSONAL_INFO.name}
            </span>
            <p className="text-sm text-muted-foreground">
              &copy; {yearRange} All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-xl border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-200"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-xl border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-200"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.socials.twitter}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-xl border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-200"
              aria-label="Twitter Profile"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.socials.devto}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-xl border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-200"
              aria-label="Dev.to Profile"
            >
              <SiDevdotto className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.socials.stackoverflow}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-xl border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-200"
              aria-label="StackOverflow Profile"
            >
              <SiStackoverflow className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="w-9 h-9 rounded-xl border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-200"
              aria-label="Send Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}
