import * as React from 'react';
import { FC, PropsWithChildren } from 'react';

export const Link: FC<
  PropsWithChildren<{
    title: string;
    href: string;
    target?: string;
    includeLinkIcon?: boolean;
    className?: string;
  }>
> = ({ title, href, target, includeLinkIcon = true, className = '', children }) => {
  const resolvedTarget = target || '_blank';
  const rel = resolvedTarget === '_self' ? undefined : 'noopener noreferrer';

  return (
    <a
      title={title}
      href={href}
      target={resolvedTarget}
      rel={rel}
      className={`text-[#3be08f] hover:text-[#7af0b8] transition-colors ${
        includeLinkIcon
          ? 'underline decoration-[#3be08f]/35 underline-offset-4 hover:decoration-[#7af0b8]'
          : ''
      } ${className}`}
    >
      {children}
      {includeLinkIcon && (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={12}
          height={12}
          className="inline-block w-3 h-3 ml-1 -mt-0.5 align-middle"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            stroke="currentColor"
            d="M10.0002 5H8.2002C7.08009 5 6.51962 5 6.0918 5.21799C5.71547 5.40973 5.40973 5.71547 5.21799 6.0918C5 6.51962 5 7.08009 5 8.2002V15.8002C5 16.9203 5 17.4801 5.21799 17.9079C5.40973 18.2842 5.71547 18.5905 6.0918 18.7822C6.5192 19 7.07899 19 8.19691 19H15.8031C16.921 19 17.48 19 17.9074 18.7822C18.2837 18.5905 18.5905 18.2839 18.7822 17.9076C19 17.4802 19 16.921 19 15.8031V14M20 9V4M20 4H15M20 4L13 11"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </a>
  );
};
