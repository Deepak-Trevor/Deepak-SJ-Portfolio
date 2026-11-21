import React from 'react';

const marqueeItems = ['BUILD', 'LEARN', 'ITERATE', 'BUILD', 'LEARN', 'ITERATE', 'BUILD', 'LEARN', 'ITERATE'];

export const MarqueeSection: React.FC = () => {
  return (
    <div className="border-y border-[#242321] overflow-hidden py-3.5 whitespace-nowrap bg-[#050505] select-none" aria-hidden="true">
      <div className="animate-marquee flex items-center">
        {marqueeItems.map((word, index) => (
          <span key={`a-${index}`} className="text-lg md:text-xl text-[#c7c1b9] mr-12 font-medium tracking-wide">
            {word} <b className="text-[#ff4b25] ml-2">✦</b>
          </span>
        ))}
        {marqueeItems.map((word, index) => (
          <span key={`b-${index}`} className="text-lg md:text-xl text-[#c7c1b9] mr-12 font-medium tracking-wide">
            {word} <b className="text-[#ff4b25] ml-2">✦</b>
          </span>
        ))}
      </div>
    </div>
  );
};
