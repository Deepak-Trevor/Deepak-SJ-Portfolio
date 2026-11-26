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
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-12 md:py-20 border-b border-[#242321]/70 last:border-b-0"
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
      <ScrollScene id="work" className="py-24 md:py-36 px-[6vw]">
        <div className="max-w-[1180px] mx-auto">
          <div className="flex items-center justify-between pb-5 mb-10 border-b border-[#242321]">
            <span className="index-label text-[#ff4b25]">03 / 05 — Selected Work</span>
            <span className="text-xs text-[#96918a]">
              {totalCount} Projects
            </span>
          </div>

          <div className="max-w-[680px] mb-10">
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
          <div className="mt-16 pt-14 border-t border-[#242321]">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8">
              <h3 className="font-display font-semibold text-2xl md:text-3xl text-[#f4f0e9] tracking-[-0.02em]">
                Additional Software &amp; ML Builds
              </h3>
              <span className="text-xs text-[#96918a]">
                Click any project to inspect
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {archiveProjectsData.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={(e) => handleOpenProject(project, e.currentTarget)}
                  className="group text-left p-6 md:p-7 rounded-xl border border-[#242321] bg-[#080808]/90 hover:border-[#ff4b25]/50 hover:bg-[#0c0b0a] transition-colors flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4b25]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="index-label text-[#96918a] group-hover:text-[#ff4b25] transition-colors">
                        {project.number} — {project.category}
                      </span>
                      <ArrowUpRight
                        size={16}
                        className="text-[#7c7770] group-hover:text-[#ff4b25] transition-colors shrink-0"
                      />
                    </div>

                    <h4 className="font-display font-semibold text-xl md:text-2xl text-[#f4f0e9] tracking-[-0.015em]">
                      {project.title}
                    </h4>

                    <p className="mt-2.5 text-sm text-[#96918a] leading-[1.65] line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded border border-[#242321] bg-[#050505] text-[11px] font-medium text-[#b8b2aa]"
                      >
                        {tag}
                      </span>
                    ))}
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
