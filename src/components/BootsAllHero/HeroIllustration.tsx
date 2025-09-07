import cn from 'classnames';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { TRANSITION } from './helpers/animations';
import { calculatePositionWithRotation } from '../../utils/calculatePositionWithRotation';
import { TradingSphere } from './TradingSphere';
import { useEffect, useState } from 'react';
import { DELAY, DURATION, Step } from './constants';
import { Hr } from '../../ui/Hr';

const LeftStream = () => {
  return (
    <motion.svg
      initial={{
        scale: Math.min(294.88 / 376.25, 329.5 / 420.42),
        ...calculatePositionWithRotation({
          width: 294.88,
          height: 329.5,
          left: 87.86,
          top: 201.31,
          rotation: 0,
          origin: 'center',
        }),
        opacity: 0,
      }}
      transition={TRANSITION}
      animate={{
        scale: 1,
        ...calculatePositionWithRotation({
          width: 376.25,
          height: 420.42,
          left: 102.81,
          top: 82.94,
          rotation: 0,
          origin: 'center',
        }),
        opacity: 1,
      }}
      className="absolute w-[376.25px] h-[420.42px]"
      viewBox="0 0 378 422"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_3140_1373)">
        <mask
          id="path-1-outside-1_3140_1373"
          maskUnits="userSpaceOnUse"
          x="-0.191406"
          y="-0.146484"
          width="378"
          height="422"
          fill="black"
        >
          <rect
            fill="white"
            x="-0.191406"
            y="-0.146484"
            width="378"
            height="422"
          />
          <path d="M332.475 279.775C346.681 282.678 360.691 284.113 376.424 284.113C360.685 284.113 346.72 281.997 332.475 279.775Z" />
        </mask>
        <path
          d="M332.475 279.775C346.681 282.678 360.691 284.113 376.424 284.113C360.685 284.113 346.72 281.997 332.475 279.775Z"
          fill="white"
        />
        <path
          d="M218.845 116.329L219.251 116.037L219.251 116.037L218.845 116.329ZM218.361 197.349L218.692 196.974L218.692 196.974L218.361 197.349ZM218.361 240.06L218.543 239.594L218.543 239.594L218.361 240.06ZM332.475 279.775L332.398 280.269C332.667 280.31 332.919 280.13 332.967 279.863C333.016 279.596 332.842 279.339 332.575 279.285L332.475 279.775ZM227.289 332.6L227.601 332.991L227.601 332.991L227.289 332.6ZM215.655 284.114L215.526 283.631L215.526 283.631L215.655 284.114ZM26.9655 323.168C26.6894 323.168 26.4655 323.392 26.4655 323.668C26.4655 323.944 26.6894 324.168 26.9655 324.168V323.668V323.168ZM0.765278 205.783C0.490174 205.807 0.286551 206.049 0.310474 206.324C0.334396 206.599 0.576806 206.803 0.85191 206.779L0.808594 206.281L0.765278 205.783ZM18.7416 103.072C18.4682 103.034 18.2153 103.224 18.1767 103.497C18.1382 103.771 18.3287 104.024 18.6021 104.062L18.6719 103.567L18.7416 103.072ZM78.3626 0.375982C78.0989 0.294136 77.8187 0.441585 77.7369 0.70532C77.6551 0.969054 77.8025 1.2492 78.0662 1.33105L78.2144 0.853516L78.3626 0.375982ZM98.8916 420.806C98.6309 420.897 98.4934 421.182 98.5845 421.443C98.6756 421.704 98.9607 421.841 99.2214 421.75L99.0565 421.278L98.8916 420.806ZM218.845 116.329L218.438 116.62C256.384 169.553 283.523 208.825 307.394 234.851C331.274 260.888 351.973 273.77 377.062 273.77V273.27V272.77C352.389 272.77 331.939 260.133 308.131 234.175C284.313 208.207 257.224 169.008 219.251 116.037L218.845 116.329ZM218.361 197.349L218.03 197.724C255.964 231.177 283.096 250.356 306.986 261.165C330.894 271.983 351.526 274.406 376.424 274.406V273.906V273.406C351.609 273.406 331.132 270.993 307.398 260.254C283.646 249.507 256.603 230.407 218.692 196.974L218.361 197.349ZM218.361 240.06L218.178 240.525C269.996 260.835 301.641 273.982 332.375 280.264L332.475 279.775L332.575 279.285C301.949 273.024 270.409 259.923 218.543 239.594L218.361 240.06ZM227.289 332.6L227.601 332.991C265.888 302.481 326.729 294.183 376.424 294.183V293.683V293.183C326.692 293.183 265.548 301.473 226.978 332.209L227.289 332.6ZM215.655 284.114L215.784 284.597C269.701 270.194 301.672 275.474 332.398 280.269L332.475 279.775L332.552 279.281C301.78 274.479 269.645 269.174 215.526 283.631L215.655 284.114ZM26.9655 323.668V324.168C104.886 324.168 161.605 299.069 215.784 284.597L215.655 284.114L215.526 283.631C161.187 298.146 104.711 323.168 26.9655 323.168V323.668ZM0.808594 206.281L0.85191 206.779C103.451 197.857 182.217 226.43 218.178 240.525L218.361 240.06L218.543 239.594C182.531 225.48 103.593 196.841 0.765278 205.783L0.808594 206.281ZM18.6719 103.567L18.6021 104.062C109.064 116.805 183.675 167.427 218.03 197.724L218.361 197.349L218.692 196.974C184.25 166.601 109.464 115.852 18.7416 103.072L18.6719 103.567ZM78.2144 0.853516L78.0662 1.33105C108.807 10.8711 137.24 30.3962 161.328 52.1995C185.413 73.9998 205.13 98.0551 218.438 116.62L218.845 116.329L219.251 116.037C205.912 97.4303 186.15 73.3176 161.999 51.4581C137.852 29.6016 109.294 9.97517 78.3626 0.375982L78.2144 0.853516ZM99.0565 421.278L99.2214 421.75C125.768 412.475 148.268 397.926 168.926 381.879C179.254 373.856 189.126 365.456 198.812 357.152C208.501 348.846 218.002 340.639 227.601 332.991L227.289 332.6L226.978 332.209C217.362 339.871 207.845 348.092 198.161 356.393C188.475 364.697 178.619 373.083 168.312 381.089C147.699 397.101 125.296 411.58 98.8916 420.806L99.0565 421.278ZM332.475 279.775L332.629 278.786C332.093 278.703 331.587 279.063 331.491 279.597C331.395 280.132 331.743 280.645 332.275 280.754L332.475 279.775ZM376.424 285.113C376.976 285.113 377.424 284.666 377.424 284.113C377.424 283.561 376.976 283.113 376.424 283.113V284.113V285.113ZM332.475 279.775L332.275 280.754C346.548 283.672 360.625 285.113 376.424 285.113V284.113V283.113C360.756 283.113 346.813 281.685 332.676 278.795L332.475 279.775ZM332.475 279.775L332.321 280.763C346.563 282.985 360.598 285.113 376.424 285.113V284.113V283.113C360.772 283.113 346.877 281.01 332.629 278.786L332.475 279.775Z"
          fill="url(#paint0_linear_3140_1373)"
          mask="url(#path-1-outside-1_3140_1373)"
        />
      </g>
      <defs>
        <linearGradient
          id="paint0_linear_3140_1373"
          x1="-248.818"
          y1="326.396"
          x2="299.665"
          y2="506.791"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#19ECB7" stopOpacity="0.1" />
          <stop offset="0.331731" stopColor="#19ECB7" />
          <stop offset="0.75" stopColor="#19ECB7" />
          <stop offset="1" stopColor="#19ECB7" />
        </linearGradient>
        <clipPath id="clip0_3140_1373">
          <rect
            width="376.254"
            height="420.424"
            fill="white"
            transform="translate(0.808594 0.853516)"
          />
        </clipPath>
      </defs>
    </motion.svg>
  );
};

