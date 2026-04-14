import React, { createContext, useContext, useState, ReactNode } from 'react';

type Lang = 'en' | 'de';

const translations = {
  en: {
    nav: { about: 'About', skills: 'Skills', experience: 'Experience', projects: 'Projects', education: 'Education', blog: 'Blog', contact: 'Contact' },
    hero: {
      title: 'Saravanakumar Jayakumar',
      subtitle: 'Micro & Nano Electronics Engineer | VLSI | Semiconductor | Embedded Systems',
      location: 'Cottbus, Germany',
      tagline: 'Designing efficient and scalable integrated circuit solutions',
      viewProjects: 'View Projects',
      downloadCV: 'Download CV',
      contactMe: 'Contact Me',
    },
    about: {
      heading: 'About Me',
      text: 'I am a passionate Micro and Nano Electronics engineer with deep expertise in VLSI design, CMOS technology, ASIC design, FPGA development, and RTL design. My focus lies in creating efficient, scalable integrated circuit solutions that push the boundaries of semiconductor technology. With hands-on experience in digital IC design, timing analysis, and hardware verification, I am committed to driving innovation in the semiconductor industry. My long-term vision is to contribute to industrial IC solutions that shape the future of electronics.',
    },
    skills: {
      heading: 'Technical Skills',
      programming: 'Programming',
      vlsi: 'VLSI & Embedded',
      semiconductor: 'Semiconductor',
      devops: 'DevOps',
      tools: 'Tools',
      os: 'Operating Systems',
    },
    experience: {
      heading: 'Experience',
      role: 'DevOps Engineer',
      company: 'Tata Elxsi, Chennai',
      period: 'Oct 2023 – Jun 2024',
      achievements: [
        '40% faster deployments through CI/CD pipeline optimization',
        '50% improvement in automation across development workflows',
        'Performance optimization of containerized applications',
      ],
    },
    projects: {
      heading: 'Projects',
      viewDetails: 'View Details',
      items: [
        { title: '4-bit ALU Design', desc: 'Designed and implemented a 4-bit Arithmetic Logic Unit supporting multiple operations including addition, subtraction, AND, OR, and XOR. Verified through comprehensive testbenches.', tech: ['Verilog', 'FPGA', 'ModelSim', 'Vivado'], achievements: ['Synthesized on Xilinx FPGA', 'Full functional verification', 'Optimized for timing and area'] },
        { title: 'AI First Aid Chatbot', desc: 'Developed an intelligent chatbot providing first aid guidance using natural language processing. Integrated medical knowledge base for accurate responses.', tech: ['Python', 'NLP', 'Flask', 'Machine Learning'], achievements: ['95% accuracy in symptom recognition', 'Multi-language support', 'Real-time response generation'] },
        { title: 'Voice-Controlled Home Automation', desc: 'Built an IoT-based home automation system with voice control capabilities. Integrated with cloud services for remote access and monitoring.', tech: ['IoT', 'NodeMCU', 'MQTT', 'Arduino'], achievements: ['Voice command recognition', 'Remote access via mobile app', 'Energy monitoring dashboard'] },
      ],
    },
    education: {
      heading: 'Education',
      items: [
        { degree: 'M.Sc. Micro and Nano Electronics', institution: 'BTU Cottbus-Senftenberg, Germany', period: 'Ongoing', gpa: '' },
        { degree: 'B.E. Electronics & Communication Engineering', institution: 'India', period: 'Completed', gpa: 'CGPA: 8.42' },
      ],
    },
    certifications: {
      heading: 'Certifications & Achievements',
      items: ['NPTEL Java Programming (Elite)', 'Verilog FPGA Design', 'VLSI Fundamentals', 'Embedded Systems Certification'],
    },
    languages: {
      heading: 'Languages',
      items: [
        { lang: 'English', level: 'B2', pct: 75 },
        { lang: 'German', level: 'B1', pct: 60 },
        { lang: 'Tamil', level: 'Native', pct: 100 },
      ],
    },
    blog: {
      heading: 'Blog',
      readMore: 'Read More',
      categories: ['VLSI Design', 'Semiconductor Basics', 'Embedded Systems', 'Career Journey'],
      posts: [
        { title: 'Introduction to VLSI Design Flow', category: 'VLSI Design', date: '2024-12-15', excerpt: 'A comprehensive guide to the VLSI design flow from specification to fabrication, covering key stages and methodologies.' },
        { title: 'Understanding CMOS Technology', category: 'Semiconductor Basics', date: '2024-11-20', excerpt: 'Dive deep into CMOS technology fundamentals, exploring how complementary MOS transistors form the backbone of modern ICs.' },
        { title: 'Getting Started with FPGA Development', category: 'Embedded Systems', date: '2024-10-10', excerpt: 'A beginner-friendly guide to FPGA development, covering tools, HDL languages, and your first synthesizable design.' },
        { title: 'My Journey into Semiconductor Engineering', category: 'Career Journey', date: '2024-09-05', excerpt: 'Sharing my path from electronics engineering to specializing in micro and nano electronics in Germany.' },
      ],
    },
    contact: {
      heading: 'Get In Touch',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      send: 'Send Message',
      info: 'Feel free to reach out for collaboration, opportunities, or just a conversation about semiconductor technology.',
    },
  },
  de: {
    nav: { about: 'Über mich', skills: 'Fähigkeiten', experience: 'Erfahrung', projects: 'Projekte', education: 'Ausbildung', blog: 'Blog', contact: 'Kontakt' },
    hero: {
      title: 'Saravanakumar Jayakumar',
      subtitle: 'Mikro- & Nanoelektronik-Ingenieur | VLSI | Halbleiter | Eingebettete Systeme',
      location: 'Cottbus, Deutschland',
      tagline: 'Entwurf effizienter und skalierbarer integrierter Schaltungslösungen',
      viewProjects: 'Projekte ansehen',
      downloadCV: 'Lebenslauf herunterladen',
      contactMe: 'Kontakt',
    },
    about: {
      heading: 'Über mich',
      text: 'Ich bin ein leidenschaftlicher Mikro- und Nanoelektronik-Ingenieur mit fundierter Expertise in VLSI-Design, CMOS-Technologie, ASIC-Design, FPGA-Entwicklung und RTL-Design. Mein Fokus liegt auf der Erstellung effizienter, skalierbarer integrierter Schaltungslösungen. Mit praktischer Erfahrung im digitalen IC-Design, Timing-Analyse und Hardware-Verifikation bin ich bestrebt, Innovation in der Halbleiterindustrie voranzutreiben.',
    },
    skills: {
      heading: 'Technische Fähigkeiten',
      programming: 'Programmierung',
      vlsi: 'VLSI & Eingebettet',
      semiconductor: 'Halbleiter',
      devops: 'DevOps',
      tools: 'Werkzeuge',
      os: 'Betriebssysteme',
    },
    experience: {
      heading: 'Erfahrung',
      role: 'DevOps-Ingenieur',
      company: 'Tata Elxsi, Chennai',
      period: 'Okt 2023 – Jun 2024',
      achievements: [
        '40% schnellere Bereitstellungen durch CI/CD-Pipeline-Optimierung',
        '50% Verbesserung der Automatisierung',
        'Leistungsoptimierung containerisierter Anwendungen',
      ],
    },
    projects: {
      heading: 'Projekte',
      viewDetails: 'Details ansehen',
      items: [
        { title: '4-bit ALU Design', desc: 'Entwurf und Implementierung einer 4-bit ALU mit mehreren Operationen. Verifiziert durch umfassende Testbenches.', tech: ['Verilog', 'FPGA', 'ModelSim', 'Vivado'], achievements: ['Synthese auf Xilinx FPGA', 'Vollständige Verifikation', 'Timing- und Flächenoptimierung'] },
        { title: 'KI Erste-Hilfe-Chatbot', desc: 'Entwicklung eines intelligenten Chatbots für Erste-Hilfe-Anleitung mittels NLP.', tech: ['Python', 'NLP', 'Flask', 'ML'], achievements: ['95% Genauigkeit', 'Mehrsprachig', 'Echtzeit-Antworten'] },
        { title: 'Sprachgesteuerte Hausautomation', desc: 'IoT-basiertes Hausautomationssystem mit Sprachsteuerung.', tech: ['IoT', 'NodeMCU', 'MQTT', 'Arduino'], achievements: ['Sprachbefehlserkennung', 'Fernzugriff', 'Energieüberwachung'] },
      ],
    },
    education: {
      heading: 'Ausbildung',
      items: [
        { degree: 'M.Sc. Mikro- und Nanoelektronik', institution: 'BTU Cottbus-Senftenberg, Deutschland', period: 'Laufend', gpa: '' },
        { degree: 'B.E. Elektronik & Kommunikationstechnik', institution: 'Indien', period: 'Abgeschlossen', gpa: 'CGPA: 8.42' },
      ],
    },
    certifications: {
      heading: 'Zertifizierungen',
      items: ['NPTEL Java (Elite)', 'Verilog FPGA Design', 'VLSI Grundlagen', 'Eingebettete Systeme'],
    },
    languages: {
      heading: 'Sprachen',
      items: [
        { lang: 'Englisch', level: 'B2', pct: 75 },
        { lang: 'Deutsch', level: 'B1', pct: 60 },
        { lang: 'Tamil', level: 'Muttersprache', pct: 100 },
      ],
    },
    blog: {
      heading: 'Blog',
      readMore: 'Weiterlesen',
      categories: ['VLSI Design', 'Halbleiter Grundlagen', 'Eingebettete Systeme', 'Karriereweg'],
      posts: [
        { title: 'Einführung in den VLSI-Designablauf', category: 'VLSI Design', date: '2024-12-15', excerpt: 'Ein umfassender Leitfaden zum VLSI-Designablauf von der Spezifikation bis zur Fertigung.' },
        { title: 'CMOS-Technologie verstehen', category: 'Halbleiter Grundlagen', date: '2024-11-20', excerpt: 'Tauchen Sie tief in die Grundlagen der CMOS-Technologie ein.' },
        { title: 'Einstieg in die FPGA-Entwicklung', category: 'Eingebettete Systeme', date: '2024-10-10', excerpt: 'Ein anfängerfreundlicher Leitfaden zur FPGA-Entwicklung.' },
        { title: 'Mein Weg in die Halbleitertechnik', category: 'Karriereweg', date: '2024-09-05', excerpt: 'Mein Weg von der Elektrotechnik zur Spezialisierung auf Mikro- und Nanoelektronik.' },
      ],
    },
    contact: {
      heading: 'Kontakt aufnehmen',
      name: 'Name',
      email: 'E-Mail',
      message: 'Nachricht',
      send: 'Nachricht senden',
      info: 'Kontaktieren Sie mich für Zusammenarbeit, Möglichkeiten oder Gespräche über Halbleitertechnologie.',
    },
  },
} as const;

type Translations = typeof translations.en | typeof translations.de;

const I18nContext = createContext<{ t: Translations; lang: Lang; setLang: (l: Lang) => void }>({
  t: translations.en,
  lang: 'en',
  setLang: () => {},
});

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>('en');
  return (
    <I18nContext.Provider value={{ t: translations[lang], lang, setLang }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => useContext(I18nContext);
