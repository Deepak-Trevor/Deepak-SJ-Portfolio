import React from 'react';
import { motion } from 'framer-motion';
import { projectsData } from '../data/projects';
import { DeviceStage3D } from '../components/showcase/DeviceStage3D';
import { Tag } from '../components/common/Tag';

export const WorkSection: React.FC = () => {
  return (
    <section className="py-24 md:py-36 px-[5vw]" id="work">
      <div className="max-w-[1300px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="flex justify-between items-end border-b border-[#242321] pb-5 mb-16 md:mb-20"
        >
          <h2 className="text-[clamp(42px,7vw,100px)] font-semibold tracking-[-0.07em] leading-[0.85] m-0 text-[#f4f0e9]">
            SELECTED<br />WORK
          </h2>
          <span className="mono text-[11px] text-[#aaa] tracking-widest">
            03 PROJECTS / 2026
          </span>
        </motion.div>

        {/* Project Showcases */}
        <div className="space-y-28 md:space-y-40">
          {projectsData.map((project) => (
            <div key={project.id} className="group">
              {/* 3D Interactive Stage */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
              >
                <DeviceStage3D project={project} />
              </motion.div>

              {/* Project Meta & Description */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8 }}
                className="mt-8 md:mt-12 max-w-[620px]"
              >
                <div className="mono text-[#ff4b25] text-xs font-semibold tracking-widest">
                  {project.number} / {project.category}
                </div>

                <h3 className="text-[clamp(38px,6vw,84px)] font-semibold tracking-[-0.07em] leading-[0.9] my-3.5 text-[#f4f0e9]">
                  {project.title}
                </h3>

                <p className="text-[#aaa] text-base md:text-lg leading-relaxed max-w-[540px]">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-6">
                  {project.tags.map((tag) => (
                    <Tag key={tag} label={tag} />
                  ))}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
