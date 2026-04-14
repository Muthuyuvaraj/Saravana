import { motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n';
import { Cpu, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const AboutSection = () => {
  const { t } = useI18n();
  return (
    <section id="about" className="py-24 circuit-bg">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <Cpu className="w-6 h-6 text-primary" />
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-gradient">{t.about.heading}</h2>
          </div>
          <div className="p-8 rounded-xl bg-card/50 backdrop-blur-sm glow-border">
            <p className="text-foreground/80 leading-relaxed text-lg mb-4">{t.about.text}</p>
            <Link to="/about" className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors">
              Read more <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
