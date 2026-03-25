import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Send, Loader2, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { useTheme } from '@/App';
import { useTranslation } from '@/hooks/use-translation';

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

export function ContactForm() {
  const { isDark } = useTheme();
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    const toastId = toast.loading(t('contact.form.sending'), { description: 'Please wait a moment.' });
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('Form data:', data);
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
    toast.dismiss(toastId);
    toast.success(t('contact.form.sent'), { description: `Thanks ${data.name}, I'll get back to you soon.` });
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="glass-panel p-6 md:p-8 space-y-5" style={{
      backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
      backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
      backgroundSize: '16px 16px',
    }}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>{t('contact.form.name')}</label>
          <input {...register('name')} placeholder={t('contact.form.name').toUpperCase()} className={inputClass} />
          {errors.name && <p className="text-primary text-xs mt-1 font-semibold">{errors.name.message}</p>}
        </div>
        <div>
          <label className={labelClass}>{t('contact.form.email')}</label>
          <input {...register('email')} type="email" placeholder={t('contact.form.email').toUpperCase()} className={inputClass} />
          {errors.email && <p className="text-primary text-xs mt-1 font-semibold">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>{t('contact.info.phone')}</label>
          <input {...register('phone')} placeholder={t('contact.info.phone').toUpperCase()} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>{t('contact.form.subject')}</label>
          <input {...register('subject')} placeholder={t('contact.form.subject').toUpperCase()} className={inputClass} />
          {errors.subject && <p className="text-primary text-xs mt-1 font-semibold">{errors.subject.message}</p>}
        </div>
      </div>

      <div>
        <label className={labelClass}>{t('contact.form.message')}</label>
        <textarea
          {...register('message')}
          rows={6}
          placeholder={t('contact.form.message').toUpperCase() + "..."}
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
          <><Loader2 className="w-4 h-4 animate-spin" /> {t('contact.form.sending').toUpperCase()}...</>
        ) : isSuccess ? (
          <><CheckCircle2 className="w-4 h-4" /> {t('contact.form.sent').toUpperCase()}</>
        ) : (
          <><Send className="w-4 h-4" /> {t('contact.form.send').toUpperCase()}</>
        )}
      </button>
    </form>
  );
}
