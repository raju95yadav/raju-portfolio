const AngledMarquee = ({
  items = [],
  variant = 'black',
  tiltClass = '-rotate-1',
  speedSeconds = 30,
  ariaLabel = 'Scrolling technical highlights',
}) => {
  const isCrimson = variant === 'crimson';

  const bandStyles = isCrimson
    ? 'bg-[#C81E1E] text-[#FFFFFF] border-[#991B1B]'
    : 'bg-[#0D0D0D] text-[#F4F3EE] border-[#111111]';

  const separatorStyles = isCrimson
    ? 'text-[#FFFFFF]/80'
    : 'text-[#F4F3EE]/65';

  // Repeat items twice per half so ultrawide viewports never show an empty gap
  const singleHalf = [...items, ...items];

  return (
    <div
      className="w-full overflow-hidden py-5 sm:py-7 select-none"
      role="region"
      aria-label={ariaLabel}
    >
      <div
        className={`-mx-6 w-[calc(100%+3rem)] ${tiltClass} ${bandStyles} border-y py-3 sm:py-3.5 shadow-sm`}
      >
        <div
          className="flex w-max marquee-track will-change-transform"
          style={{
            animation: `marquee ${speedSeconds}s linear infinite`,
          }}
        >
          {[0, 1].map((halfIdx) => (
            <div
              key={halfIdx}
              aria-hidden={halfIdx === 1}
              className="flex items-center shrink-0"
            >
              {singleHalf.map((item, idx) => (
                <span
                  key={`${halfIdx}-${idx}`}
                  className="inline-flex items-center font-mono text-xs sm:text-sm md:text-[15px] font-bold uppercase tracking-[0.18em] whitespace-nowrap"
                >
                  <span className="px-4 sm:px-5">{item}</span>
                  <span
                    className={`text-[10px] sm:text-xs ${separatorStyles}`}
                    aria-hidden="true"
                  >
                    ◆
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AngledMarquee;
