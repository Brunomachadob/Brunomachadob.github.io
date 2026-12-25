import * as React from 'react';
import { FC, PropsWithChildren } from 'react';
import { Link } from './Link';
import { TehcnologyList } from './TechnologyList';

export const Project: FC<
  PropsWithChildren<{
    pinned?: boolean;
    className?: string;
  }>
> = ({ pinned = false, className = '', children }) => {
  return (
    <article
      className={`pines-card pines-card-interactive group p-6 flex flex-col gap-3.5 ${
        pinned ? 'pines-card-pinned md:col-span-2' : ''
      } ${className}`}
    >
      {pinned && (
        <div
          className="inline-flex items-center gap-1.5 self-start -mb-1 px-2.5 py-0.5 rounded-full bg-[#3be08f]/12 border border-[#3be08f]/30 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-[#3be08f]"
          aria-label="Pinned project"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-3.5 h-3.5 shrink-0 rotate-45"
            aria-hidden="true"
          >
            <path d="M12 17v5" />
            <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
          </svg>
          <span>Pinned</span>
        </div>
      )}
      {children}
    </article>
  );
};

export const ProjectTitle: FC<
  PropsWithChildren<{
    href: string;
    technologies?: string[];
    className?: string;
  }>
> = ({ href, technologies, className = '', children }) => {
  return (
    <div className="flex flex-col gap-3">
      <Link
        title={typeof children === 'string' ? children : ''}
        href={href}
        includeLinkIcon={false}
        className={`flex items-start justify-between gap-3 font-brand text-lg font-bold text-[#eafff5] group-hover:text-[#3be08f] no-underline ${className}`}
      >
        <span>{children}</span>
        <span
          className="text-xl leading-none text-[#3be08f] transition-transform duration-150 group-hover:translate-x-1 shrink-0"
          aria-hidden="true"
        >
          &rarr;
        </span>
      </Link>
      {technologies && <TehcnologyList technologies={technologies} />}
    </div>
  );
};

export const ProjectBody: React.FC<
  React.PropsWithChildren<{
    className?: string;
  }>
> = ({ className = '', children }) => {
  return (
    <div
      className={`text-sm text-[#cdeee0] leading-relaxed space-y-2 [&_ul]:space-y-1 [&_ul]:mt-2 [&_li]:text-[#bfe6d5] [&_input[type=checkbox]]:accent-[#3be08f] ${className}`}
    >
      {children}
    </div>
  );
};
