import { motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n';
import { Briefcase, TrendingUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ExperienceSection = () => {
  const { t } = useI18n();

  return (
    <section id="experience" className="py-24 circuit-bg">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.h2
          className="text-3xl md:text-4xl font-heading font-bold text-gradient mb-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {t.experience.heading}
        </motion.h2>
        <motion.div
          className="relative p-8 rounded-xl bg-card/50 backdrop-blur-sm glow-border"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-start gap-4 mb-6">
            <div className="p-3 rounded-lg bg-primary/10 shrink-0">
              <Briefcase className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-heading font-bold text-foreground">{t.experience.role}</h3>
              <p className="text-primary">{t.experience.company}</p>
              <p className="text-sm text-muted-foreground">{t.experience.period}</p>
            </div>
          </div>
          <div className="space-y-4 ml-16">
            {t.experience.achievements.map((a, i) => (
              <motion.div
                key={i}
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.15 }}
              >
                <TrendingUp className="w-4 h-4 text-accent shrink-0 mt-1" />
                <p className="text-foreground/80">{a}</p>
              </motion.div>
            ))}
          </div>
          <div className="ml-16 mt-6">
            <Link to="/experience" className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors">
              View full experience <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
