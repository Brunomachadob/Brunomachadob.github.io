import * as React from 'react';
import { FC, PropsWithChildren } from 'react';
import { subtractDates } from '../utils/subtractDates';
import { TehcnologyList } from './TechnologyList';

export const Experience: FC<
  PropsWithChildren<{
    position: string;
    company: string;
    location: string;
    startDate: Date;
    endDate?: Date;
    technologies?: string[];
  }>
> = ({ position, company, location, startDate, endDate, technologies, children }) => {
  const todaysDate = new Date();
  const { years, months } = subtractDates(
    endDate || new Date(todaysDate.getFullYear(), todaysDate.getMonth(), 1),
    startDate,
  );

  const dateFormatOpts = { month: 'short' as const, year: 'numeric' as const };
  const formattedStartDate = startDate.toLocaleString('en-US', dateFormatOpts);
  const formattedEndDate =
    (endDate && endDate.toLocaleString('en-US', dateFormatOpts)) || 'Present';
  const formattedPeriod =
    `${years > 0 ? `${years} yrs` : ''} ${months > 0 ? `${months} mos` : ''}`.trim();

  return (
    <article className="pines-card p-6 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
        <h3 className="font-brand text-lg sm:text-xl font-bold text-[#eafff5]">
          {position} <span className="text-[#3be08f]">@ {company}</span>
        </h3>
        <p className="text-xs sm:text-sm text-[#8fd9b8] shrink-0">
          {`${formattedStartDate} – ${formattedEndDate} · ${formattedPeriod} · ${location}`}
        </p>
      </div>
      {children && (
        <div className="mt-4 space-y-2.5 text-[0.95rem] text-[#cdeee0] leading-relaxed">
          {children}
        </div>
      )}
      {technologies && (
        <div className="mt-5 pt-4 border-t border-[#8fd9b8]/15">
          <TehcnologyList technologies={technologies} />
        </div>
      )}
    </article>
  );
};
