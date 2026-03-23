import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link, useParams } from 'wouter';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, Share2, Eye, MessageCircle, ExternalLink,
  Github, ChevronRight, ChevronLeft, ArrowLeft, Send, ChevronDown, ChevronUp, Code2, ArrowRight,
  CheckCircle2, Tag, Megaphone, X
} from 'lucide-react';
import { PROJECTS, PROJECT_COMMENTS } from '@/data';
import { cn } from '@/lib/utils';
import { useTheme } from '@/App';
import { useTranslation } from '@/hooks/use-translation';
import { TabNav } from '@/components/ui/tab-nav';

type Reply = { id: number; author: string; avatar: string; time: string; text: string; likes: number };
type Comment = {
  id: number; author: string; avatar: string; time: string; text: string;
  likes: number; replies: Reply[];
};

function AvatarBubble({ initials, size = 'md' }: { initials: string; size?: 'sm' | 'md' }) {
  const colors: Record<string, string> = {
    AJ: 'bg-blue-600', DC: 'bg-purple-600', PS: 'bg-green-600',
    TB: 'bg-orange-600', EW: 'bg-pink-600', JL: 'bg-cyan-600',
    SK: 'bg-yellow-600', MS: 'bg-primary',
  };
  const bg = colors[initials] ?? 'bg-primary';
  return (
    <div className={cn(
      'flex items-center justify-center rounded-full font-black text-white shrink-0 uppercase tracking-wider',
      size === 'sm' ? 'w-7 h-7 text-[10px]' : 'w-9 h-9 text-xs',
      bg
    )}>
      {initials}
    </div>
  );
}

