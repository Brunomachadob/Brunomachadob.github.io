import * as React from 'react';
import { FC, PropsWithChildren } from 'react';

export const SectionTitle: FC<
  PropsWithChildren<{
    className?: string;
  }>
> = ({ className = '', children }) => {
  return (
    <h2 className={`flex items-center gap-3 mb-2 ${className}`}>
      <span className="w-2 h-2 bg-[#3be08f] shrink-0" aria-hidden="true" />
      <span className="pines-eyebrow shrink-0">{children}</span>
      <span className="h-px flex-1 bg-[#8fd9b8]/20" aria-hidden="true" />
    </h2>
  );
};

export const SectionSubTitle: FC<
  PropsWithChildren<{
    className?: string;
  }>
> = ({ className = '', children }) => {
  return <p className={`text-sm sm:text-base text-[#bfe6d5] mt-2 ${className}`}>{children}</p>;
};
