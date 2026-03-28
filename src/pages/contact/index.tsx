import { motion } from 'framer-motion';
import SignatureSection from '@/components/layout/SignatureSection';
import { useTranslation } from '@/hooks/use-translation';
import PageHeader from '@/components/layout/PageHeader';
import { FeaturesGrid } from './components/FeaturesGrid';
import { ContactForm } from './components/ContactForm';
import { useSEO } from '@/hooks/use-seo';
import { FULL_NAME } from '@/data/personal';

export default function Contact() {
  const { t } = useTranslation();

  useSEO({
    title: 'Contact',
    description: `Get in touch with ${FULL_NAME}. Available for freelance projects, full-time roles, and collaborations.`,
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

      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <FeaturesGrid formComponent={<ContactForm />} />
      </motion.div>
    </div>

    <SignatureSection
      quote={t('signature.contact')}
      roleLabel={t('signature.roleLabel.connect')}
    />
    </>
  );
}