function CommentCard({ comment, isDark }: { comment: Comment; isDark: boolean }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(comment.likes);
  const [showReplies, setShowReplies] = useState(false);
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyText, setReplyText] = useState('');
  const { t } = useTranslation();

  const handleLike = () => {
    setLiked(p => !p);
    setLikeCount(p => liked ? p - 1 : p + 1);
  };

  const handleReply = () => {
    if (!replyText.trim()) return;
    toast.success(t('projects.details.reply') + ' posted!', { description: 'Your reply has been added.' });
    setReplyText('');
    setReplyOpen(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex gap-3"
    >
      <AvatarBubble initials={comment.avatar} />
      <div className="flex-1 min-w-0">
        <div
          className="p-4 rounded-2xl rounded-tl-none border border-border"
          style={{ backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 94%)' }}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm font-black text-foreground">{comment.author}</span>
            <span className="text-[11px] text-muted-foreground">{comment.time}</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">{comment.text}</p>
        </div>

        <div className="flex items-center gap-4 mt-2 px-1">
          <button
            onClick={handleLike}
            className={cn(
              'flex items-center gap-1 text-xs font-bold transition-colors',
              liked ? 'text-primary' : 'text-muted-foreground hover:text-primary'
            )}
          >
            <Heart className={cn('w-3.5 h-3.5', liked && 'fill-primary')} />
            {likeCount}
          </button>
          <button
            onClick={() => setReplyOpen(p => !p)}
            className="text-xs font-bold text-muted-foreground hover:text-primary transition-colors"
          >
            {t('projects.details.reply')}
          </button>
          {comment.replies.length > 0 && (
            <button
              onClick={() => setShowReplies(p => !p)}
              className="flex items-center gap-1 text-xs font-bold text-muted-foreground hover:text-primary transition-colors"
            >
              {showReplies ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              {showReplies ? t('projects.details.hide') : `${comment.replies.length}`} {comment.replies.length === 1 ? t('projects.details.reply') : t('projects.details.replies')}
            </button>
          )}
        </div>

        <AnimatePresence>
          {replyOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mt-3"
            >
              <div className="flex gap-2">
                <AvatarBubble initials="MS" size="sm" />
                <div className="flex-1 flex items-center gap-2">
                  <input
                    value={replyText}
                    onChange={e => setReplyText(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleReply()}
                    placeholder={t('projects.details.writeReply')}
                    className="flex-1 bg-transparent border border-border rounded-xl px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
                  />
                  <button
                    onClick={handleReply}
                    className="w-8 h-8 flex items-center justify-center rounded-xl bg-primary text-white hover:bg-primary/90 transition-colors shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {showReplies && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mt-3 space-y-3 pl-3 border-l-2 border-primary/20"
            >
              {comment.replies.map(reply => (
                <ReplyCard key={reply.id} reply={reply} isDark={isDark} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function ReplyCard({ reply, isDark }: { reply: Reply; isDark: boolean }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(reply.likes);

  return (
    <div className="flex gap-2">
      <AvatarBubble initials={reply.avatar} size="sm" />
      <div className="flex-1">
        <div
          className="p-3 rounded-xl rounded-tl-none border border-border"
          style={{ backgroundColor: isDark ? 'hsl(0 0% 8%)' : 'hsl(0 0% 91%)' }}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-black text-foreground">{reply.author}</span>
            <span className="text-[10px] text-muted-foreground">{reply.time}</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">{reply.text}</p>
        </div>
        <button
          onClick={() => { setLiked(p => !p); setLikeCount(p => liked ? p - 1 : p + 1); }}
          className={cn(
            'flex items-center gap-1 mt-1.5 px-1 text-[11px] font-bold transition-colors',
            liked ? 'text-primary' : 'text-muted-foreground hover:text-primary'
          )}
        >
          <Heart className={cn('w-3 h-3', liked && 'fill-primary')} /> {likeCount}
        </button>
      </div>
    </div>
  );
}

/* ── Overview tab data ── */
const KEY_FEATURES: Record<string, string[]> = {
  'e-inventory':        ['Product CRUD with bulk CSV/Excel import-export', 'Real-time stock level tracking across multiple warehouse locations', 'Low-stock alerts and complete audit trail of every transaction', 'Analytics module with revenue trends, charts (line, bar, area, pie) and CSV/PDF export', 'Role-based access control (Admin, Manager, Staff) with email invitation flow', 'Full RTL layout with Arabic-Indic numerals and persistent language preference'],
  'clothing-shop':      ['Smart product catalog with category filtering and real-time search', 'Persistent shopping cart and wishlist using localStorage', 'Product variants (sizes & colors) with detailed product pages', 'Full Stripe-powered checkout flow with order confirmation', 'Feature flags via Statsig for safe A/B rollouts', 'Dockerfile and CI/CD configs included for deployment'],
  'nexus-dashboard':    ['Real-time WebSocket data feeds with sub-100ms latency', 'Customizable drag-and-drop widget layouts', 'Powerful query builder accessible to non-technical users', 'Intelligent caching with optimized PostgreSQL views', 'Multi-tenant support with isolated data per organization'],
  'aura-ai-chat':       ['Switch between GPT-4, Claude, and Gemini mid-conversation', 'Streaming responses with partial JSON handling', 'Conversation branching and version history', 'Custom system prompts per chat session', 'Persistent chat history backed by Prisma + PostgreSQL'],
  'flux-design-system': ['60+ accessible components on Radix UI primitives', 'Full TypeScript support with strict typings', '1:1 Figma kit for seamless designer-developer handoff', 'Light, dark, and custom palette theme support', 'Tree-shakeable — import only what you use'],
  'echo-cms':           ['Visual block-based editor with drag-and-drop', 'Real-time collaboration via Yjs CRDT sync', 'REST and GraphQL content API with auto-generated schema', 'Plugin system for custom blocks and field types', 'Headless architecture — bring your own frontend'],
  'orbit-tasks':        ['Natural language date parsing (e.g. "next Monday 9am")', 'Lightning-fast command palette capture', 'GTD-inspired project and area structure', 'Frictionless daily review workflow', 'Offline-first PWA — installs on any device'],
  'community-cars':     ['360-degree photo galleries for listings', 'Live price comparison and intelligent recommendations', 'Verified dealer onboarding and dashboards', 'Sub-200ms search response via Redis caching', 'Advanced filters: make, model, year, price, location'],
  'vengo-roll':         ['Real-time order tracking synced across kitchen displays', 'Multi-location order management system', 'Loyalty points engine with reward tiers', 'Handles 500+ concurrent users during peak hours', 'Deployed on Azure with horizontal auto-scaling'],
  'pulse-monitor':      ['Agent-based metrics collection every 10 seconds', 'Live WebSocket streaming to React dashboard', 'Alert rules with Slack and email escalation policies', 'Historical data with configurable retention policies', 'CPU, memory, disk, and network monitoring'],
  'forma-ui':           ['40+ enterprise Angular components on CDK primitives', 'CSS custom properties theme generator', 'Virtual scrolling for large data tables', 'Rich text editor with full plugin support', '30% bundle size reduction vs previous solution'],
  'dotnet-starter':     ['Clean Architecture with MediatR CQRS pattern', 'JWT authentication with refresh token support', 'FluentValidation + Serilog structured logging', 'Swagger/OpenAPI docs auto-generated', 'Docker + docker-compose ready out of the box'],
  'hive-collab':        ['CRDT-based Kanban board for conflict-free simultaneous editing', 'Rich-text documents with inline comments and version history', 'WebRTC video calls via custom SFU for up to 25 participants', 'Integrated task management and document editing', 'Real-time presence indicators'],
  'invoice-forge':      ['Drag-and-drop line-item invoice builder', 'Pixel-perfect PDF generation via headless Chrome', 'Automated payment reminder email sequences', 'Stripe integration for one-click payment links', 'Multi-currency support with live exchange rates'],
  'bella':              ['Angular 19 Standalone architecture with modular Core/Shared/Features/Layout pattern', 'NgRx Store & Effects for predictable global state management', 'Interactive menu page with category-based dish showcase', 'Online reservation booking flow with form validation', 'CI/CD via GitHub Actions with Docker and Lighthouse performance checks'],
  'under-armour':      ['Category-driven product catalog: men, women, shoes, and sports gear', 'Real-time shopping cart and wishlist with persistent state', 'Stripe-powered secure checkout with order confirmation', 'User accounts with order history and real-time order tracking', 'Bold athletic UI with signature sketchy-border styling and dark/light mode'],
  'shof-tv':           ['Live TV channel browser with category filtering', 'On-demand video player with responsive controls', 'User profile management with watch history', 'Admin dashboard for content moderation and analytics', 'Dark-first UI optimized for media consumption on all screen sizes'],
};

const CHANGELOG: Record<string, { version: string; date: string; changes: string[] }[]> = {
  'e-inventory':        [{ version: 'v1.2.0', date: 'Jan 2025', changes: ['Added CSV/PDF export for analytics reports', 'RTL layout and Arabic-Indic numerals support', 'Low-stock alert notifications'] }, { version: 'v1.1.0', date: 'Nov 2024', changes: ['Role-based access control (Admin, Manager, Staff)', 'Email invitation flow for team members', 'Bulk CSV/Excel import-export for products'] }, { version: 'v1.0.0', date: 'Sep 2024', changes: ['Initial release with product CRUD', 'Real-time stock tracking across warehouses', 'Analytics dashboard with charts'] }],
  'clothing-shop':      [{ version: 'v1.2.0', date: 'Feb 2025', changes: ['Statsig feature flags for A/B rollouts', 'Product variants (sizes & colors)', 'Dockerfile and CI/CD configs added'] }, { version: 'v1.1.0', date: 'Dec 2024', changes: ['Stripe checkout flow complete', 'Wishlist system with localStorage persistence', 'Real-time search improvements'] }, { version: 'v1.0.0', date: 'Oct 2024', changes: ['Initial release with Next.js 15', 'Product catalog with category filtering', 'Shopping cart with localStorage'] }],
  'nexus-dashboard':    [{ version: 'v2.3.0', date: 'Mar 2024', changes: ['Added query builder UI for non-technical users', 'Improved WebSocket reconnection with exponential backoff', 'Dark mode refinements'] }, { version: 'v2.0.0', date: 'Jan 2024', changes: ['Major redesign of widget layout system', 'Introduced multi-tenant support', 'PostgreSQL view optimizations'] }, { version: 'v1.0.0', date: 'Nov 2023', changes: ['Initial public release', 'Core dashboard and analytics', 'Basic widget system'] }],
  'aura-ai-chat':       [{ version: 'v1.4.0', date: 'Dec 2024', changes: ['Added Gemini provider support', 'Conversation branching feature', 'Streaming performance improvements'] }, { version: 'v1.2.0', date: 'Oct 2024', changes: ['Custom system prompts per session', 'Persistent history via Prisma', 'Mobile-responsive redesign'] }, { version: 'v1.0.0', date: 'Aug 2024', changes: ['Initial release with GPT-4 and Claude support', 'Basic streaming responses', 'Chat history'] }],
  'flux-design-system': [{ version: 'v0.9.0', date: 'Feb 2024', changes: ['Added 12 new components', 'Custom palette theme generator', 'Storybook docs updated'] }, { version: 'v0.7.0', date: 'Nov 2023', changes: ['Radix UI migration complete', 'Full TypeScript strict mode', 'Figma kit v2 released'] }, { version: 'v0.5.0', date: 'Sep 2023', changes: ['Beta release', '30 initial components', 'Basic theming support'] }],
  'bella':              [{ version: 'v1.1.0', date: 'Mar 2026', changes: ['Added reservation booking page with form validation', 'Lighthouse performance score optimizations', 'Docker deployment support added'] }, { version: 'v1.0.0', date: 'Mar 2026', changes: ['Initial release with Angular 19 Standalone', 'NgRx Store & Effects integration', 'Menu, Chef, Story, and Home pages live'] }],
  'under-armour':      [{ version: 'v1.2.0', date: 'Mar 2026', changes: ['Added account page with order history and tracking', 'Vercel Analytics integration', 'Dark/light mode toggle improvements'] }, { version: 'v1.1.0', date: 'Mar 2026', changes: ['Stripe checkout flow complete', 'Wishlist and cart persistence', 'Toast notification system added'] }, { version: 'v1.0.0', date: 'Mar 2026', changes: ['Initial release with Next.js 15 App Router', 'Product catalog with men, women, shoes categories', 'shadcn/ui component system'] }],
  'shof-tv':           [{ version: 'v1.1.0', date: 'Mar 2026', changes: ['Admin dashboard with content analytics', 'User profile and watch history', 'Performance optimizations for faster load times'] }, { version: 'v1.0.0', date: 'Mar 2026', changes: ['Initial release with live TV channel browser', 'Responsive video player', 'Category filtering and search'] }],
  default:              [{ version: 'v1.2.0', date: 'Jan 2025', changes: ['Performance improvements and bug fixes', 'Added new configuration options', 'Improved error handling'] }, { version: 'v1.1.0', date: 'Oct 2024', changes: ['UI redesign and accessibility improvements', 'New features based on user feedback'] }, { version: 'v1.0.0', date: 'Jul 2024', changes: ['Initial stable release', 'Core functionality', 'Documentation'] }],
};

const UPDATES: Record<string, { date: string; title: string; body: string }[]> = {
  'e-inventory':        [{ date: 'Jan 2025', title: 'RTL & Arabic support shipped', body: 'E-Inventory now fully supports Arabic with RTL layout, Arabic-Indic numerals, and persistent language preference — all switchable without a page reload.' }, { date: 'Nov 2024', title: 'Analytics module launched', body: 'The analytics module is live with revenue trends, product performance insights, and inventory utilization charts. CSV and PDF export are available for all reports.' }],
  'clothing-shop':      [{ date: 'Feb 2025', title: 'Statsig feature flags integrated', body: 'Feature flags via Statsig are now live, enabling safe A/B rollouts for new features without redeployment. The first experiment targets the checkout flow.' }, { date: 'Dec 2024', title: 'Stripe checkout complete', body: 'The full Stripe-powered checkout flow is live with order confirmation emails. Customers can now complete purchases end-to-end on the platform.' }],
  'nexus-dashboard':    [{ date: 'Mar 15, 2024', title: 'Performance milestone reached', body: 'Query response times dropped below 80ms average after the latest PostgreSQL view optimization pass. Real-world load tests confirm stability at 1M+ daily events.' }, { date: 'Feb 3, 2024', title: 'Multi-tenant rollout complete', body: 'All existing customers have been migrated to the new isolated tenant architecture. Zero downtime during migration thanks to the blue-green deployment strategy.' }],
  'aura-ai-chat':       [{ date: 'Dec 20, 2024', title: 'Gemini support is live', body: 'You can now switch to Google Gemini mid-conversation. The new provider uses the same streaming abstraction as GPT-4 and Claude, so the experience is seamless.' }, { date: 'Nov 8, 2024', title: 'Mistral on the roadmap', body: 'Based on community requests, Mistral AI support is next. The abstraction layer makes adding new providers straightforward — expect a release by end of Q1 2025.' }],
  'flux-design-system': [{ date: 'Feb 28, 2024', title: 'npm package coming soon', body: 'The @flux/ui npm package is in final review. It will be the easiest way to adopt the design system — just install and import. Publishing target is end of March.' }, { date: 'Jan 12, 2024', title: 'Figma kit v2 released', body: 'The updated Figma kit now mirrors 100% of the coded components, including all variant states. Download it from the community page.' }],
  'bella':              [{ date: 'Mar 22, 2026', title: 'Deployed to Vercel', body: 'Bella Restaurant is now live at bella-73.vercel.app. The full Angular 19 build passed all Lighthouse checks and is production-ready with automated GitHub Actions CI/CD.' }, { date: 'Mar 17, 2026', title: 'Project launched on GitHub', body: 'The repository is now public. The architecture follows the Core/Shared/Features/Layout pattern with full NgRx state management for a clean and maintainable codebase.' }],
  'under-armour':      [{ date: 'Mar 22, 2026', title: 'Live on Vercel', body: 'Under Armour e-commerce is now live at under-armour73.vercel.app. Stripe checkout, user accounts, and order tracking are all fully functional in production.' }, { date: 'Mar 10, 2026', title: 'Stripe integration complete', body: 'The full Stripe checkout flow is wired up — customers can complete purchases, receive confirmation emails, and track their orders from the account page.' }],
  'shof-tv':           [{ date: 'Mar 22, 2026', title: 'ShofTV is live', body: 'ShofTV is now deployed at shof-tv.vercel.app. The live TV browser, video player, and admin dashboard are all fully functional and accessible to users.' }, { date: 'Mar 15, 2026', title: 'Admin dashboard shipped', body: 'The admin panel is complete with content management, user moderation, and analytics. Managing channels and on-demand content is now a one-page experience.' }],
  default:              [{ date: 'Jan 2025', title: 'Project status update', body: 'Development is progressing well. Key milestones have been reached and the project is on track for the next major release. Stay tuned for more updates.' }, { date: 'Oct 2024', title: 'Community feedback integrated', body: 'After collecting feedback from early adopters, several improvements have been shipped based on real-world usage patterns and requests.' }],
};

function getOverviewData(slug: string) {
  const features = KEY_FEATURES[slug] ?? KEY_FEATURES['dotnet-starter'];
  const changelog = CHANGELOG[slug] ?? CHANGELOG['default'];
  const updates = UPDATES[slug] ?? UPDATES['default'];
  return { features, changelog, updates };
}

/* ── Wireframe data ── */
const WIREFRAME_DATA: Record<string, { tools: string[]; pages: string[] }> = {
  'e-inventory':        { tools: ['Figma'],              pages: ['Dashboard', 'Products', 'Inventory', 'Analytics', 'Team', 'Settings'] },
  'clothing-shop':      { tools: ['Figma'],              pages: ['Home', 'Listings', 'Detail', 'Cart', 'Checkout', 'Account'] },
  'nexus-dashboard':    { tools: ['Figma', 'FigJam'],   pages: ['Dashboard', 'Analytics', 'Reports', 'Settings'] },
  'aura-ai-chat':       { tools: ['Figma'],              pages: ['Chat', 'History', 'Settings', 'Onboarding'] },
  'flux-design-system': { tools: ['Figma', 'Storybook'], pages: ['Components', 'Documentation', 'Playground', 'Tokens'] },
  'echo-cms':           { tools: ['Figma', 'FigJam'],    pages: ['Editor', 'Content List', 'Media', 'Settings'] },
  'orbit-tasks':        { tools: ['Figma', 'Balsamiq'],  pages: ['Tasks', 'Projects', 'Calendar', 'Settings'] },
  'community-cars':     { tools: ['Figma'],              pages: ['Home', 'Listings', 'Detail', 'Account'] },
  'vengo-roll':         { tools: ['Sketch', 'Figma'],    pages: ['Home', 'Menu', 'Cart', 'Checkout'] },
  'pulse-monitor':      { tools: ['Figma'],              pages: ['Overview', 'Metrics', 'Alerts', 'Settings'] },
  'forma-ui':           { tools: ['Figma', 'FigJam'],    pages: ['Components', 'Themes', 'Documentation'] },
  'dotnet-starter':     { tools: ['FigJam'],             pages: ['Architecture', 'Setup', 'Routes', 'Models'] },
  'hive-collab':        { tools: ['Figma'],              pages: ['Board', 'Documents', 'Video', 'Settings'] },
  'invoice-forge':      { tools: ['Figma', 'Sketch'],    pages: ['Dashboard', 'Invoices', 'Clients', 'Settings'] },
  'bella':              { tools: ['Figma'],              pages: ['Home', 'Menu', 'Chef', 'Story', 'Reservation'] },
  'under-armour':      { tools: ['Figma'],              pages: ['Home', 'Men', 'Women', 'Shoes', 'Checkout', 'Account'] },
  'shof-tv':           { tools: ['Figma'],              pages: ['Home', 'Channel Browser', 'Video Player', 'Profile', 'Admin'] },
};

const TOOL_COLORS: Record<string, string> = {
  Figma:     'bg-purple-500/20 text-purple-300 border-purple-500/30',
  Sketch:    'bg-orange-500/20 text-orange-300 border-orange-500/30',
  FigJam:    'bg-teal-500/20   text-teal-300   border-teal-500/30',
  Balsamiq:  'bg-red-500/20    text-red-300    border-red-500/30',
  Framer:    'bg-blue-500/20   text-blue-300   border-blue-500/30',
  Storybook: 'bg-pink-500/20   text-pink-300   border-pink-500/30',
};

/* ── Wireframe layout placeholders ── */
function WireframeLayout({ index }: { index: number }) {
  const variant = index % 4;

  if (variant === 0) return (
    <div className="w-full h-full flex flex-col gap-1.5">
      <div className="h-5 bg-white/15 rounded w-full shrink-0" />
      <div className="flex gap-1.5 flex-1 min-h-0">
        <div className="w-20 flex flex-col gap-1.5 shrink-0">
          {[80, 60, 60, 60, 60].map((w, i) => <div key={i} className="h-4 bg-white/10 rounded" style={{ width: `${w}%` }} />)}
        </div>
        <div className="flex-1 flex flex-col gap-1.5">
          <div className="flex gap-1.5">
            {[0,1,2].map(i => <div key={i} className="flex-1 h-12 bg-white/10 rounded" />)}
          </div>
          <div className="flex gap-1.5 flex-1 min-h-0">
            <div className="flex-1 bg-white/8 rounded" />
            <div className="w-28 flex flex-col gap-1.5">
              <div className="flex-1 bg-white/8 rounded" />
              <div className="h-10 bg-white/10 rounded" />
            </div>
          </div>
        </div>
      </div>
      <div className="h-4 bg-white/8 rounded w-full shrink-0" />
    </div>
  );

  if (variant === 1) return (
    <div className="w-full h-full flex flex-col gap-1.5">
      <div className="h-5 bg-white/15 rounded w-full shrink-0" />
      <div className="flex items-center gap-2 shrink-0">
        <div className="h-6 w-28 bg-white/10 rounded" />
        <div className="flex-1" />
        <div className="h-6 w-16 bg-white/20 rounded" />
      </div>
      <div className="flex gap-1 h-4 shrink-0">
        {['40%','20%','20%','20%'].map((w, i) => <div key={i} className="h-full bg-white/15 rounded" style={{ width: w }} />)}
      </div>
      <div className="flex-1 flex flex-col gap-1">
        {[0,1,2,3,4].map(i => (
          <div key={i} className="flex gap-1 h-7 items-center">
            <div className="w-[40%] h-3 bg-white/10 rounded" />
            <div className="w-[20%] h-3 bg-white/8 rounded" />
            <div className="w-[20%] h-3 bg-white/8 rounded" />
            <div className="w-[20%] h-3 bg-white/12 rounded" />
          </div>
        ))}
      </div>
    </div>
  );

  if (variant === 2) return (
    <div className="w-full h-full flex flex-col gap-1.5">
      <div className="h-5 bg-white/15 rounded w-full shrink-0" />
      <div className="flex gap-2 flex-1 min-h-0">
        <div className="w-20 flex flex-col gap-1 pt-1 shrink-0">
          {['bg-white/20','bg-white/8','bg-white/8','bg-white/8'].map((cls, i) => (
            <div key={i} className={cn('h-5 rounded-md', cls)} />
          ))}
        </div>
        <div className="flex-1 flex flex-col gap-2">
          {[['1/3','full'],['1/4','full'],['1/3','full']].map(([label, field], i) => (
            <div key={i} className="flex flex-col gap-1">
              <div className="h-3 bg-white/8 rounded" style={{ width: label === '1/3' ? '33%' : '25%' }} />
              <div className="h-6 bg-white/10 rounded w-full" />
            </div>
          ))}
          <div className="flex gap-2 mt-auto">
            <div className="flex-1 h-7 bg-white/10 rounded" />
            <div className="flex-1 h-7 bg-white/10 rounded" />
          </div>
          <div className="flex justify-end gap-1.5">
            <div className="h-6 w-16 bg-white/10 rounded" />
            <div className="h-6 w-16 bg-white/20 rounded" />
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full h-full flex flex-col gap-1.5">
      <div className="h-5 bg-white/15 rounded w-full shrink-0" />
      <div className="h-16 bg-white/10 rounded flex items-center justify-center shrink-0">
        <div className="flex flex-col items-center gap-1">
          <div className="h-3 w-32 bg-white/20 rounded" />
          <div className="h-2.5 w-24 bg-white/15 rounded" />
          <div className="h-5 w-16 bg-white/25 rounded mt-1" />
        </div>
      </div>
      <div className="flex gap-1.5">
        {[0,1,2].map(i => <div key={i} className="flex-1 h-10 bg-white/8 rounded" />)}
      </div>
      <div className="flex-1 grid grid-cols-2 gap-1.5">
        <div className="bg-white/8 rounded" />
        <div className="bg-white/8 rounded" />
        <div className="bg-white/10 rounded col-span-2 h-8" />
      </div>
      <div className="h-4 bg-white/8 rounded w-full shrink-0" />
    </div>
  );
}

/* ── Sketching helpers ── */
function getSections(page: string): string[] {
  const map: Record<string, string[]> = {
    Dashboard:      ['Header', 'Stats Row', 'Charts Area', 'Activity Feed', 'Footer'],
    Products:       ['Header', 'Filters Bar', 'Product Table', 'Pagination'],
    Inventory:      ['Header', 'Warehouse Tabs', 'Stock Table', 'Alert Feed'],
    Team:           ['Header', 'Invite Bar', 'Member List', 'Role Panel'],
    Analytics:      ['Header', 'Filters Bar', 'Main Chart', 'Data Table', 'Footer'],
    Reports:        ['Header', 'Report List', 'Export Bar', 'Footer'],
    Settings:       ['Header', 'Profile Info', 'Preferences', 'Danger Zone'],
    Chat:           ['Navbar', 'Sidebar', 'Message Feed', 'Input Bar'],
    History:        ['Header', 'Session List', 'Pagination', 'Footer'],
    Onboarding:     ['Progress Bar', 'Step Form', 'CTA Button'],
    Components:     ['Header', 'Category Nav', 'Component Grid', 'Preview Panel'],
    Documentation:  ['Header', 'Sidebar Nav', 'Content Area', 'Footer'],
    Playground:     ['Toolbar', 'Preview Area', 'Code Panel', 'Controls Bar'],
    Tokens:         ['Header', 'Category Tabs', 'Token Table', 'Export Bar'],
    Editor:         ['Toolbar', 'Block Canvas', 'Properties Panel', 'Status Bar'],
    'Content List': ['Header', 'Filters', 'Item List', 'Pagination'],
    Media:          ['Header', 'Upload Zone', 'Media Grid', 'Details Panel'],
    Tasks:          ['Header', 'Quick Add', 'Task List', 'Completion Bar'],
    Projects:       ['Header', 'Project Grid', 'Stats Panel', 'Footer'],
    Calendar:       ['Header', 'Month View', 'Event List', 'Footer'],
    Home:           ['Navbar', 'Hero Section', 'Features Grid', 'CTA Section', 'Footer'],
    Listings:       ['Header', 'Filters Bar', 'Cards Grid', 'Pagination'],
    Detail:         ['Header', 'Hero Image', 'Info Panel', 'Related Items', 'Footer'],
    Account:        ['Header', 'Profile Card', 'Saved Items', 'Settings'],
    Menu:           ['Header', 'Category Tabs', 'Items Grid', 'Cart Preview'],
    Cart:           ['Header', 'Item List', 'Coupon Input', 'Order Summary'],
    Checkout:       ['Header', 'Address Form', 'Payment Form', 'Order Review'],
    Overview:       ['Header', 'Health Cards', 'Live Chart', 'Alerts Feed', 'Footer'],
    Metrics:        ['Header', 'Metric Picker', 'Graph Area', 'Data Table'],
    Alerts:         ['Header', 'Alert Feed', 'Filters', 'Alert Detail'],
    Themes:         ['Header', 'Theme Picker', 'Preview Area', 'Export Button'],
    Architecture:   ['Header', 'System Diagram', 'Layer Description', 'Footer'],
    Setup:          ['Header', 'Steps List', 'Code Block', 'Next Steps'],
    Routes:         ['Header', 'Route Table', 'Controller Map', 'Footer'],
    Models:         ['Header', 'Entity List', 'Relations Diagram', 'Properties Panel'],
    Board:          ['Header', 'Column List', 'Task Cards', 'Add Column'],
    Documents:      ['Header', 'Doc Tree', 'Editor Area', 'Toolbar'],
    Video:          ['Header', 'Room List', 'Video Grid', 'Controls Bar'],
    Invoices:       ['Header', 'Filters', 'Invoice Table', 'Total Bar'],
    Clients:        ['Header', 'Search Bar', 'Client List', 'Detail Panel'],
  };
  return map[page] ?? ['Header', 'Main Content', 'Footer'];
}

const TALL = new Set(['Hero Section','Hero Image','Block Canvas','Preview Area','Charts Area','Main Chart','Graph Area','Live Chart','Video Grid','Month View','Upload Zone','System Diagram','Relations Diagram']);
const THIN = new Set(['Header','Navbar','Toolbar','Footer','Input Bar','Controls Bar','Status Bar','Filters Bar','Filters','Export Bar','Completion Bar','CTA Section','CTA Button','Total Bar','Pagination','Add Column','Progress Bar','Next Steps','Export Button']);
function secFlex(s: string) { return TALL.has(s) ? 'flex-[3]' : THIN.has(s) ? 'flex-[1]' : 'flex-[2]'; }

function SectionSketchDetail({ section }: { section: string }) {
  const isBar   = ['Header','Navbar','Toolbar'].includes(section);
  const isThin  = THIN.has(section) && !isBar;
  const isGrid  = ['Stats Row','Features Grid','Component Grid','Media Grid','Items Grid','Health Cards','Project Grid','Cards Grid'].includes(section);
  const isList  = ['Task List','Item List','Invoice Table','Alert Feed','Session List','Route Table','Message Feed','Report List','Client List','Steps List','Category Nav','Category Tabs'].includes(section);
  const isForm  = ['Profile Info','Address Form','Payment Form','Step Form','Quick Add','Coupon Input','Metric Picker','Preferences'].includes(section);
  const isChart = ['Charts Area','Main Chart','Graph Area','Live Chart','System Diagram','Relations Diagram','Month View'].includes(section);
  const isHero  = ['Hero Section','Hero Image','Upload Zone','Block Canvas','Preview Area','Video Grid'].includes(section);
  const isPanel = ['Sidebar','Sidebar Nav','Properties Panel','Details Panel','Detail Panel','Cart Preview','Preview Panel','Alert Detail','Stats Panel','Info Panel','Content Area'].includes(section);

  if (isBar) return (
    <div className="w-full flex items-center gap-3 p-3 bg-white/5 rounded border border-white/10 h-full">
      <div className="w-9 h-9 bg-primary/30 rounded shrink-0" />
      <div className="flex gap-2 flex-1">
        {[52,44,50,42].map((w,i) => <div key={i} className="h-3 bg-white/15 rounded" style={{width:w}} />)}
      </div>
      <div className="h-7 w-20 bg-primary/20 border border-primary/30 rounded shrink-0" />
    </div>
  );
  if (isThin) return (
    <div className="w-full flex items-center justify-between gap-2 p-3 bg-white/5 rounded border border-white/10 h-full">
      <div className="flex gap-2">{[0,1,2].map(i=><div key={i} className="h-3 w-14 bg-white/12 rounded"/>)}</div>
      <div className="flex gap-1.5">{[0,1].map(i=><div key={i} className="h-6 w-16 bg-white/10 border border-white/15 rounded"/>)}</div>
    </div>
  );
  if (isGrid) return (
    <div className="w-full h-full grid grid-cols-3 gap-2 p-1">
      {[0,1,2,3,4,5].map(i=>(
        <div key={i} className="flex flex-col gap-1 bg-white/5 rounded border border-white/10 p-2">
          <div className="flex-1 bg-white/10 rounded min-h-[24px]" />
          <div className="h-2 bg-white/12 rounded w-3/4 mt-1" />
          <div className="h-2 bg-white/8 rounded w-1/2" />
        </div>
      ))}
    </div>
  );
  if (isList) return (
    <div className="w-full h-full flex flex-col gap-1 p-1">
      <div className="flex gap-2 h-5 bg-white/12 rounded px-2 items-center shrink-0">
        {['42%','20%','20%','18%'].map((w,i)=><div key={i} className="h-2 bg-white/25 rounded" style={{width:w}} />)}
      </div>
      {[0,1,2,3,4].map(i=>(
        <div key={i} className="flex gap-2 h-7 bg-white/5 border border-white/8 rounded px-2 items-center">
          {['42%','20%','20%','18%'].map((w,j)=><div key={j} className="h-2 bg-white/10 rounded" style={{width:w}} />)}
        </div>
      ))}
    </div>
  );
  if (isForm) return (
    <div className="w-full h-full flex flex-col gap-3 p-2">
      {[0,1,2].map(i=>(
        <div key={i} className="flex flex-col gap-1">
          <div className="h-2 w-20 bg-white/15 rounded" />
          <div className="h-8 bg-white/8 border border-white/15 rounded" />
        </div>
      ))}
      <div className="flex gap-2 mt-auto">
        <div className="flex-1 h-8 bg-white/8 border border-white/15 rounded" />
        <div className="h-8 w-24 bg-primary/25 border border-primary/30 rounded" />
      </div>
    </div>
  );
  if (isChart) return (
    <div className="w-full h-full flex flex-col gap-2 p-2">
      <div className="flex gap-2 shrink-0">{[0,1,2].map(i=><div key={i} className="h-5 w-16 bg-white/10 rounded"/>)}</div>
      <div className="flex-1 bg-white/4 rounded border border-white/10 relative overflow-hidden">
        {[20,40,60,80].map(t=><div key={t} className="absolute w-full h-px bg-white/8" style={{top:`${t}%`}} />)}
        <div className="absolute bottom-2 left-3 right-3 flex items-end gap-1.5 h-[78%]">
          {[60,85,40,95,70,50,80,65].map((h,i)=>(
            <div key={i} className="flex-1 bg-primary/30 border border-primary/40 rounded-t" style={{height:`${h}%`}} />
          ))}
        </div>
      </div>
    </div>
  );
  if (isHero) return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-white/4 rounded border border-white/10 p-4">
      <div className="h-4 w-48 bg-white/20 rounded" />
      <div className="h-3 w-64 bg-white/12 rounded" />
      <div className="h-3 w-56 bg-white/10 rounded" />
      <div className="flex gap-2 mt-2">
        <div className="h-8 w-24 bg-primary/25 border border-primary/30 rounded" />
        <div className="h-8 w-24 bg-white/10 border border-white/20 rounded" />
      </div>
    </div>
  );
  if (isPanel) return (
    <div className="w-full h-full flex gap-2 p-1">
      <div className="flex-1 flex flex-col gap-1.5">
        {[0,1,2,3].map(i=>(
          <div key={i} className="h-9 bg-white/5 border border-white/10 rounded px-2 flex items-center gap-2">
            <div className="w-6 h-6 bg-white/10 rounded shrink-0" />
            <div className="flex-1 flex flex-col gap-0.5">
              <div className="h-2 bg-white/12 rounded w-3/4" />
              <div className="h-1.5 bg-white/8 rounded w-1/2" />
            </div>
          </div>
        ))}
      </div>
      <div className="w-28 bg-white/4 border border-white/15 rounded p-2 flex flex-col gap-2 shrink-0">
        <div className="h-3 w-full bg-white/15 rounded" />
        {[0,1,2,3].map(i=>(
          <div key={i} className="flex justify-between">
            <div className="h-2 w-12 bg-white/10 rounded" />
            <div className="h-2 w-8 bg-white/12 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div className="w-full h-full flex flex-col gap-2 p-2">
      <div className="h-3 w-1/3 bg-white/15 rounded" />
      <div className="h-2 w-full bg-white/8 rounded" /><div className="h-2 w-4/5 bg-white/8 rounded" />
      <div className="flex-1 bg-white/4 rounded border border-white/10" />
    </div>
  );
}

function SketchLayout({ sections, activeSection }: { sections: string[]; activeSection: number }) {
  return (
    <div className="w-full h-full flex gap-3">
      {/* Left: page map */}
      <div className="w-28 shrink-0 border border-white/20 rounded-lg overflow-hidden flex flex-col">
        {sections.map((sec, i) => {
          const isActive = i === activeSection;
          return (
            <div key={sec} className={cn(
              'flex items-center justify-center px-1.5 text-[8px] font-black tracking-widest uppercase border-b border-white/10 last:border-0 transition-all duration-200 text-center leading-tight',
              secFlex(sec),
              isActive ? 'bg-primary/25 text-primary border-l-2 border-l-primary' : 'bg-white/4 text-white/25'
            )}>
              {sec}
            </div>
          );
        })}
      </div>
      {/* Right: section detail sketch */}
      <div className="flex-1 flex flex-col border border-primary/30 rounded-lg overflow-hidden">
        <div className="px-3 py-1.5 border-b border-primary/20 shrink-0 bg-primary/8">
          <span className="text-[9px] font-black tracking-widest text-primary/70 uppercase">{sections[activeSection]} — Detail</span>
        </div>
        <div className="flex-1 min-h-0 p-3 overflow-hidden">
          <SectionSketchDetail section={sections[activeSection]} />
        </div>
      </div>
    </div>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { isDark } = useTheme();
  const { t, getLocalized, isRTL } = useTranslation();
  const project = PROJECTS.find(p => p.slug === slug);

  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(project?.likes ?? 0);
  const [activeCategory, setActiveCategory] = useState(0);
  const [commentText, setCommentText] = useState('');
  const [activeImageTab, setActiveImageTab] = useState(0);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(0);
  const [activeOverviewTab, setActiveOverviewTab] = useState(0);
  const [featuresModalOpen, setFeaturesModalOpen] = useState(false);
  const [changelogModalOpen, setChangelogModalOpen] = useState(false);
  const [updatesModalOpen, setUpdatesModalOpen] = useState(false);

  const IMAGE_TABS = [t('projects.details.tabProduction'), t('projects.details.tabWireframe'), t('projects.details.tabBase'), t('projects.details.tabSketching')];
  const BASE_TABS = [t('projects.details.tabLogo'), t('projects.details.tabPalette'), t('projects.details.tabTypography'), t('projects.details.tabSpacing')];
  const [activeBaseTab, setActiveBaseTab] = useState(0);
  const [activeWireframePage, setActiveWireframePage] = useState(0);
  const [shareOpen, setShareOpen] = useState(false);
  const shareRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (shareRef.current && !shareRef.current.contains(e.target as Node)) {
        setShareOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') setLightboxIdx(p => (p + 1) % (project?.gallery.length ?? 1));
      if (e.key === 'ArrowLeft') setLightboxIdx(p => (p - 1 + (project?.gallery.length ?? 1)) % (project?.gallery.length ?? 1));
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lightboxOpen, project?.gallery.length]);

  useEffect(() => {
    document.body.style.overflow = lightboxOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lightboxOpen]);

  const wireframe = WIREFRAME_DATA[project?.slug ?? ''] ?? { tools: ['Figma'], pages: ['Home', 'Settings'] };
  const [activeSketchSection, setActiveSketchSection] = useState(0);
  const sketchSections = getSections(wireframe.pages[0] ?? 'Dashboard');

  if (!project) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-6xl font-black text-primary mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-6">{t('projects.details.notFound')}</h2>
        <Link href="/projects" className="btn-primary flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> {t('projects.details.backToProjects')}
        </Link>
      </div>
    );
  }

  const comments = PROJECT_COMMENTS[project.id] ?? [];
  const related = PROJECTS.filter(p => p.id !== project.id && p.categories.some(c => project.categories.some(pc => pc.en === c.en))).slice(0, 2);
  const { features, changelog, updates } = getOverviewData(project.slug);
  const FEATURES_LIMIT = 7;
  const TIMELINE_LIMIT = 2;

  const handleLike = () => {
    const next = !liked;
    setLiked(next);
    setLikeCount(prev => next ? prev + 1 : prev - 1);
    if (next) toast.success(`Liked "${getLocalized(project.title)}"`, { description: t('projects.details.likedProject') });
  };

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareTitle = project ? getLocalized(project.title) : 'Check out this project' as string;

  const shareOptions = [
    {
      label: 'X / Twitter',
      id: 'twitter',
      icon: '𝕏',
      action: () => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`, '_blank'),
    },
    {
      label: 'LinkedIn',
      id: 'linkedin',
      icon: 'in',
      action: () => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, '_blank'),
    },
    {
      label: 'Facebook',
      id: 'facebook',
      icon: 'f',
      action: () => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank'),
    },
    {
      label: 'WhatsApp',
      id: 'whatsapp',
      icon: '💬',
      action: () => window.open(`https://wa.me/?text=${encodeURIComponent(shareTitle + ' ' + shareUrl)}`, '_blank'),
    },
    {
      label: t('common.copy'),
      id: 'copy',
      icon: '🔗',
      action: () => {
        navigator.clipboard.writeText(shareUrl).catch(() => {});
        toast.success(t('projects.details.linkCopied'));
        setShareOpen(false);
      },
    },
  ];

  const handleComment = () => {
    if (!commentText.trim()) return;
    toast.success(t('projects.details.commentPosted'), { description: 'Your comment has been added.' });
    setCommentText('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pt-24">

      {/* Breadcrumb + Back */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-6"
      >
        <nav className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-muted-foreground">
          <Link href="/projects" className="hover:text-primary transition-colors">{t('projects.title')}</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground">{getLocalized(project.title)}</span>
        </nav>
        <Link href="/projects" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-bold text-xs uppercase tracking-widest">
          <ArrowLeft className="w-4 h-4" /> {t('common.back')} {t('projects.allProjects')}
        </Link>
      </motion.div>

      {/* Title + Status row */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="flex flex-wrap items-center justify-between gap-3 mb-3"
      >
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight">
          {getLocalized(project.title)}
        </h1>
        <span className={cn(
          "flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold tracking-wider rounded-xl border shrink-0",
          project.status.en === "Completed"
            ? "border-blue-500/40 text-blue-400 bg-blue-500/10"
            : "border-yellow-500/40 text-yellow-400 bg-yellow-500/10"
        )}>
          <span className={cn("w-1.5 h-1.5 rounded-full", project.status.en === "Completed" ? "bg-blue-400" : "bg-yellow-400")} />
          {project.status.en === 'Completed' ? t('projects.details.statusCompleted') : t('projects.details.statusInProgress')}
        </span>
      </motion.div>

      {/* Image tabs + main image + thumbnails */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12 }}
        className="mb-8"
      >
        {/* Categories + Tab nav row */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            {project.categories.map((cat, i) => (
              <button
                key={cat.en}
                onClick={() => setActiveCategory(i)}
                className={cn(
                  "px-4 py-1.5 text-xs font-black tracking-widest uppercase rounded-xl border transition-all duration-200",
                  i === activeCategory
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-transparent text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
                )}
              >
                {getLocalized(cat)}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <TabNav tabs={IMAGE_TABS} active={activeImageTab} onChange={setActiveImageTab} />
            <span className="text-[10px] font-black tracking-widest text-muted-foreground uppercase opacity-50">
              {activeGalleryIdx + 1} / {project.gallery.length}
            </span>
          </div>
        </div>

        {/* Main image + side thumbnails */}
        <div className="flex gap-3">
        {/* Main image — 2/3 */}
        <div
          className={cn(
            "relative flex-[2] aspect-video rounded-2xl overflow-hidden glass-panel bg-gradient-to-br from-primary/20 to-primary/5 min-w-0",
            activeImageTab === 0 && "cursor-pointer"
          )}
          style={{
            backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.18)' : 'hsl(0 84% 47% / 0.10)'} 1px, transparent 1px)`,
            backgroundSize: '20px 20px',
          }}
          onClick={() => { if (activeImageTab === 0) { setLightboxIdx(activeGalleryIdx); setLightboxOpen(true); } }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeImageTab}-${activeGalleryIdx}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="w-full h-full flex flex-col"
            >
              {activeImageTab === 1 ? (
                <div className="flex flex-col w-full h-full">
                  {/* Tools row */}
                  <div className="flex items-center gap-2 px-4 pt-3 pb-2 shrink-0 border-b border-white/10">
                    <span className="text-[10px] font-black tracking-widest text-white/40 uppercase mr-1">{t('projects.details.tools')}</span>
                    {wireframe.tools.map(tool => (
                      <span key={tool} className={cn('px-2.5 py-0.5 text-[10px] font-black rounded-lg border tracking-wider', TOOL_COLORS[tool] ?? 'bg-white/10 text-white/60 border-white/20')}>
                        {tool}
                      </span>
                    ))}
                  </div>

                  {/* Wireframe content */}
                  <div className="flex-1 min-h-0 p-4 overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeWireframePage}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.18 }}
                        className="w-full h-full"
                      >
                        <WireframeLayout index={activeWireframePage} />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              ) : activeImageTab === 2 ? (
                <div className="flex flex-col w-full h-full">
                  {/* Panel content */}
                  <div className="flex-1 min-h-0 flex items-center justify-center p-5 overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeBaseTab}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.18 }}
                        className="w-full h-full flex items-center justify-center"
                      >
                        {/* Logo */}
                        {activeBaseTab === 0 && (
                          <div className="flex items-end justify-center gap-10 w-full">
                            {[
                              { label: 'Primary', cls: 'w-24 h-24 rounded-2xl bg-primary shadow-xl shadow-primary/40', textCls: 'text-3xl text-white' },
                              { label: 'Dark',    cls: 'w-16 h-16 rounded-xl bg-black border border-white/10',             textCls: 'text-xl text-white' },
                              { label: 'Light',   cls: 'w-16 h-16 rounded-xl bg-white shadow-md',                          textCls: 'text-xl text-primary' },
                              { label: 'Mono',    cls: 'w-16 h-16 rounded-xl border-2 border-white/30',                    textCls: 'text-xl text-white/50' },
                            ].map(v => (
                              <div key={v.label} className="flex flex-col items-center gap-2">
                                <div className={cn('flex items-center justify-center', v.cls)}>
                                  <span className={cn('font-black', v.textCls)}>
                                    {getLocalized(project.title).split(' ').map((w: string) => w[0]).join('').slice(0, 2)}
                                  </span>
                                </div>
                                <span className="text-[10px] font-black tracking-widest text-white/50 uppercase">{v.label}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Palette */}
                        {activeBaseTab === 1 && (
                          <div className="flex flex-col items-center gap-5 w-full">
                            <div className="flex gap-4 flex-wrap justify-center">
                              {[
                                { name: 'Primary', color: 'hsl(0 84% 47%)' },
                                { name: 'Dark',    color: 'hsl(0 0% 8%)' },
                                { name: 'Light',   color: 'hsl(0 0% 96%)' },
                                { name: 'Accent',  color: 'hsl(220 80% 60%)' },
                                { name: 'Success', color: 'hsl(142 70% 45%)' },
                                { name: 'Warning', color: 'hsl(45 90% 55%)' },
                              ].map(s => (
                                <div key={s.name} className="flex flex-col items-center gap-2">
                                  <div className="w-16 h-16 rounded-xl border border-white/10 shadow-lg" style={{ backgroundColor: s.color }} />
                                  <span className="text-[10px] font-black tracking-widest text-white/50 uppercase">{s.name}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Typography */}
                        {activeBaseTab === 2 && (
                          <div className="flex flex-col gap-3 w-full max-w-lg">
                            <div className="flex flex-col gap-0.5">
                              <span className="text-[10px] font-black tracking-widest text-white/40 uppercase">Display</span>
                              <span className="text-4xl font-black text-white/90 leading-none">Aa Bb Cc</span>
                            </div>
                            <div className="h-px bg-white/10" />
                            <div className="flex flex-col gap-0.5">
                              <span className="text-[10px] font-black tracking-widest text-white/40 uppercase">Heading</span>
                              <span className="text-xl font-bold text-white/80">The quick brown fox jumps</span>
                            </div>
                            <div className="h-px bg-white/10" />
                            <div className="flex flex-col gap-0.5">
                              <span className="text-[10px] font-black tracking-widest text-white/40 uppercase">Body</span>
                              <span className="text-sm text-white/60 leading-relaxed">The quick brown fox jumps over the lazy dog. Sphinx of black quartz.</span>
                            </div>
                            <div className="h-px bg-white/10" />
                            <div className="flex flex-col gap-0.5">
                              <span className="text-[10px] font-black tracking-widest text-white/40 uppercase">Caption</span>
                              <span className="text-xs text-white/40 tracking-widest uppercase">Small caps · 10px · Caption text</span>
                            </div>
                          </div>
                        )}

                        {/* Spacing */}
                        {activeBaseTab === 3 && (
                          <div className="flex flex-col gap-2.5 w-full max-w-sm">
                            {[4, 8, 12, 16, 24, 32, 48, 64].map(val => (
                              <div key={val} className="flex items-center gap-3">
                                <span className="text-[10px] font-black tracking-widest text-white/40 w-7 text-right shrink-0">{val}</span>
                                <div className="h-4 rounded-md bg-primary/60 border border-primary/30" style={{ width: val * 2.5 }} />
                                <span className="text-[10px] text-white/30 shrink-0">{(val / 4).toFixed(2).replace('.00', '')} rem</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              ) : activeImageTab === 3 ? (
                <div className="flex flex-col w-full h-full">
                  {/* Sketch area */}
                  <div className="flex-1 min-h-0 p-4 overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeSketchSection}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.18 }}
                        className="w-full h-full"
                      >
                        <SketchLayout sections={sketchSections} activeSection={activeSketchSection} />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  {project.gallery[activeGalleryIdx] ? (
                    <img
                      src={`/${project.gallery[activeGalleryIdx]}`}
                      alt={`${getLocalized(project.title)} screenshot ${activeGalleryIdx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-9xl font-black text-primary/10">{project.id.toString().padStart(2, '0')}</span>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Side thumbnails — 1/3 */}
        <div className="flex-[1] flex flex-col gap-2 min-w-0">
          {[1, 2, 3].map((offset) => {
            const galleryIdx = offset;
            const available = galleryIdx < project.gallery.length;
            const isActive = activeImageTab === 0 && galleryIdx === activeGalleryIdx;
            return (
              <button
                key={offset}
                onClick={() => { if (available) { setActiveGalleryIdx(galleryIdx); setActiveImageTab(0); } }}
                className={cn(
                  "flex-1 min-h-0 rounded-xl overflow-hidden border-2 transition-all duration-200 relative",
                  isActive
                    ? "border-primary shadow-sm shadow-primary/30"
                    : available
                      ? "border-border opacity-60 hover:opacity-100 hover:border-primary/40 cursor-pointer"
                      : "border-border/30 opacity-20 cursor-default"
                )}
                style={{
                  backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.20)' : 'hsl(0 84% 47% / 0.12)'} 1px, transparent 1px)`,
                  backgroundSize: '10px 10px',
                  backgroundColor: isDark ? 'hsl(0 0% 8%)' : 'hsl(0 0% 90%)',
                }}
              >
                {available && project.gallery[galleryIdx] ? (
                  <img
                    src={`/${project.gallery[galleryIdx]}`}
                    alt={`${getLocalized(project.title)} ${galleryIdx + 1}`}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-black text-primary/25">{(offset + 1).toString().padStart(2, '0')}</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
        </div>
      </motion.div>

      {/* Engagement row */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="flex flex-wrap items-center gap-3 mb-10"
      >
        <button
          onClick={handleLike}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-bold transition-all duration-200",
            liked ? "bg-primary/10 border-primary/40 text-primary" : "border-border text-muted-foreground hover:border-primary/40 hover:text-primary"
          )}
        >
          <Heart className={cn("w-4 h-4", liked && "fill-primary")} />
          {likeCount}
        </button>
        <div className="relative" ref={shareRef}>
          <button
            onClick={() => setShareOpen(v => !v)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-border text-muted-foreground text-sm font-bold hover:border-primary/40 hover:text-primary transition-all duration-200"
          >
            <Share2 className="w-4 h-4" /> {t('projects.details.share')} <ChevronDown className={cn("w-3 h-3 transition-transform duration-200", shareOpen && "rotate-180")} />
          </button>
          <AnimatePresence>
            {shareOpen && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.96 }}
                transition={{ duration: 0.15 }}
                className="absolute left-0 top-full mt-2 z-50 min-w-[170px] bg-background rounded-2xl border border-border shadow-2xl overflow-hidden"
              >
                {shareOptions.map(opt => (
                  <button
                    key={opt.label}
                    onClick={() => { opt.action(); if (opt.id !== 'copy') setShareOpen(false); }}
                    className="flex items-center gap-3 w-full px-4 py-2.5 text-sm font-semibold text-foreground hover:bg-primary/10 hover:text-primary transition-colors text-left"
                  >
                    <span className="text-base w-5 text-center">{opt.icon}</span>
                    {opt.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Eye className="w-4 h-4" /> {project.views} {t('projects.details.views')}
        </span>
        <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <MessageCircle className="w-4 h-4" /> {comments.length} {t('projects.details.comments')}
        </span>
        <div className="ml-auto flex items-center gap-2">
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-black text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-xl border border-border hover:border-foreground/30">
            <Github className="w-4 h-4" /> {t('projects.details.source')}
          </a>
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-black text-primary hover:text-primary/80 transition-colors px-3 py-1.5 rounded-xl border border-primary/40 hover:border-primary bg-primary/5">
            <ExternalLink className="w-4 h-4" /> {t('projects.details.liveDemo')}
          </a>
        </div>
      </motion.div>

      {/* Two-column layout */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18 }}
        className="grid md:grid-cols-3 gap-8 mb-16"
      >
        <div className="md:col-span-2 glass-panel overflow-hidden" style={{
            backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
            backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
            backgroundSize: '16px 16px',
          }}>
          {/* Card header: centered tab nav */}
          <div className="flex items-center justify-center px-6 md:px-8 pt-6 pb-4 border-b border-border">
            <TabNav
              tabs={[t('projects.details.description'), t('projects.details.keyFeatures'), t('projects.details.changelog'), t('projects.details.updates')]}
              active={activeOverviewTab}
              onChange={setActiveOverviewTab}
            />
          </div>

          {/* Tab panels */}
          <div className="px-6 md:px-8 py-6 min-h-[200px]">
            <AnimatePresence mode="wait">
              {activeOverviewTab === 0 && (
                <motion.div
                  key="description"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                >
                  <p className="text-foreground leading-relaxed text-base">{getLocalized(project.longDescription)}</p>
                </motion.div>
              )}

              {/* ── Key Features (max 7, then Show all modal) ── */}
              {activeOverviewTab === 1 && (
                <motion.div
                  key="features"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                >
                  <div className="space-y-3">
                    {features.slice(0, FEATURES_LIMIT).map((feature, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06 }}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                        <span className="text-sm text-foreground leading-relaxed">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                  {features.length > FEATURES_LIMIT && (
                    <button
                      onClick={() => setFeaturesModalOpen(true)}
                      className="mt-4 flex items-center gap-2 text-xs font-black tracking-widest uppercase text-primary hover:text-primary/80 transition-colors border border-primary/30 hover:border-primary/60 px-4 py-2 rounded-xl bg-primary/5 hover:bg-primary/10"
                    >
                      {t('projects.details.showAll')}
                      <span className="bg-primary/20 text-primary px-1.5 py-0.5 rounded-md text-[10px]">{features.length}</span>
                    </button>
                  )}
                </motion.div>
              )}

              {/* ── Changelog (show last 2, See all modal) ── */}
              {activeOverviewTab === 2 && (
                <motion.div
                  key="changelog"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                >
                  <div className="space-y-5">
                    {changelog.slice(0, TIMELINE_LIMIT).map((entry, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.07 }}
                        className="flex gap-4"
                      >
                        <div className="flex flex-col items-center gap-1 shrink-0">
                          <div className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center">
                            <Tag className="w-3.5 h-3.5 text-primary" />
                          </div>
                          {i < Math.min(changelog.length, TIMELINE_LIMIT) - 1 && (
                            <div className="w-px flex-1 bg-border min-h-[16px]" />
                          )}
                        </div>
                        <div className="pb-2 flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs font-black text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-lg">{entry.version}</span>
                            <span className="text-xs text-muted-foreground font-semibold">{entry.date}</span>
                          </div>
                          <ul className="space-y-1">
                            {entry.changes.map((change, j) => (
                              <li key={j} className="text-sm text-muted-foreground flex items-start gap-2">
                                <span className="text-primary/60 mt-1.5 shrink-0">·</span>
                                {change}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  {changelog.length > TIMELINE_LIMIT && (
                    <div className="flex justify-center mt-5">
                    <button
                      onClick={() => setChangelogModalOpen(true)}
                      className="flex items-center justify-center gap-2 text-xs font-black tracking-widest uppercase text-white bg-red-600 hover:bg-red-700 transition-colors px-4 py-2.5 rounded-xl"
                    >
                      {t('projects.details.seeAllReleases')}
                      <span className="bg-white/20 text-white px-1.5 py-0.5 rounded-md text-[10px]">{changelog.length}</span>
                    </button>
                    </div>
                  )}
                </motion.div>
              )}

              {/* ── Updates (show last 2, See all modal) ── */}
              {activeOverviewTab === 3 && (
                <motion.div
                  key="updates"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                >
                  <div className="space-y-4">
                    {updates.slice(0, TIMELINE_LIMIT).map((update, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="p-4 rounded-xl border border-border"
                        style={{ backgroundColor: isDark ? 'hsl(0 0% 9%)' : 'hsl(0 0% 92%)' }}
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0 mt-0.5">
                            <Megaphone className="w-3.5 h-3.5 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <span className="text-sm font-black text-foreground block mb-1">{update.title}</span>
                            <span className="text-[11px] font-bold tracking-widest text-muted-foreground uppercase block mb-2">{update.date}</span>
                            <p className="text-sm text-muted-foreground leading-relaxed">{update.body}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  {updates.length > TIMELINE_LIMIT && (
                    <button
                      onClick={() => setUpdatesModalOpen(true)}
                      className="mt-4 w-full flex items-center justify-center gap-2 text-xs font-black tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors border border-border hover:border-primary/40 px-4 py-2.5 rounded-xl hover:bg-primary/5"
                    >
                      {t('projects.details.seeAllUpdates')}
                      <span className="bg-muted text-muted-foreground px-1.5 py-0.5 rounded-md text-[10px]">{updates.length}</span>
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="glass-panel p-5" style={{
              backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
              backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
              backgroundSize: '16px 16px',
            }}>
            <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3">{t('projects.details.projectDetails')}</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center py-2 border-b border-border">
                <span className="text-muted-foreground font-semibold">{t('projects.details.status')}</span>
                <span className={cn("font-black", project.status.en === "Completed" ? "text-blue-400" : "text-yellow-400")}>{project.status.en === 'Completed' ? t('projects.details.statusCompleted') : t('projects.details.statusInProgress')}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-border">
                <span className="text-muted-foreground font-semibold">{t('projects.details.year')}</span>
                <span className="text-foreground font-black">{project.year}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-border">
                <span className="text-muted-foreground font-semibold">{t('projects.details.phase')}</span>
                <span className="text-foreground font-black">{getLocalized(project.phase)}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-muted-foreground font-semibold">{t('projects.details.type')}</span>
                <span className="text-primary font-black">{getLocalized(project.type)}</span>
              </div>
            </div>
          </div>
          <div className="glass-panel p-5" style={{
              backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
              backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
              backgroundSize: '16px 16px',
            }}>
            <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-3">{t('projects.details.techStack')}</h3>
            {project.techStack ? (
              <div className="flex flex-col gap-2">
                {([
                  { label: t('projects.details.frontend'), items: project.techStack.frontend },
                  { label: t('projects.details.backend'), items: project.techStack.backend },
                  { label: t('projects.details.devops'), items: project.techStack.devops },
                ] as { label: string; items: string[] }[])
                  .filter(cat => cat.items.length > 0)
                  .map((cat) => (
                    <div key={cat.label} className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{cat.label}:</span>
                      {cat.items.map(t => (
                        <span key={t} className="px-2.5 py-1 text-xs font-bold bg-primary/10 text-primary rounded-xl border border-primary/20">{t}</span>
                      ))}
                    </div>
                  ))
                }
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {project.tech.map(t => (
                  <span key={t} className="px-3 py-1 text-xs font-bold bg-primary/10 text-primary rounded-xl border border-primary/20">{t}</span>
                ))}
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Related Projects */}
      {related.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-7 rounded-full bg-primary" />
            <h2 className="text-2xl font-black uppercase tracking-widest">{t('projects.details.relatedProjects')}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {related.map((rel, i) => (
              <motion.div
                key={rel.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, type: 'spring', stiffness: 110, damping: 16 }}
                whileHover={{ y: -4, transition: { type: 'spring', stiffness: 280, damping: 18 } }}
                className="group relative rounded-2xl border border-border overflow-hidden cursor-default flex flex-row"
                style={{
                  backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
                  backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
                  backgroundSize: '16px 16px',
                }}
              >
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ boxShadow: 'inset 0 0 0 1px hsl(0 84% 47% / 0.5)' }} />

                {/* Image side */}
                <div
                  className="w-48 shrink-0 flex items-center justify-center relative overflow-hidden"
                  style={{
                    backgroundColor: isDark ? 'hsl(0 0% 10%)' : 'hsl(0 0% 88%)',
                    backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.25)' : 'hsl(0 84% 47% / 0.15)'} 1px, transparent 1px)`,
                    backgroundSize: '16px 16px',
                  }}
                >
                  <motion.div
                    animate={{ opacity: [0.2, 0.4, 0.2] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
                    className="text-primary"
                  >
                    <Code2 className="w-14 h-14" />
                  </motion.div>
                  <div className="absolute bottom-2 left-2">
                    <span className="text-[10px] font-black px-2 py-0.5 rounded-lg uppercase tracking-wider"
                      style={{ backgroundColor: isDark ? 'hsl(0 0% 18%)' : 'hsl(0 0% 75%)', color: isDark ? '#aaa' : '#555' }}>
                      {rel.year}
                    </span>
                  </div>
                </div>

                {/* Details side */}
                <div className="flex-1 p-4 flex flex-col gap-1.5 min-w-0">
                  <span className="text-[10px] font-black tracking-widest uppercase text-primary block">
                    {getLocalized(rel.categories[0])}
                  </span>
                  <h3 className="font-black text-lg group-hover:text-primary transition-colors duration-200 leading-tight">
                    {getLocalized(rel.title)}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{getLocalized(rel.description)}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {rel.tech.slice(0, 3).map(t => (
                      <span key={t} className="px-2 py-0.5 text-[10px] font-bold bg-primary/10 text-primary rounded-lg border border-primary/20">
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/projects/${rel.slug}`}
                    className="flex items-center gap-1.5 text-[11px] font-black text-primary uppercase tracking-widest hover:gap-3 transition-all duration-200 w-fit mt-1"
                  >
                    {t('projects.details.viewProject')} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      )}

      {/* Comments & Replies */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-7 rounded-full bg-primary" />
          <h2 className="text-2xl font-black uppercase tracking-widest">
            {t('common.comments')} <span className="text-primary">({comments.length})</span>
          </h2>
        </div>

        {/* Write a comment */}
        <div
          className="flex gap-3 mb-8 p-5 rounded-2xl border border-border"
          style={{
            backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
            backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
            backgroundSize: '16px 16px',
          }}
        >
          <AvatarBubble initials="MS" />
          <div className="flex-1 flex flex-col gap-3">
            <textarea
              value={commentText}
              onChange={e => setCommentText(e.target.value)}
              placeholder={t('projects.details.shareThoughts')}
              rows={3}
              className="w-full bg-transparent border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors resize-none"
            />
            <div className="flex justify-end">
              <button
                onClick={handleComment}
                className="flex items-center gap-2 px-5 py-2 rounded-xl bg-primary text-white text-sm font-black hover:bg-primary/90 transition-colors"
              >
                <Send className="w-3.5 h-3.5" /> {t('projects.details.postComment')}
              </button>
            </div>
          </div>
        </div>

        {/* Comment list */}
        {comments.length > 0 ? (
          <div className="space-y-6">
            {comments.map(comment => (
              <CommentCard key={comment.id} comment={comment} isDark={isDark} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <MessageCircle className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="text-sm font-semibold">{t('projects.details.noComments')}</p>
          </div>
        )}
      </motion.section>

      {/* ── Lightbox ── */}
      {createPortal(
        <AnimatePresence>
          {lightboxOpen && (
            <motion.div
              key="lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[100] flex items-center justify-center"
              onClick={() => setLightboxOpen(false)}
            >
              <div className="absolute inset-0 bg-black/92 backdrop-blur-md" />

              {/* Close button */}
              <button
                onClick={() => setLightboxOpen(false)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>

              {/* Counter */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-black text-white tracking-widest">
                {lightboxIdx + 1} / {project.gallery.length}
              </div>

              {/* Left arrow */}
              <button
                onClick={e => { e.stopPropagation(); setLightboxIdx(p => (p - 1 + project.gallery.length) % project.gallery.length); }}
                className="absolute left-4 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>

              {/* Right arrow */}
              <button
                onClick={e => { e.stopPropagation(); setLightboxIdx(p => (p + 1) % project.gallery.length); }}
                className="absolute right-4 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>

              {/* Image area */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={lightboxIdx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.18 }}
                  onClick={e => e.stopPropagation()}
                  className="relative z-10 w-[85vw] max-w-5xl aspect-video rounded-2xl overflow-hidden border border-white/10"
                  style={{
                    backgroundImage: `radial-gradient(circle, hsl(0 84% 47% / 0.22) 1px, transparent 1px)`,
                    backgroundSize: '24px 24px',
                    backgroundColor: 'hsl(0 0% 8%)',
                  }}
                >
                  {project.gallery[lightboxIdx] ? (
                    <img
                      src={`/${project.gallery[lightboxIdx]}`}
                      alt={`${getLocalized(project.title)} screenshot ${lightboxIdx + 1}`}
                      className="absolute inset-0 w-full h-full object-contain"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                      <span className="text-[10rem] font-black leading-none text-primary/10 select-none">
                        {(lightboxIdx + 1).toString().padStart(2, '0')}
                      </span>
                      <span className="text-xs font-black tracking-widest uppercase text-white/30">
                        {getLocalized(project.title)} — Image {lightboxIdx + 1}
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
                </motion.div>
              </AnimatePresence>

              {/* Dot indicators */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
                {project.gallery.map((_, i) => (
                  <button
                    key={i}
                    onClick={e => { e.stopPropagation(); setLightboxIdx(i); }}
                    className={cn(
                      'rounded-full transition-all duration-200',
                      i === lightboxIdx
                        ? 'w-6 h-2 bg-primary'
                        : 'w-2 h-2 bg-white/30 hover:bg-white/60'
                    )}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* ── Features Modal ── */}
      <AnimatePresence>
        {featuresModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setFeaturesModalOpen(false)}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.2 }}
              onClick={e => e.stopPropagation()}
              className="relative w-full max-w-lg max-h-[80vh] flex flex-col rounded-2xl border border-border shadow-2xl overflow-hidden"
              style={{ backgroundColor: isDark ? 'hsl(0 0% 7%)' : 'hsl(0 0% 97%)' }}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-border shrink-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-black uppercase tracking-widest text-foreground">{t('projects.details.keyFeatures')}</span>
                  <span className="bg-primary/15 text-primary text-[10px] font-black px-2 py-0.5 rounded-lg border border-primary/25">{features.length}</span>
                </div>
                <button
                  onClick={() => setFeaturesModalOpen(false)}
                  className="w-7 h-7 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="overflow-y-auto p-6 space-y-3">
                {features.map((feature, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <span className="text-sm text-foreground leading-relaxed">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Changelog Modal ── */}
      <AnimatePresence>
        {changelogModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setChangelogModalOpen(false)}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.2 }}
              onClick={e => e.stopPropagation()}
              className="relative w-full max-w-lg max-h-[80vh] flex flex-col rounded-2xl border border-border shadow-2xl overflow-hidden"
              style={{ backgroundColor: isDark ? 'hsl(0 0% 7%)' : 'hsl(0 0% 97%)' }}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-border shrink-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-black uppercase tracking-widest text-foreground">{t('projects.details.changelog')}</span>
                  <span className="bg-primary/15 text-primary text-[10px] font-black px-2 py-0.5 rounded-lg border border-primary/25">{changelog.length} {t('projects.details.releases')}</span>
                </div>
                <button
                  onClick={() => setChangelogModalOpen(false)}
                  className="w-7 h-7 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="overflow-y-auto p-6 space-y-5">
                {changelog.map((entry, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="flex gap-4"
                  >
                    <div className="flex flex-col items-center gap-1 shrink-0">
                      <div className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center">
                        <Tag className="w-3.5 h-3.5 text-primary" />
                      </div>
                      {i < changelog.length - 1 && <div className="w-px flex-1 bg-border min-h-[16px]" />}
                    </div>
                    <div className="pb-2 flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-black text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-lg">{entry.version}</span>
                        <span className="text-xs text-muted-foreground font-semibold">{entry.date}</span>
                      </div>
                      <ul className="space-y-1">
                        {entry.changes.map((change, j) => (
                          <li key={j} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-primary/60 mt-1.5 shrink-0">·</span>
                            {change}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Updates Modal ── */}
      <AnimatePresence>
        {updatesModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setUpdatesModalOpen(false)}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.2 }}
              onClick={e => e.stopPropagation()}
              className="relative w-full max-w-lg max-h-[80vh] flex flex-col rounded-2xl border border-border shadow-2xl overflow-hidden"
              style={{ backgroundColor: isDark ? 'hsl(0 0% 7%)' : 'hsl(0 0% 97%)' }}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-border shrink-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-black uppercase tracking-widest text-foreground">{t('projects.details.updates')}</span>
                  <span className="bg-primary/15 text-primary text-[10px] font-black px-2 py-0.5 rounded-lg border border-primary/25">{updates.length}</span>
                </div>
                <button
                  onClick={() => setUpdatesModalOpen(false)}
                  className="w-7 h-7 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="overflow-y-auto p-6 space-y-4">
                {updates.map((update, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className="p-4 rounded-xl border border-border"
                    style={{ backgroundColor: isDark ? 'hsl(0 0% 10%)' : 'hsl(0 0% 92%)' }}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0 mt-0.5">
                        <Megaphone className="w-3.5 h-3.5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-sm font-black text-foreground block mb-1">{update.title}</span>
                        <span className="text-[11px] font-bold tracking-widest text-muted-foreground uppercase block mb-2">{update.date}</span>
                        <p className="text-sm text-muted-foreground leading-relaxed">{update.body}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
