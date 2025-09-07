import {
  motion,
  useAnimation,
  type SVGMotionProps,
  type TargetAndTransition,
} from 'framer-motion';
import { useEffect, useMemo } from 'react';
import cn from 'classnames';
import { layoutTokens } from '../helpers/filterTokens';

const Radar = (props: SVGMotionProps<SVGSVGElement>) => {
  return (
    <motion.svg
      width={306}
      height={306}
      viewBox="0 0 273 275"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g filter="url(#filter0_df_3041_14906)">
        <path
          d="M264.928 154.523C259.892 185.774 243.9 214.214 219.813 234.753C195.727 255.293 165.117 266.591 133.463 266.626L133.313 133.313L264.928 154.523Z"
          fill="url(#paint0_radial_3041_14906)"
          shapeRendering="crispEdges"
        />
      </g>
      <defs>
        <filter
          id="filter0_df_3041_14906"
          x="125.313"
          y="125.313"
          width="147.615"
          height="149.313"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity={0} result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dy={4} />
          <feGaussianBlur stdDeviation={2} />
          <feComposite in2="hardAlpha" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_3041_14906"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect1_dropShadow_3041_14906"
            result="shape"
          />
          <feGaussianBlur
            stdDeviation={4}
            result="effect2_foregroundBlur_3041_14906"
          />
        </filter>
        <radialGradient
          id="paint0_radial_3041_14906"
          cx={0}
          cy={0}
          r={1}
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(135.027 173.878) rotate(45.3297) scale(117.027)"
        >
          <stop stopColor="#19ECB7" stopOpacity="0.5" />
          <stop offset="0.372849" stopColor="#19ECB7" stopOpacity="0.252381" />
          <stop offset="0.801428" stopColor="#19ECB7" stopOpacity={0} />
          <stop offset={1} stopColor="#19ECB7" stopOpacity={0} />
        </radialGradient>
      </defs>
    </motion.svg>
  );
};

export const timing = [
  // 1
  0.8,
  // 2
  0.5,
  // 3
  0.3,
  // 4
  0.8,
  // 5
  0.5,
  // 6
  0.5,
  // 7
  0.5,
  // 8
  0.6,
  // 9
  0.6,
  // 10
  0.6,
  // 11
  0.6,
  // 12
  0.6,
  // 13
  0.6,
  // 14
  0.6,
  // 15
  0.6,
  // 16
  0.6,
  // 17
  0.6,
  // 18
  0.8,
];

const xx1Steps: TargetAndTransition[] = [
  // 1
  {
    transition: {
      delay: timing[0],
    },
  },
  // 2
  {
    left: -173,
    transition: {
      type: 'tween',
      ease: 'backInOut',
      duration: timing[1],
    },
  },
  // 3
  {
    transition: {
      duration: timing[2],
    },
  },
  // 4
  {
    transition: {
      duration: timing[3],
    },
  },
  // 5
  {
    left: -198,
    transition: {
      type: 'tween',
      ease: 'backInOut',
      duration: timing[4],
    },
  },
  // 6
  {
    left: -198,
    top: -12,
    transition: {
      type: 'tween',
      ease: 'backInOut',
      duration: timing[5],
    },
  },
  // 7
  {
    opacity: 0,
    left: -198,
    top: -12,
    transition: {
      type: 'tween',
      ease: 'backInOut',
      duration: timing[6],
    },
  },
];

const xx2Steps: TargetAndTransition[] = [
  // 1
  {
    transition: {
      delay: timing[0],
    },
  },
  // 2
  {
    left: -425,
    transition: {
      type: 'tween',
      ease: 'backInOut',
      duration: timing[1],
    },
  },
  // 3
  {
    transition: {
      duration: timing[2],
    },
  },
  // 4
  {
    transition: {
      duration: timing[3],
    },
  },
  // 5
  {
    left: -342,
    transition: {
      type: 'tween',
      ease: 'backInOut',
      duration: timing[4],
    },
  },
  // 6
  {
    left: -342,
    bottom: -12,
    transition: {
      type: 'tween',
      ease: 'backInOut',
      duration: timing[5],
    },
  },
  // 7
  {
    opacity: 0,
    left: -342,
    bottom: -12,
    transition: {
      type: 'tween',
      ease: 'backInOut',
      duration: timing[6],
    },
  },
];

type FilterProps = {
  delay: number;
};

