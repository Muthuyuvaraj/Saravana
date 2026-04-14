import { useState } from 'react';
import { motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n';
import { Mail, Phone, Linkedin, Send, ArrowLeft, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';

const ContactPage = () => {
  const { t } = useI18n();
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', form);
  };

  const whatsappNumber = '919500367252';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hello Saravanakumar! I found your portfolio and would like to connect.')}`;

  return (
    <Layout>
      <section className="py-24 circuit-bg min-h-screen">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>

          <motion.h1
            className="text-3xl md:text-5xl font-heading font-bold text-gradient mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {t.contact.heading}
          </motion.h1>
          <p className="text-muted-foreground mb-12 max-w-xl">{t.contact.info}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Info */}
            <motion.div className="space-y-4" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              {[
                { icon: Mail, text: 'saravana@example.com', href: 'mailto:saravana@example.com' },
                { icon: Phone, text: '+91 95003 67252', href: 'tel:+919500367252' },
                { icon: Linkedin, text: 'LinkedIn Profile', href: 'https://linkedin.com' },
              ].map(({ icon: Icon, text, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="flex items-center gap-4 p-4 rounded-lg bg-card/50 border border-border hover:border-primary/30 transition-colors"
                >
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-foreground/80">{text}</span>
                </a>
              ))}
              {/* WhatsApp */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-lg bg-[#25D366]/10 border border-[#25D366]/30 hover:border-[#25D366]/60 transition-colors"
              >
                <div className="p-2 rounded-lg bg-[#25D366]/20">
                  <MessageCircle className="w-5 h-5 text-[#25D366]" />
                </div>
                <div>
                  <span className="text-foreground/80 block">WhatsApp</span>
                  <span className="text-xs text-muted-foreground">+91 95003 67252</span>
                </div>
              </a>
            </motion.div>

            {/* Form */}
            <motion.form
              onSubmit={handleSubmit}
              className="space-y-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">{t.contact.name}</label>
                <input
                  type="text"
                  required
                  maxLength={100}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">{t.contact.email}</label>
                <input
                  type="email"
                  required
                  maxLength={255}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-1 block">{t.contact.message}</label>
                <textarea
                  required
                  maxLength={1000}
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3 rounded-lg bg-gradient-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" /> {t.contact.send}
              </button>
            </motion.form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;
