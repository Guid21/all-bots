import cn from 'classnames';
import { motion, type HTMLMotionProps } from 'framer-motion';

type HrProps = {
  className?: string;
} & HTMLMotionProps<'hr'>;
export const Hr = ({ className, ...props }: HrProps) => {
  return (
    <motion.hr
      {...props}
      className={cn('w-full text-[var(--color-divider)]', className)}
    />
  );
};
