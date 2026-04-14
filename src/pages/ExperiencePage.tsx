import { motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n';
import { Briefcase, TrendingUp, ArrowLeft, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';

const ExperiencePage = () => {
  const { t } = useI18n();

  const responsibilities = [
    'Designed and implemented CI/CD pipelines using Jenkins and GitLab CI for automated build, test, and deployment workflows.',
    'Managed containerized applications with Docker and Kubernetes, ensuring scalability and reliability.',
    'Collaborated with cross-functional teams to optimize development workflows and reduce deployment friction.',
    'Implemented monitoring and alerting systems for production environments.',
    'Automated infrastructure provisioning and configuration management.',
    'Conducted code reviews and maintained documentation for DevOps processes.',
  ];

  return (
    <Layout>
      <section className="py-24 circuit-bg min-h-screen">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>

          <motion.h1
            className="text-3xl md:text-5xl font-heading font-bold text-gradient mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {t.experience.heading}
          </motion.h1>

          <motion.div
            className="p-8 rounded-xl bg-card/50 backdrop-blur-sm glow-border mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 rounded-lg bg-primary/10 shrink-0">
                <Briefcase className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-heading font-bold text-foreground">{t.experience.role}</h2>
                <p className="text-primary text-lg">{t.experience.company}</p>
                <p className="text-sm text-muted-foreground">{t.experience.period}</p>
              </div>
            </div>

            <h3 className="text-lg font-heading font-bold text-gradient mb-4">Key Achievements</h3>
            <div className="space-y-4 mb-8">
              {t.experience.achievements.map((a, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-lg bg-muted/50 border border-border"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.15 }}
                >
                  <TrendingUp className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <p className="text-foreground/80">{a}</p>
                </motion.div>
              ))}
            </div>

            <h3 className="text-lg font-heading font-bold text-gradient mb-4">Responsibilities</h3>
            <div className="space-y-3">
              {responsibilities.map((r, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-1" />
                  <p className="text-sm text-foreground/70">{r}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default ExperiencePage;
