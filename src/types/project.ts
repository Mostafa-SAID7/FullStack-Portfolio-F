// ─── Architecture patterns ────────────────────────────────────────────────────
export type ArchitectureType =
  | 'Monolithic'
  | 'Microservices'
  | 'Serverless'
  | 'EventDriven'
  | 'Layered'
  | 'CleanArchitecture'
  | 'Hexagonal'
  | 'Onion'
  | 'Mvc'
  | 'Mvvm'
  | 'ClientServer'
  | 'PeerToPeer'
  | 'SinglePage';

// ─── Project lifecycle status ─────────────────────────────────────────────────
export type ProjectStatus =
  | 'Planning'
  | 'InProgress'
  | 'Completed'
  | 'OnHold'
  | 'Archived';

// ─── What kind of work was done ───────────────────────────────────────────────
export type ProjectWorkType =
  | 'Initial'        // Brand new project from scratch
  | 'Editing'        // Modifying existing project
  | 'Fixing'         // Bug fixing or maintenance
  | 'Refactoring'    // Code restructuring without new features
  | 'Migration'      // Migrating to new technology
  | 'Enhancement'    // Adding new features to existing project
  | 'Integration'    // Integrating with other systems
  | 'Performance'    // Performance optimization
  | 'Security'       // Security improvements
  | 'Documentation'; // Documentation updates

// ─── Engagement / ownership context ──────────────────────────────────────────
export type ProjectContext =
  | 'Personal'
  | 'Freelance'
  | 'Remote'
  | 'We3ds'
  | 'OpenSource'
  | 'Contract'
  | 'Agency'
  | 'Apptunix'
  | 'ErraSoft';

// ─── Technical discipline ─────────────────────────────────────────────────────
export type ProjectCategory =
  | 'FullStack'
  | 'FrontEnd'
  | 'BackEnd'
  | 'DevOps'
  | 'ApiDevelopment'
  | 'Mobile'
  | 'DesignSystem';

// ─── Niche taxonomy ───────────────────────────────────────────────────────────
export type ProjectNiche =
  | 'ECommerce'
  | 'SaaS'
  | 'Dashboard'
  | 'LandingPage'
  | 'Streaming'
  | 'CMS'
  | 'DesignSystem'
  | 'DevTools'
  | 'AI'
  | 'Finance'
  | 'RealEstate'
  | 'Healthcare'
  | 'Education'
  | 'Food'
  | 'Travel'
  | 'Social'
  | 'Gaming'
  | 'Productivity'
  | 'Other';

export type ProjectSubNiche = {
  ECommerce:      'Fashion' | 'Electronics' | 'Grocery' | 'Sports' | 'Kids' | 'Furniture' | 'Beauty' | 'General';
  SaaS:           'Analytics' | 'CRM' | 'HRM' | 'Inventory' | 'Billing' | 'ProjectManagement' | 'Communication';
  Dashboard:      'Analytics' | 'Admin' | 'Monitoring' | 'Reporting' | 'Operations';
  LandingPage:    'Restaurant' | 'Agency' | 'Portfolio' | 'Product' | 'Event' | 'Startup';
  Streaming:      'LiveTV' | 'VOD' | 'Music' | 'Podcast' | 'Sports';
  CMS:            'Blog' | 'News' | 'Documentation' | 'Headless' | 'Wiki';
  DesignSystem:   'ComponentLibrary' | 'TokenSystem' | 'IconSet' | 'ThemeEngine';
  DevTools:       'CLI' | 'Boilerplate' | 'Starter' | 'Plugin' | 'Extension';
  AI:             'Chat' | 'ImageGen' | 'CodeAssist' | 'DataAnalysis' | 'Automation';
  Finance:        'Invoicing' | 'Budgeting' | 'Trading' | 'Banking' | 'Crypto';
  RealEstate:     'Listings' | 'Rentals' | 'Commercial' | 'Marketplace';
  Healthcare:     'Telemedicine' | 'Records' | 'Scheduling' | 'Pharmacy';
  Education:      'LMS' | 'Quiz' | 'Tutoring' | 'Courses' | 'Kids';
  Food:           'Restaurant' | 'Delivery' | 'Recipe' | 'Catering';
  Travel:         'Booking' | 'Itinerary' | 'Hotels' | 'Flights';
  Social:         'Network' | 'Forum' | 'Messaging' | 'Community';
  Gaming:         'Web' | 'Mobile' | 'Multiplayer' | 'Casual';
  Productivity:   'Tasks' | 'Notes' | 'Calendar' | 'Automation' | 'Collaboration';
  Other:          'Other';
};

// ─── Full tech stack shape ────────────────────────────────────────────────────
export interface TechStack {
  frontend:  string[];
  backend:   string[];
  mobile?:   string[];
  database?: string[];
  testing?:  string[];
  devops:    string[];
}


// ─── Localization ─────────────────────────────────────────────────────────────
export type LocalizedString = { en: string; ar: string };

// ─── Project Summary (Lightweight) ──────────────────────────────────────────
export interface ProjectSummary {
  id: number;
  slug: string;
  title: LocalizedString;
  description: LocalizedString; // Short summary
  image: string;
  techStack: TechStack;
  categories: ProjectCategory[];
  context: ProjectContext;
  status: ProjectStatus;
  niche: ProjectNiche;
  subNiche: string;
  year: string;
  featured?: boolean;
  badge?: string;
  likes: number;
  views: number;
  comments: number;
  liveUrl?: string;
  githubUrl?: string;
}

// ─── Full Project Definition ──────────────────────────────────────────────────
export interface Project extends ProjectSummary {
  longDescription: LocalizedString;
  gallery: string[];
  techStack: TechStack;
  workType: ProjectWorkType;
  architecture: ArchitectureType;
  githubUrl: string;
  liveUrl: string;
}