const RightStream = () => {
  return (
    <motion.svg
      initial={{
        scale: Math.min(242 / 308.78, 295.93 / 377.59),
        ...calculatePositionWithRotation({
          width: 242,
          height: 295.93,
          right: 73.39,
          top: 214.87,
          rotation: 0,
          origin: 'center',
        }),
        opacity: 0,
      }}
      transition={TRANSITION}
      animate={{
        scale: 1,
        ...calculatePositionWithRotation({
          width: 308.78,
          height: 377.59,
          right: 149.72,
          top: 100.24,
          rotation: 0,
          origin: 'center',
        }),
        opacity: 1,
      }}
      className={cn('absolute w-[308.78px] h-377.59px]')}
      viewBox="0 0 310 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <mask
        id="path-1-outside-1_3064_4996"
        maskUnits="userSpaceOnUse"
        x="-0.722656"
        y="0.15625"
        width="311"
        height="380"
        fill="black"
      >
        <rect fill="white" x="-0.722656" y="0.15625" width="311" height="380" />
        <path d="M45.0851 262.775C30.8795 265.679 16.8697 267.114 1.13617 267.114C16.8753 267.114 30.8402 264.997 45.0851 262.775Z" />
      </mask>
      <path
        d="M158.716 99.3289L158.309 99.0376L158.716 99.3289ZM159.2 180.349L159.53 180.724L159.2 180.349ZM159.2 223.06L159.017 222.595L159.2 223.06ZM45.0851 262.775L45.1622 263.269C44.8939 263.311 44.6412 263.131 44.593 262.863C44.5449 262.596 44.7189 262.339 44.985 262.285L45.0851 262.775ZM151.698 328.997L151.79 328.506L151.698 328.997ZM161.905 267.114L161.776 267.597L161.905 267.114ZM292.739 295.139C293.014 295.166 293.215 295.41 293.188 295.685C293.161 295.96 292.916 296.161 292.641 296.134L292.69 295.636L292.739 295.139ZM309.223 187.722C309.498 187.692 309.745 187.89 309.774 188.165C309.804 188.439 309.606 188.686 309.331 188.716L309.277 188.219L309.223 187.722ZM299.176 87.917C299.436 87.8232 299.722 87.9576 299.816 88.2173C299.91 88.477 299.776 88.7636 299.516 88.8575L299.346 88.3873L299.176 87.917ZM256.061 0.731807C256.296 0.585845 256.604 0.657549 256.75 0.891963C256.896 1.12638 256.824 1.43473 256.59 1.58069L256.326 1.15625L256.061 0.731807ZM256.589 378.325C256.824 378.471 256.896 378.779 256.75 379.014C256.605 379.248 256.296 379.32 256.062 379.175L256.326 378.75L256.589 378.325ZM158.716 99.3289L159.122 99.6202C121.176 152.553 94.0373 191.825 70.1665 217.851C46.2861 243.888 25.5871 256.77 0.498199 256.77V256.27V255.77C25.1712 255.77 45.6216 243.133 69.4296 217.176C93.2474 191.207 120.336 152.008 158.309 99.0376L158.716 99.3289ZM159.2 180.349L159.53 180.724C121.596 214.177 94.4644 233.356 70.5747 244.166C46.6662 254.984 26.034 257.406 1.13617 257.406V256.906V256.406C25.9519 256.406 46.4289 253.993 70.1624 243.254C93.9148 232.507 120.958 213.407 158.869 179.974L159.2 180.349ZM159.2 223.06L159.382 223.526C107.565 243.835 75.9191 256.982 45.1852 263.265L45.0851 262.775L44.985 262.285C75.6113 256.024 107.152 242.923 159.017 222.595L159.2 223.06ZM151.698 328.997L151.606 329.489C102.096 320.225 76.8319 307.123 57.7315 296.338C38.6522 285.564 25.8429 277.183 1.13617 277.183V276.683V276.183C26.1429 276.183 39.1715 284.709 58.2232 295.467C77.2539 306.213 102.414 319.268 151.79 328.506L151.698 328.997ZM161.905 267.114L161.776 267.597C107.859 253.194 75.8881 258.475 45.1622 263.269L45.0851 262.775L45.008 262.281C75.78 257.479 107.916 252.174 162.035 266.631L161.905 267.114ZM292.69 295.636L292.641 296.134C243.337 291.296 216.015 282.085 161.776 267.597L161.905 267.114L162.035 266.631C216.315 281.13 243.538 290.311 292.739 295.139L292.69 295.636ZM309.277 188.219L309.331 188.716C232.679 197.028 195.331 209.435 159.382 223.526L159.2 223.06L159.017 222.595C195.041 208.475 232.475 196.044 309.223 187.722L309.277 188.219ZM299.346 88.3873L299.516 88.8575C229.553 114.144 193.942 150.377 159.53 180.724L159.2 180.349L158.869 179.974C193.253 149.651 229.004 113.279 299.176 87.917L299.346 88.3873ZM256.326 1.15625L256.59 1.58069C213.129 28.6424 185.758 62.4634 159.122 99.6202L158.716 99.3289L158.309 99.0376C184.968 61.8503 212.43 27.8993 256.061 0.731807L256.326 1.15625ZM256.326 378.75L256.062 379.175C222.884 358.568 195.088 337.624 151.606 329.489L151.698 328.997L151.79 328.506C195.502 336.684 223.488 357.766 256.589 378.325L256.326 378.75ZM45.0851 262.775L44.9309 261.787C45.4676 261.703 45.973 262.063 46.0693 262.597C46.1656 263.132 45.8175 263.646 45.2854 263.754L45.0851 262.775ZM1.13617 268.114C0.583893 268.114 0.136169 267.666 0.136169 267.114C0.136169 266.561 0.583893 266.114 1.13617 266.114V267.114V268.114ZM45.0851 262.775L45.2854 263.754C31.0119 266.672 16.9349 268.114 1.13617 268.114V267.114V266.114C16.8044 266.114 30.7471 264.685 44.8848 261.795L45.0851 262.775ZM45.0851 262.775L45.2393 263.763C30.9974 265.985 16.9621 268.114 1.13617 268.114V267.114V266.114C16.7885 266.114 30.683 264.01 44.9309 261.787L45.0851 262.775Z"
        fill="url(#paint0_linear_3064_4996)"
        mask="url(#path-1-outside-1_3064_4996)"
      />
      <defs>
        <linearGradient
          id="paint0_linear_3064_4996"
          x1="626.379"
          y1="309.396"
          x2="77.8952"
          y2="489.791"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#19ECB7" stopOpacity="0.1" />
          <stop offset="0.331731" stopColor="#19ECB7" />
          <stop offset="0.75" stopColor="#19ECB7" />
          <stop offset="1" stopColor="#19ECB7" />
        </linearGradient>
      </defs>
    </motion.svg>
  );
};