export const Filter = ({ delay }: FilterProps) => {
  const xx1Controls = useAnimation();
  const xx2Controls = useAnimation();

  const xxXControls = useAnimation();
  const xxXActiveControls = useAnimation();
  const xxWalletControls = useAnimation();
  const xxWalletActiveControls = useAnimation();

  const token1Controls = useAnimation();
  const token2Controls = useAnimation();
  const token3Controls = useAnimation();
  const token4Controls = useAnimation();
  const token5Controls = useAnimation();
  const token6Controls = useAnimation();
  const token7Controls = useAnimation();
  const token8Controls = useAnimation();
  const token9Controls = useAnimation();
  const token10Controls = useAnimation();
  const token11Controls = useAnimation();
  const token12Controls = useAnimation();
  const token13Controls = useAnimation();
  const token14Controls = useAnimation();
  const token15Controls = useAnimation();
  const token16Controls = useAnimation();
  const token17Controls = useAnimation();
  const token18Controls = useAnimation();
  const token19Controls = useAnimation();
  const token20Controls = useAnimation();
  const token21Controls = useAnimation();
  const token22Controls = useAnimation();
  const token23Controls = useAnimation();
  const token24Controls = useAnimation();
  const token25Controls = useAnimation();
  const token26Controls = useAnimation();

  const choosersControls = useAnimation();
  const chooser1Controls = useAnimation();
  const chooser2Controls = useAnimation();
  const chooser3Controls = useAnimation();
  const chooser4Controls = useAnimation();
  const chooser5Controls = useAnimation();

  const switchControls = useAnimation();
  const switchLeverControls = useAnimation();

  const callsControls = useAnimation();
  const agentCardMetrics = useAnimation();
  const angelCallsControls = useAnimation();
  const ksmCallsControls = useAnimation();
  const pumpCallsControls = useAnimation();
  const starCallsControls = useAnimation();
  const starAltlCallsControls = useAnimation();

  const callsGroupControls = useAnimation();

  const autoBotButtonControls = useAnimation();

  const calls = useMemo(() => {
    return [
      {
        controls: ksmCallsControls,
        src: '/call-card-ksm.webp',
      },
      {
        controls: pumpCallsControls,
        src: '/call-card-pump.webp',
      },
      {
        controls: starCallsControls,
        src: '/call-card-star.webp',
      },
      {
        controls: starAltlCallsControls,
        src: '/call-card-star-alt.webp',
      },
      {
        controls: angelCallsControls,
        src: '/call-card-angel.webp',
      },
    ];
  }, [
    angelCallsControls,
    ksmCallsControls,
    pumpCallsControls,
    starAltlCallsControls,
    starCallsControls,
  ]);

  const choosers = useMemo(() => {
    return [
      {
        controls: chooser1Controls,
        src: '/CHOOSER-1.webp',
      },
      {
        controls: chooser2Controls,
        src: '/CHOOSER-2.webp',
      },
      {
        controls: chooser3Controls,
        src: '/CHOOSER-3.webp',
      },
      {
        controls: chooser4Controls,
        src: '/CHOOSER-4.webp',
      },
      {
        controls: chooser5Controls,
        src: '/CHOOSER-5.webp',
      },
    ];
  }, [
    chooser1Controls,
    chooser2Controls,
    chooser3Controls,
    chooser4Controls,
    chooser5Controls,
  ]);

  const tokens = useMemo(() => {
    return [
      {
        controls: token1Controls,
        src: '/tokens/1.webp',
      },
      {
        controls: token2Controls,
        src: '/tokens/2.webp',
      },
      {
        controls: token3Controls,
        src: '/tokens/3.webp',
      },
      {
        controls: token4Controls,
        src: '/tokens/4.webp',
      },
      {
        controls: token5Controls,
        src: '/tokens/5.webp',
      },
      {
        controls: token6Controls,
        src: '/tokens/6.webp',
      },
      {
        controls: token7Controls,
        src: '/tokens/7.webp',
      },
      {
        controls: token8Controls,
        src: '/tokens/8.webp',
      },
      {
        controls: token9Controls,
        src: '/tokens/9.webp',
      },
      {
        controls: token10Controls,
        src: '/tokens/10.webp',
      },
      {
        controls: token11Controls,
        src: '/tokens/11.webp',
      },
      {
        controls: token12Controls,
        src: '/tokens/12.webp',
      },
      {
        controls: token13Controls,
        src: '/tokens/13.webp',
      },
      {
        controls: token14Controls,
        src: '/tokens/14.webp',
      },
      {
        controls: token15Controls,
        src: '/tokens/15.webp',
      },
      {
        controls: token16Controls,
        src: '/tokens/16.webp',
      },
      {
        controls: token17Controls,
        src: '/tokens/17.webp',
      },
      {
        controls: token18Controls,
        src: '/tokens/18.webp',
      },
      {
        controls: token19Controls,
        src: '/tokens/19.webp',
      },
      {
        controls: token20Controls,
        src: '/tokens/20.webp',
      },
      {
        controls: token21Controls,
        src: '/tokens/21.webp',
      },
      {
        controls: token22Controls,
        src: '/tokens/22.webp',
      },
      {
        controls: token23Controls,
        src: '/tokens/23.webp',
      },
      {
        controls: token24Controls,
        src: '/tokens/24.webp',
      },
      {
        controls: token25Controls,
        src: '/tokens/25.webp',
      },
      {
        controls: token26Controls,
        src: '/tokens/26.webp',
      },
    ];
  }, [
    token1Controls,
    token2Controls,
    token3Controls,
    token4Controls,
    token5Controls,
    token6Controls,
    token7Controls,
    token8Controls,
    token9Controls,
    token10Controls,
    token11Controls,
    token12Controls,
    token13Controls,
    token14Controls,
    token15Controls,
    token16Controls,
    token17Controls,
    token18Controls,
    token19Controls,
    token20Controls,
    token21Controls,
    token22Controls,
    token23Controls,
    token24Controls,
    token25Controls,
    token26Controls,
  ]);

  const radarControls = useAnimation();

  useEffect(() => {
    let isActive = true;

    const runAnimation = async () => {
      // Default delay
      await new Promise((resolve) => {
        setTimeout(resolve, delay);
      });

      while (isActive) {
        // Set State
        autoBotButtonControls.set({
          opacity: 0,
        });
        callsGroupControls.set({
          opacity: 0,
          translateY: 0,
        });
        callsControls.set({
          top: -86,
          left: '50%',
          opacity: 0,
          translateX: '-11.5%',
          translateY: 0,
        });
        agentCardMetrics.set({
          top: 0,
          left: 0,
          opacity: 0,
        });
        calls.forEach((call) =>
          call.controls.set({
            bottom: 0,
            left: 0,
            opacity: 0,
            translateY: 0,
          })
        );
        switchControls.set({
          scale: 0,
          fill: '#434343',
          opacity: 0,
        });
        switchLeverControls.set({
          scale: 0,
          fill: '#FEFEFE',
          opacity: 0,
          translateX: 0,
        });
        choosers.map((chooser) =>
          chooser.controls.set({
            opacity: 0,
            translateX: 0,
          })
        );
        choosersControls.set({
          top: '50%',
          left: '50%',
          translateY: '-50%',
          translateX: '-50%',
        });
        chooser1Controls.set({
          scale: 0.1,
        });
        tokens.forEach((token) =>
          token.controls.set({
            x: 0,
            y: 0,
            scale: 1,
            opacity: 0,
            top: -25,
            left: '50%',
            translateY: '-50%',
          })
        );
        xxWalletControls.set({
          opacity: 1,
        });
        xxWalletActiveControls.set({
          opacity: 0,
        });
        xxXControls.set({
          opacity: 1,
        });
        xxXActiveControls.set({
          opacity: 0,
        });
        radarControls.set({
          opacity: 0,
          rotate: 0,
        });
        xx1Controls.set({
          left: -647,
          top: 47,
        });
        xx2Controls.set({
          left: 177,
          bottom: 47,
        });

        // Steps
        await Promise.all([
          xx1Controls.set(xx1Steps[0]),
          xx2Controls.set(xx2Steps[0]),
        ]);
        await Promise.all([
          xx1Controls.start(xx1Steps[1]),
          xx2Controls.start(xx2Steps[1]),
        ]);
        await Promise.all([
          xxWalletControls.start({
            opacity: 0,
            transition: {
              duration: timing[2],
            },
          }),
          xxWalletActiveControls.start({
            opacity: 1,
            transition: {
              duration: timing[2],
            },
          }),
        ]);
        await Promise.all([
          xxXControls.start({
            opacity: 0,
            transition: {
              duration: timing[3],
            },
          }),
          xxXActiveControls.start({
            opacity: 1,
            transition: {
              duration: timing[3],
            },
          }),
        ]);
        await Promise.all([
          xx1Controls.start(xx1Steps[4]),
          xx2Controls.start(xx2Steps[4]),
          radarControls.start({
            opacity: 1,
            rotate: 112,
            transition: {
              duration: timing[4],
            },
          }),
        ]);
        await Promise.all([
          xx1Controls.start(xx1Steps[5]),
          xx2Controls.start(xx2Steps[5]),
          ...tokens.map((token, index) =>
            token.controls.start({
              opacity: 0.25,
              top: `calc(0px + ${index * 12}px)`,
              left: '50%',
              translateX: '-50%',
              translateY: '-50%',
              transition: {
                duration: timing[5],
                type: 'tween',
                ease: 'backInOut',
              },
            })
          ),
          radarControls.start({
            opacity: 1,
            rotate: 208,
            transition: {
              duration: timing[5],
            },
          }),
        ]);
        await Promise.all([
          xx1Controls.start(xx1Steps[6]),
          xx2Controls.start(xx2Steps[6]),
          ...tokens.map((token) =>
            token.controls.start({
              opacity: 1,
              top: `50%`,
              left: '50%',
              translateX: '-50%',
              translateY: '-50%',
              transition: {
                duration: timing[6],
                type: 'tween',
                ease: 'backInOut',
              },
            })
          ),
          radarControls.start({
            opacity: 1,
            rotate: 291,
            transition: {
              duration: timing[6],
            },
          }),
        ]);
        await Promise.all([
          radarControls.start({
            opacity: 0,
            rotate: 430,
            transition: {
              duration: timing[7],
            },
          }),
          ...layoutTokens(tokens, 0, timing[7]),
          chooser1Controls.start({
            opacity: 1,
            scale: 1,
            transition: {
              duration: timing[7],
              type: 'tween',
              ease: 'backInOut',
            },
          }),
          switchControls.start({
            scale: 1,
            opacity: 1,
            top: 'calc(50% + 56px)',
            transition: {
              duration: timing[7],
              type: 'tween',
            },
          }),
          switchLeverControls.start({
            scale: 1,
            opacity: 1,
            top: 'calc(50% + 52px)',
            transition: {
              duration: timing[7],
              type: 'tween',
            },
          }),
        ]);
        await Promise.all([
          chooser1Controls.start({
            opacity: 0,
            transition: {
              duration: timing[8],
            },
          }),
          chooser2Controls.start({
            opacity: 1,
            transition: {
              duration: timing[8],
            },
          }),
          switchControls.start({
            fill: 'var(--color-brand-accent)',
            transition: {
              duration: timing[8],
              type: 'tween',
            },
          }),
          switchLeverControls.start({
            scale: 1,
            translateX: '35px',
            fill: '#FEFEFE',
            transition: {
              duration: timing[8],
              type: 'tween',
            },
          }),
          ...layoutTokens(tokens, 1, timing[8]),
        ]);
        await Promise.all([
          ...choosers.map((chooser) =>
            chooser.controls.start({
              translateX: '-107px',
              transition: {
                type: 'tween',
                ease: 'backInOut',
                duration: timing[9],
              },
            })
          ),
          chooser2Controls.start({
            opacity: 0,
            transition: {
              duration: timing[9],
            },
          }),
          chooser3Controls.start({
            opacity: 1,
            transition: {
              duration: timing[9],
            },
          }),
          switchControls.start({
            fill: '#434343',
            transition: {
              duration: timing[9],
              type: 'tween',
            },
          }),
          switchLeverControls.start({
            scale: 1,
            translateX: '3px',
            transition: {
              duration: timing[9],
              type: 'tween',
            },
          }),
        ]);
        await Promise.all([
          chooser3Controls.start({
            opacity: 0,
            transition: {
              duration: timing[10],
            },
          }),
          chooser4Controls.start({
            opacity: 1,
            transition: {
              duration: timing[10],
            },
          }),
        ]);
        await Promise.all([
          chooser4Controls.start({
            opacity: 0,
            transition: {
              duration: timing[11],
            },
          }),
          chooser5Controls.start({
            opacity: 1,
            transition: {
              duration: timing[11],
            },
          }),
          switchControls.start({
            fill: 'var(--color-brand-accent)',
            transition: {
              duration: timing[11],
              type: 'tween',
            },
          }),
          switchLeverControls.start({
            scale: 1,
            translateX: '35px',
            fill: '#FEFEFE',
            transition: {
              duration: timing[11],
              type: 'tween',
            },
          }),
          ...layoutTokens(tokens, 2, timing[11]),
        ]);
        await Promise.all([
          chooser5Controls.start({
            opacity: 0,
            transition: {
              type: 'tween',
              duration: timing[12],
            },
          }),
          switchControls.start({
            opacity: 0,
            transition: {
              duration: timing[12],
              type: 'tween',
            },
          }),
          switchLeverControls.start({
            opacity: 0,
            transition: {
              duration: timing[12],
              type: 'tween',
            },
          }),
          ...layoutTokens(tokens, 3, timing[12]),
        ]);
        // 13 step
        token20Controls.set({
          opacity: 0,
          top: '50%',
          left: '50%',
          translateX: 'calc(-50% + 10px)',
          translateY: 'calc(-50% - 20px)',
          x: 0,
          y: 0,
          scale: 1.308,
        });
        await Promise.all([
          token20Controls.start({
            opacity: 1,
            transition: {
              duration: timing[13],
              type: 'tween',
            },
          }),
        ]);
        await Promise.all([
          callsControls.start({
            opacity: 1,
            transition: {
              duration: timing[13],
              type: 'tween',
            },
          }),
          agentCardMetrics.start({
            opacity: 1,
            transition: {
              duration: timing[13],
              type: 'tween',
            },
          }),

          angelCallsControls.start({
            opacity: 1,
            transition: {
              duration: timing[13],
              type: 'tween',
            },
          }),
        ]);

        calls.map((call) =>
          call.controls.set({
            opacity: 1,
          })
        );
        token20Controls.set({
          opacity: 0,
        });
        await Promise.all([
          ...calls.map(
            (call, index) =>
              index !== 0 &&
              call.controls.start({
                translateY: `calc(100% * ${index} + 4px)`,
                transition: {
                  duration: timing[14],
                  type: 'tween',
                  ease: 'backInOut',
                },
              })
          ),
          callsControls.start({
            translateX: '-25.7%',
            translateY: '20px',
            transition: {
              duration: timing[14],
              type: 'tween',
              ease: 'backInOut',
            },
          }),
        ]);

        callsGroupControls.set({
          opacity: 1,
        });

        calls.forEach((call) =>
          call.controls.set({
            opacity: 0,
          })
        );
        callsGroupControls.set({
          opacity: 1,
        });
        await Promise.all([
          callsControls.start({
            translateY: '-441px',
            transition: {
              duration: timing[15],
              type: 'tween',
              ease: 'backInOut',
            },
          }),
          callsGroupControls.start({
            translateY: '-441px',
            transition: {
              duration: timing[15],
              type: 'tween',
              ease: 'backInOut',
            },
          }),
        ]);
        autoBotButtonControls.set({
          opacity: 1,
        });
        await Promise.all([
          callsGroupControls.start({
            opacity: 0,
            transition: {
              duration: timing[16],
              type: 'tween',
              ease: 'backInOut',
            },
          }),
        ]);
        await Promise.all([
          autoBotButtonControls.start({
            opacity: 0,
            transition: {
              duration: timing[17],
            },
          }),
        ]);

        // End Scene
        await Promise.all([
          xx1Controls.set({
            left: -647,
            top: 47,
          }),
          xx2Controls.set({
            left: 177,
            bottom: 47,
          }),
          tokens.map((token) =>
            token.controls.set({
              opacity: 0,
              left: 0,
              top: 0,
              x: 0,
              y: 0,
              translateX: 0,
              translateY: 0,
            })
          ),
        ]);
        await Promise.all([
          xx1Controls.start({
            opacity: 1,
            transition: {
              duration: 0.6,
            },
          }),
          xx2Controls.start({
            opacity: 1,
            transition: {
              duration: 0.6,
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
    xx1Controls,
    xx2Controls,
    xxWalletControls,
    xxXActiveControls,
    xxXControls,
    xxWalletActiveControls,
    radarControls,
    tokens,
    chooser1Controls,
    chooser2Controls,
    chooser3Controls,
    chooser4Controls,
    chooser5Controls,
    choosersControls,
    choosers,
    switchControls,
    switchLeverControls,
    token20Controls,
    callsControls,
    agentCardMetrics,
    calls,
    angelCallsControls,
    callsGroupControls,
    autoBotButtonControls,
  ]);

  return (
    <div className="relative w-full h-full">
      <div>
        {tokens.map((token) => (
          <motion.img
            key={token.src}
            animate={token.controls}
            src={token.src}
            className="absolute w-[18.34px] h-[18.34px]"
          />
        ))}
      </div>
      <Radar
        animate={radarControls}
        className="w-[306px] h-[306px] rotate-[148.96deg] opacity-0"
      />
      <motion.div
        animate={xx1Controls}
        className={cn(
          'flex gap-2 absolute min-w-[856px] h-[62.92px] -left-[647px] top-[47px]'
        )}
      >
        <img src="/xx-tg.webp" alt="tg card" />
        <img src="/xx-clss.webp" alt="clss card" />
        <div className="relative w-full">
          <motion.img
            animate={xxXControls}
            src="/xx-x.webp"
            alt="x card"
            className="absolute"
          />
          <motion.img
            animate={xxXActiveControls}
            src="/xx-x-active.webp"
            alt="x card"
            className="opacity-0"
          />
        </div>
        <img src="/xx-wallet.webp" alt="wallet card" />
        <img src="/xx-discord.webp" alt="discord card" />
        <img src="/xx-discord.webp" alt="discord card" />
      </motion.div>

      <motion.div
        animate={xx2Controls}
        className={cn(
          'flex gap-2 absolute min-w-[856px] h-[62.92px] left-[177px] bottom-[47px]'
        )}
      >
        <img src="/xx-tg.webp" alt="tg card" />
        <img src="/xx-clss.webp" alt="clss card" />
        <img src="/xx-x.webp" alt="x card" />
        <div className="relative w-full">
          <motion.img
            animate={xxWalletControls}
            src="/xx-wallet.webp"
            alt="wallet card"
            className="absolute"
          />
          <motion.img
            animate={xxWalletActiveControls}
            src="/xx-wallet-active.webp"
            alt="wallet card"
            className="opacity-0"
          />
        </div>
        <img src="/xx-discord.webp" alt="discord card" />
        <img src="/xx-discord.webp" alt="discord card" />
      </motion.div>
      <motion.div
        animate={choosersControls}
        className="absolute flex w-[727px] h-[125.9px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        {choosers.map((chooser) => (
          <motion.img
            key={chooser.src}
            animate={chooser.controls}
            src={chooser.src}
            className="absolute w-[727px] h-[125.9px] opacity-0 [clip-path:inset(0_0_14px_0)]"
          />
        ))}
        <motion.svg
          width="64"
          height="3"
          viewBox="0 0 64 3"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          animate={switchControls}
          className="absolute top-[calc(50%_+_56px)] left-[calc(50%_-_25px)] opacity-0"
        >
          <rect y="0.740234" width="64" height="1.42222" rx="0.711111" />
        </motion.svg>
        <motion.svg
          width="6"
          height="11"
          viewBox="0 0 6 11"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          //35px
          animate={switchLeverControls}
          className="absolute top-[calc(50%_+_52px)] left-[calc(50%_+_3px))] opacity-0"
        >
          <rect width="5.68889" height="10.9037" rx="2.84444" />
        </motion.svg>
        <motion.div
          className="absolute w-[388px] h-[192px] -top-[89px] left-[326px] opacity-0"
          animate={callsControls}
        >
          <motion.img
            src="/agent-card-metrics.webp"
            alt="agent card metrics"
            animate={agentCardMetrics}
            className="w-[388px] h-[92px] absolute top-0 left-0 opacity-0"
          />
          {calls.map((call) => (
            <motion.img
              key={call.src}
              src={call.src}
              alt={'call card'}
              animate={call.controls}
              className="absolute bottom-0 left-0 w-[200px] h-[81px] opacity-0"
            />
          ))}
        </motion.div>
        <motion.img
          src="/calls-goup.webp"
          alt="calls group"
          animate={callsGroupControls}
          className="absolute left-[50%] top-[45px] -translate-x-1/2  w-[200px] h-[483px] opacity-0"
        />
        <motion.img
          src="/auto-bot-button.webp"
          alt="auto bot button"
          animate={autoBotButtonControls}
          className="absolute left-[50%] top-[45px] -translate-x-1/2  w-[200px] h-[42px] opacity-0"
        />
      </motion.div>
    </div>
  );
};
