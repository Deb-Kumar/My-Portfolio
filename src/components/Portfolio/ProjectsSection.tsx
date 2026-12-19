import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Layers, Sparkles, X } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../../data/portfolioData';
import { SpotlightCard } from '../ui/SpotlightCard';

type FilterTab = 'All' | ProjectCategory;

const FILTER_TABS: FilterTab[] = ['All', 'AI & ML', 'Full-Stack Web', 'Mobile & Cloud'];

const PIPELINE_STAGES = ['Input / Data', 'Core Engine', 'Verification', 'Delivery'];

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<FilterTab>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const visibleProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(selectedCategory));

  // Modal accessibility: body scroll lock, Escape dismiss, Tab focus trap, focus restoration
  useEffect(() => {
    if (!activeProject) return;

    document.body.classList.add('modal-locked');
    const rafId = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
        return;
      }

      if (event.key === 'Tab' && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove('modal-locked');
      window.removeEventListener('keydown', handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [activeProject]);

  const openModal = (project: ProjectItem, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setActiveProject(project);
  };

  return (
    <section
      id="projects"
      className="relative border-t border-black/8 bg-white py-20 transition-colors duration-300 md:py-28 dark:border-slate-400/10 dark:bg-transparent"
    >
      <div className="site-container">
        <div className="mx-auto mb-10 max-w-[720px] text-center">
          <p className="mb-3 font-mono text-[0.76rem] font-semibold tracking-[0.14em] text-sky-700 uppercase dark:text-[#00f2fe]">
            // 03 PORTFOLIO_WORK
          </p>
          <h2 className="mb-4 font-heading text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.14] font-extrabold tracking-[-0.02em] text-[#0A0A0A] dark:text-white">
            Featured Engineering Projects
          </h2>
          <p className="text-[1rem] leading-[1.7] text-slate-600 dark:text-[#8892b0]">
            End-to-end AI research benchmarks, cybersecurity threat classifiers, e-commerce intelligence platforms, and production Android systems.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter projects by domain"
          className="mb-9 flex flex-wrap justify-center gap-2.5"
        >
          {FILTER_TABS.map((tab) => {
            const count =
              tab === 'All'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.categories.includes(tab)).length;
            const isActive = selectedCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(tab)}
                className={`relative cursor-pointer rounded-full border px-4 py-2 font-mono text-[0.78rem] transition-colors ${
                  isActive
                    ? 'border-[#0A0A0A] font-semibold text-white dark:border-white dark:text-[#04060a]'
                    : 'border-black/12 bg-slate-50 text-slate-600 hover:border-sky-600/40 hover:text-[#0A0A0A] dark:border-slate-400/15 dark:bg-[#0c1018]/80 dark:text-[#8892b0] dark:hover:border-[#00f2fe]/45 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projects-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-0 rounded-full bg-[#0A0A0A] dark:bg-white"
                  />
                )}
                <span className="relative z-10">
                  {tab} ({count})
                </span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <SpotlightCard
                key={project.id}
                as="article"
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28 }}
                className="p-6 hover:-translate-y-0.5"
              >
                <div className="flex h-full flex-col gap-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[0.72rem] font-semibold tracking-[0.1em] text-sky-700 dark:text-[#00f2fe]">
                        {project.code}
                      </span>
                      {project.featured && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-sky-600/25 bg-sky-500/10 px-2 py-0.5 font-mono text-[0.62rem] font-semibold text-sky-800 dark:border-[#00f2fe]/30 dark:bg-[#00f2fe]/10 dark:text-[#a5f3fc]">
                          <Sparkles size={10} aria-hidden="true" />
                          <span>FEATURED</span>
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {project.categories.map((cat) => (
                        <span
                          key={cat}
                          className="rounded-full border border-black/10 bg-slate-100 px-2.5 py-0.5 font-mono text-[0.68rem] text-slate-700 dark:border-slate-400/20 dark:bg-white/5 dark:text-slate-300"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 className="font-heading text-[1.35rem] font-bold text-[#0A0A0A] dark:text-white">
                    {project.title}
                  </h3>
                  <p className="text-[0.9rem] font-medium text-sky-700 dark:text-[#4facfe]">
                    {project.tagline}
                  </p>
                  <p className="text-[0.91rem] leading-[1.65] text-slate-600 dark:text-[#8892b0]">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="rounded-lg border border-sky-600/20 bg-sky-500/8 px-2.5 py-1 font-mono text-[0.72rem] font-semibold text-sky-800 dark:border-[#00f2fe]/25 dark:bg-[#00f2fe]/8 dark:text-[#a5f3fc]"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-black/10 bg-slate-100 px-2.5 py-1 font-mono text-[0.7rem] text-slate-700 dark:border-slate-400/15 dark:bg-[#04060a]/80 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-4 border-t border-black/8 pt-4 dark:border-slate-400/12">
                    <button
                      type="button"
                      onClick={(e) => openModal(project, e.currentTarget)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/15 bg-black/4 px-3.5 py-1.5 font-mono text-[0.76rem] font-semibold text-[#0A0A0A] transition-colors hover:border-sky-600 hover:bg-sky-500/10 dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:border-[#00f2fe] dark:hover:bg-[#00f2fe]/12"
                    >
                      <span>Architecture</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </button>

                    <div className="flex gap-3.5">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[0.76rem] font-semibold text-sky-700 no-underline hover:underline dark:font-normal dark:text-[#4facfe]"
                        >
                          <span>Live Portal</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[0.76rem] font-semibold text-sky-700 no-underline hover:underline dark:font-normal dark:text-[#4facfe]"
                        >
                          <span>Repo</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="presentation"
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-5 backdrop-blur-md dark:bg-black/80"
          >
            <motion.div
              ref={modalRef}
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              data-lenis-prevent
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[88dvh] w-full max-w-[680px] flex-col gap-5 overflow-y-auto rounded-[22px] border border-slate-200 bg-white p-7 text-[#0A0A0A] shadow-[0_28px_70px_rgba(15,23,42,0.22)] dark:border-[#00f2fe]/30 dark:bg-[#0b101b] dark:text-white dark:shadow-[0_28px_70px_rgba(0,0,0,0.85)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[0.72rem] font-semibold tracking-[0.1em] text-sky-700 dark:text-[#00f2fe]">
                    {activeProject.code}
                  </span>
                  <h3
                    id="modal-project-title"
                    className="my-1.5 font-heading text-[1.55rem] font-extrabold text-[#0A0A0A] dark:text-white"
                  >
                    {activeProject.title}
                  </h3>
                  <p className="text-[0.9rem] font-medium text-sky-700 dark:text-[#4facfe]">
                    {activeProject.tagline}
                  </p>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close architecture modal"
                  onClick={() => setActiveProject(null)}
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-[#0A0A0A] transition-colors hover:border-sky-600 dark:border-slate-400/20 dark:bg-white/5 dark:text-white dark:hover:border-[#00f2fe]"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-col gap-5">
                <div>
                  <h4 className="mb-2 flex items-center gap-1.5 font-mono text-[0.75rem] font-semibold tracking-[0.08em] text-sky-700 uppercase dark:font-normal dark:text-[#00f2fe]">
                    <Layers size={13} aria-hidden="true" />
                    <span>Execution Flow</span>
                  </h4>
                  <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-400/15 dark:bg-[#04060a]/70">
                    {PIPELINE_STAGES.map((stage, idx) => (
                      <React.Fragment key={stage}>
                        <span className="rounded-lg border border-sky-600/20 bg-sky-500/8 px-2.5 py-1 font-mono text-[0.7rem] text-slate-800 dark:border-[#00f2fe]/25 dark:bg-[#00f2fe]/8 dark:text-slate-200">
                          {stage}
                        </span>
                        {idx < PIPELINE_STAGES.length - 1 && (
                          <ArrowRight
                            size={12}
                            className="text-sky-600/60 dark:text-[#00f2fe]/60"
                            aria-hidden="true"
                          />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="mb-2 font-mono text-[0.75rem] font-semibold tracking-[0.08em] text-sky-700 uppercase dark:font-normal dark:text-[#00f2fe]">
                    Verified Metrics
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="rounded-lg border border-sky-600/20 bg-sky-500/8 px-2.5 py-1 font-mono text-[0.72rem] font-semibold text-sky-800 dark:border-[#00f2fe]/25 dark:bg-[#00f2fe]/8 dark:text-[#a5f3fc]"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="mb-1.5 font-mono text-[0.75rem] font-semibold tracking-[0.08em] text-sky-700 uppercase dark:font-normal dark:text-[#00f2fe]">
                    System Overview
                  </h4>
                  <p className="text-[0.94rem] leading-[1.7] text-slate-700 dark:text-slate-300">
                    {activeProject.summary}
                  </p>
                </div>

                <div>
                  <h4 className="mb-1.5 font-mono text-[0.75rem] font-semibold tracking-[0.08em] text-sky-700 uppercase dark:font-normal dark:text-[#00f2fe]">
                    Architecture &amp; Verification
                  </h4>
                  <p className="text-[0.94rem] leading-[1.7] text-slate-700 dark:text-slate-300">
                    {activeProject.architectureNote}
                  </p>
                </div>

                <div>
                  <h4 className="mb-2 font-mono text-[0.75rem] font-semibold tracking-[0.08em] text-sky-700 uppercase dark:font-normal dark:text-[#00f2fe]">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-[0.7rem] text-slate-700 dark:border-slate-400/15 dark:bg-[#04060a]/80 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 border-t border-slate-200 pt-4 dark:border-slate-400/15">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A] px-5 py-2.5 text-[0.88rem] font-bold text-white no-underline transition-all hover:bg-sky-700 dark:bg-gradient-to-br dark:from-white dark:to-[#d8f8ff] dark:text-[#04060a] dark:hover:from-[#00f2fe] dark:hover:to-[#4facfe]"
                  >
                    <span>Open Live Portal</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
                {activeProject.repoUrl && (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-slate-100 px-5 py-2.5 text-[0.88rem] font-semibold text-[#0A0A0A] no-underline transition-colors hover:border-sky-600 dark:border-slate-400/30 dark:bg-slate-900/70 dark:text-white dark:hover:border-[#00f2fe]"
                  >
                    <span>View GitHub Repo</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="inline-flex cursor-pointer items-center rounded-full border border-slate-300 bg-slate-100 px-5 py-2.5 text-[0.88rem] font-semibold text-[#0A0A0A] transition-colors hover:border-sky-600 dark:border-slate-400/30 dark:bg-slate-900/70 dark:text-white dark:hover:border-[#00f2fe]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