const Ellipse = (props: HTMLMotionProps<'div'>) => {
  return (
    <motion.div className="relative overflow-visible" {...props}>
      <svg
        width={319}
        height={318}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        viewBox="0 0 319 318"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g filter="url(#filter0_f_3009_1720)">
          <ellipse
            cx="159.93"
            cy="158.594"
            rx="109"
            ry="108.5"
            fill="#090A0C"
          />
        </g>
        <defs>
          <filter
            id="filter0_f_3009_1720"
            x="0.929688"
            y="0.09375"
            width="318"
            height="317"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="BackgroundImageFix"
              result="shape"
            />
            <feGaussianBlur
              stdDeviation="25"
              result="effect1_foregroundBlur_3009_1720"
            />
          </filter>
        </defs>
      </svg>
    </motion.div>
  );
};

const Glow = (props: HTMLMotionProps<'div'>) => {
  return (
    <motion.div className="relative overflow-visible" {...props}>
      <svg
        width={528}
        height={391}
        viewBox="0 0 528 391"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <g filter="url(#filter0_f_3018_2639)">
          <path
            d="M60.5898 60.627C60.5898 60.627 177.065 209.739 261.996 210.509C348.444 211.292 467.59 60.627 467.59 60.627V330.627H60.5898V60.627Z"
            fill="url(#paint0_linear_3018_2639)"
          />
        </g>
        <defs>
          <filter
            id="filter0_f_3018_2639"
            x="0.589844"
            y="0.626953"
            width={527}
            height={390}
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity={0} result="BackgroundImageFix" />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="BackgroundImageFix"
              result="shape"
            />
            <feGaussianBlur
              stdDeviation={30}
              result="effect1_foregroundBlur_3018_2639"
            />
          </filter>
          <linearGradient
            id="paint0_linear_3018_2639"
            x1="264.09"
            y1="106.336"
            x2="264.09"
            y2="176.206"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#090E10" stopOpacity={0} />
            <stop offset={1} stopColor="#090E10" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  );
};

