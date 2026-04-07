import { CheckCircle2, Sparkles } from 'lucide-react';
import Button from './Button';
import GlassCard from './GlassCard';
import SectionHeading from './SectionHeading';
import SectionShell from './SectionShell';

const bullets = [
  'Built using a Python AI model',
  'Trained on a dataset of 60,000 images',
  'Helps deaf and mute people communicate',
];

function AiTranslatorSection() {
  return (
    <SectionShell>
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <SectionHeading
            description="This featured module distills the most important value of the platform into a clear assistive story for users, partners, and investors."
            eyebrow="Featured Intelligence"
            title="AI Sign Language Translator"
          />
          <div className="mt-8 flex flex-wrap gap-4">
            <Button to="/recognition">Explore Recognition</Button>
            <Button to="/hardware" variant="ghost">
              View Hardware Flow
            </Button>
          </div>
        </div>

        <GlassCard className="grid gap-5 p-8">
          <div className="flex items-center gap-3 text-cyan">
            <Sparkles size={20} />
            <span className="font-display text-sm uppercase tracking-[0.18em]">Mission Critical Module</span>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-white/90">
            A communication system designed to translate gestures into understandable digital output with
            confidence cues, voice synthesis, and modern accessibility-focused feedback.
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {bullets.map((item) => (
              <div
                key={item}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 transition duration-300 hover:border-mint/30 hover:shadow-mint"
              >
                <CheckCircle2 className="text-mint" size={18} />
                <p className="mt-4 text-sm leading-7 text-textSoft">{item}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </SectionShell>
  );
}

export default AiTranslatorSection;
