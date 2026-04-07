import { motion } from 'framer-motion';

function HeroPanel({ eyebrow, title, description, actions, children }) {
  return (
    <section className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-10 px-6 pb-16 pt-28 lg:grid-cols-[1.15fr_0.85fr]">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
      >
        <p className="hud-label">{eyebrow}</p>
        <h1 className="mt-5 max-w-3xl font-display text-5xl font-bold leading-[0.92] text-white sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-textSoft">{description}</p>
        <div className="mt-8 flex flex-wrap gap-4">{actions}</div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, delay: 0.08 }}
      >
        {children}
      </motion.div>
    </section>
  );
}

export default HeroPanel;
