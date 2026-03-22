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
                const road = isDark ? 'hsl(210 10% 32%)' : 'hsl(210 8% 58%)';
                const major = isDark ? 'hsl(210 10% 28%)' : 'hsl(210 8% 52%)';
                const cx = 320; const cy = 148;
                return (
                  <>
                    {/* Ring roads */}
                    <circle cx={cx} cy={cy} r="38"  fill="none" stroke={road}  strokeWidth="2.5" />
                    <circle cx={cx} cy={cy} r="75"  fill="none" stroke={road}  strokeWidth="1.5" />
                    <circle cx={cx} cy={cy} r="118" fill="none" stroke={major} strokeWidth="1"   />
                    <circle cx={cx} cy={cy} r="165" fill="none" stroke={major} strokeWidth="0.8" />
                    <circle cx={cx} cy={cy} r="220" fill="none" stroke={major} strokeWidth="0.6" />

                    {/* Radial arterials — 12 spokes */}
                    {[0,30,60,90,120,150,180,210,240,270,300,330].map(deg => {
                      const r = (deg * Math.PI) / 180;
                      const x2 = cx + Math.cos(r) * 320;
                      const y2 = cy + Math.sin(r) * 320;
                      const sw = [0,60,120,180,240,300].includes(deg) ? 2 : 1;
                      return <line key={deg} x1={cx} y1={cy} x2={x2} y2={y2} stroke={road} strokeWidth={sw} />;
                    })}

                    {/* Cross-ring connectors */}
                    {[15,75,135,195,255,315].map(deg => {
                      const r = (deg * Math.PI) / 180;
                      const x1 = cx + Math.cos(r) * 38;  const y1 = cy + Math.sin(r) * 38;
                      const x2 = cx + Math.cos(r) * 118; const y2 = cy + Math.sin(r) * 118;
                      return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke={road} strokeWidth="0.8" strokeDasharray="4 3" />;
                    })}

                    {/* Curved secondary roads */}
                    <path d={`M ${cx-220} ${cy-40} Q ${cx-80} ${cy+60} ${cx+220} ${cy-20}`} fill="none" stroke={road} strokeWidth="0.8" />
                    <path d={`M ${cx-200} ${cy+80} Q ${cx} ${cy-30} ${cx+200} ${cy+60}`}  fill="none" stroke={road} strokeWidth="0.8" />
                    <path d={`M ${cx-160} ${cy-90} Q ${cx+40} ${cy+20} ${cx+180} ${cy-80}`} fill="none" stroke={road} strokeWidth="0.6" />
                    <path d={`M ${cx-180} ${cy+30} Q ${cx-40} ${cy+110} ${cx+160} ${cy+50}`} fill="none" stroke={road} strokeWidth="0.6" />
                  </>
                );
              })()}
            </svg>

            {/* Edge vignette to fade roads near borders */}
            <div className="absolute inset-0 pointer-events-none" style={{
              background: isDark
                ? 'radial-gradient(ellipse 75% 75% at 50% 50%, transparent 40%, hsl(210 12% 20% / 0.7) 100%)'
                : 'radial-gradient(ellipse 75% 75% at 50% 50%, transparent 40%, hsl(210 14% 74% / 0.7) 100%)',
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
