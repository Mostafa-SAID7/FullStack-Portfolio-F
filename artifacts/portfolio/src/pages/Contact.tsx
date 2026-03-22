import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import SignatureSection from '@/components/ui/SignatureSection';
import { Send, Loader2, CheckCircle2, MapPin, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { useTheme } from '@/App';
import PageHeader from '@/components/layout/PageHeader';

const contactSchema = z.object({
  name: z.string().min(2, "Name required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  subject: z.string().min(2, "Subject required"),
  message: z.string().min(10, "Message required"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const inputClass = "w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/60 focus:border-primary/50 transition-all duration-200 text-sm font-medium";
const labelClass = "block text-xs font-bold tracking-widest text-muted-foreground uppercase mb-1.5";

export default function Contact() {
  const { isDark } = useTheme();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    const toastId = toast.loading('Sending your message...', { description: 'Please wait a moment.' });
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('Form data:', data);
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
    toast.dismiss(toastId);
    toast.success('Message sent!', { description: `Thanks ${data.name}, I'll get back to you soon.` });
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <>
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

      <PageHeader
        title="Let's Collaborate"
        highlight="Collaborate"
        subtitle="Architecting the future through technical excellence and intentional design. Reach out to initiate the roadmap."
      />

      {/* Map + Form */}
      <div className="grid md:grid-cols-2 gap-8">

        {/* Left: Map */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          {/* Styled Map Card — Egypt border shape */}
          <div className="border border-border rounded-xl overflow-hidden h-[300px] relative"
            style={{ backgroundColor: isDark ? 'hsl(210 30% 8%)' : 'hsl(210 30% 62%)' }}>

            {/* SVG: Egypt outline + roads + dot
                Coordinate system: x(lon)=320+(lon-31)*22, y(lat)=145-(lat-27.5)*22
                Egypt border traced from real geographic coordinates.
                Gharbia (31°E, 30.75°N) → SVG (320, 74)
                Cairo hub  (31.2°E, 30.1°N) → SVG (324, 90) */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 640 300"
              xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
              <defs>
                <clipPath id="eg-clip">
                  <path d="M 188,266 L 188,57 C 248,56 282,76 349,61 L 390,64 L 406,101 L 398,135 L 356,140 Q 378,130 353,90 L 349,99 L 366,125 L 382,152 L 393,176 L 419,198 L 419,224 L 441,259 L 450,266 Z" />
                </clipPath>
                <radialGradient id="eg-vig" cx="50%" cy="32%" r="62%">
                  <stop offset="20%" stopColor="transparent" stopOpacity="0" />
                  <stop offset="100%" stopColor={isDark ? 'hsl(210 30% 6%)' : 'hsl(210 30% 56%)'} stopOpacity="0.78" />
                </radialGradient>
              </defs>

              {/* Land fill */}
              <path d="M 188,266 L 188,57 C 248,56 282,76 349,61 L 390,64 L 406,101 L 398,135 L 356,140 Q 378,130 353,90 L 349,99 L 366,125 L 382,152 L 393,176 L 419,198 L 419,224 L 441,259 L 450,266 Z"
                fill={isDark ? 'hsl(210 12% 20%)' : 'hsl(210 14% 80%)'} />

              {/* Road network — clipped to Egypt */}
              <g clipPath="url(#eg-clip)" opacity={isDark ? 0.28 : 0.32}>
                {(() => {
                  const road = isDark ? 'hsl(210 8% 38%)' : 'hsl(210 8% 58%)';
                  const major = isDark ? 'hsl(210 8% 33%)' : 'hsl(210 8% 52%)';
                  const cx = 324; const cy = 90;
                  const toRad = (d: number) => (d * Math.PI) / 180;
                  const pt = (deg: number, r: number) => [cx + Math.cos(toRad(deg)) * r, cy + Math.sin(toRad(deg)) * r] as [number, number];
                  return (
                    <>
                      {/* Cairo ring roads */}
                      {[18, 34, 54, 80, 115, 162].map((r, i) => (
                        <circle key={r} cx={cx} cy={cy} r={r} fill="none"
                          stroke={i < 2 ? road : major}
                          strokeWidth={i === 0 ? 2 : i === 1 ? 1.4 : i < 3 ? 1 : 0.6} />
                      ))}
                      {/* Spokes — 20 directions */}
                      {Array.from({ length: 20 }, (_, i) => i * 18).map(deg => {
                        const [x2, y2] = pt(deg, 200);
                        const isMaj = [0, 90, 180, 270].includes(deg);
                        return <line key={deg} x1={cx} y1={cy} x2={x2} y2={y2}
                          stroke={isMaj ? major : road} strokeWidth={isMaj ? 1.2 : 0.5} />;
                      })}
                      {/* Nile Valley — north-south main artery */}
                      <path d="M 316,57 C 320,75 322,90 318,120 S 312,160 315,200 S 320,230 318,266"
                        fill="none" stroke={major} strokeWidth="1.8" />
                      {/* Mediterranean coast road */}
                      <path d="M 188,62 C 240,60 290,63 349,62 L 390,65"
                        fill="none" stroke={road} strokeWidth="1" />
                      {/* Desert east-west highways */}
                      <path d="M 188,120 C 240,118 300,115 350,110 S 390,105 420,120"
                        fill="none" stroke={road} strokeWidth="0.8" />
                      <path d="M 188,160 C 260,158 320,155 370,162 S 410,172 440,185"
                        fill="none" stroke={road} strokeWidth="0.6" />
                      <path d="M 188,200 C 260,198 320,200 370,208 S 415,220 440,240"
                        fill="none" stroke={road} strokeWidth="0.5" />
                      {/* Sinai roads */}
                      <path d="M 355,68 C 365,85 375,100 385,115 S 390,128 378,138"
                        fill="none" stroke={road} strokeWidth="0.8" />
                      <path d="M 370,65 C 382,80 392,96 400,112"
                        fill="none" stroke={road} strokeWidth="0.6" />
                    </>
                  );
                })()}
              </g>

              {/* Edge vignette clipped to Egypt shape */}
              <g clipPath="url(#eg-clip)">
                <rect x="0" y="0" width="640" height="300" fill="url(#eg-vig)" />
              </g>

              {/* Border outline of Egypt */}
              <path d="M 188,266 L 188,57 C 248,56 282,76 349,61 L 390,64 L 406,101 L 398,135 L 356,140 Q 378,130 353,90 L 349,99 L 366,125 L 382,152 L 393,176 L 419,198 L 419,224 L 441,259 L 450,266 Z"
                fill="none"
                stroke={isDark ? 'hsl(210 12% 38%)' : 'hsl(210 12% 54%)'}
                strokeWidth="1.5" />

              {/* Pulsing location dot — Gharbia Governorate (31°E, 30.75°N) → (320, 74) */}
              <circle cx="320" cy="74" r="12" fill="hsl(var(--primary))" opacity="0.18">
                <animate attributeName="r" values="10;18;10" dur="2.2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.22;0;0.22" dur="2.2s" repeatCount="indefinite" />
              </circle>
              <circle cx="320" cy="74" r="5" fill="hsl(var(--primary))"
                style={{ filter: 'drop-shadow(0 0 4px hsl(var(--primary)))' }} />
            </svg>

            {/* Zoom controls — top right */}
            <div className="absolute top-3 right-3 z-20 flex flex-col gap-0.5">
              {['+', '−'].map(s => (
                <div key={s} className="w-7 h-7 flex items-center justify-center rounded font-black text-base select-none cursor-default"
                  style={{ backgroundColor: isDark ? 'hsl(210 20% 12%)' : 'hsl(210 20% 78%)', color: isDark ? 'hsl(0 0% 75%)' : 'hsl(0 0% 20%)', border: `1px solid ${isDark ? 'hsl(210 12% 26%)' : 'hsl(210 10% 56%)'}` }}>
                  {s}
                </div>
              ))}
            </div>

            {/* Bottom info panel — matches reference exactly */}
            <div className="absolute bottom-0 inset-x-0 z-20 px-4 py-3"
              style={{ backgroundColor: isDark ? 'hsl(210 15% 11%)' : 'hsl(210 15% 22%)', borderTop: `1px solid ${isDark ? 'hsl(210 10% 22%)' : 'hsl(210 10% 35%)'}` }}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-white font-black text-sm leading-tight">Gharbia Governorate</p>
                    <span className="w-2 h-2 rounded-full bg-primary inline-block shrink-0" />
                  </div>
                  <p className="text-white/50 text-xs mt-0.5">Gharbia, Egypt 🇪🇬</p>
                  <p className="text-white/40 text-[11px] mt-0.5">Delta Region, North Egypt</p>
                </div>
                <span className="text-[10px] font-black tracking-widest uppercase text-primary shrink-0 mt-0.5">
                  LOCATED HERE
                </span>
              </div>
            </div>
          </div>

          <a
            href="https://maps.google.com/?q=Gharbia+Governorate,Egypt"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-border text-sm font-black text-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all duration-200 uppercase tracking-widest"
          >
            <MapPin className="w-4 h-4" /> Open in Google Maps <ArrowRight className="w-4 h-4" />
          </a>

          {/* Contact info */}
          <div className="glass-panel p-6 space-y-4" style={{
              backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
              backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
              backgroundSize: '16px 16px',
            }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Location</p>
                <p className="text-sm text-foreground font-semibold">Gharbia Governorate, Egypt</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Send className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Email</p>
                <p className="text-sm text-foreground font-semibold">hello@alexdev.io</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <form onSubmit={handleSubmit(onSubmit)} className="glass-panel p-6 md:p-8 space-y-5" style={{
              backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
              backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
              backgroundSize: '16px 16px',
            }}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Name</label>
                <input {...register('name')} placeholder="YOUR NAME" className={inputClass} />
                {errors.name && <p className="text-primary text-xs mt-1 font-semibold">{errors.name.message}</p>}
              </div>
              <div>
                <label className={labelClass}>Email</label>
                <input {...register('email')} type="email" placeholder="YOUR@EMAIL.COM" className={inputClass} />
                {errors.email && <p className="text-primary text-xs mt-1 font-semibold">{errors.email.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Phone</label>
                <input {...register('phone')} placeholder="CONTACT-FORM-PHONE" className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Subject</label>
                <input {...register('subject')} placeholder="STRATEGIC REQUEST" className={inputClass} />
                {errors.subject && <p className="text-primary text-xs mt-1 font-semibold">{errors.subject.message}</p>}
              </div>
            </div>

            <div>
              <label className={labelClass}>Message</label>
              <textarea
                {...register('message')}
                rows={6}
                placeholder="INITIATE CODE BRIEFING HERE..."
                className={inputClass + " resize-none"}
              />
              {errors.message && <p className="text-primary text-xs mt-1 font-semibold">{errors.message.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting || isSuccess}
              className="w-full py-4 font-black text-sm tracking-widest uppercase text-primary-foreground bg-primary hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center gap-2 rounded-xl shadow-lg shadow-primary/25"
            >
              {isSubmitting ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> TRANSMITTING...</>
              ) : isSuccess ? (
                <><CheckCircle2 className="w-4 h-4" /> MESSAGE SENT</>
              ) : (
                <><Send className="w-4 h-4" /> INITIATE CONNECTION</>
              )}
            </button>
          </form>
        </motion.div>

      </div>

    </div>

    <SignatureSection
      quote="Connection is the foundation of collaboration. Every great system begins with clear communication and a shared vision for what is possible — reach out and let us build together."
      roleLabel="CONNECT.LEAD"
    />
    </>
  );
}
