import { Camera, Mic, Radio, Sparkles } from 'lucide-react';
import { lexicon } from '../assets/siteData';
import Button from '../components/Button';
import GlassCard from '../components/GlassCard';
import HeroPanel from '../components/HeroPanel';
import SectionHeading from '../components/SectionHeading';
import SectionShell from '../components/SectionShell';

function RecognitionPage() {
  return (
    <>
      <HeroPanel
        actions={
          <>
            <Button>
              <Camera size={16} />
              Start Camera
            </Button>
            <Button variant="ghost">
              <Mic size={16} />
              Stop Camera
            </Button>
          </>
        }
        description="A clean recognition interface inspired by the exported detection screen, rebuilt as a responsive split layout with HUD feedback."
        eyebrow="Recognition Engine"
        title="Realtime Arabic sign recognition with high-confidence feedback"
      >
        <div className="grid gap-5">
          <GlassCard className="relative min-h-[420px] overflow-hidden p-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(114,220,255,0.18),transparent_26%),linear-gradient(180deg,rgba(10,16,32,0.92),rgba(7,11,20,1))]" />
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-mint to-transparent opacity-70 animate-scan" />
            <div className="relative flex min-h-[420px] flex-col justify-between p-8">
              <div className="flex items-center justify-between">
                <div className="rounded-full border border-mint/25 bg-mint/10 px-4 py-2 text-xs font-display uppercase tracking-[0.2em] text-mint">
                  System Active
                </div>
                <div className="flex gap-6 text-right">
                  <div>
                    <div className="text-[0.7rem] uppercase tracking-[0.2em] text-textSoft">Latency</div>
                    <div className="font-display text-cyan">12ms</div>
                  </div>
                  <div>
                    <div className="text-[0.7rem] uppercase tracking-[0.2em] text-textSoft">Input</div>
                    <div className="font-display text-white">4K @ 60FPS</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center">
                <div className="flex h-44 w-44 items-center justify-center rounded-full border-2 border-mint bg-mint/10 shadow-mint">
                  <span className="font-display text-7xl font-bold text-mint">أ</span>
                </div>
                <div className="mt-6 rounded-full border border-white/10 bg-black/25 px-5 py-2 text-sm font-display uppercase tracking-[0.18em] text-white">
                  Confidence 98.5%
                </div>
                <div className="mt-4 h-2 w-72 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[98.5%] rounded-full bg-mint shadow-[0_0_16px_rgba(142,255,113,0.6)]" />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {[
                  ['Capture Mode', 'Learning'],
                  ['Status', 'Synchronized'],
                  ['Stream', 'Sign Stream v2.4.0'],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                    <div className="text-[0.7rem] uppercase tracking-[0.2em] text-textSoft">{label}</div>
                    <div className="mt-2 font-display text-white">{value}</div>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              ['Start Camera', Camera],
              ['Auto Detect', Sparkles],
              ['Synchronized', Radio],
            ].map(([label, Icon], index) => (
              <GlassCard key={label}>
                <Icon className={index === 2 ? 'text-mint' : 'text-cyan'} size={22} />
                <h3 className="mt-5 font-display text-lg font-semibold">{label}</h3>
              </GlassCard>
            ))}
          </div>
        </div>
      </HeroPanel>

      <SectionShell>
        <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <SectionHeading
              description="The lexicon panel mirrors the exported alphabet matrix, but as a reusable responsive grid with clearer active states."
              eyebrow="Arabic Sign Lexicon"
              title="A crisp HUD for gesture reference and recognition review"
            />
          </div>
          <GlassCard>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
              {lexicon.map(([symbol, label], index) => (
                <div
                  key={symbol}
                  className={`rounded-3xl border p-4 text-center transition duration-300 ${
                    index === 0
                      ? 'border-cyan/40 bg-cyan/10 shadow-neon'
                      : 'border-white/10 bg-white/[0.03] hover:border-cyan/25 hover:bg-cyan/5'
                  }`}
                >
                  <div className={`font-display text-4xl font-bold ${index === 0 ? 'text-cyan' : 'text-white/90'}`}>
                    {symbol}
                  </div>
                  <div className="mt-2 text-[0.72rem] uppercase tracking-[0.2em] text-textSoft">{label}</div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </SectionShell>
    </>
  );
}

export default RecognitionPage;
