import React, { useEffect, useState } from 'react';

interface Chapter {
  id: string;
  number: string;
  label: string;
}

const chapters: Chapter[] = [
  { id: 'intro', number: '01', label: 'Identity' },
  { id: 'about', number: '02', label: 'About' },
  { id: 'work', number: '03', label: 'Work' },
  { id: 'credentials', number: '04', label: 'Credentials' },
  { id: 'contact', number: '05', label: 'Contact' },
];

export const ChapterRail: React.FC = () => {
  const [activeId, setActiveId] = useState('intro');

  useEffect(() => {
    const elements = chapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -45% 0px', threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Chapter progress"
      className="hidden xl:flex fixed right-[2.2vw] top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
    >
      {chapters.map((chapter) => {
        const isActive = activeId === chapter.id;
        return (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            className="group flex items-center gap-2.5 py-0.5"
            aria-label={`Jump to ${chapter.label}`}
          >
            <span
              className={`index-label transition-opacity duration-200 ${
                isActive
                  ? 'opacity-100 text-[#f4f0e9]'
                  : 'opacity-0 group-hover:opacity-80 text-[#96918a]'
              }`}
            >
              {chapter.number}
            </span>
            <span
              className={`block h-[1.5px] transition-all duration-300 ${
                isActive
                  ? 'w-6 bg-[#ff4b25]'
                  : 'w-3 bg-[#3a3733] group-hover:w-5 group-hover:bg-[#96918a]'
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
};
