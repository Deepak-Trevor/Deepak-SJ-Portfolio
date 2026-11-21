import React, { useRef, useEffect } from 'react';
import { Project } from '../../types';

interface DeviceStage3DProps {
  project: Project;
}

export const DeviceStage3D: React.FC<DeviceStage3DProps> = ({ project }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const monitorRef = useRef<HTMLDivElement>(null);
  const laptopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Disable on touch devices to prevent stuck tilts
    if (window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window) {
      return;
    }

    const container = containerRef.current;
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
      // Lerp smoothing (linear interpolation)
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      const monitorTransform = `rotateX(${8 - currentY * 8}deg) rotateY(${-9 + currentX * 12}deg) rotateZ(${-1 + currentX * 2}deg)`;
      const laptopTransform = `rotateX(${8 - currentY * 6}deg) rotateY(${-18 + currentX * 18}deg) rotateZ(${-3 + currentX * 4}deg)`;

      monitor.style.transform = monitorTransform;
      laptop.style.transform = laptopTransform;

      // Keep running if hovering or if not yet settled back to 0
      if (isHovering || Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
        rafId = requestAnimationFrame(renderLoop);
      } else {
        monitor.style.transform = 'rotateX(8deg) rotateY(-9deg) rotateZ(-1deg)';
        laptop.style.transform = 'rotateX(8deg) rotateY(-18deg) rotateZ(-3deg)';
        rafId = null;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      targetX = (e.clientX - rect.left) / rect.width - 0.5;
      targetY = (e.clientY - rect.top) / rect.height - 0.5;
      isHovering = true;

      if (!rafId) {
        rafId = requestAnimationFrame(renderLoop);
      }
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
      isHovering = false;
      if (!rafId) {
        rafId = requestAnimationFrame(renderLoop);
      }
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    return () => {
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const { mockScreen } = project;

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[650px] md:h-[760px] lg:h-[820px] grid place-items-center overflow-hidden [perspective:1600px] select-none interactive-target"
      data-interactive
    >
      {/* Stage Label & Note */}
      <div className="absolute top-6 left-4 md:top-10 md:left-8 z-10 mono text-[10px] md:text-[11px] text-[#aaa] tracking-widest uppercase">
        {project.stageLabel}
      </div>
      <div className="absolute bottom-6 right-4 md:bottom-10 md:right-8 z-10 mono text-[10px] md:text-[11px] text-[#777] text-right tracking-widest uppercase whitespace-pre-line hidden sm:block">
        {project.stageNote}
      </div>

      {/* Monitor Mockup */}
      <div
        ref={monitorRef}
        className="relative w-[92vw] sm:w-[84vw] md:w-[76vw] max-w-[950px] h-[58vw] sm:h-[50vw] md:h-[47vw] max-h-[560px] drop-shadow-[0_45px_70px_rgba(0,0,0,0.9)] will-change-transform"
        style={{
          transform: 'rotateX(8deg) rotateY(-9deg) rotateZ(-1deg)',
        }}
      >
        {/* Monitor Outer Frame */}
        <div className="absolute inset-0 border-[8px] md:border-[10px] border-[#191919] rounded-[14px] bg-[#101010] shadow-[inset_0_0_0_1px_#3b3936,0_0_0_1px_#111]">
          {/* Inner Screen */}
          <div className="absolute inset-[6px] md:inset-[10px] bg-[#0c0c0c] rounded-[4px] overflow-hidden flex flex-col">
            {/* Window Topbar */}
            <div className="h-7 md:h-8 border-b border-[#272727] flex items-center gap-1.5 px-3 bg-[#111]">
              <span className="w-2 h-2 rounded-full bg-[#444]" />
              <span className="w-2 h-2 rounded-full bg-[#444]" />
              <span className="w-2 h-2 rounded-full bg-[#444]" />
            </div>

            {/* Mock Navigation */}
            <div className="h-12 md:h-14 flex items-center justify-between px-4 md:px-6 border-b border-[#252525]">
              <strong className="font-bold tracking-tight text-sm md:text-base text-[#f4f0e9]">
                {mockScreen.brand}
              </strong>
              <div className="flex gap-3 md:gap-4 text-[8px] md:text-[10px] text-[#777] mono">
                {mockScreen.tabs.map((tab) => (
                  <span key={tab} className="hover:text-[#aaa] transition-colors">
                    {tab}
                  </span>
                ))}
              </div>
            </div>

            {/* Mock Content Body */}
            <div className="p-3 md:p-5 flex-1 grid grid-cols-1 md:grid-cols-[1.3fr_0.7fr] gap-3 md:gap-4 overflow-y-auto">
              {/* Left Column */}
              <div className="flex flex-col justify-between">
                <div>
                  <div className="mono text-[9px] md:text-[10px] text-[#777] mb-1">
                    {mockScreen.subtitle}
                  </div>
                  <h4 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-semibold tracking-tighter leading-tight text-[#f4f0e9]">
                    {mockScreen.headlineMain} <br />
                    <i className="text-[#ff4b25] not-italic">{mockScreen.headlineHighlight}</i>
                  </h4>
                </div>

                {/* Dynamic Left Column Graphics */}
                {mockScreen.type === 'expenses' && (
                  <div className="flex items-end gap-2 h-16 md:h-24 mt-4">
                    {['35%', '58%', '42%', '82%', '62%', '92%'].map((height, i) => (
                      <div
                        key={i}
                        className="w-[12%] rounded-t-sm opacity-90 transition-all hover:opacity-100"
                        style={{
                          height,
                          background: 'linear-gradient(to top, #7b1f0f, #ff542b)',
                        }}
                      />
                    ))}
                  </div>
                )}

                {mockScreen.type === 'kitchen' && mockScreen.kitchenMetrics && (
                  <div className="grid grid-cols-2 gap-2 mt-3">
                    <div className="border border-[#302e2b] rounded-lg p-2.5 bg-gradient-to-br from-[#171412] to-[#0c0c0c]">
                      <span className="text-[9px] text-[#aaa] mono block mb-1">ACTIVE ORDERS</span>
                      <span className="text-xl md:text-2xl font-bold text-[#f4f0e9]">
                        {mockScreen.kitchenMetrics.activeOrders}
                      </span>
                    </div>
                    <div className="border border-[#302e2b] rounded-lg p-2.5 bg-gradient-to-br from-[#171412] to-[#0c0c0c]">
                      <span className="text-[9px] text-[#aaa] mono block mb-1">READY</span>
                      <span className="text-xl md:text-2xl font-bold text-[#ff4b25]">
                        0{mockScreen.kitchenMetrics.readyOrders}
                      </span>
                    </div>
                  </div>
                )}

                {mockScreen.type === 'ai-research' && mockScreen.ragPipeline && (
                  <div className="border border-[#302e2b] rounded-lg p-3 bg-gradient-to-br from-[#171412] to-[#0c0c0c] mt-3">
                    <div className="mono text-[9px] text-[#777]">PROMPT QUERY</div>
                    <div className="text-xs text-[#bbb] mt-1">{mockScreen.ragPipeline.userPrompt}</div>
                    <div className="h-[1px] bg-[#373431] my-2" />
                    <div className="mono text-[9px] text-[#ff4b25]">AI RETRIEVAL OUTPUT</div>
                    <div className="text-xs text-[#aaa] mt-1">{mockScreen.ragPipeline.aiResponse}</div>
                  </div>
                )}
              </div>

              {/* Right Column / Mockcard: Visible & Stackable on All Devices */}
              <div className="border border-[#302e2b] rounded-lg p-3 md:p-4 bg-gradient-to-br from-[#171412] to-[#0c0c0c] flex flex-col justify-between text-xs">
                {mockScreen.type === 'expenses' && mockScreen.metrics && (
                  <>
                    <div>
                      <h5 className="mono text-[10px] text-[#aaa] mb-2">{mockScreen.cardTitle}</h5>
                      <div className="text-2xl md:text-3xl font-bold text-[#f4f0e9]">
                        {mockScreen.metrics.primaryValue}
                      </div>
                      <div className="h-[1px] bg-[#373431] my-3" />
                    </div>
                    <div className="space-y-2">
                      {mockScreen.metrics.items?.map((item) => (
                        <div key={item.label}>
                          <div className="mono text-[9px] text-[#aaa] flex justify-between">
                            <span>{item.label}</span>
                            <span>{item.width}</span>
                          </div>
                          <div className="h-1.5 bg-[#252525] rounded-full mt-1 overflow-hidden">
                            <div
                              className="h-full bg-[#d14a2a] rounded-full"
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
                    <h5 className="mono text-[10px] text-[#aaa] mb-2">{mockScreen.cardTitle}</h5>
                    <div className="space-y-2 font-mono text-[10px] text-[#bbb]">
                      {mockScreen.kitchenMetrics.queue.map((item, idx) => (
                        <React.Fragment key={item}>
                          <div className="py-1">{item}</div>
                          {idx < mockScreen.kitchenMetrics!.queue.length - 1 && (
                            <div className="h-[1px] bg-[#373431]" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </>
                )}

                {mockScreen.type === 'ai-research' && mockScreen.ragPipeline && (
                  <>
                    <h5 className="mono text-[10px] text-[#aaa] mb-2">{mockScreen.cardTitle}</h5>
                    <div className="space-y-1.5 mono text-[9px] text-[#bbb]">
                      {mockScreen.ragPipeline.pipelineStages.map((stage, idx) => (
                        <React.Fragment key={stage}>
                          <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#ff4b25]" />
                            <span>{stage}</span>
                          </div>
                          {idx < mockScreen.ragPipeline!.pipelineStages.length - 1 && (
                            <div className="h-[1px] bg-[#272523]" />
                          )}
                        </React.Fragment>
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
          className="absolute top-[99%] left-1/2 -translate-x-1/2 w-[140px] md:w-[180px] h-[80px] md:h-[110px] drop-shadow-[0_20px_20px_#000]"
          style={{
            background: 'linear-gradient(90deg, #141414, #282828, #121212)',
            clipPath: 'polygon(42% 0, 58% 0, 78% 100%, 22% 100%)',
          }}
          aria-hidden="true"
        />
        <div
          className="absolute top-[calc(99%+65px)] md:top-[calc(99%+90px)] left-1/2 -translate-x-1/2 w-[240px] md:w-[310px] h-[14px] md:h-[16px] bg-[#1b1b1b] rounded-full shadow-[0_5px_30px_#000]"
          aria-hidden="true"
        />
      </div>

      {/* Laptop Mockup */}
      <div
        ref={laptopRef}
        className="absolute w-[56vw] sm:w-[48vw] md:w-[43vw] max-w-[520px] h-[38vw] sm:h-[33vw] md:h-[29vw] max-h-[330px] right-[4%] md:right-[9%] bottom-[5%] md:bottom-[7%] z-20 drop-shadow-[0_35px_35px_rgba(0,0,0,0.9)] will-change-transform"
        style={{
          transform: 'rotateX(8deg) rotateY(-18deg) rotateZ(-3deg)',
        }}
      >
        {/* Laptop Screen Upper Frame */}
        <div className="absolute left-[4%] right-[4%] top-0 h-[78%] bg-[#111] border-[6px] md:border-[8px] border-[#191919] rounded-t-[10px] rounded-b-[3px] shadow-[inset_0_0_0_1px_#45413d] overflow-hidden">
          <div
            className="absolute inset-[5px] md:inset-[7px]"
            style={{ background: project.laptopGlow }}
          />
        </div>
        {/* Laptop Base & Trackpad */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[24%] rounded-[4px]"
          style={{
            background: 'linear-gradient(#242424, #111)',
            clipPath: 'polygon(5% 0, 95% 0, 100% 100%, 0 100%)',
          }}
        >
          <div className="absolute w-[25%] h-[35%] left-[37.5%] top-[20%] border border-[#3b3937] rounded-[3px]" />
        </div>
      </div>
    </div>
  );
};
