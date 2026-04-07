import { Link } from 'react-router-dom';
import { navigation } from '../assets/siteData';

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/20">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <p className="font-display text-2xl font-bold uppercase tracking-[0.16em] text-white">SignAI</p>
          <p className="mt-3 text-sm leading-7 text-textSoft">
            A futuristic sign language platform built for recognition, communication, and intelligent
            hardware interaction.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-textSoft">
          {navigation.map((item) => (
            <Link key={item.path} className="transition hover:text-cyan" to={item.path}>
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
