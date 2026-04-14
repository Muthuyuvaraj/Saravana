import { motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n';
import { Code, Cpu, CircuitBoard, Container, Wrench, Monitor, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const skillData = {
  programming: { icon: Code, items: ['C', 'C++', 'Java', 'Python', 'SQL', 'HTML', 'CSS'] },
  vlsi: { icon: Cpu, items: ['Verilog', 'VHDL', 'FPGA', 'RTL Design', 'Digital IC'] },
  semiconductor: { icon: CircuitBoard, items: ['ASIC Design', 'Timing Analysis', 'Verification'] },
  devops: { icon: Container, items: ['Docker', 'Kubernetes', 'Jenkins', 'CI/CD'] },
  tools: { icon: Wrench, items: ['MATLAB', 'Simulink', 'Vivado', 'ModelSim', 'Cadence', 'Git'] },
  os: { icon: Monitor, items: ['Linux', 'Windows'] },
};

const SkillsSection = () => {
  const { t } = useI18n();
  const categories = Object.entries(skillData) as [keyof typeof skillData, typeof skillData[keyof typeof skillData]][];

  return (
    <section id="skills" className="py-24">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-3xl md:text-4xl font-heading font-bold text-gradient mb-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {t.skills.heading}
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {categories.map(([key, { icon: Icon, items }], i) => (
            <motion.div
              key={key}
              className="p-6 rounded-xl bg-card/50 backdrop-blur-sm glow-border group hover:scale-[1.02] transition-transform duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading text-sm font-semibold text-foreground uppercase tracking-wider">
                  {t.skills[key as keyof typeof t.skills]}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span key={item} className="px-3 py-1 text-xs rounded-full bg-muted text-muted-foreground border border-border group-hover:border-primary/20 transition-colors">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/skills" className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors">
            View all skills with details <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
