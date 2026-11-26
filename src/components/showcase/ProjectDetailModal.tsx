import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { Project } from '../../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

/**
 * Accessible project detail view.
 * Locks body scroll with scrollbar-width compensation to prevent layout jumps,
 * and preserves exact scroll position when closed.
 */
export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      {/* Backdrop */}
      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#050505]/85 backdrop-blur-md"
        aria-hidden="true"
      />

      {/* Dialog Panel */}
      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[760px] max-h-[86svh] overflow-y-auto rounded-2xl border border-[#2c2825] bg-[#0a0909] p-6 sm:p-8 md:p-10 shadow-[0_32px_90px_rgba(0,0,0,0.9)]"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#242321]">
          <div>
            <span className="index-label text-[#ff4b25]">
              {project.number} / {project.category}
            </span>
            <h3
              id="project-modal-title"
              className="font-display font-semibold text-2xl sm:text-3xl md:text-4xl tracking-[-0.025em] text-[#f4f0e9] mt-2"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Close project details"
            className="flex items-center justify-center w-10 h-10 rounded-full border border-[#2c2825] text-[#c8c2b8] hover:text-[#f4f0e9] hover:border-[#ff4b25] transition-colors shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="mt-6 space-y-6">
          <div>
            <div className="index-label text-[#96918a] mb-2">Overview</div>
            <p className="text-[#c8c2b8] text-base leading-[1.7]">
              {project.description}
            </p>
          </div>

          <div>
            <div className="index-label text-[#96918a] mb-3">Focus Areas &amp; Tags</div>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-md border border-[#242321] bg-[#050505] text-xs font-medium text-[#f4f0e9]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {project.mockScreen?.tabs && project.mockScreen.tabs.length > 0 && (
            <div>
              <div className="index-label text-[#96918a] mb-2">Interface Structure</div>
              <div className="flex flex-wrap gap-2">
                {project.mockScreen.tabs.map((tab) => (
                  <span
                    key={tab}
                    className="px-3 py-1 rounded-md border border-[#242321]/80 bg-[#100f0e] text-xs text-[#b8b2aa]"
                  >
                    {tab}
                  </span>
                ))}
              </div>
            </div>
          )}

          {project.mockScreen?.ragPipeline && (
            <div>
              <div className="index-label text-[#96918a] mb-2">Retrieval Pipeline</div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#c8c2b8]">
                {project.mockScreen.ragPipeline.pipelineStages.map((stage, idx) => (
                  <React.Fragment key={stage}>
                    <span className="px-2.5 py-1 rounded border border-[#242321] bg-[#050505]">
                      {stage}
                    </span>
                    {idx < project.mockScreen!.ragPipeline!.pipelineStages.length - 1 && (
                      <span className="text-[#ff4b25]">→</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}

          {(project.repoUrl || project.demoUrl) && (
            <div className="flex flex-wrap gap-4 pt-2">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#f4f0e9] border-b border-[#ff4b25] pb-1 hover:text-[#ff4b25] transition-colors"
                >
                  <span>Repository</span>
                  <ArrowUpRight size={14} className="text-[#ff4b25]" />
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#f4f0e9] border-b border-[#ff4b25] pb-1 hover:text-[#ff4b25] transition-colors"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight size={14} className="text-[#ff4b25]" />
                </a>
              )}
            </div>
          )}

          <div className="pt-4 border-t border-[#242321] text-xs text-[#7c7770] leading-relaxed">
            {project.verificationNote ??
              'Verified repository link, tech stack breakdown, and contribution notes are pending repository inspection and review.'}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
