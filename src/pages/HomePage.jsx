import { ArrowRight, PlayCircle } from 'lucide-react';
import { heroMetrics, homeFeatureCards } from '../assets/siteData';
import AiTranslatorSection from '../components/AiTranslatorSection';
import Button from '../components/Button';
import GlassCard from '../components/GlassCard';
import HeroPanel from '../components/HeroPanel';
import MetricCard from '../components/MetricCard';
import SectionHeading from '../components/SectionHeading';
import SectionShell from '../components/SectionShell';

function HomePage() {
  return (
    <>
      <HeroPanel
        actions={
          <>
            <Button to="/recognition">
              Explore Engine
              <ArrowRight size={16} />
            </Button>
            <Button to="/hardware" variant="violet">
              Platforms Overview
            </Button>
          </>
        }
        description="A modern homepage for SignAI with sharper hierarchy, polished cards, and a neon cockpit feel inspired by the exported home design."
        eyebrow="SignAI Home"
        title={
          <>
            A realtime bridge between
            <span className="block text-cyan">gesture and understanding</span>
          </>
        }
      >
        <div className="grid gap-5">
          <GlassCard className="relative overflow-hidden p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(114,220,255,0.2),transparent_30%)]" />
            <div className="relative">
              <p className="hud-label">Version 2.0 Kinetic Engine</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {heroMetrics.map((metric, index) => (
                  <MetricCard
                    key={metric.label}
                    label={metric.label}
                    tone={index === 1 ? 'mint' : index === 2 ? 'violet' : 'cyan'}
                    value={metric.value}
                  />
                ))}
              </div>
            </div>
          </GlassCard>
          <GlassCard className="flex items-center justify-between gap-4">
            <div>
              <p className="hud-label">Live Preview</p>
              <p className="mt-3 max-w-xl text-sm leading-7 text-textSoft">
                Cinematic panels, strong glow accents, and readable spacing create a premium launch surface for
                the product story.
              </p>
            </div>
            <button className="flex h-16 w-16 items-center justify-center rounded-full border border-cyan/25 bg-cyan/10 text-cyan transition duration-300 hover:scale-105 hover:shadow-neon">
              <PlayCircle size={28} />
            </button>
          </GlassCard>
        </div>
      </HeroPanel>

      <SectionShell>
        <SectionHeading
          description="The homepage highlights the three main value pillars from the design export while tightening consistency and responsiveness."
          eyebrow="Neural Architecture"
          title="Built to feel instant, intelligent, and accessible"
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {homeFeatureCards.map((item) => {
            const Icon = item.icon;
            return (
              <GlassCard key={item.title} className="group">
                <Icon className="text-cyan transition duration-300 group-hover:scale-110" size={24} />
                <h3 className="mt-6 font-display text-2xl font-semibold">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-textSoft">{item.description}</p>
              </GlassCard>
            );
          })}
        </div>
      </SectionShell>

      <SectionShell>
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <GlassCard className="min-h-[380px] p-0">
            <div className="relative h-full overflow-hidden rounded-[28px]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(179,125,255,0.18),transparent_28%),linear-gradient(160deg,rgba(16,25,43,0.98),rgba(8,12,20,0.92))]" />
              <div className="absolute left-10 top-10 h-20 w-20 rounded-3xl border border-cyan/20 bg-cyan/10" />
              <div className="absolute bottom-10 right-10 h-32 w-32 rounded-full border border-violet/30 bg-violet/10 blur-sm" />
              <div className="absolute inset-x-8 bottom-8 rounded-[24px] border border-white/10 bg-black/20 p-6 backdrop-blur-xl">
                <div className="grid gap-4 md:grid-cols-3">
                  <MetricCard label="Voice Output" tone="violet" value="Instant" />
                  <MetricCard label="Arabic Support" tone="mint" value="Native" />
                  <MetricCard label="Mouse Control" tone="cyan" value="Enabled" />
                </div>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="flex flex-col justify-between">
            <div>
              <p className="hud-label">Omni Platform</p>
              <h3 className="mt-4 font-display text-3xl font-bold">One identity across every user surface</h3>
              <p className="mt-4 text-sm leading-7 text-textSoft">
                The UI system now carries the same futuristic visual DNA from hero blocks to dashboards,
                recognition grids, and hardware pages.
              </p>
            </div>
            <div className="mt-8 grid gap-4">
              {['Web experience', 'Desktop control center', 'Mobile translation module', 'Hardware feedback loop'].map(
                (item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm text-textSoft transition hover:border-cyan/25 hover:text-white"
                  >
                    {item}
                  </div>
                ),
              )}
            </div>
          </GlassCard>
        </div>
      </SectionShell>

      <AiTranslatorSection />
    </>
  );
}

export default HomePage;
