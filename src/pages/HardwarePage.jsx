import { ArrowRight, Cpu, Laptop, Smartphone, Watch } from 'lucide-react';
import { hardwareStacks } from '../assets/siteData';
import Button from '../components/Button';
import GlassCard from '../components/GlassCard';
import HeroPanel from '../components/HeroPanel';
import SectionHeading from '../components/SectionHeading';
import SectionShell from '../components/SectionShell';

const ecosystem = [
  { label: 'Mobile Layer', icon: Smartphone, detail: 'Flutter translation interface for on-the-go support.' },
  { label: 'Desktop Layer', icon: Laptop, detail: 'Python workspace for configuration, testing, and analytics.' },
  { label: 'Sensor Layer', icon: Watch, detail: 'Wearable interaction points with feedback-ready hardware.' },
  { label: 'Compute Layer', icon: Cpu, detail: 'Local inference path for low-latency execution.' },
];

function HardwarePage() {
  return (
    <>
      <HeroPanel
        actions={
          <>
            <Button to="/dashboard">
              Open Control Center
              <ArrowRight size={16} />
            </Button>
            <Button to="/recognition" variant="ghost">
              Recognition Grid
            </Button>
          </>
        }
        description="A polished systems page inspired by the exported hardware and platforms design, rebuilt into clean product storytelling."
        eyebrow="Platforms + Hardware"
        title="One intelligence layer, many interaction surfaces"
      >
        <GlassCard className="overflow-hidden p-0">
          <div className="grid gap-0 md:grid-cols-2">
            <div className="relative min-h-[240px] border-b border-white/10 p-8 md:border-b-0 md:border-r">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,210,255,0.18),transparent_28%)]" />
              <div className="relative">
                <p className="hud-label">Mobile Node</p>
                <div className="mt-6 rounded-[32px] border border-white/10 bg-white/[0.04] p-4">
                  <div className="mx-auto flex h-[300px] w-[170px] items-end rounded-[34px] border border-white/10 bg-black/30 p-4">
                    <div className="w-full rounded-[22px] border border-cyan/20 bg-cyan/10 p-4">
                      <div className="h-32 rounded-2xl bg-gradient-to-b from-cyan/20 to-transparent" />
                      <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 px-3 py-2 text-center font-display text-sm uppercase tracking-[0.18em] text-white">
                        Hello World
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative min-h-[240px] p-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(179,125,255,0.16),transparent_30%)]" />
              <div className="relative">
                <p className="hud-label">Desktop Node</p>
                <div className="mt-6 rounded-[26px] border border-white/10 bg-black/20 p-5">
                  <div className="rounded-[22px] border border-white/10 bg-panelStrong/80 p-5">
                    <div className="flex gap-2">
                      <span className="h-3 w-3 rounded-full bg-red-400/50" />
                      <span className="h-3 w-3 rounded-full bg-yellow-300/50" />
                      <span className="h-3 w-3 rounded-full bg-mint/50" />
                    </div>
                    <div className="mt-6 grid h-52 grid-cols-[1.2fr_0.8fr] gap-4">
                      <div className="rounded-2xl border border-white/10 bg-white/[0.03]" />
                      <div className="grid gap-4">
                        <div className="rounded-2xl border border-cyan/20 bg-cyan/10" />
                        <div className="rounded-2xl border border-violet/20 bg-violet/10" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </HeroPanel>

      <SectionShell>
        <SectionHeading
          description="The platform stack is presented as modular product blocks rather than raw generated layouts."
          eyebrow="Ecosystem"
          title="Structured platform coverage for web, app, desktop, and devices"
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-4">
          {ecosystem.map((item) => {
            const Icon = item.icon;
            return (
              <GlassCard key={item.label}>
                <Icon className="text-cyan" size={24} />
                <h3 className="mt-5 font-display text-xl font-semibold">{item.label}</h3>
                <p className="mt-3 text-sm leading-7 text-textSoft">{item.detail}</p>
              </GlassCard>
            );
          })}
        </div>
      </SectionShell>

      <SectionShell>
        <div className="grid gap-6 md:grid-cols-2">
          {hardwareStacks.map((item) => {
            const Icon = item.icon;
            return (
              <GlassCard key={item.title} className="group">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="hud-label">Module</p>
                    <h3 className="mt-4 font-display text-2xl font-semibold">{item.title}</h3>
                  </div>
                  <Icon className="text-violet transition duration-300 group-hover:text-cyan" size={24} />
                </div>
                <p className="mt-5 text-sm leading-7 text-textSoft">{item.description}</p>
              </GlassCard>
            );
          })}
        </div>
      </SectionShell>
    </>
  );
}

export default HardwarePage;
