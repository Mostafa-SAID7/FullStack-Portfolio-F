import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const TALL = new Set(['Hero Section','Hero Image','Block Canvas','Preview Area','Charts Area','Main Chart','Graph Area','Live Chart','Video Grid','Month View','Upload Zone','System Diagram','Relations Diagram']);
const THIN = new Set(['Header','Navbar','Toolbar','Footer','Input Bar','Controls Bar','Status Bar','Filters Bar','Filters','Export Bar','Completion Bar','CTA Section','CTA Button','Total Bar','Pagination','Add Column','Progress Bar','Next Steps','Export Button']);

function secFlex(s: string) { return TALL.has(s) ? 'flex-[3]' : THIN.has(s) ? 'flex-[1]' : 'flex-[2]'; }

export function getSections(page: string): string[] {
  const map: Record<string, string[]> = {
    Dashboard:['Header','Stats Row','Charts Area','Activity Feed','Footer'],Products:['Header','Filters Bar','Product Table','Pagination'],
    Inventory:['Header','Warehouse Tabs','Stock Table','Alert Feed'],Team:['Header','Invite Bar','Member List','Role Panel'],
    Analytics:['Header','Filters Bar','Main Chart','Data Table','Footer'],Reports:['Header','Report List','Export Bar','Footer'],
    Settings:['Header','Profile Info','Preferences','Danger Zone'],Chat:['Navbar','Sidebar','Message Feed','Input Bar'],
    History:['Header','Session List','Pagination','Footer'],Onboarding:['Progress Bar','Step Form','CTA Button'],
    Components:['Header','Category Nav','Component Grid','Preview Panel'],Documentation:['Header','Sidebar Nav','Content Area','Footer'],
    Playground:['Toolbar','Preview Area','Code Panel','Controls Bar'],Tokens:['Header','Category Tabs','Token Table','Export Bar'],
    Editor:['Toolbar','Block Canvas','Properties Panel','Status Bar'],'Content List':['Header','Filters','Item List','Pagination'],
    Media:['Header','Upload Zone','Media Grid','Details Panel'],Tasks:['Header','Quick Add','Task List','Completion Bar'],
    Projects:['Header','Project Grid','Stats Panel','Footer'],Calendar:['Header','Month View','Event List','Footer'],
    Home:['Navbar','Hero Section','Features Grid','CTA Section','Footer'],Listings:['Header','Filters Bar','Cards Grid','Pagination'],
    Detail:['Header','Hero Image','Info Panel','Related Items','Footer'],Account:['Header','Profile Card','Saved Items','Settings'],
    Menu:['Header','Category Tabs','Items Grid','Cart Preview'],Cart:['Header','Item List','Coupon Input','Order Summary'],
    Checkout:['Header','Address Form','Payment Form','Order Review'],Overview:['Header','Health Cards','Live Chart','Alerts Feed','Footer'],
    Metrics:['Header','Metric Picker','Graph Area','Data Table'],Alerts:['Header','Alert Feed','Filters','Alert Detail'],
    Themes:['Header','Theme Picker','Preview Area','Export Button'],Architecture:['Header','System Diagram','Layer Description','Footer'],
    Setup:['Header','Steps List','Code Block','Next Steps'],Routes:['Header','Route Table','Controller Map','Footer'],
    Models:['Header','Entity List','Relations Diagram','Properties Panel'],Board:['Header','Column List','Task Cards','Add Column'],
    Documents:['Header','Doc Tree','Editor Area','Toolbar'],Video:['Header','Room List','Video Grid','Controls Bar'],
    Invoices:['Header','Filters','Invoice Table','Total Bar'],Clients:['Header','Search Bar','Client List','Detail Panel'],
    Chef:['Header','Hero Section','Chef Grid','Footer'],Story:['Header','Hero Image','Content Area','Footer'],
    Reservation:['Header','Step Form','Confirmation','Footer'],'Channel Browser':['Header','Filters Bar','Cards Grid','Pagination'],
    'Video Player':['Navbar','Hero Section','Controls Bar','Footer'],Profile:['Header','Profile Card','Saved Items','Settings'],
    Admin:['Header','Stats Row','Data Table','Footer'],Men:['Header','Filters Bar','Cards Grid','Pagination'],
    Women:['Header','Filters Bar','Cards Grid','Pagination'],Shoes:['Header','Filters Bar','Cards Grid','Pagination'],
  };
  return map[page] ?? ['Header','Main Content','Footer'];
}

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
      <div className="flex gap-2 flex-1">{[52,44,50,42].map((w,i) => <div key={i} className="h-3 bg-white/15 rounded" style={{width:w}} />)}</div>
      <div className="h-7 w-20 bg-primary/20 border border-primary/30 rounded shrink-0" />
    </div>
  );
  if (isThin) return (
    <div className="w-full flex items-center justify-between gap-2 p-3 bg-white/5 rounded border border-white/10 h-full">
      <div className="flex gap-2">{[0,1,2].map(i => <div key={i} className="h-3 w-14 bg-white/12 rounded"/>)}</div>
      <div className="flex gap-1.5">{[0,1].map(i => <div key={i} className="h-6 w-16 bg-white/10 border border-white/15 rounded"/>)}</div>
    </div>
  );
  if (isGrid) return (
    <div className="w-full h-full grid grid-cols-3 gap-2 p-1">
      {[0,1,2,3,4,5].map(i => (
        <div key={i} className="flex flex-col gap-1 bg-white/5 rounded border border-white/10 p-2">
          <div className="flex-1 bg-white/10 rounded min-h-[24px]" />
          <div className="h-2 bg-white/12 rounded w-3/4 mt-1" /><div className="h-2 bg-white/8 rounded w-1/2" />
        </div>
      ))}
    </div>
  );
  if (isList) return (
    <div className="w-full h-full flex flex-col gap-1 p-1">
      <div className="flex gap-2 h-5 bg-white/12 rounded px-2 items-center shrink-0">
        {['42%','20%','20%','18%'].map((w,i) => <div key={i} className="h-2 bg-white/25 rounded" style={{width:w}} />)}
      </div>
      {[0,1,2,3,4].map(i => (
        <div key={i} className="flex gap-2 h-7 bg-white/5 border border-white/8 rounded px-2 items-center">
          {['42%','20%','20%','18%'].map((w,j) => <div key={j} className="h-2 bg-white/10 rounded" style={{width:w}} />)}
        </div>
      ))}
    </div>
  );
  if (isForm) return (
    <div className="w-full h-full flex flex-col gap-3 p-2">
      {[0,1,2].map(i => (
        <div key={i} className="flex flex-col gap-1">
          <div className="h-2 w-20 bg-white/15 rounded" /><div className="h-8 bg-white/8 border border-white/15 rounded" />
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
      <div className="flex gap-2 shrink-0">{[0,1,2].map(i => <div key={i} className="h-5 w-16 bg-white/10 rounded"/>)}</div>
      <div className="flex-1 bg-white/4 rounded border border-white/10 relative overflow-hidden">
        {[20,40,60,80].map(t => <div key={t} className="absolute w-full h-px bg-white/8" style={{top:`${t}%`}} />)}
        <div className="absolute bottom-2 left-3 right-3 flex items-end gap-1.5 h-[78%]">
          {[60,85,40,95,70,50,80,65].map((h,i) => (
            <div key={i} className="flex-1 bg-primary/30 border border-primary/40 rounded-t" style={{height:`${h}%`}} />
          ))}
        </div>
      </div>
    </div>
  );
  if (isHero) return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-white/4 rounded border border-white/10 p-4">
      <div className="h-4 w-48 bg-white/20 rounded" /><div className="h-3 w-64 bg-white/12 rounded" />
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
        {[0,1,2,3].map(i => (
          <div key={i} className="h-9 bg-white/5 border border-white/10 rounded px-2 flex items-center gap-2">
            <div className="w-6 h-6 bg-white/10 rounded shrink-0" />
            <div className="flex-1 flex flex-col gap-0.5">
              <div className="h-2 bg-white/12 rounded w-3/4" /><div className="h-1.5 bg-white/8 rounded w-1/2" />
            </div>
          </div>
        ))}
      </div>
      <div className="w-28 bg-white/4 border border-white/15 rounded p-2 flex flex-col gap-2 shrink-0">
        <div className="h-3 w-full bg-white/15 rounded" />
        {[0,1,2,3].map(i => (
          <div key={i} className="flex justify-between">
            <div className="h-2 w-12 bg-white/10 rounded" /><div className="h-2 w-8 bg-white/12 rounded" />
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

export function SketchPanel({ sections, activeSection }: { sections: string[]; activeSection: number }) {
  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex-1 min-h-0 p-4 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div key={activeSection} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }} className="w-full h-full">
            <div className="w-full h-full flex gap-3">
              <div className="w-28 shrink-0 border border-white/20 rounded-lg overflow-hidden flex flex-col">
                {sections.map((sec, i) => (
                  <div key={sec} className={cn(
                    'flex items-center justify-center px-1.5 text-[8px] font-black tracking-widest uppercase border-b border-white/10 last:border-0 transition-all duration-200 text-center leading-tight',
                    secFlex(sec),
                    i === activeSection ? 'bg-primary/25 text-primary border-l-2 border-l-primary' : 'bg-white/4 text-white/25'
                  )}>{sec}</div>
                ))}
              </div>
              <div className="flex-1 flex flex-col border border-primary/30 rounded-lg overflow-hidden">
                <div className="px-3 py-1.5 border-b border-primary/20 shrink-0 bg-primary/8">
                  <span className="text-[9px] font-black tracking-widest text-primary/70 uppercase">{sections[activeSection]} — Detail</span>
                </div>
                <div className="flex-1 min-h-0 p-3 overflow-hidden">
                  <SectionSketchDetail section={sections[activeSection]} />
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
