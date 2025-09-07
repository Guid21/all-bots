import { motion, useAnimation } from 'framer-motion';
import { AutorobotToggle } from '../../AutorobotToggle';
import { useEffect, useState } from 'react';

export const timing = [
  // 1
  0.9,
  // 2
  0.5,
  // 3
  0.9,
  // 4
  0.5,
  // 5
  0.5,
  // 6
  0.9,
];

export const Strategy = () => {
  const wrapperControls = useAnimation();
  const bdControls = useAnimation();
  const tpControls = useAnimation();
  const strControls = useAnimation();
  const str3Controls = useAnimation();
  const autobotToggleControls = useAnimation();

  const [isActiveAutobotToggle, setActiveAutobotToggle] = useState(false);

  useEffect(() => {
    let isActive = true;

    const runAnimation = async () => {
      // Default delay
      // await new Promise((resolve) => {
      //   setTimeout(resolve, 1000);
      // });

      while (isActive) {
        // Set State
        wrapperControls.set({
          scale: 1,
          top: 90,
          filter: 'none',
        });
        bdControls.set({
          opacity: 1,
        });
        tpControls.set({
          opacity: 1,
        });
        strControls.set({
          left: 285.02,
          translateX: 0,
          top: 0,
          opacity: 0,
        });
        str3Controls.set({
          left: 205.02,
          top: 0,
          opacity: 0,
        });
        autobotToggleControls.set({
          left: '50%',
          top: 142,
          opacity: 0,
        });

        // Steps
        // 1
        await Promise.all([
          tpControls.start({
            translateY: -51.5,
            transition: {
              duration: timing[0],
              type: 'tween',
              ease: 'backInOut',
            },
          }),
          bdControls.start({
            translateY: 51.5,
            transition: {
              duration: timing[0],
              type: 'tween',
              ease: 'backInOut',
            },
          }),
          strControls.start({
            opacity: 1,
            transition: {
              duration: timing[0],
              type: 'tween',
              ease: 'backInOut',
            },
          }),
        ]);
        // 2

        await Promise.all([
          strControls.start({
            translateX: -80,
            transition: {
              duration: timing[1],
              type: 'tween',
              ease: 'backInOut',
            },
          }),
        ]);

        // 3
        await Promise.all([
          strControls.start({
            opacity: 0,
            transition: {
              duration: timing[2],
              type: 'tween',
              ease: 'backInOut',
            },
          }),
          str3Controls.start({
            opacity: 1,
            transition: {
              duration: timing[2],
              type: 'tween',
              ease: 'backInOut',
            },
          }),
        ]);

        // 4
        await Promise.all([
          wrapperControls.start({
            scale: 0.511,
            y: -91,
            filter: 'blur(5px)',
            transition: {
              duration: timing[3],
              type: 'tween',
              ease: 'backInOut',
            },
          }),
          autobotToggleControls.start({
            opacity: 1,
            translateY: '-25px',
            transition: {
              duration: timing[3],
              type: 'tween',
              ease: 'backInOut',
            },
          }),
        ]);

        // 5
        setActiveAutobotToggle(true);
        await new Promise((resolve) => {
          setTimeout(resolve, timing[4] * 1000);
        });

        // 6
        await Promise.all([
          autobotToggleControls.start({
            opacity: 1,
            translateY: '155px',
            transition: {
              duration: timing[5],
              type: 'tween',
              ease: 'backInOut',
            },
          }),
          wrapperControls.start({
            scale: 1,
            y: 0,
            transition: {
              duration: timing[5],
              type: 'tween',
              ease: 'backInOut',
            },
          }),
          str3Controls.start({
            opacity: 0,
            transition: {
              duration: timing[5],
              type: 'tween',
              ease: 'backInOut',
            },
          }),
          tpControls.start({
            translateY: 0,
            transition: {
              duration: timing[5],
              type: 'tween',
              ease: 'backInOut',
            },
          }),
          bdControls.start({
            translateY: 0,
            transition: {
              duration: timing[5],
              type: 'tween',
              ease: 'backInOut',
            },
          }),
          wrapperControls.start({
            filter: 'none',
            transition: {
              duration: timing[5],
              type: 'tween',
              ease: 'backInOut',
            },
          }),
        ]);
        // await new Promise((resolve) => {
        //   setTimeout(resolve, 1000000000);
        // });
      }
    };
    runAnimation();

    return () => {
      isActive = false;
    };
  }, [
    autobotToggleControls,
    bdControls,
    strControls,
    tpControls,
    str3Controls,
    wrapperControls,
  ]);
  return (
    <>
      <motion.div
        animate={wrapperControls}
        className="absolute left-1/2 top-[90px] w-[509px] h-[176px]"
        style={{ x: '-50%' }}
      >
        <motion.img
          animate={bdControls}
          src="/BD.webp"
          alt="Strategy"
          className="absolute left-1/2 -translate-x-1/2 w-[509px]"
        />
        <motion.img
          animate={tpControls}
          src="/TP.webp"
          alt="Strategy"
          className="absolute left-1/2 -translate-x-1/2 w-[504px]"
        />
        <motion.img
          animate={strControls}
          src="/STR.webp"
          alt="Strategy"
          className="absolute top-0 transform translate-y-[16%] w-[180px] h-[44.33px] opacity-0"
        />
        <motion.img
          animate={str3Controls}
          src="/STR-3.webp"
          alt="Strategy"
          className="absolute top-0 transform translate-y-[16%] w-[180px] h-[44.33px] opacity-0"
        />
      </motion.div>
      <AutorobotToggle
        className="absolute left-1/2 top-[142px] opacity-0"
        style={{
          x: '-50%',
        }}
        active={isActiveAutobotToggle}
        animate={autobotToggleControls}
        duration={timing[4]}
      />
    </>
  );
};
