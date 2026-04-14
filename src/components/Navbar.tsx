import { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Globe } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const links = [
    { key: 'about', path: '/about' },
    { key: 'skills', path: '/skills' },
    { key: 'experience', path: '/experience' },
    { key: 'projects', path: '/projects' },
    { key: 'education', path: '/education' },
    { key: 'blog', path: '/blog' },
    { key: 'contact', path: '/contact' },
  ] as const;

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="font-heading text-lg text-gradient font-bold">SJ</Link>
        <div className="hidden md:flex items-center gap-6">
          {links.map(({ key, path }) => (
            isHome ? (
              <a key={key} href={`#${key}`} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {t.nav[key]}
              </a>
            ) : (
              <Link key={key} to={path} className={`text-sm transition-colors ${location.pathname === path ? 'text-foreground font-medium' : 'text-muted-foreground hover:text-foreground'}`}>
                {t.nav[key]}
              </Link>
            )
          ))}
          <button
            onClick={() => setLang(lang === 'en' ? 'de' : 'en')}
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors ml-2 px-2 py-1 rounded border border-border"
          >
            <Globe className="w-4 h-4" />
            {lang.toUpperCase()}
          </button>
        </div>
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <motion.div
          className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border p-4 flex flex-col gap-3"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {links.map(({ key, path }) => (
            isHome ? (
              <a key={key} href={`#${key}`} onClick={() => setOpen(false)} className="text-sm text-muted-foreground hover:text-foreground">
                {t.nav[key]}
              </a>
            ) : (
              <Link key={key} to={path} onClick={() => setOpen(false)} className="text-sm text-muted-foreground hover:text-foreground">
                {t.nav[key]}
              </Link>
            )
          ))}
          <button onClick={() => { setLang(lang === 'en' ? 'de' : 'en'); setOpen(false); }} className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1">
            <Globe className="w-4 h-4" /> {lang === 'en' ? 'DE' : 'EN'}
          </button>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
