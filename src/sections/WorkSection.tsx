import React, { useCallback, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { archiveProjectsData, projectsData } from '../data/projects';
import { Project } from '../types';
import { ScrollScene } from '../components/showcase/ScrollScene';
import { DeviceStage3D } from '../components/showcase/DeviceStage3D';
import { ProjectDetailModal } from '../components/showcase/ProjectDetailModal';

interface FeaturedProjectRowProps {
  project: Project;
  onSelect: (project: Project, triggerEl: HTMLButtonElement | null) => void;
}

const FeaturedProjectRow: React.FC<FeaturedProjectRowProps> = ({ project, onSelect }) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  });

  const copyY = useTransform(scrollYProgress, [0, 0.45, 1], [24, 0, -18]);

  return (
    <div
      ref={rowRef}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center py-10 md:py-14 border-b border-[#242321]/70 last:border-b-0"
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { y: copyY }}
        className="lg:col-span-5 will-change-transform"
      >
        <div className="index-label text-[#ff4b25] mb-3">
          {project.number} — {project.category}
        </div>

        <h3 className="font-display font-semibold text-[clamp(28px,3.4vw,44px)] leading-[1.08] tracking-[-0.02em] text-[#f4f0e9] m-0">
          {project.title}
        </h3>

        <p className="mt-4 text-[#b8b2aa] text-base md:text-[17px] leading-[1.68] max-w-[490px]">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mt-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-md border border-[#242321] bg-[#0a0909] text-xs font-medium text-[#c8c2b8]"
            >
              {tag}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={(e) => onSelect(project, e.currentTarget)}
          className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[#f4f0e9] border-b border-[#ff4b25] pb-1 hover:text-[#ff4b25] transition-colors"
        >
          <span>Inspect Details</span>
          <ArrowUpRight size={15} className="text-[#ff4b25]" />
        </button>
      </motion.div>

      <div className="lg:col-span-7">
        <DeviceStage3D
          project={project}
          scrollProgress={scrollYProgress}
          onSelect={onSelect}
        />
      </div>
    </div>
  );
};

export const WorkSection: React.FC = () => {
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const totalCount = projectsData.length + archiveProjectsData.length;

  const handleOpenProject = useCallback((project: Project, triggerEl: HTMLButtonElement | null) => {
    triggerRef.current = triggerEl;
    setSelectedProject(project);
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
    requestAnimationFrame(() => {
      triggerRef.current?.focus({ preventScroll: true });
    });
  }, []);

  return (
    <>
      <ScrollScene id="work" className="py-16 sm:py-20 md:py-24 px-[6vw]">
        <div className="max-w-[1180px] mx-auto">
          <div className="flex items-center justify-between pb-4 mb-8 md:mb-10 border-b border-[#242321]">
            <span className="index-label text-[#ff4b25]">03 / 05 — Selected Work</span>
            <span className="text-xs text-[#96918a]">
              {totalCount} Projects
            </span>
          </div>

          <div className="max-w-[680px] mb-4 md:mb-6">
            <h2 className="font-display font-semibold text-[clamp(34px,4.6vw,60px)] leading-[1.04] tracking-[-0.025em] text-[#f4f0e9] m-0">
              Software &amp; AI Projects
            </h2>
            <p className="mt-4 text-base text-[#96918a] leading-[1.65]">
              Interactive interface showcases for flagship builds, followed by the full project collection. Select any project to view its verified details.
            </p>
          </div>

          {/* Flagship Computer-Style Showcases */}
          <div>
            {projectsData.map((project) => (
              <FeaturedProjectRow
                key={project.id}
                project={project}
                onSelect={handleOpenProject}
              />
            ))}
          </div>

          {/* Unified Complete Project Grid (All Remaining Verified Projects) */}
          <div className="mt-10 pt-10 md:mt-12 md:pt-12 border-t border-[#242321]">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-7">
              <h3 className="font-display font-semibold text-2xl md:text-3xl text-[#f4f0e9] tracking-[-0.02em]">
                Additional Software &amp; ML Builds
              </h3>
              <span className="text-xs text-[#96918a]">
                Click any project to inspect
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
              {archiveProjectsData.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={(e) => handleOpenProject(project, e.currentTarget)}
                  className="group relative text-left rounded-2xl border border-[#242321] bg-[#080808]/95 overflow-hidden hover:border-[#ff4b25]/55 hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4b25]"
                >
                  {/* Subtle Architectural Top Band */}
                  <div
                    className="w-full px-5 md:px-6 py-3.5 border-b border-[#242321]/80 flex items-center justify-between"
                    style={{
                      background:
                        'linear-gradient(135deg, rgba(255, 75, 37, 0.08) 0%, rgba(14, 12, 11, 0.9) 55%, rgba(8, 8, 8, 1) 100%)',
                    }}
                  >
                    <span className="index-label text-[#ff4b25]">
                      {project.number} / {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#96918a] group-hover:text-[#f4f0e9] transition-colors">
                      <span>Inspect</span>
                      <ArrowUpRight
                        size={14}
                        className="text-[#ff4b25] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 md:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-display font-semibold text-xl md:text-2xl text-[#f4f0e9] tracking-[-0.02em] group-hover:text-white transition-colors">
                        {project.title}
                      </h4>

                      <p className="mt-2.5 text-sm md:text-[15px] text-[#96918a] leading-[1.65]">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-5 pt-3.5 border-t border-[#242321]/60">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded border border-[#242321] bg-[#050505] text-[11px] font-medium text-[#c8c2b8]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </ScrollScene>

      <ProjectDetailModal project={selectedProject} onClose={handleCloseProject} />
    </>
  );
};
