import { ArrowUpRight } from 'lucide-react';
import { PROFILE, SKILL_GROUPS, TIMELINE } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

interface CapabilitiesAndTimelineProps {
  onStartDesignInquiry: () => void;
}

export function CapabilitiesAndTimeline({
  onStartDesignInquiry,
}: CapabilitiesAndTimelineProps) {
  return (
    <>
      {/* 02. Capabilities & Credentials */}
      <section id="capabilities" className="border-b border-[var(--border)] py-20 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-6">
          <ScrollReveal>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs text-[var(--accent)]">
                  02. Technical Range &amp; Credentials
                </p>
                <h2 className="font-display text-balance mt-3 text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
                  Tools I ship with — grouped by how systems actually run.
                </h2>
              </div>
              <div className="lg:col-span-7 lg:pt-6">
                <p className="max-w-[64ch] text-base leading-[1.75] text-[var(--text-secondary)]">
                  {PROFILE.bio}
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {SKILL_GROUPS.map((group, idx) => (
              <ScrollReveal key={group.title} delay={idx * 0.06}>
                <div className="h-full border-t border-[var(--border-strong)] pt-6">
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    0{idx + 1}.
                  </p>
                  <h3 className="font-display mt-2 text-xl font-medium text-[var(--text-primary)]">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">{group.subtitle}</p>
                  <ul className="mt-5 space-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="text-sm leading-relaxed text-[var(--text-secondary)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03. Experience & Hackathon Timeline */}
      <section id="experience" className="border-b border-[var(--border)] py-20 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-6">
          <ScrollReveal>
            <p className="font-mono text-xs text-[var(--accent)]">
              03. Experience &amp; Milestones
            </p>
            <h2 className="font-display text-balance mt-3 max-w-2xl text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Academic foundation, studio ownership, and national builder sprints.
            </h2>
          </ScrollReveal>

          <div className="mt-12 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
            {TIMELINE.map((entry, idx) => (
              <ScrollReveal key={entry.title} delay={idx * 0.05}>
                <div className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8">
                  <div className="md:col-span-3">
                    <p className="font-mono text-xs font-medium text-[var(--text-muted)]">
                      {entry.period}
                    </p>
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="font-display text-xl font-medium text-[var(--text-primary)]">
                      {entry.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--accent)]">
                      {entry.organization}
                    </p>
                  </div>
                  <div className="md:col-span-5">
                    <p className="text-sm leading-[1.75] text-[var(--text-secondary)]">
                      {entry.summary}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 04. Dream Design Studio (clearly separated from engineering track) */}
      <section id="studio" className="border-b border-[var(--border)] bg-[var(--bg-surface)]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <ScrollReveal>
            <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-8 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="font-mono text-xs text-[var(--accent-warm)]">
                  04. Independent Design Practice · Separate Track
                </p>
                <h2 className="font-display text-balance mt-2.5 text-2xl font-medium text-[var(--text-primary)] sm:text-3xl">
                  Here for branding or packaging rather than engineering?
                </h2>
                <p className="mt-3 max-w-[64ch] text-base leading-[1.7] text-[var(--text-secondary)]">
                  Alongside software engineering, I run <strong className="font-semibold text-[var(--text-primary)]">Dream Design</strong> — an independent branding, visual identity, and packaging studio for founders who want physical and digital products that feel unmistakable on the shelf and on screen.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
                <button
                  type="button"
                  onClick={onStartDesignInquiry}
                  className="inline-flex h-11 items-center gap-2 rounded-md border border-[var(--accent-warm)] bg-[var(--accent-warm-soft)] px-5 text-sm font-semibold text-[var(--accent-warm)] whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--accent-warm)] hover:text-white"
                >
                  <span>Inquire with Dream Design</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
