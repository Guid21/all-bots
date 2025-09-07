import { motion, useAnimation } from 'framer-motion';
import { useEffect } from 'react';

const timing = [
  // 1
  0.4,
  // 2
  0.4,
  // 3
  0.4,
  // 4
  0.4,
  // 5
  0.8,
];

export const Trade = () => {
  const wrapperControls = useAnimation();
  const charControls = useAnimation();
  const autoRobotPointControls = useAnimation();
  const bPointControls = useAnimation();
  const sPointControls = useAnimation();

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
          translate: '-162px -53px',
          top: 0,
          right: 0,
          scale: 1.0612,
        });
        charControls.set({
          translateX: 0,
        });
        autoRobotPointControls.set({
          translate: '0px 20px',
        });
        bPointControls.set({
          translate: '0px 20px',
        });
        sPointControls.set({
          translate: '0px 20px',
        });

        // Steps
        // 1
        await Promise.all([
          wrapperControls.start({
            translate: '-153px -53px',
            scale: 1.086,
            transition: {
              type: 'tween',
              ease: 'backInOut',
              duration: timing[0],
            },
          }),
          charControls.start({
            translateX: -61,
            transition: {
              type: 'tween',
              ease: 'backInOut',
              duration: timing[0],
            },
          }),
          autoRobotPointControls.start({
            translate: '0px 0px',
            transition: {
              type: 'tween',
              ease: 'backInOut',
              delay: timing[0],
              duration: timing[0],
            },
          }),
        ]);

        // 2
        await Promise.all([
          wrapperControls.start({
            translate: '-131px -53px',
            scale: 0.971,
            transition: {
              type: 'tween',
              ease: 'backInOut',
              duration: timing[1],
            },
          }),
          charControls.start({
            translateX: -220,
            transition: {
              type: 'tween',
              ease: 'backInOut',
              duration: timing[1],
            },
          }),
          bPointControls.start({
            translate: '0px 0px',
            transition: {
              type: 'tween',
              ease: 'backInOut',
              delay: timing[1],
              duration: timing[1],
            },
          }),
        ]);

        // 3
        await Promise.all([
          wrapperControls.start({
            translate: '-149px -22px',
            scale: 0.971,
            transition: {
              type: 'tween',
              ease: 'backInOut',
              duration: timing[2],
            },
          }),
          charControls.start({
            translateX: -307,
            transition: {
              type: 'tween',
              ease: 'backInOut',
              duration: timing[2],
            },
          }),
          sPointControls.start({
            translate: '0px 0px',
            transition: {
              type: 'tween',
              ease: 'backInOut',
              delay: timing[2],
              duration: timing[2],
            },
          }),
        ]);

        // 4
        await Promise.all([
          wrapperControls.start({
            translate: '-161px 11px',
            scale: 1,
            transition: {
              type: 'tween',
              ease: 'backInOut',
              duration: timing[3],
            },
          }),
          charControls.start({
            translateX: -388,
            transition: {
              type: 'tween',
              ease: 'backInOut',
              duration: timing[3],
            },
          }),
        ]);

        // 5
        await Promise.all([
          wrapperControls.start({
            translate: '-162px -53px',
            scale: 1.0612,
            transition: {
              type: 'tween',
              ease: 'backInOut',
              duration: timing[4],
            },
          }),
          charControls.start({
            translateX: -467,
            transition: {
              type: 'tween',
              ease: 'backInOut',
              duration: timing[4],
            },
          }),
        ]);
      }
    };
    runAnimation();

    return () => {
      isActive = false;
    };
  }, [
    autoRobotPointControls,
    bPointControls,
    charControls,
    sPointControls,
    wrapperControls,
  ]);
  return (
    <motion.div
      animate={wrapperControls}
      className="w-[508px] h-[295px] overflow-hidden absolute top-0 right-0 transform translate-x-[-162px] translate-y-[-53px]"
    >
      <motion.img
        src="/GG3.webp"
        alt="chart"
        animate={charControls}
        className="min-w-[1399px] h-[278px] absolute"
      />
      <motion.div
        animate={charControls}
        className="min-w-[1399px] h-[278px] relative top-0 left-0"
      >
        <motion.svg
          animate={sPointControls}
          fill="none"
          height="33"
          viewBox="0 0 33 33"
          width="33"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute left-[767.45px] top-[57.15px] transform translate-y-[20px]"
        >
          <rect
            fill="#F14F5D"
            fillOpacity="0.64"
            height="31.0882"
            rx="15.5441"
            width="31.0882"
            x="0.5"
            y="0.5"
          />
          <rect
            height="31.0882"
            rx="15.5441"
            stroke="#F14F5D"
            width="31.0882"
            x="0.5"
            y="0.5"
          />
          <path
            d="M16.5331 17.0479L14.5751 16.6519C12.3091 16.1899 10.1531 14.9139 10.1531 12.2299C10.1531 9.21594 13.2771 7.80794 15.9831 7.80794C18.9311 7.80794 21.4171 9.14994 22.0551 12.3619H19.6351C19.1071 10.4919 17.3911 9.89795 15.8731 9.89795C14.7071 9.89795 12.7051 10.4479 12.7051 12.1199C12.7051 13.4399 13.7391 14.1219 15.1251 14.4079L17.0171 14.8039C19.5691 15.3319 22.3631 16.2779 22.3631 19.5119C22.3631 22.6799 19.3051 24.3299 16.2251 24.3299C12.5511 24.3299 10.0211 22.2839 9.66909 18.9399H12.1331C12.5951 21.1399 14.0471 22.2399 16.3131 22.2399C18.4031 22.2399 19.8331 21.2719 19.8331 19.7099C19.8331 18.0599 18.2271 17.3999 16.5331 17.0479Z"
            fill="white"
          />
        </motion.svg>
        <motion.svg
          animate={bPointControls}
          fill="none"
          height="33"
          viewBox="0 0 33 33"
          width="33"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute left-[692.95px] top-[200.79px] transform translate-y-[20px]"
        >
          <rect
            fill="#19ECB7"
            fillOpacity="0.37"
            height="31.0882"
            rx="15.5441"
            width="31.0882"
            x="0.5"
            y="0.5"
          />
          <rect
            height="31.0882"
            rx="15.5441"
            stroke="#19ECB7"
            width="31.0882"
            x="0.5"
            y="0.5"
          />
          <path
            d="M10.435 24.0439V8.09394H16.309C19.235 8.09394 21.963 8.86394 21.963 12.0979C21.963 13.5939 21.237 14.9579 20.203 15.5519C21.633 16.1899 22.601 17.2899 22.601 19.3359C22.601 22.7239 20.027 24.0439 16.771 24.0439H10.435ZM12.943 16.7839V21.9759H16.837C18.971 21.9759 20.027 21.0299 20.027 19.3359C20.027 17.5759 18.993 16.7839 16.705 16.7839H12.943ZM12.943 10.1619V14.8479H16.617C18.355 14.8479 19.433 14.1439 19.433 12.4059C19.433 10.8879 18.289 10.1619 16.617 10.1619H12.943Z"
            fill="white"
          />
        </motion.svg>
        <motion.img
          animate={autoRobotPointControls}
          src="/auto-robot-point.webp"
          alt="auto"
          className="absolute left-[515px] top-[157px] w-[50px] h-[74px] transform translate-y-[20px]"
        />
      </motion.div>
    </motion.div>
  );
};
