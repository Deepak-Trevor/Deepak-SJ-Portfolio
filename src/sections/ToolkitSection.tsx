import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { toolkitCards, toolkitTags } from '../data/skills';
import { Tag } from '../components/common/Tag';

export const ToolkitSection: React.FC = () => {
  return (
    <section className="py-24 md:py-36 px-[5vw]">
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
            MORE THAN<br />PROJECTS
          </h2>
          <span className="mono text-[11px] text-[#aaa] tracking-widest">
            THE TOOLKIT
          </span>
        </motion.div>

        {/* 3-Column Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-[#242321]">
          {toolkitCards.map((card, i) => (
            <motion.div
              key={card.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="min-h-[380px] md:min-h-[410px] bg-[#080808] p-7 md:p-8 flex flex-col justify-between transition-all duration-300 hover:bg-[#111] hover:-translate-y-2 group"
            >
              <div className="mono text-[11px] text-[#777]">
                {card.number} / {card.category}
              </div>

              <div>
                <h3 className="text-[clamp(32px,3.2vw,52px)] font-semibold tracking-[-0.06em] leading-[0.9] m-0 text-[#f4f0e9]">
                  {card.title[0]}<br />{card.title[1]}
                </h3>
                <p className="text-[#8f8b85] text-sm md:text-base leading-relaxed mt-4">
                  {card.description}
                </p>
              </div>

              <div className="text-2xl text-[#ff4b25] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                <ArrowUpRight size={28} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Skills Tag Cloud */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-wrap gap-2 mt-8"
        >
          {toolkitTags.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};
