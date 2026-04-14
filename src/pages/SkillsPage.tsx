import { motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n';
import { Code, Cpu, CircuitBoard, Container, Wrench, Monitor, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';

const skillDataDetailed = {
  programming: {
    icon: Code,
    items: [
      { name: 'C', level: 90, desc: 'Systems programming, embedded firmware' },
      { name: 'C++', level: 85, desc: 'OOP, data structures, algorithms' },
      { name: 'Java', level: 80, desc: 'Enterprise applications, NPTEL certified' },
      { name: 'Python', level: 85, desc: 'Scripting, ML, automation, Flask' },
      { name: 'SQL', level: 75, desc: 'Database queries, optimization' },
      { name: 'HTML/CSS', level: 70, desc: 'Web fundamentals, responsive design' },
    ],
  },
  vlsi: {
    icon: Cpu,
    items: [
      { name: 'Verilog', level: 90, desc: 'RTL design, testbench development, synthesis' },
      { name: 'VHDL', level: 80, desc: 'Behavioral & structural modeling' },
      { name: 'FPGA', level: 85, desc: 'Xilinx/Intel FPGA development, IP integration' },
      { name: 'RTL Design', level: 85, desc: 'Synthesizable code, timing optimization' },
      { name: 'Digital IC', level: 80, desc: 'Logic design, state machines, pipelining' },
    ],
  },
  semiconductor: {
    icon: CircuitBoard,
    items: [
      { name: 'ASIC Design', level: 80, desc: 'Full design flow from spec to GDSII' },
      { name: 'Timing Analysis', level: 85, desc: 'STA, setup/hold analysis, clock domain crossing' },
      { name: 'Verification', level: 80, desc: 'Functional verification, UVM, testbench automation' },
    ],
  },
  devops: {
    icon: Container,
    items: [
      { name: 'Docker', level: 85, desc: 'Containerization, multi-stage builds' },
      { name: 'Kubernetes', level: 75, desc: 'Orchestration, deployments, services' },
      { name: 'Jenkins', level: 80, desc: 'Pipeline automation, CI/CD workflows' },
      { name: 'CI/CD', level: 85, desc: 'Automated build, test, deploy pipelines' },
    ],
  },
  tools: {
    icon: Wrench,
    items: [
      { name: 'MATLAB', level: 80, desc: 'Signal processing, simulations' },
      { name: 'Simulink', level: 75, desc: 'System modeling, block diagrams' },
      { name: 'Vivado', level: 85, desc: 'FPGA synthesis, implementation, debugging' },
      { name: 'ModelSim', level: 80, desc: 'HDL simulation, waveform analysis' },
      { name: 'Cadence', level: 70, desc: 'IC layout, schematic capture' },
      { name: 'Git', level: 85, desc: 'Version control, branching strategies' },
    ],
  },
  os: {
    icon: Monitor,
    items: [
      { name: 'Linux', level: 90, desc: 'Shell scripting, system administration, embedded Linux' },
      { name: 'Windows', level: 80, desc: 'Development environment, tools integration' },
    ],
  },
};

const SkillsPage = () => {
  const { t } = useI18n();
  const categories = Object.entries(skillDataDetailed) as [keyof typeof skillDataDetailed, typeof skillDataDetailed[keyof typeof skillDataDetailed]][];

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
            {t.skills.heading}
          </motion.h1>

          <div className="space-y-12">
            {categories.map(([key, { icon: Icon, items }], catIdx) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: catIdx * 0.1 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h2 className="font-heading text-xl font-bold text-foreground">
                    {t.skills[key as keyof typeof t.skills]}
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {items.map((item, i) => (
                    <motion.div
                      key={item.name}
                      className="p-5 rounded-xl bg-card/50 backdrop-blur-sm glow-border hover:scale-[1.02] transition-transform"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: catIdx * 0.1 + i * 0.05 }}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="font-heading text-sm font-bold text-foreground">{item.name}</h3>
                        <span className="text-xs text-primary">{item.level}%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-muted overflow-hidden mb-3">
                        <motion.div
                          className="h-full rounded-full bg-gradient-primary"
                          initial={{ width: 0 }}
                          animate={{ width: `${item.level}%` }}
                          transition={{ duration: 1, delay: 0.3 }}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default SkillsPage;
