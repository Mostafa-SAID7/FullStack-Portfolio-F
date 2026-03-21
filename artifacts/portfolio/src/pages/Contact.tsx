import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Send, Loader2, CheckCircle2, MapPin } from 'lucide-react';
import { toast } from 'sonner';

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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-28">

      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-center mb-8"
      >
        <span className="border border-primary/60 text-primary text-xs font-black tracking-[0.2em] px-5 py-2 rounded-xl uppercase">
          ◆ Available For Strategic Build ◆
        </span>
      </motion.div>

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-center mb-8"
      >
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-foreground tracking-tight uppercase leading-none">
          LET'S<br />COLLABORATE.
        </h1>
      </motion.div>

      {/* Quote */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex justify-center mb-14"
      >
        <div className="border border-border max-w-xl px-8 py-5 text-center rounded-xl glass-panel">
          <p className="text-muted-foreground italic text-sm leading-relaxed">
            "Architecting the future through technical excellence and intentional design.
            Reach out to initiate the roadmap."
          </p>
        </div>
      </motion.div>

      {/* Map + Form */}
      <div className="grid md:grid-cols-2 gap-8">

        {/* Left: Map */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <div className="border border-border rounded-xl overflow-hidden">
            <iframe
              title="Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d221626.26428258737!2d30.6810836!3d30.7843718!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14f7c5430ec48ba1%3A0x8cac5ac028ae19a2!2sGharbia%20Governorate!5e0!3m2!1sen!2seg!4v1710000000000!5m2!1sen!2seg"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Contact info */}
          <div className="glass-panel p-6 space-y-4">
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
          <form onSubmit={handleSubmit(onSubmit)} className="glass-panel p-6 md:p-8 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Name</label>
                <div className="border-l-2 border-primary rounded-xl overflow-hidden">
                  <input {...register('name')} placeholder="YOUR NAME" className={inputClass + " rounded-l-none"} />
                </div>
                {errors.name && <p className="text-primary text-xs mt-1 font-semibold">{errors.name.message}</p>}
              </div>
              <div>
                <label className={labelClass}>Email</label>
                <div className="border-l-2 border-primary rounded-xl overflow-hidden">
                  <input {...register('email')} type="email" placeholder="YOUR@EMAIL.COM" className={inputClass + " rounded-l-none"} />
                </div>
                {errors.email && <p className="text-primary text-xs mt-1 font-semibold">{errors.email.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Phone</label>
                <div className="border-l-2 border-primary rounded-xl overflow-hidden">
                  <input {...register('phone')} placeholder="CONTACT-FORM-PHONE" className={inputClass + " rounded-l-none"} />
                </div>
              </div>
              <div>
                <label className={labelClass}>Subject</label>
                <div className="border-l-2 border-primary rounded-xl overflow-hidden">
                  <input {...register('subject')} placeholder="STRATEGIC REQUEST" className={inputClass + " rounded-l-none"} />
                </div>
                {errors.subject && <p className="text-primary text-xs mt-1 font-semibold">{errors.subject.message}</p>}
              </div>
            </div>

            <div>
              <label className={labelClass}>Message</label>
              <div className="border-l-2 border-primary rounded-xl overflow-hidden">
                <textarea
                  {...register('message')}
                  rows={6}
                  placeholder="INITIATE CODE BRIEFING HERE..."
                  className={inputClass + " rounded-l-none resize-none"}
                />
              </div>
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
  );
}
