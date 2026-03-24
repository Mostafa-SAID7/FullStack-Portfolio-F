export type Language = 'en' | 'ar';

export interface TranslationKeys {
  // Common
  common: {
    loading: string;
    error: string;
    retry: string;
    close: string;
    open: string;
    save: string;
    cancel: string;
    submit: string;
    search: string;
    filter: string;
    clear: string;
    viewAll: string;
    readMore: string;
    readLess: string;
    download: string;
    share: string;
    copy: string;
    copied: string;
    back: string;
    next: string;
    previous: string;
    home: string;
    about: string;
    contact: string;
    projects: string;
    blog: string;
    education: string;
    experience: string;
    skills: string;
    services: string;
    portfolio: string;
    resume: string;
    cv: string;
    comments: string;
  };
  
  // Navigation
  nav: {
    home: string;
    about: string;
    projects: string;
    blog: string;
    contact: string;
    education: string;
    toggleTheme: string;
    toggleLanguage: string;
    notifications: string;
    profile: string;
    settings: string;
  };
  
  // Home page
  home: {
    hero: {
      greeting: string;
      title: string;
      subtitle: string;
      description: string;
      cta: {
        viewWork: string;
        contactMe: string;
        downloadCV: string;
        hireMe: string;
      };
      availability: string;
    };
    about: {
      title: string;
      description: string;
      stats: {
        experience: string;
        projects: string;
        commits: string;
        clients: string;
      };
    };
    skills: {
      title: string;
      subtitle: string;
      technicalArsenal: string;
      toolsDescription: string;
      educationalBackground: string;
    };
    services: {
      title: string;
      subtitle: string;
    };
    projects: {
      title: string;
      subtitle: string;
      description: string;
      featured: string;
      viewAll: string;
      viewProject: string;
      liveDemo: string;
      sourceCode: string;
      trending: string;
      latest: string;
      status: string;
    };
    experience: {
      title: string;
      subtitle: string;
      current: string;
      years: string;
      company: string;
      role: string;
    };
    contact: {
      title: string;
      subtitle: string;
      getInTouch: string;
    };
  };
  
  // Projects page
  projects: {
    title: string;
    subtitle: string;
    allProjects: string;
    featuredProjects: string;
    viewAll: string;
    categories: {
      all: string;
      frontend: string;
      fullstack: string;
      backend: string;
      mobile: string;
      design: string;
    };
    filters: {
      category: string;
      technology: string;
      year: string;
      status: string;
    };
    status: {
      completed: string;
      inProgress: string;
      planned: string;
    };
    badges: {
      featured: string;
      latest: string;
      trending: string;
      popular: string;
    };
    details: {
      overview: string;
      technologies: string;
      features: string;
      challenges: string;
      results: string;
      gallery: string;
      liveDemo: string;
      sourceCode: string;
      documentation: string;
      projectDetails: string;
      techStack: string;
      relatedProjects: string;
      keyFeatures: string;
      changelog: string;
      updates: string;
      workHistory: string;
      references: string;
      projectInsights: string;
      showAll: string;
      seeAll: string;
      source: string;
      viewAll: string;
      postComment: string;
      shareThoughts: string;
      noComments: string;
      beFirst: string;
      description: string;
      year: string;
      phase: string;
      type: string;
      frontend: string;
      backend: string;
      devops: string;
      seeAllReleases: string;
      seeAllUpdates: string;
      viewProject: string;
      share: string;
      views: string;
      comments: string;
      reply: string;
      replies: string;
      hide: string;
      writeReply: string;
      tools: string;
      releases: string;
      status: string;
      // image tabs
      tabProduction: string;
      tabWireframe: string;
      tabBase: string;
      tabSketching: string;
      // base sub-tabs
      tabLogo: string;
      tabPalette: string;
      tabTypography: string;
      tabSpacing: string;
      // status values
      statusCompleted: string;
      statusInProgress: string;
      // 404
      notFound: string;
      backToProjects: string;
      // toasts
      commentPosted: string;
      linkCopied: string;
      likedProject: string;
    };
    sort: {
      latest: string;
      oldest: string;
      views: string;
      likes: string;
    };
    search: {
      placeholder: string;
      noResults: string;
      clearFilters: string;
      resultsFound: string;
      resultsFor: string;
      resultsIn: string;
    };
  };
  
  // Blog page
  blog: {
    title: string;
    subtitle: string;
    readTime: string;
    publishedOn: string;
    author: string;
    tags: string;
    categories: string;
    relatedPosts: string;
    comments: string;
    writeComment: string;
    reply: string;
    like: string;
    share: string;
    bookmark: string;
    sort: {
      newest: string;
      oldest: string;
      shortest: string;
      longest: string;
    };
    search: {
      placeholder: string;
      noResults: string;
      clearFilters: string;
      resultsFound: string;
      resultsFor: string;
      resultsIn: string;
    };
  };
  
  // Education page
  education: {
    title: string;
    subtitle: string;
    journey: string;
    timelineSubtitle: string;
    degree: string;
    institution: string;
    year: string;
    description: string;
    skills: string;
    keyFocusAreas: string;
    achievements: string;
    gpa: string;
    honors: string;
  };
  
  // Contact page
  contact: {
    title: string;
    subtitle: string;
    form: {
      name: string;
      email: string;
      subject: string;
      message: string;
      send: string;
      sending: string;
      sent: string;
      error: string;
    };
    info: {
      email: string;
      phone: string;
      location: string;
      availability: string;
      responseTime: string;
    };
    social: {
      title: string;
      github: string;
      linkedin: string;
      twitter: string;
      instagram: string;
      followMe: string;
    };
  };
  
  // Footer
  footer: {
    description: string;
    quickLinks: string;
    social: string;
    contact: string;
    copyright: string;
    madeWith: string;
    privacy: string;
    terms: string;
  };
  
  // Signature sections
  signature: {
    education: string;
    projects: string;
    contact: string;
    blog: string;
    roleLabel: {
      strategic: string;
      connect: string;
    };
  };
  
  // Notifications
  notifications: {
    title: string;
    markAllRead: string;
    noNotifications: string;
    types: {
      like: string;
      comment: string;
      follow: string;
      mention: string;
      system: string;
    };
  };
  
  // Time
  time: {
    now: string;
    minutesAgo: string;
    hoursAgo: string;
    daysAgo: string;
    weeksAgo: string;
    monthsAgo: string;
    yearsAgo: string;
  };
  
  // Terminal
  terminal: {
    npmRunDev: string;
    startingServer: string;
    readyOnPort: string;
  };

  // 404 Not Found
  notFound: {
    title: string;
    subtitle: string;
    description: string;
    goHome: string;
    goBack: string;
    goProjects: string;
  };
}

import { en } from './en';
import { ar } from './ar';

export const translations: Record<Language, TranslationKeys> = {
  en,
  ar,
};

export const getTranslation = (lang: Language): TranslationKeys => {
  return translations[lang];
};

export const t = (lang: Language, key: string): string => {
  const keys = key.split('.');
  let value: any = translations[lang];
  
  for (const k of keys) {
    value = value?.[k];
  }
  
  return value || key;
};