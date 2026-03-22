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
          {/* Styled Map Card */}
          <div className="border border-border rounded-xl overflow-hidden h-[300px] relative"
            style={{ backgroundColor: isDark ? 'hsl(210 12% 20%)' : 'hsl(210 14% 74%)' }}>

            {/* City road network SVG */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
              {(() => {
                const fine  = isDark ? 'hsl(210 8% 28%)'  : 'hsl(210 6% 55%)';
                const mid   = isDark ? 'hsl(210 8% 24%)'  : 'hsl(210 6% 50%)';
                const major = isDark ? 'hsl(210 9% 21%)'  : 'hsl(210 6% 45%)';
                const cx = 310; const cy = 145;
                const toRad = (d: number) => (d * Math.PI) / 180;
                const pt = (deg: number, r: number) => ({
                  x: cx + Math.cos(toRad(deg)) * r,
                  y: cy + Math.sin(toRad(deg)) * r,
                });
                const spokes24 = Array.from({ length: 24 }, (_, i) => i * 15);
                const majorSpokes = [0, 45, 90, 135, 180, 225, 270, 315];
                return (
                  <>
                    {/* Ring roads — 8 rings */}
                    {[22, 42, 65, 90, 118, 150, 188, 235].map((r, i) => (
                      <circle key={r} cx={cx} cy={cy} r={r} fill="none"
                        stroke={i < 2 ? fine : i < 4 ? mid : major}
                        strokeWidth={i === 0 ? 2 : i === 1 ? 1.5 : i < 4 ? 1 : 0.7} />
                    ))}

                    {/* 24 radial spokes */}
                    {spokes24.map(deg => {
                      const p = pt(deg, 290);
                      const isMajor = majorSpokes.includes(deg);
                      return <line key={deg} x1={cx} y1={cy} x2={p.x} y2={p.y}
                        stroke={isMajor ? mid : fine}
                        strokeWidth={isMajor ? 1.4 : 0.6} />;
                    })}

                    {/* Inter-ring arc connectors between each pair of rings */}
                    {[7.5, 22.5, 37.5, 52.5, 67.5, 82.5, 97.5, 112.5, 127.5, 142.5, 157.5, 172.5,
                      187.5, 202.5, 217.5, 232.5, 247.5, 262.5, 277.5, 292.5, 307.5, 322.5, 337.5, 352.5].map(deg => {
                      const a = pt(deg, 42); const b = pt(deg, 90);
                      const c = pt(deg, 90); const d = pt(deg, 150);
                      return (
                        <g key={deg}>
                          <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={fine} strokeWidth="0.5" />
                          <line x1={c.x} y1={c.y} x2={d.x} y2={d.y} stroke={fine} strokeWidth="0.4" />
                        </g>
                      );
                    })}

                    {/* Curved organic roads across the map */}
                    <path d={`M 0,${cy-30} C 120,${cy+50} 200,${cy-60} ${cx},${cy-10} S 430,${cy+55} 640,${cy-25}`} fill="none" stroke={mid} strokeWidth="1" />
                    <path d={`M 0,${cy+40} C 100,${cy-20} 220,${cy+80} ${cx},${cy+30} S 440,${cy-30} 640,${cy+50}`} fill="none" stroke={mid} strokeWidth="0.8" />
                    <path d={`M 80,0 C 180,60 240,40 ${cx},${cy} S 400,220 380,300`} fill="none" stroke={fine} strokeWidth="0.7" />
                    <path d={`M 560,0 C 460,60 400,40 ${cx},${cy} S 220,220 260,300`} fill="none" stroke={fine} strokeWidth="0.7" />
                    <path d={`M 0,${cy-80} C 160,${cy-20} 280,${cy+40} 400,${cy-50} S 560,${cy+30} 640,${cy-60}`} fill="none" stroke={fine} strokeWidth="0.5" />
                    <path d={`M 0,${cy+100} C 150,${cy+50} 280,${cy-40} 400,${cy+60} S 550,${cy-20} 640,${cy+80}`} fill="none" stroke={fine} strokeWidth="0.5" />
                    <path d={`M 40,0 C 100,80 160,90 180,${cy} S 200,210 140,300`} fill="none" stroke={fine} strokeWidth="0.5" />
                    <path d={`M 600,0 C 540,80 480,90 460,${cy} S 440,210 500,300`} fill="none" stroke={fine} strokeWidth="0.5" />
                    <path d={`M 200,0 C 240,80 280,70 ${cx-20},${cy} S 350,200 320,300`} fill="none" stroke={fine} strokeWidth="0.6" />
                    <path d={`M 420,0 C 390,80 360,70 ${cx+20},${cy} S 290,200 320,300`} fill="none" stroke={fine} strokeWidth="0.6" />
                    {/* Fine cross streets in outer districts */}
                    {[-120,-80,-50,-20,20,50,80,120].map(offset => (
                      <line key={`h${offset}`} x1="0" y1={cy+offset} x2="640" y2={cy+offset+10}
                        stroke={fine} strokeWidth="0.35" />
                    ))}
                    {[-240,-190,-140,-90,-40,0,40,90,140,190,240].map(offset => (
                      <line key={`v${offset}`} x1={cx+offset} y1="0" x2={cx+offset+5} y2="300"
                        stroke={fine} strokeWidth="0.35" />
                    ))}
                  </>
                );
              })()}
            </svg>

            {/* Strong edge vignette — matches reference darkness at edges */}
            <div className="absolute inset-0 pointer-events-none" style={{
              background: isDark
                ? 'radial-gradient(ellipse 60% 58% at 50% 50%, transparent 20%, hsl(210 12% 20% / 0.55) 55%, hsl(210 12% 20% / 0.92) 100%)'
                : 'radial-gradient(ellipse 60% 58% at 50% 50%, transparent 20%, hsl(210 14% 74% / 0.55) 55%, hsl(210 14% 74% / 0.92) 100%)',
            }} />

            {/* Zoom controls — top right */}
            <div className="absolute top-3 right-3 z-20 flex flex-col gap-0.5">
              {['+', '−'].map(s => (
                <div key={s} className="w-7 h-7 flex items-center justify-center rounded font-black text-base select-none cursor-default"
                  style={{ backgroundColor: isDark ? 'hsl(210 12% 14%)' : 'hsl(210 14% 82%)', color: isDark ? 'hsl(0 0% 80%)' : 'hsl(0 0% 25%)', border: `1px solid ${isDark ? 'hsl(210 10% 28%)' : 'hsl(210 8% 60%)'}` }}>
                  {s}
                </div>
              ))}
            </div>

            {/* Pulsing location dot */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10" style={{ marginTop: '-2px' }}>
              <span className="relative flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-70" />
                <span className="relative inline-flex rounded-full h-4 w-4 bg-primary shadow-lg shadow-primary/50 border-2 border-white/30" />
              </span>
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
