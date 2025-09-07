import cn from 'classnames';
import { Logo } from '../Logo';

type MenuProps = {
  className?: string;
};
export const Menu = ({ className }: MenuProps) => {
  return (
    <div className={cn(className, 'w-full py-4 px-2 flex')}>
      <Logo />
    </div>
  );
};
