import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useI18n } from '@/lib/i18n';
import { Rocket, X, ArrowLeft, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';

const ProjectsPage = () => {
  const { t } = useI18n();
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <Layout>
      <section className="py-24 circuit-bg min-h-screen">
        <div className="container mx-auto px-4 max-w-6xl">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>

          <motion.h1
            className="text-3xl md:text-5xl font-heading font-bold text-gradient mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {t.projects.heading}
          </motion.h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.projects.items.map((project, i) => (
              <motion.div
                key={i}
                className="p-6 rounded-xl bg-card/50 backdrop-blur-sm glow-border cursor-pointer group hover:scale-[1.02] transition-transform duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                onClick={() => setSelected(i)}
              >
                <div className="p-2 rounded-lg bg-primary/10 w-fit mb-4">
                  <Rocket className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-bold text-foreground mb-3">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{project.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.map((tech) => (
                    <span key={tech} className="px-2 py-0.5 text-xs rounded bg-muted text-muted-foreground">{tech}</span>
                  ))}
                </div>
                <h4 className="font-heading text-xs font-semibold text-foreground mb-2 uppercase tracking-wider">Key Achievements</h4>
                <ul className="space-y-1">
                  {project.achievements.map((a, j) => (
                    <li key={j} className="flex items-start gap-2 text-xs text-foreground/70">
                      <span className="text-primary mt-0.5">▸</span> {a}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 text-xs text-primary flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink className="w-3 h-3" /> View Details
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Modal */}
        <AnimatePresence>
          {selected !== null && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
            >
              <motion.div
                className="bg-card rounded-xl p-8 max-w-lg w-full glow-border relative"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button onClick={() => setSelected(null)} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
                  <X className="w-5 h-5" />
                </button>
                <h3 className="font-heading text-xl font-bold text-gradient mb-3">{t.projects.items[selected].title}</h3>
                <p className="text-foreground/80 mb-4">{t.projects.items[selected].desc}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {t.projects.items[selected].tech.map((tech) => (
                    <span key={tech} className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20">{tech}</span>
                  ))}
                </div>
                <h4 className="font-heading text-sm font-semibold text-foreground mb-2 uppercase tracking-wider">Key Achievements</h4>
                <ul className="space-y-2">
                  {t.projects.items[selected].achievements.map((a, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                      <span className="text-primary mt-0.5">▸</span> {a}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </Layout>
  );
};

export default ProjectsPage;
