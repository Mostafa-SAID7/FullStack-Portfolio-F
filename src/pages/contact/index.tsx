import { motion } from 'framer-motion';
import SignatureSection from '@/components/layout/SignatureSection';
import { useTranslation } from '@/hooks/use-translation';
import PageHeader from '@/components/layout/PageHeader';
import { ContactMap } from './components/ContactMap';
import { ContactForm } from './components/ContactForm';
import { useSEO } from '@/hooks/use-seo';

export default function Contact() {
  const { t } = useTranslation();

  useSEO({
    title: 'Contact',
    description: 'Get in touch with Mostafa Samir Said. Available for freelance projects, full-time roles, and collaborations.',
    canonical: '/contact',
  });

  return (
    <>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <PageHeader
        title={t('contact.title')}
        highlight={t('contact.title')}
        subtitle={t('contact.subtitle')}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
          <ContactMap />
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
          <ContactForm />
        </motion.div>
      </div>
    </div>

    <SignatureSection
      quote={t('signature.contact')}
      roleLabel={t('signature.roleLabel.connect')}
    />
    </>
  );
}
