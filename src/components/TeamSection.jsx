import { ArrowUpRight } from 'lucide-react';
import { teamMembers } from '../assets/siteData';
import Button from './Button';
import GlassCard from './GlassCard';
import SectionHeading from './SectionHeading';
import SectionShell from './SectionShell';

function TeamSection() {
  return (
    <SectionShell className="scroll-mt-28" id="team">
      <SectionHeading
        align="center"
        description="A focused development team building assistive AI experiences with clean interfaces and dependable realtime systems."
        eyebrow="Meet the Team"
        title="The builders behind the SignAI experience"
      />
      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
        {teamMembers.map((member) => (
          <GlassCard key={member} className="group flex flex-col justify-between">
            <div>
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan/20 bg-cyan/10 font-display text-lg font-bold text-cyan">
                {member
                  .split(' ')
                  .map((part) => part[0])
                  .slice(0, 2)
                  .join('')}
              </div>
              <h3 className="font-display text-xl font-semibold text-white">{member}</h3>
              <p className="mt-2 text-sm uppercase tracking-[0.24em] text-textSoft">Developer</p>
            </div>
            <Button className="mt-8 justify-between" href="#" variant="ghost">
              View Profile
              <ArrowUpRight size={16} />
            </Button>
          </GlassCard>
        ))}
      </div>
    </SectionShell>
  );
}

export default TeamSection;
