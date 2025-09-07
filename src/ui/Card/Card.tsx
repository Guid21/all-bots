import type { ReactNode } from 'react';

type CardProps = {
  children?: ReactNode;
};

export const Card = ({ children }: CardProps) => {
  return (
    <div className="relative overflow-clip rounded-[20px] border border-0 bg-[var(--color-bg)] w-[1138px] h-[884px]">
      <div className="absolute top-0 bottom-0 left-0 right-0 rounded-[20px] border border-solid border-[var(--color-border)]" />
      {children}
    </div>
  );
};
