import React from 'react';

interface TagProps {
  label: string;
}

export const Tag: React.FC<TagProps> = ({ label }) => {
  return (
    <span className="border border-[#363431] px-3 py-1.5 rounded-full font-mono text-[9px] text-[#aaa] tracking-wider uppercase transition-colors hover:border-[#ff4b25] hover:text-[#f4f0e9]">
      {label}
    </span>
  );
};
