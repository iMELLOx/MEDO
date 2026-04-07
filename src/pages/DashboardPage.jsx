import { AreaChart, CheckCircle2, Power, SlidersHorizontal } from 'lucide-react';
import { controlModes, dashboardStats } from '../assets/siteData';
import GlassCard from '../components/GlassCard';
import HeroPanel from '../components/HeroPanel';
import SectionHeading from '../components/SectionHeading';
import SectionShell from '../components/SectionShell';

function DashboardPage() {
  return (
    <>
      <HeroPanel
        actions={
          <div className="flex items-center gap-4 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 backdrop-blur-xl">
            <span className="flex h-2.5 w-2.5 rounded-full bg-mint shadow-[0_0_12px_rgba(142,255,113,0.7)]" />
            <span className="font-display text-sm uppercase tracking-[0.18em] text-white">
              Neural Engine Active
            </span>
          </div>
        }
        description="A control center view rebuilt with tighter cards, cleaner data grouping, and a premium operator-dashboard feel."
        eyebrow="SignAI Dashboard"
        title="Control, monitor, and tune the recognition pipeline"
      >
        <div className="grid gap-5">
          <div className="grid gap-5 md:grid-cols-2">
            {dashboardStats.slice(0, 2).map((item) => {
              const Icon = item.icon;
              return (
                <GlassCard key={item.title}>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="hud-label">{item.title}</p>
                      <div className="mt-4 font-display text-5xl font-bold text-white">{item.value}</div>
                    </div>
                    <Icon className="text-cyan" size={24} />
                  </div>
                  <p className="mt-6 text-sm leading-7 text-textSoft">{item.detail}</p>
                </GlassCard>
              );
            })}
          </div>

          <GlassCard className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
            <div>
              <p className="hud-label">Recognition Accuracy</p>
              <div className="mt-6 flex items-center gap-6">
                <div className="relative flex h-44 w-44 items-center justify-center rounded-full border-[14px] border-white/5">
                  <div className="absolute inset-0 rounded-full border-[14px] border-cyan border-r-transparent border-t-transparent rotate-[28deg] shadow-neon" />
                  <div className="text-center">
                    <div className="font-display text-5xl font-bold">98.4%</div>
                    <div className="mt-1 text-xs uppercase tracking-[0.2em] text-textSoft">Confidence</div>
                  </div>
                </div>
                <div className="grid flex-1 gap-4">
                  {[
                    ['True Positives', '99.1%'],
                    ['False Negatives', '0.9%'],
                    ['Stability Window', '4ms'],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <div className="text-xs uppercase tracking-[0.22em] text-textSoft">{label}</div>
                      <div className="mt-2 font-display text-2xl font-semibold text-white">{value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-[24px] border border-white/10 bg-black/20 p-5">
              <div className="flex items-center justify-between">
                <p className="hud-label">Signal Spread</p>
                <AreaChart className="text-violet" size={20} />
              </div>
              <div className="mt-8 flex h-52 items-end gap-2">
                {[38, 55, 48, 66, 74, 52, 88, 63, 59, 92, 68, 81].map((height, index) => (
                  <div
                    key={index}
                    className={`w-full rounded-t-xl ${
                      index % 4 === 0 ? 'bg-violet/80' : index % 3 === 0 ? 'bg-mint/70' : 'bg-cyan/80'
                    }`}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>
          </GlassCard>
        </div>
      </HeroPanel>

      <SectionShell>
        <SectionHeading
          description="Modes, analytics, and system health are presented as reusable modules so the dashboard can scale cleanly."
          eyebrow="Operations"
          title="Mode controls and operator visibility"
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <GlassCard>
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-semibold">Control Modes</h3>
              <SlidersHorizontal className="text-cyan" size={20} />
            </div>
            <div className="mt-6 grid gap-4">
              {controlModes.map((mode) => (
                <div
                  key={mode.title}
                  className={`rounded-3xl border p-5 transition duration-300 ${
                    mode.status === 'Active'
                      ? 'border-cyan/30 bg-cyan/10 shadow-neon'
                      : 'border-white/10 bg-white/[0.03] hover:border-cyan/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h4 className="font-display text-lg font-semibold text-white">{mode.title}</h4>
                      <p className="mt-2 text-sm leading-7 text-textSoft">{mode.description}</p>
                    </div>
                    <div
                      className={`rounded-full px-3 py-1 text-xs font-display uppercase tracking-[0.18em] ${
                        mode.status === 'Active' ? 'bg-mint/15 text-mint' : 'bg-white/8 text-textSoft'
                      }`}
                    >
                      {mode.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <div className="grid gap-6 md:grid-cols-2">
            {dashboardStats.slice(2).map((item, index) => {
              const Icon = item.icon;
              return (
                <GlassCard key={item.title}>
                  <div className="flex items-center justify-between">
                    <p className="hud-label">{item.title}</p>
                    <Icon className={index === 0 ? 'text-mint' : 'text-violet'} size={20} />
                  </div>
                  <div className="mt-5 font-display text-4xl font-bold">{item.value}</div>
                  <p className="mt-4 text-sm leading-7 text-textSoft">{item.detail}</p>
                </GlassCard>
              );
            })}
            <GlassCard className="md:col-span-2">
              <div className="flex items-center justify-between">
                <div>
                  <p className="hud-label">System Integrity</p>
                  <h3 className="mt-3 font-display text-2xl font-semibold">Deployment-ready monitoring layer</h3>
                </div>
                <Power className="text-mint" size={20} />
              </div>
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {['Model sync stable', 'Camera feed calibrated', 'Translation queue healthy'].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <CheckCircle2 className="text-mint" size={18} />
                    <p className="mt-3 text-sm text-textSoft">{item}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </SectionShell>
    </>
  );
}

export default DashboardPage;
