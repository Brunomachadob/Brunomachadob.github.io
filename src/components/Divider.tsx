import * as React from 'react';
import { FC, PropsWithChildren } from 'react';

export const Divider: FC<PropsWithChildren<Record<string, never>>> = () => (
  <div className="h-px w-full bg-[#8fd9b8]/15" />
);
