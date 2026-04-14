import { motion } from 'framer-motion';
import { MapPin, ArrowDown, FileDown, Mail } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import CircuitBackground from './CircuitBackground';
import circuitHero from '@/assets/circuit-hero.jpg';

const HeroSection = () => {
  const { t } = useI18n();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <img src={circuitHero} alt="" className="absolute inset-0 w-full h-full object-cover opacity-20" width={1920} height={1080} />
      <CircuitBackground />
      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/30 text-sm text-muted-foreground"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <MapPin className="w-3.5 h-3.5 inline mr-1.5 text-primary" />
            {t.hero.location}
          </motion.div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold mb-4 text-gradient leading-tight">
            {t.hero.title}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-3">
            {t.hero.subtitle}
          </p>
          <p className="text-base text-foreground/70 italic mb-8">"{t.hero.tagline}"</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity">
              <ArrowDown className="w-4 h-4" /> {t.hero.viewProjects}
            </a>
            <a href="#" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-primary/30 text-foreground hover:bg-primary/10 transition-colors">
              <FileDown className="w-4 h-4" /> {t.hero.downloadCV}
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-primary/30 transition-colors">
              <Mail className="w-4 h-4" /> {t.hero.contactMe}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
