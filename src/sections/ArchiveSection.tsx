import React, { useCallback, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { archiveProjectsData } from '../data/projects';
import { Project } from '../types';
import { ScrollScene } from '../components/showcase/ScrollScene';
import { ProjectDetailModal } from '../components/showcase/ProjectDetailModal';

export const ArchiveSection: React.FC = () => {
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleOpen = useCallback((project: Project, el: HTMLButtonElement | null) => {
    triggerRef.current = el;
    setSelectedProject(project);
  }, []);

  const handleClose = useCallback(() => {
    setSelectedProject(null);
    requestAnimationFrame(() => {
      triggerRef.current?.focus({ preventScroll: true });
    });
  }, []);

  return (
    <>
      <ScrollScene id="archive" className="py-24 md:py-32 px-[6vw] border-t border-[#242321]/60">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex items-center justify-between pb-5 mb-12 border-b border-[#242321]">
            <span className="index-label text-[#ff4b25]">05 / 07 — More Projects</span>
            <span className="index-label text-[#96918a]">
              {String(archiveProjectsData.length).padStart(2, '0')} Additional Builds
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-12">
            <div className="lg:col-span-6">
              <h2 className="font-display font-semibold text-[clamp(30px,4vw,52px)] leading-[1.05] tracking-[-0.025em] text-[#f4f0e9] m-0">
                Project Archive
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-sm md:text-base text-[#96918a] leading-relaxed">
                Additional AI/ML, computer vision, enterprise workflow, and web applications in the portfolio collection. Select any entry to inspect its details.
              </p>
            </div>
          </div>

          {/* Compact Interactive Entries */}
          <div className="divide-y divide-[#242321] border-y border-[#242321]">
            {archiveProjectsData.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={(e) => handleOpen(project, e.currentTarget)}
                className="w-full py-5 px-2 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left group hover:bg-[#0c0b0a] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4b25]"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                  <span className="index-label text-[#96918a] group-hover:text-[#ff4b25] transition-colors shrink-0">
                    {project.number}
                  </span>
                  <div>
                    <h3 className="font-display font-medium text-lg sm:text-xl text-[#f4f0e9] group-hover:text-[#ff4b25] transition-colors">
                      {project.title}
                    </h3>
                    <span className="index-label text-[10px] text-[#7c7770] block mt-0.5">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4 sm:gap-6">
                  <div className="hidden md:flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded border border-[#242321] bg-[#050505] text-[11px] text-[#96918a]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#c8c2b8] group-hover:text-[#f4f0e9] shrink-0">
                    <span>Details</span>
                    <ArrowUpRight size={14} className="text-[#ff4b25]" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </ScrollScene>

      <ProjectDetailModal project={selectedProject} onClose={handleClose} />
    </>
  );
};
