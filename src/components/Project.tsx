import * as React from 'react';
import { FC, PropsWithChildren } from 'react';
import { Link } from './Link';
import { TehcnologyList } from './TechnologyList';

export const Project: FC<PropsWithChildren> = ({ children }) => {
  return (
    <article className="pines-card pines-card-interactive group p-6 flex flex-col gap-3.5">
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
