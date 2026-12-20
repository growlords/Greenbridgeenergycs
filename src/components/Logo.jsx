export default function Logo({ variant = 'dark', className = '' }) {
  const isLight = variant === 'light';

  return (
    <span className={`inline-flex items-center gap-2 sm:gap-2.5 select-none max-w-full ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="size-7 sm:size-8 shrink-0"
      >
        <rect
          width="32"
          height="32"
          rx="8"
          fill={isLight ? '#F7F6F1' : '#0F3F2E'}
        />
        <circle cx="16" cy="11.5" r="3.6" fill="#E09322" />
        <path
          d="M6.5 22.75C8.9 17.55 12.25 14.95 16 14.95C19.75 14.95 23.1 17.55 25.5 22.75"
          stroke={isLight ? '#0F3F2E' : '#F7F6F1'}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <line
          x1="5.5"
          y1="22.75"
          x2="26.5"
          y2="22.75"
          stroke={isLight ? '#0F3F2E' : '#F7F6F1'}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`whitespace-nowrap text-[13px] min-[375px]:text-[14px] sm:text-[15px] font-semibold tracking-[-0.02em] leading-none ${
          isLight ? 'text-[#F7F6F1]' : 'text-[#14211B]'
        }`}
      >
        Green Bridge{' '}
        <span
          className={`font-normal ${
            isLight ? 'text-[#C8D7D0]' : 'text-[#4A5A52]'
          }`}
        >
          Energy
        </span>
      </span>
    </span>
  );
}
