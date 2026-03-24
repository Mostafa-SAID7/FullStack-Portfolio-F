import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

export const TOOL_COLORS: Record<string, string> = {
  Figma:     'bg-purple-500/20 text-purple-300 border-purple-500/30',
  Sketch:    'bg-orange-500/20 text-orange-300 border-orange-500/30',
  FigJam:    'bg-teal-500/20   text-teal-300   border-teal-500/30',
  Balsamiq:  'bg-red-500/20    text-red-300    border-red-500/30',
  Framer:    'bg-blue-500/20   text-blue-300   border-blue-500/30',
  Storybook: 'bg-pink-500/20   text-pink-300   border-pink-500/30',
};

function WireframeLayout({ index }: { index: number }) {
  const variant = index % 4;
  if (variant === 0) return (
    <div className="w-full h-full flex flex-col gap-1.5">
      <div className="h-5 bg-white/15 rounded w-full shrink-0" />
      <div className="flex gap-1.5 flex-1 min-h-0">
        <div className="w-20 flex flex-col gap-1.5 shrink-0">
          {[80,60,60,60,60].map((w,i) => <div key={i} className="h-4 bg-white/10 rounded" style={{width:`${w}%`}} />)}
        </div>
        <div className="flex-1 flex flex-col gap-1.5">
          <div className="flex gap-1.5">{[0,1,2].map(i => <div key={i} className="flex-1 h-12 bg-white/10 rounded" />)}</div>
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
        <div className="h-6 w-28 bg-white/10 rounded" /><div className="flex-1" />
        <div className="h-6 w-16 bg-white/20 rounded" />
      </div>
      <div className="flex gap-1 h-4 shrink-0">
        {['40%','20%','20%','20%'].map((w,i) => <div key={i} className="h-full bg-white/15 rounded" style={{width:w}} />)}
      </div>
      <div className="flex-1 flex flex-col gap-1">
        {[0,1,2,3,4].map(i => (
          <div key={i} className="flex gap-1 h-7 items-center">
            <div className="w-[40%] h-3 bg-white/10 rounded" /><div className="w-[20%] h-3 bg-white/8 rounded" />
            <div className="w-[20%] h-3 bg-white/8 rounded" /><div className="w-[20%] h-3 bg-white/12 rounded" />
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
          {['bg-white/20','bg-white/8','bg-white/8','bg-white/8'].map((cls,i) => <div key={i} className={cn('h-5 rounded-md', cls)} />)}
        </div>
        <div className="flex-1 flex flex-col gap-2">
          {[['1/3'],['1/4'],['1/3']].map(([label],i) => (
            <div key={i} className="flex flex-col gap-1">
              <div className="h-3 bg-white/8 rounded" style={{width: label === '1/3' ? '33%' : '25%'}} />
              <div className="h-6 bg-white/10 rounded w-full" />
            </div>
          ))}
          <div className="flex gap-2 mt-auto">
            <div className="flex-1 h-7 bg-white/10 rounded" /><div className="flex-1 h-7 bg-white/10 rounded" />
          </div>
          <div className="flex justify-end gap-1.5">
            <div className="h-6 w-16 bg-white/10 rounded" /><div className="h-6 w-16 bg-white/20 rounded" />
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
          <div className="h-3 w-32 bg-white/20 rounded" /><div className="h-2.5 w-24 bg-white/15 rounded" />
          <div className="h-5 w-16 bg-white/25 rounded mt-1" />
        </div>
      </div>
      <div className="flex gap-1.5">{[0,1,2].map(i => <div key={i} className="flex-1 h-10 bg-white/8 rounded" />)}</div>
      <div className="flex-1 grid grid-cols-2 gap-1.5">
        <div className="bg-white/8 rounded" /><div className="bg-white/8 rounded" />
        <div className="bg-white/10 rounded col-span-2 h-8" />
      </div>
      <div className="h-4 bg-white/8 rounded w-full shrink-0" />
    </div>
  );
}

export function WireframePanel({
  tools, activeWireframePage,
}: { tools: string[]; activeWireframePage: number }) {
  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex items-center gap-2 px-4 pt-3 pb-2 shrink-0 border-b border-white/10">
        <span className="text-[10px] font-black tracking-widest text-white/40 uppercase mr-1">Tools</span>
        {tools.map(tool => (
          <span key={tool} className={cn('px-2.5 py-0.5 text-[10px] font-black rounded-lg border tracking-wider', TOOL_COLORS[tool] ?? 'bg-white/10 text-white/60 border-white/20')}>
            {tool}
          </span>
        ))}
      </div>
      <div className="flex-1 min-h-0 p-4 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div key={activeWireframePage} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }} className="w-full h-full">
            <WireframeLayout index={activeWireframePage} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
