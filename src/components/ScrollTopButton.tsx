import * as React from 'react';
import { FC } from 'react';
import { useScrollPosition } from '../hooks/useScrollPosition';

export const ScrollTopButton: FC<Record<string, never>> = () => {
  const scrollY = useScrollPosition();
  const isVisible = scrollY > 200;

  return (
    <a
      href="#about"
      aria-label="Scroll to top"
      className={`fixed bottom-6 right-6 z-40 w-11 h-11 rounded-xl flex items-center justify-center bg-[#0b3b3a]/90 backdrop-blur-sm border border-[#8fd9b8]/35 text-[#3be08f] hover:bg-[#0e5a50] hover:border-[#3be08f] shadow-lg transition-all duration-200 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
      }`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={18}
        height={18}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </a>
  );
};
