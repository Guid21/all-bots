import { motion, type HTMLMotionProps } from 'framer-motion';
import { Filter } from './animations/Filter';
import { Trade } from './animations/Trade';
import { Strategy } from './animations/Strategy';
import { Step, DELAY, DURATION } from './constants';
import { useEffect, useState } from 'react';

type TradingSphereProps = {
  step: Step;
} & HTMLMotionProps<'div'>;

export const TradingSphere = ({
  step = Step.Filter,
  ...props
}: TradingSphereProps) => {
  const [delay, setDelay] = useState((DURATION + DELAY) * 1000);

  useEffect(() => {
    setDelay(0);
  }, []);
  return (
    <motion.div
      className="relative overflow-visible w-[306px] h-[305px]"
      {...props}
    >
      <img
        src="/trading-sphere.webp"
        alt="trading sphere"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full shadow-[0_4px_60px_5px_#010101] rounded-[306px]"
      />
      <div className="rounded-[306px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full overflow-hidden">
        {step === Step.Filter && <Filter delay={delay} />}
        {step === Step.Strategy && <Strategy />}
        {step === Step.Trade && <Trade />}
      </div>
    </motion.div>
  );
};
