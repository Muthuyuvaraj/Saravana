import { motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n';
import { GraduationCap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const EducationSection = () => {
  const { t } = useI18n();

  return (
    <section id="education" className="py-24 circuit-bg">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.h2
          className="text-3xl md:text-4xl font-heading font-bold text-gradient mb-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {t.education.heading}
        </motion.h2>
        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />
          <div className="space-y-8">
            {t.education.items.map((item, i) => (
              <motion.div
                key={i}
                className="relative pl-16"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
              >
                <div className="absolute left-3 top-2 w-7 h-7 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center">
                  <GraduationCap className="w-3.5 h-3.5 text-primary" />
                </div>
                <div className="p-6 rounded-xl bg-card/50 backdrop-blur-sm glow-border">
                  <h3 className="font-heading text-base font-bold text-foreground">{item.degree}</h3>
                  <p className="text-sm text-primary">{item.institution}</p>
                  <p className="text-xs text-muted-foreground mt-1">{item.period} {item.gpa && `• ${item.gpa}`}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-heading font-bold text-gradient mb-6 text-center">{t.certifications.heading}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {t.certifications.items.map((cert, i) => (
              <motion.div
                key={i}
                className="p-4 rounded-lg bg-card/30 border border-border hover:border-primary/30 transition-colors flex items-center gap-3"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                <span className="text-sm text-foreground/80">{cert}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Languages */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-heading font-bold text-gradient mb-6 text-center">{t.languages.heading}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {t.languages.items.map((item, i) => (
              <div key={i} className="p-4 rounded-xl bg-card/50 glow-border text-center">
                <p className="font-heading text-sm font-bold text-foreground">{item.lang}</p>
                <p className="text-xs text-primary mb-3">{item.level}</p>
                <div className="w-full h-1.5 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-primary"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="text-center mt-8">
          <Link to="/education" className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors">
            View full education details <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
