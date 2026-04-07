import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { navigation } from '../assets/siteData';
import Button from './Button';

function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `${isActive ? 'text-cyan' : 'text-textSoft hover:text-white'} font-display text-sm uppercase tracking-[0.18em] transition`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#070b14]/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link className="font-display text-2xl font-bold uppercase tracking-[0.18em]" to="/">
          SignAI
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <NavLink key={item.path} className={linkClass} to={item.path}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href="#team">Meet the Team</Button>
        </div>

        <button
          className="rounded-full border border-white/10 p-3 text-white lg:hidden"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#0b1020]/95 lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-6">
              {navigation.map((item) => (
                <NavLink
                  key={item.path}
                  className={linkClass}
                  onClick={() => setOpen(false)}
                  to={item.path}
                >
                  {item.label}
                </NavLink>
              ))}
              <Button className="w-full" href="#team" onClick={() => setOpen(false)}>
                Meet the Team
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
