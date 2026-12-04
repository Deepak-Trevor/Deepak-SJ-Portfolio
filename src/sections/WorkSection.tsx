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

  const copyY = useTransform(scrollYProgress, [0, 0.45, 1], [28, 0, -20]);

  return (
    <div
      ref={rowRef}
      className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center py-14 sm:py-16 md:py-24 border-b border-[#242321]/70 last:border-b-0"
    >
      <motion.div
        style={prefersReducedMotion ? undefined : { y: copyY }}
        className="lg:col-span-5 will-change-transform"
      >
        {/* 1. Title first with restrained index */}
        <div className="flex items-baseline gap-3 mb-2.5">
          <span className="index-label text-[#ff4b25]">{project.number}</span>
          <span className="text-xs tracking-[0.08em] uppercase text-[#7c7770]">
            {project.category}
          </span>
        </div>

        <h3 className="font-display font-semibold text-[clamp(30px,3.8vw,48px)] leading-[1.06] tracking-[-0.025em] text-[#f4f0e9] m-0">
          {project.title}
        </h3>

        {/* 2. Description second */}
        <p className="mt-4 text-[#c8c2b8] text-base md:text-[17px] leading-[1.7] max-w-[490px]">
          {project.description}
        </p>

        {/* 3. Metadata & subtle inspect action last */}
        <div className="mt-6 pt-5 border-t border-[#242321]/70 flex flex-wrap items-center justify-between gap-4 max-w-[490px]">
          <div className="text-xs text-[#96918a] tracking-wide">
            {project.tags.join(' · ')}
          </div>

          <button
            type="button"
            onClick={(e) => onSelect(project, e.currentTarget)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#f4f0e9] hover:text-[#ff4b25] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4b25] rounded-sm"
          >
            <span>View case</span>
            <ArrowUpRight size={15} className="text-[#ff4b25]" />
          </button>
        </div>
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
      <ScrollScene id="work" tall className="py-16 sm:py-20 md:py-24 px-[6vw]">
        <div className="max-w-[1180px] mx-auto">
          <div className="flex items-center justify-between pb-4 mb-8 md:mb-10 border-b border-[#242321]">
            <span className="index-label text-[#ff4b25]">03 / 05 — Selected Work</span>
            <span className="text-xs text-[#96918a]">
              {totalCount} Projects
            </span>
          </div>

          <div className="max-w-[660px] mb-6 md:mb-10">
            <h2 className="font-display font-semibold text-[clamp(34px,4.6vw,60px)] leading-[1.04] tracking-[-0.025em] text-[#f4f0e9] m-0">
              Software &amp; AI Projects
            </h2>
            <p className="mt-4 text-base text-[#96918a] leading-[1.65]">
              Flagship interactive showcases followed by additional software, computer vision, and machine-learning builds. Select any project to inspect its verified details.
            </p>
          </div>

          {/* 3 Flagship Computer-Style Showcases */}
          <div>
            {projectsData.map((project) => (
              <FeaturedProjectRow
                key={project.id}
                project={project}
                onSelect={handleOpenProject}
              />
            ))}
          </div>

          {/* 10 Additional Projects — Compact Editorial Portfolio Index */}
          <div className="mt-16 pt-14 md:mt-20 md:pt-16 border-t border-[#242321]">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8 md:mb-10">
              <h3 className="font-display font-semibold text-2xl md:text-3xl text-[#f4f0e9] tracking-[-0.02em]">
                Additional Software &amp; ML Builds
              </h3>
              <span className="text-xs text-[#7c7770]">
                {archiveProjectsData.length} Projects · Select to inspect
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-1">
              {archiveProjectsData.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={(e) => handleOpenProject(project, e.currentTarget)}
                  className="group text-left py-6 px-3 -mx-3 rounded-lg border-t border-[#242321]/75 hover:bg-[#0c0b0a]/75 transition-colors flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4b25]"
                >
                  <div>
                    {/* 1. Title first with quiet arrow */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-baseline gap-3">
                        <span className="index-label text-[#7c7770] group-hover:text-[#ff4b25] transition-colors shrink-0">
                          {project.number}
                        </span>
                        <h4 className="font-display font-medium text-lg sm:text-xl text-[#f4f0e9] tracking-[-0.015em] group-hover:text-white transition-colors">
                          {project.title}
                        </h4>
                      </div>
                      <ArrowUpRight
                        size={16}
                        className="text-[#5e5a54] group-hover:text-[#ff4b25] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1"
                        aria-hidden="true"
                      />
                    </div>

                    {/* 2. Description second */}
                    <p className="mt-2.5 pl-7 text-sm text-[#96918a] leading-[1.65]">
                      {project.description}
                    </p>
                  </div>

                  {/* 3. Restrained inline metadata last */}
                  <div className="mt-4 pl-7 text-[11px] tracking-[0.04em] text-[#6e6a64] group-hover:text-[#96918a] transition-colors">
                    {project.category} · {project.tags.join(' · ')}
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
