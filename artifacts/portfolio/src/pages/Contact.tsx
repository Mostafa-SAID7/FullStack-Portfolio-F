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
            style={{ backgroundColor: isDark ? 'hsl(0 0% 4%)' : 'hsl(0 0% 88%)' }}>

            {/* SVG street grid */}
            <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" style={{ opacity: isDark ? 0.18 : 0.22 }}>
              {/* Major roads */}
              <line x1="0" y1="150" x2="640" y2="150" stroke="hsl(var(--primary))" strokeWidth="2.5" />
              <line x1="320" y1="0" x2="320" y2="300" stroke="hsl(var(--primary))" strokeWidth="2.5" />
              <line x1="0" y1="75" x2="640" y2="75" stroke="hsl(var(--primary))" strokeWidth="1" />
              <line x1="0" y1="225" x2="640" y2="225" stroke="hsl(var(--primary))" strokeWidth="1" />
              <line x1="160" y1="0" x2="160" y2="300" stroke="hsl(var(--primary))" strokeWidth="1" />
              <line x1="480" y1="0" x2="480" y2="300" stroke="hsl(var(--primary))" strokeWidth="1" />
              {/* Minor roads */}
              <line x1="0" y1="37" x2="640" y2="37" stroke="hsl(var(--primary))" strokeWidth="0.5" />
              <line x1="0" y1="112" x2="640" y2="112" stroke="hsl(var(--primary))" strokeWidth="0.5" />
              <line x1="0" y1="187" x2="640" y2="187" stroke="hsl(var(--primary))" strokeWidth="0.5" />
              <line x1="0" y1="262" x2="640" y2="262" stroke="hsl(var(--primary))" strokeWidth="0.5" />
              <line x1="80" y1="0" x2="80" y2="300" stroke="hsl(var(--primary))" strokeWidth="0.5" />
              <line x1="240" y1="0" x2="240" y2="300" stroke="hsl(var(--primary))" strokeWidth="0.5" />
              <line x1="400" y1="0" x2="400" y2="300" stroke="hsl(var(--primary))" strokeWidth="0.5" />
              <line x1="560" y1="0" x2="560" y2="300" stroke="hsl(var(--primary))" strokeWidth="0.5" />
              {/* Diagonal roads */}
              <line x1="0" y1="0" x2="640" y2="300" stroke="hsl(var(--primary))" strokeWidth="0.8" />
              <line x1="640" y1="0" x2="0" y2="300" stroke="hsl(var(--primary))" strokeWidth="0.8" />
              <line x1="80" y1="0" x2="480" y2="300" stroke="hsl(var(--primary))" strokeWidth="0.5" />
              <line x1="160" y1="0" x2="640" y2="212" stroke="hsl(var(--primary))" strokeWidth="0.5" />
            </svg>

            {/* Radial vignette / glow */}
            <div className="absolute inset-0" style={{
              background: isDark
                ? 'radial-gradient(ellipse 55% 55% at 50% 50%, transparent 30%, hsl(0 0% 4% / 0.85) 100%)'
                : 'radial-gradient(ellipse 55% 55% at 50% 50%, transparent 30%, hsl(0 0% 88% / 0.85) 100%)',
            }} />

            {/* Pulsing location dot */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <span className="relative flex h-5 w-5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex rounded-full h-5 w-5 bg-primary shadow-lg shadow-primary/60 border-2 border-white/20" />
              </span>
            </div>

            {/* Bottom info overlay */}
            <div className="absolute bottom-0 inset-x-0 z-20 px-4 py-3 flex items-center justify-between"
              style={{ backgroundColor: isDark ? 'hsl(0 0% 6% / 0.95)' : 'hsl(0 0% 92% / 0.95)', borderTop: '1px solid hsl(var(--border))' }}>
              <div>
                <p className="text-foreground font-black text-sm leading-tight">Gharbia Governorate</p>
                <p className="text-muted-foreground text-xs mt-0.5">Egypt 🇪🇬</p>
              </div>
              <span className="text-[10px] font-black tracking-widest uppercase text-primary border border-primary/40 px-2.5 py-1 rounded-lg bg-primary/10">
                Located Here
              </span>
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
