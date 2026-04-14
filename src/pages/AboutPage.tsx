import { motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n';
import { Cpu, ArrowLeft, Zap, Target, Lightbulb, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import CircuitBackground from '@/components/CircuitBackground';

const AboutPage = () => {
  const { t } = useI18n();

  const highlights = [
    { icon: Cpu, title: 'VLSI Design', desc: 'Deep expertise in VLSI design methodologies, from RTL to GDSII, including synthesis, place-and-route, and timing closure.' },
    { icon: Zap, title: 'CMOS Technology', desc: 'Thorough understanding of CMOS fabrication processes, device physics, and scaling challenges in modern semiconductor nodes.' },
    { icon: Target, title: 'ASIC Design', desc: 'Experience in full ASIC design flow including specification, architecture, RTL coding, verification, and physical design.' },
    { icon: Lightbulb, title: 'FPGA Development', desc: 'Hands-on experience with Xilinx and Intel FPGAs, HDL programming, IP core integration, and hardware debugging.' },
    { icon: Award, title: 'RTL Design', desc: 'Proficient in writing synthesizable RTL code in Verilog and VHDL, with focus on timing optimization and area efficiency.' },
  ];

  return (
    <Layout>
      <section className="relative py-24 circuit-bg min-h-screen">
        <CircuitBackground />
        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-8">
              <Cpu className="w-6 h-6 text-primary" />
              <h1 className="text-3xl md:text-5xl font-heading font-bold text-gradient">{t.about.heading}</h1>
            </div>

            <div className="p-8 rounded-xl bg-card/50 backdrop-blur-sm glow-border mb-12">
              <p className="text-foreground/80 leading-relaxed text-lg">{t.about.text}</p>
            </div>

            <h2 className="text-2xl font-heading font-bold text-gradient mb-8">Core Competencies</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {highlights.map(({ icon: Icon, title, desc }, i) => (
                <motion.div
                  key={title}
                  className="p-6 rounded-xl bg-card/50 backdrop-blur-sm glow-border hover:scale-[1.02] transition-transform"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-heading text-base font-bold text-foreground">{title}</h3>
                  </div>
                  <p className="text-sm text-foreground/70 leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="mt-12 p-8 rounded-xl bg-card/50 backdrop-blur-sm glow-border-blue"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <h2 className="text-2xl font-heading font-bold text-gradient mb-4">Career Vision</h2>
              <p className="text-foreground/80 leading-relaxed">
                My long-term vision is to contribute to industrial IC solutions that shape the future of electronics. 
                I aim to bridge the gap between academic research and industry applications, focusing on energy-efficient 
                chip design, advanced semiconductor processes, and innovative embedded system architectures. I am committed 
                to driving innovation in the European semiconductor industry and contributing to the next generation of 
                integrated circuits.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPage;
