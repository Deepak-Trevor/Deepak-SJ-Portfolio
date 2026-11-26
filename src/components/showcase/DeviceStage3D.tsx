import React, { useRef, useEffect } from 'react';
import { motion, MotionValue, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Project } from '../../types';

interface DeviceStage3DProps {
  project: Project;
  scrollProgress?: MotionValue<number>;
  onSelect?: (project: Project, triggerEl: HTMLButtonElement | null) => void;
}

/**
 * Adapted from the original DeviceStage3D monitor + laptop stage:
 * Preserves the dual-device perspective silhouette, lerp pointer tilt, and verified
 * mockScreen data while integrating #050505/#F4F0E9/#FF4B25 surfaces, scroll-linked
 * reversible emergence, reduced-motion support, and accessible click-to-inspect.
 */
export const DeviceStage3D: React.FC<DeviceStage3DProps> = ({
  project,
  scrollProgress,
  onSelect,
}) => {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const monitorRef = useRef<HTMLDivElement>(null);
  const laptopRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const fallbackProgress = useMotionValue(0.5);
  const activeProgress = scrollProgress ?? fallbackProgress;

  const stageY = useTransform(activeProgress, [0, 0.35, 0.72, 1], [48, 0, 0, -36]);
  const stageScale = useTransform(activeProgress, [0, 0.3, 0.75, 1], [0.92, 1, 1, 0.95]);
  const stageOpacity = useTransform(activeProgress, [0, 0.18, 0.85, 1], [0.25, 1, 1, 0.35]);

  useEffect(() => {
    if (
      prefersReducedMotion ||
      window.matchMedia('(pointer: coarse)').matches ||
      'ontouchstart' in window
    ) {
      return;
    }

    const container = triggerRef.current;
    const monitor = monitorRef.current;
    const laptop = laptopRef.current;
    if (!container || !monitor || !laptop) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId: number | null = null;
    let isHovering = false;

    const renderLoop = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      monitor.style.transform = `rotateX(${6 - currentY * 7}deg) rotateY(${-8 + currentX * 11}deg) rotateZ(${-0.5 + currentX * 1.5}deg)`;
      laptop.style.transform = `rotateX(${6 - currentY * 5}deg) rotateY(${-16 + currentX * 16}deg) rotateZ(${-2 + currentX * 3}deg)`;

      if (isHovering || Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
        rafId = requestAnimationFrame(renderLoop);
      } else {
        monitor.style.transform = 'rotateX(6deg) rotateY(-8deg) rotateZ(-0.5deg)';
        laptop.style.transform = 'rotateX(6deg) rotateY(-16deg) rotateZ(-2deg)';
        rafId = null;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      targetX = (e.clientX - rect.left) / rect.width - 0.5;
      targetY = (e.clientY - rect.top) / rect.height - 0.5;
      isHovering = true;
      if (!rafId) rafId = requestAnimationFrame(renderLoop);
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
      isHovering = false;
      if (!rafId) rafId = requestAnimationFrame(renderLoop);
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    return () => {
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  const { mockScreen } = project;
  if (!mockScreen) return null;

  return (
    <motion.div
      style={
        prefersReducedMotion
          ? undefined
          : {
              y: stageY,
              scale: stageScale,
              opacity: stageOpacity,
            }
      }
      className="relative w-full will-change-transform"
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={() => onSelect?.(project, triggerRef.current)}
        aria-label={`Open details for ${project.title}`}
        className="group relative w-full h-[380px] sm:h-[470px] md:h-[560px] grid place-items-center overflow-hidden [perspective:1600px] select-none text-left rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4b25] focus-visible:ring-offset-4 focus-visible:ring-offset-[#050505] cursor-pointer"
      >
        {/* Subtle atmospheric horizon glow behind monitor */}
        <div
          className="pointer-events-none absolute inset-x-[10%] top-[12%] bottom-[16%] rounded-full opacity-55 group-hover:opacity-80 transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(ellipse at 50% 48%, rgba(255, 75, 37, 0.14) 0%, rgba(123, 31, 15, 0.08) 45%, rgba(5, 5, 5, 0) 75%)',
            filter: 'blur(32px)',
          }}
          aria-hidden="true"
        />

        {/* Desktop Monitor Mockup */}
        <div
          ref={monitorRef}
          className="relative w-[88%] sm:w-[82%] max-w-[680px] aspect-[16/10] drop-shadow-[0_32px_56px_rgba(0,0,0,0.9)] will-change-transform"
          style={{
            transform: prefersReducedMotion
              ? 'none'
              : 'rotateX(6deg) rotateY(-8deg) rotateZ(-0.5deg)',
          }}
        >
          {/* Outer Bezel */}
          <div className="absolute inset-0 border-[6px] md:border-[8px] border-[#181615] rounded-[12px] bg-[#0d0c0b] shadow-[inset_0_0_0_1px_#2d2a27,0_0_0_1px_#141312] group-hover:shadow-[inset_0_0_0_1px_rgba(255,75,37,0.35),0_0_0_1px_#141312] transition-shadow duration-300">
            {/* Inner Screen */}
            <div className="absolute inset-[5px] md:inset-[8px] bg-[#080808] rounded-[4px] overflow-hidden flex flex-col">
              {/* Window Topbar */}
              <div className="h-6 md:h-7 border-b border-[#242321] flex items-center justify-between px-3 bg-[#0e0d0c]">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3a3733]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3a3733]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3a3733]" />
                </div>
                <span className="index-label text-[#96918a] text-[9px] flex items-center gap-1 group-hover:text-[#ff4b25] transition-colors">
                  <span>Inspect</span>
                  <ArrowUpRight size={11} />
                </span>
              </div>

              {/* App Header */}
              <div className="h-10 md:h-12 flex items-center justify-between px-4 md:px-5 border-b border-[#242321]/80">
                <strong className="font-display font-semibold tracking-tight text-xs md:text-sm text-[#f4f0e9]">
                  {mockScreen.brand}
                </strong>
                <div className="flex gap-3 text-[8px] md:text-[9px] text-[#96918a] index-label">
                  {mockScreen.tabs.map((tab) => (
                    <span key={tab}>{tab}</span>
                  ))}
                </div>
              </div>

              {/* Screen Body */}
              <div className="p-3 md:p-5 flex-1 grid grid-cols-1 sm:grid-cols-[1.25fr_0.75fr] gap-3 md:gap-4 overflow-hidden">
                <div className="flex flex-col justify-between">
                  <div>
                    <div className="index-label text-[9px] text-[#96918a] mb-1">
                      {mockScreen.subtitle}
                    </div>
                    <h4 className="font-display text-lg sm:text-xl md:text-2xl font-semibold tracking-[-0.025em] leading-tight text-[#f4f0e9]">
                      {mockScreen.headlineMain} <br />
                      <span className="text-[#ff4b25]">{mockScreen.headlineHighlight}</span>
                    </h4>
                  </div>

                  {mockScreen.type === 'expenses' && (
                    <div className="flex items-end gap-1.5 h-12 md:h-16 mt-3">
                      {['35%', '58%', '42%', '82%', '62%', '92%'].map((height, i) => (
                        <div
                          key={i}
                          className="w-[12%] rounded-t-sm opacity-90"
                          style={{
                            height,
                            background: 'linear-gradient(to top, #7b1f0f, #ff4b25)',
                          }}
                        />
                      ))}
                    </div>
                  )}

                  {mockScreen.type === 'kitchen' && mockScreen.kitchenMetrics && (
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <div className="border border-[#242321] rounded-lg p-2 bg-[#0d0c0b]">
                        <span className="index-label text-[8px] text-[#96918a] block">ACTIVE</span>
                        <span className="font-display text-lg font-bold text-[#f4f0e9]">
                          {mockScreen.kitchenMetrics.activeOrders}
                        </span>
                      </div>
                      <div className="border border-[#242321] rounded-lg p-2 bg-[#0d0c0b]">
                        <span className="index-label text-[8px] text-[#96918a] block">READY</span>
                        <span className="font-display text-lg font-bold text-[#ff4b25]">
                          0{mockScreen.kitchenMetrics.readyOrders}
                        </span>
                      </div>
                    </div>
                  )}

                  {mockScreen.type === 'ai-research' && mockScreen.ragPipeline && (
                    <div className="border border-[#242321] rounded-lg p-2.5 bg-[#0d0c0b] mt-2">
                      <div className="index-label text-[8px] text-[#96918a]">QUERY</div>
                      <div className="text-[11px] text-[#c8c2b8] mt-0.5 line-clamp-1">
                        {mockScreen.ragPipeline.userPrompt}
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Panel */}
                <div className="hidden sm:flex border border-[#242321] rounded-lg p-3 bg-[#0d0c0b]/90 flex-col justify-between text-xs">
                  {mockScreen.type === 'expenses' && mockScreen.metrics && (
                    <>
                      <div>
                        <div className="index-label text-[9px] text-[#96918a] mb-1">
                          {mockScreen.cardTitle}
                        </div>
                        <div className="font-display text-xl md:text-2xl font-bold text-[#f4f0e9]">
                          {mockScreen.metrics.primaryValue}
                        </div>
                        <div className="h-px bg-[#242321] my-2.5" />
                      </div>
                      <div className="space-y-2">
                        {mockScreen.metrics.items?.map((item) => (
                          <div key={item.label}>
                            <div className="index-label text-[8px] text-[#96918a] flex justify-between">
                              <span>{item.label}</span>
                              <span>{item.width}</span>
                            </div>
                            <div className="h-1 bg-[#1e1c1a] rounded-full mt-1 overflow-hidden">
                              <div
                                className="h-full bg-[#ff4b25] rounded-full"
                                style={{ width: item.width }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  {mockScreen.type === 'kitchen' && mockScreen.kitchenMetrics && (
                    <>
                      <div className="index-label text-[9px] text-[#96918a] mb-1">
                        {mockScreen.cardTitle}
                      </div>
                      <div className="space-y-1.5 text-[10px] text-[#c8c2b8]">
                        {mockScreen.kitchenMetrics.queue.map((item) => (
                          <div key={item} className="truncate border-b border-[#242321] pb-1 last:border-b-0">
                            {item}
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  {mockScreen.type === 'ai-research' && mockScreen.ragPipeline && (
                    <>
                      <div className="index-label text-[9px] text-[#96918a] mb-1">
                        {mockScreen.cardTitle}
                      </div>
                      <div className="space-y-1 text-[9px] text-[#c8c2b8]">
                        {mockScreen.ragPipeline.pipelineStages.map((stage) => (
                          <div key={stage} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#ff4b25]" />
                            <span>{stage}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Monitor Stand & Base */}
          <div
            className="absolute top-[99%] left-1/2 -translate-x-1/2 w-[110px] md:w-[140px] h-[56px] md:h-[76px]"
            style={{
              background: 'linear-gradient(90deg, #121110, #23201e, #100f0e)',
              clipPath: 'polygon(42% 0, 58% 0, 78% 100%, 22% 100%)',
            }}
            aria-hidden="true"
          />
          <div
            className="absolute top-[calc(99%+48px)] md:top-[calc(99%+64px)] left-1/2 -translate-x-1/2 w-[180px] md:w-[240px] h-[10px] md:h-[12px] bg-[#181615] rounded-full shadow-[0_6px_24px_#000]"
            aria-hidden="true"
          />
        </div>

        {/* Companion Laptop Silhouette */}
        <div
          ref={laptopRef}
          className="hidden sm:block absolute w-[44%] max-w-[330px] aspect-[16/10] right-[3%] bottom-[8%] z-20 drop-shadow-[0_24px_28px_rgba(0,0,0,0.9)] will-change-transform"
          style={{
            transform: prefersReducedMotion
              ? 'none'
              : 'rotateX(6deg) rotateY(-16deg) rotateZ(-2deg)',
          }}
        >
          <div className="absolute left-[4%] right-[4%] top-0 h-[78%] bg-[#0e0d0c] border-[5px] border-[#181615] rounded-t-[8px] rounded-b-[2px] shadow-[inset_0_0_0_1px_#2d2a27] overflow-hidden">
            <div
              className="absolute inset-[4px]"
              style={{ background: project.laptopGlow }}
            />
          </div>
          <div
            className="absolute bottom-0 left-0 right-0 h-[24%] rounded-[3px]"
            style={{
              background: 'linear-gradient(#22201e, #100f0e)',
              clipPath: 'polygon(5% 0, 95% 0, 100% 100%, 0 100%)',
            }}
          >
            <div className="absolute w-[25%] h-[35%] left-[37.5%] top-[20%] border border-[#33302c] rounded-[2px]" />
          </div>
        </div>
      </button>
    </motion.div>
  );
};
