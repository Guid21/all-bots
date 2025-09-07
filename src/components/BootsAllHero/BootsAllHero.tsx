import cn from 'classnames';
import { BackgroundWrapper } from './BackgroundWrapper';
import { Menu } from './Menu';
import { Hr } from '../../ui/Hr';
import { HeroContent } from './HeroContent';
import { HeroIllustration } from './HeroIllustration';

type BootsAllHeroProps = {
  className?: string;
};

export const BootsAllHero = ({ className }: BootsAllHeroProps) => {
  return (
    <div>
      <div className="flex min-[1138px]:hidden items-center justify-center h-screen text-center text-lg text-red-500">
        Your display is not supported ❌
      </div>
      <div
        className={cn(
          'hidden min-[1138px]:flex items-center leading-[normal] relative',
          className
        )}
      >
        <BackgroundWrapper>
          <div className="mx-4 my-2 flex flex-col gap-2">
            <Menu className="z-20" />
            <Hr className="z-20" />
            <HeroContent className="z-20" />
            <HeroIllustration className="z-10" />
          </div>
        </BackgroundWrapper>
      </div>
    </div>
  );
};
