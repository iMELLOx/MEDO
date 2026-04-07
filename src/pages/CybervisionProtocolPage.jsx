import { ArrowRight, Shield, Workflow } from 'lucide-react';
import { heroMetrics, protocolLayers, systemHighlights } from '../assets/siteData';
import AiTranslatorSection from '../components/AiTranslatorSection';
import Button from '../components/Button';
import GlassCard from '../components/GlassCard';
import HeroPanel from '../components/HeroPanel';
import MetricCard from '../components/MetricCard';
import SectionHeading from '../components/SectionHeading';
import SectionShell from '../components/SectionShell';
import TeamSection from '../components/TeamSection';

function CybervisionProtocolPage() {
  return (
    <>
      <HeroPanel
        actions={
          <>
            <Button to="/recognition">
              Launch Detection
              <ArrowRight size={16} />
            </Button>
            <Button to="/dashboard" variant="ghost">
              View Dashboard
            </Button>
          </>
        }
        description="A dark, cinematic protocol layer for SignAI, where hand movement becomes readable language, voice, and device-level action through a realtime AI pipeline."
        eyebrow="Cybervision Protocol"
        title={
          <>
            Breaking silence with
            <span className="block bg-gradient-to-r from-cyan via-white to-violet bg-clip-text text-transparent">
              kinetic intelligence
            </span>
          </>
        }
      >
        <GlassCard className="relative min-h-[520px] overflow-hidden p-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,210,255,0.24),transparent_28%),radial-gradient(circle_at_80%_80%,rgba(179,125,255,0.24),transparent_28%),linear-gradient(180deg,rgba(9,14,24,0.96),rgba(7,11,20,0.96))]" />
          <div className="absolute left-8 top-8 rounded-full border border-mint/30 bg-mint/10 px-4 py-2 text-xs font-display uppercase tracking-[0.22em] text-mint shadow-mint">
            System Ready
          </div>
          <div className="absolute inset-x-10 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-mint/80 to-transparent animate-pulseLine" />
          <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/40 bg-cyan/10 shadow-neon">
            <div className="absolute inset-5 rounded-full border border-white/10" />
            <div className="absolute inset-10 rounded-full border border-violet/40" />
          </div>
          <div className="relative grid min-h-[520px] content-end gap-4 p-8">
            <div className="grid gap-4 md:grid-cols-3">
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
      </HeroPanel>

      <SectionShell>
        <SectionHeading
          description="Inspired by the exported protocol design, this layer explains how the system captures motion, interprets intent, and produces accessible communication."
          eyebrow="Protocol Stack"
          title="A clean translation flow with cinematic depth"
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {protocolLayers.map((item) => {
            const Icon = item.icon;
            return (
              <GlassCard key={item.title} className="group">
                <Icon className="text-cyan transition duration-300 group-hover:text-white" size={28} />
                <h3 className="mt-6 font-display text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-textSoft">{item.description}</p>
              </GlassCard>
            );
          })}
        </div>
      </SectionShell>

      <SectionShell>
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <GlassCard className="flex h-full flex-col justify-between">
            <div>
              <p className="hud-label">Core Shield</p>
              <h3 className="mt-4 font-display text-3xl font-bold">Production-focused visual system</h3>
              <p className="mt-4 text-sm leading-7 text-textSoft">
                The rebuilt experience avoids raw exported code and delivers a structured component system,
                calmer hierarchy, and stronger responsiveness across breakpoints.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-3 rounded-3xl border border-white/10 bg-white/[0.03] p-4">
              <Shield className="text-mint" size={18} />
              <span className="text-sm text-textSoft">Clean React structure for deployment on Vercel.</span>
            </div>
          </GlassCard>

          <div className="grid gap-6 md:grid-cols-3">
            {systemHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <GlassCard key={item.title}>
                  <Icon className="text-violet" size={24} />
                  <h3 className="mt-5 font-display text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-textSoft">{item.description}</p>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </SectionShell>

      <SectionShell>
        <GlassCard className="grid gap-8 overflow-hidden lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="hud-label">Neural Workflow</p>
            <h3 className="mt-4 font-display text-3xl font-bold">Designed for realtime assistive communication</h3>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-textSoft">
              The website mirrors the product story: detect signs, validate confidence, trigger translation,
              and surface the result in a clean, readable interface.
            </p>
          </div>
          <div className="grid gap-4">
            {['Capture', 'Infer', 'Translate', 'Speak'].map((step, index) => (
              <div
                key={step}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan/25 bg-cyan/10 font-display text-cyan">
                    {index + 1}
                  </div>
                  <span className="font-display text-lg">{step}</span>
                </div>
                <Workflow className="text-textSoft" size={18} />
              </div>
            ))}
          </div>
        </GlassCard>
      </SectionShell>

      <AiTranslatorSection />
      <TeamSection />
    </>
  );
}

export default CybervisionProtocolPage;