type HeroIllustrationProps = {
  className?: string;
};

const stepsProgress = {
  [Step.Filter]: {
    translateXStart: 5,
    // translateXStart: 0,
    // translateXEnd: 57,
    // duratuin: filterTiming.reduce((acc, val) => acc + val, 0),
  },
  [Step.Strategy]: {
    translateXStart: 68,
    // translateXStart: 57,
    // translateXEnd: 155,
    // duratuin: strategyTiming.reduce((acc, val) => acc + val, 0),
  },
  [Step.Trade]: {
    translateXStart: 166,
    // translateXStart: 155,
    // translateXEnd: 210.18,
    // duratuin: strategyTiming.reduce((acc, val) => acc + val, 0),
  },
};

export const HeroIllustration = ({ className }: HeroIllustrationProps) => {
  const [step, setStep] = useState<Step>(Step.Filter);
  const [delay, setDelay] = useState(DELAY + DURATION);

  useEffect(() => {
    setDelay(0);
  }, []);
  return (
    <motion.div
      className={cn('absolute w-[1039px] h-[590.76px]', className)}
      initial={{
        scale: 777.64 / 1039,
        left: 'calc(50% - 777.64px/2 - 33.01px)',
        top: '333.28px',
        opacity: 0,
      }}
      transition={TRANSITION}
      animate={{
        scale: 1,
        left: 'calc(50% - 1039px/2 - 7.5px)',
        top: '239.92px',
        opacity: 1,
      }}
    >
      <div className="relative w-[1039px] h-[590.76px]">
        <LeftStream />
        <RightStream />
        <motion.img
          initial={{
            scale: Math.min(144.12 / 183.88, 450 / 574.18),
            ...calculatePositionWithRotation({
              width: 144.12,
              height: 450,
              left: 323.2,
              top: 1.3,
              origin: 'center',
            }),
            opacity: 0,
          }}
          transition={TRANSITION}
          animate={{
            scale: 1,
            ...calculatePositionWithRotation({
              width: 183.88,
              height: 574.18,
              left: 79.86,
              top: 16.59,
              origin: 'center',
            }),
            opacity: 1,
          }}
          src="/hero-curve.webp"
          alt="Hero Illustration"
          className="absolute -scale-x-100 w-[183.88px] h-[574.18px]"
        />
        <motion.img
          initial={{
            scale: Math.min(144.12 / 183.88, 450 / 574.18),
            ...calculatePositionWithRotation({
              width: 144.12,
              height: 450,
              left: 369.83,
              top: 0,
            }),
            opacity: 0,
          }}
          transition={TRANSITION}
          animate={{
            scale: 1,
            ...calculatePositionWithRotation({
              width: 183.88,
              height: 574.18,
              left: 774.6,
              top: 16.59,
            }),
            opacity: 1,
          }}
          src="/hero-curve.webp"
          alt="Hero Illustration"
          className="absolute w-[183.88px] h-[574.18px]"
        />
        <motion.img
          src="/buy-complete-card.webp"
          alt="Hero Illustration"
          initial={{
            scale: Math.min(110.29 / 140.73, 28.05 / 35.79),
            ...calculatePositionWithRotation({
              width: 110.29,
              height: 28.05,
              right: 13.56,
              top: 351.9,
              rotation: 14,
              origin: 'center',
            }),
            opacity: 0,
          }}
          transition={TRANSITION}
          animate={{
            scale: 1,
            ...calculatePositionWithRotation({
              width: 140.73,
              height: 35.79,
              right: 74.83,
              top: 8.93,
              rotation: -31.51,
              origin: 'center',
            }),
            right: '74.8526px',
            opacity: 1,
          }}
          className={cn('absolute w-[140.73px] h-[35.79px]')}
        />
        <motion.img
          src="/buy-complete-card.webp"
          alt="Hero Illustration"
          initial={{
            scale: Math.min(101.51 / 140.73, 39.24 / 35.79),
            ...calculatePositionWithRotation({
              width: 101.51,
              height: 39.24,
              right: 16.27,
              top: 350.78,
              rotation: 14,
              origin: 'center',
            }),

            opacity: 0,
          }}
          transition={TRANSITION}
          animate={{
            scale: 1,
            ...calculatePositionWithRotation({
              width: 140.73,
              height: 35.79,
              right: 0,
              top: 247.53,
              rotation: -7.25,
              origin: 'center',
            }),
            right: '2.30424px',
            opacity: 1,
          }}
          className={cn('absolute w-[154.92px] h-[39.4px]')}
        />
        <motion.img
          src="/sell-complete-card.webp"
          alt="Hero Illustration"
          initial={{
            scale: Math.min(109.77 / 140.06, 42.43 / 54.14),
            ...calculatePositionWithRotation({
              width: 109.77,
              height: 42.43,
              right: 7.59,
              top: 345.81,
              rotation: 14,
              origin: 'center',
            }),
            opacity: 0,
          }}
          transition={TRANSITION}
          animate={{
            scale: 1,
            ...calculatePositionWithRotation({
              width: 140.06,
              height: 54.14,
              right: 21.27,
              top: 108.46,
              rotation: -22.15,
              origin: 'center',
            }),
            right: '26.2319px',
            opacity: 1,
          }}
          className={cn('absolute w-[140.06px] h-[54.14px]')}
        />
        <motion.img
          src="/sell-complete-card.webp"
          alt="Hero Illustration"
          initial={{
            scale: Math.min(98.57 / 125.77, 38.11 / 48.62),
            ...calculatePositionWithRotation({
              width: 98.57,
              height: 38.11,
              right: 20.46,
              top: 361.14,
              rotation: 14,
              origin: 'center',
            }),

            opacity: 0,
          }}
          transition={TRANSITION}
          animate={{
            scale: 1,
            ...calculatePositionWithRotation({
              width: 125.77,
              height: 48.62,
              right: 38.81,
              top: 361.09,
              rotation: 10.65,
              origin: 'center',
            }),
            right: '42.4005px',
            opacity: 1,
          }}
          className={cn('absolute w-[125.77px] h-[48.62px]')}
        />
        <motion.img
          src="/sell-complete-card.webp"
          alt="Hero Illustration"
          initial={{
            scale: Math.min(98.57 / 129.53, 38.11 / 50.07),
            ...calculatePositionWithRotation({
              width: 98.57,
              height: 38.11,
              right: 20.46,
              top: 361.14,
              rotation: 14,
              origin: 'center',
            }),

            opacity: 0,
          }}
          transition={TRANSITION}
          animate={{
            scale: 1,
            ...calculatePositionWithRotation({
              width: 129.53,
              height: 50.07,
              right: 76.34,
              top: 454.75,
              rotation: 22.25,
              origin: 'center',
            }),
            right: '81.6829px',
            opacity: 1,
          }}
          className={cn('absolute w-[129.53px] h-[50.07px]')}
        />
        <motion.img
          src="/CLSS.webp"
          alt="Hero Illustration"
          initial={{
            scale: Math.min(90 / 114.84, 95 / 121.21),
            ...calculatePositionWithRotation({
              width: 90,
              height: 95,
              left: 12.36,
              top: 178.31,
              rotation: 0,
              origin: 'center',
            }),
            opacity: 0,
          }}
          transition={TRANSITION}
          animate={{
            scale: 1,
            ...calculatePositionWithRotation({
              width: 114.84,
              height: 121.21,
              left: 95.79,
              top: 0,
              rotation: 0,
              origin: 'center',
            }),
            opacity: 1,
          }}
          className={cn('absolute w-[114.84px] h-[121.21px]')}
        />
        <motion.img
          src="/TG.webp"
          alt="Hero Illustration"
          initial={{
            scale: Math.min(103.38 / 131.9, 92.62 / 118.18),
            ...calculatePositionWithRotation({
              width: 103.38,
              height: 92.62,
              left: 0,
              top: 198.6,
              rotation: 48.24,
              origin: 'center',
            }),

            opacity: 0,
          }}
          transition={TRANSITION}
          animate={{
            scale: 1,
            ...calculatePositionWithRotation({
              width: 131.9,
              height: 118.18,
              left: 3.46,
              top: 76.93,
              rotation: 48.24,
              origin: 'center',
            }),
            opacity: 1,
          }}
          className={cn('absolute w-[131.9px] h-[118.18px]')}
        />
        <motion.img
          src="/WLLT.webp"
          alt="Hero Illustration"
          initial={{
            scale: Math.min(89.57 / 114.28, 86.88 / 110.85),
            ...calculatePositionWithRotation({
              width: 89.57,
              height: 86.88,
              left: 37.29,
              top: 272.44,
              rotation: -11.4,
              origin: 'center',
            }),

            opacity: 0,
          }}
          transition={TRANSITION}
          animate={{
            scale: 1,
            ...calculatePositionWithRotation({
              width: 114.28,
              height: 110.85,
              left: 0,
              top: 222.18,
              rotation: -11.4,
              origin: 'center',
            }),
            opacity: 1,
          }}
          className={cn('absolute w-[114.28px] h-[110.85px]')}
        />
        <motion.img
          src="/DCRD.webp"
          alt="Hero Illustration"
          initial={{
            scale: Math.min(101.87 / 129.98, 86.99 / 110.99),
            ...calculatePositionWithRotation({
              width: 101.87,
              height: 86.99,
              left: 63.29,
              top: 318.31,
              rotation: -11.4,
              origin: 'center',
            }),

            opacity: 0,
          }}
          transition={TRANSITION}
          animate={{
            scale: 110.99 / 129.98,
            ...calculatePositionWithRotation({
              width: 129.98,
              height: 110.99,
              left: 31.41,
              top: 336,
              rotation: -14.68,
              origin: 'center',
            }),
            opacity: 1,
          }}
          className={cn('absolute w-[129.98px] h-[110.99px]')}
        />
        <motion.img
          src="/X.webp"
          alt="Hero Illustration"
          initial={{
            scale: Math.min(103.96 / 131.42, 96 / 122.49),
            ...calculatePositionWithRotation({
              width: 103.96,
              height: 96,
              left: 97.33,
              top: 336.31,
              rotation: 0,
              origin: 'center',
            }),

            opacity: 0,
          }}
          transition={TRANSITION}
          animate={{
            scale: 1,
            ...calculatePositionWithRotation({
              width: 131.42,
              height: 122.49,
              left: 114.89,
              top: 444.03,
              rotation: 0,
              origin: 'center',
            }),
            opacity: 1,
          }}
          className={cn('absolute w-[131.42px] h-[122.49px]')}
        />
        <Ellipse
          initial={{
            scale: Math.min(219 / 218, 219 / 217),
            ...calculatePositionWithRotation({
              width: 219,
              height: 219,
              left: 219.25,
              top: 295.31,
              rotation: 0,
              origin: 'center',
            }),

            opacity: 0,
          }}
          transition={TRANSITION}
          animate={{
            scale: 1,
            ...calculatePositionWithRotation({
              width: 218,
              height: 217,
              left: 330.93,
              top: 234.09,
              rotation: 0,
              origin: 'center',
            }),
            opacity: 1,
          }}
          className={cn('absolute w-[218px] h-[217px] ')}
        />
        <Ellipse
          initial={{
            scale: Math.min(219 / 218, 219 / 217),
            ...calculatePositionWithRotation({
              width: 219,
              height: 219,
              right: 154.39,
              top: 295.31,
              rotation: 0,
              origin: 'center',
            }),

            opacity: 0,
          }}
          transition={TRANSITION}
          animate={{
            scale: 1,
            ...calculatePositionWithRotation({
              width: 218,
              height: 217,
              right: 307.7,
              top: 234.09,
              rotation: 0,
              origin: 'center',
            }),
            opacity: 1,
          }}
          className={cn('absolute w-[218px] h-[217px] ')}
        />
        <TradingSphere
          initial={{
            ...calculatePositionWithRotation({
              width: 306,
              height: 305,
              left: 268.88,
              top: 203.77,
              rotation: 0,
              origin: 'center',
            }),
            opacity: 0,
          }}
          transition={TRANSITION}
          animate={{
            ...calculatePositionWithRotation({
              width: 306,
              height: 305,
              left: 373.59,
              top: 186.63,
              rotation: 0,
              origin: 'center',
            }),
            opacity: 1,
          }}
          step={step}
        />
        <Glow
          initial={{
            ...calculatePositionWithRotation({
              width: 407,
              height: 270,
              left: 215.88,
              top: 61.04,
              rotation: 0,
              origin: 'center',
            }),

            opacity: 0,
          }}
          transition={TRANSITION}
          animate={{
            ...calculatePositionWithRotation({
              width: 407,
              height: 270,
              left: 320.59,
              top: 277.63,
              rotation: 0,
              origin: 'center',
            }),
            opacity: 1,
          }}
          className={cn('absolute w-[407px] h-[270px] ')}
        />
        <motion.div
          initial={{ left: '316.83px', bottom: '10.9px' }}
          animate={{ left: '422px', bottom: '72px' }}
          transition={TRANSITION}
          className="absolute bottom-[72px] overflow-hidden"
        >
          <div className="flex gap-6">
            <button
              onClick={() => setStep(Step.Filter)}
              className={cn(
                step === Step.Filter
                  ? 'typography-tab-active'
                  : 'typography-tab-inactive',
                'cursor-pointer'
              )}
            >
              Filter
            </button>
            <button
              onClick={() => setStep(Step.Strategy)}
              className={cn(
                step === Step.Strategy
                  ? 'typography-tab-active'
                  : 'typography-tab-inactive',
                'cursor-pointer'
              )}
            >
              Strategy
            </button>
            <button
              onClick={() => setStep(Step.Trade)}
              className={cn(
                step === Step.Trade
                  ? 'typography-tab-active'
                  : 'typography-tab-inactive',
                'cursor-pointer'
              )}
            >
              Auto
            </button>
          </div>
          <Hr className="border-1" />
          <Hr
            initial={{ translateX: 0 }}
            animate={{ translateX: stepsProgress[step].translateXStart }}
            transition={{
              // duration: stepsProgress[step].duratuin,
              // repeat: Infinity,
              // repeatType: 'loop',
              // ease: 'linear',
              type: 'tween',
              ease: 'backInOut',
              delay: delay,
              duration: 0.3,
            }}
            className="absolute border-1 border-[var(--color-brand-accent)] bottom-0"
            style={{
              x: '-100%',
            }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
};
