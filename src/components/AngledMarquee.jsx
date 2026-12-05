const VARIANT_STYLES = {
  black: {
    band: 'bg-[#0D0D0D] text-[#F4F3EE] border-[#111111]',
    separator: 'text-[#F4F3EE]/65',
  },
  paper: {
    band: 'bg-[#EAE8E0] text-[#111111] border-[#111111]',
    separator: 'text-[#111111]/65',
  },
  crimson: {
    band: 'bg-[#C81E1E] text-[#FFFFFF] border-[#991B1B]',
    separator: 'text-[#FFFFFF]/80',
  },
};

const MarqueeBand = ({
  items = [],
  variant = 'black',
  direction = 'left',
  tiltClass = '-rotate-1',
  speedSeconds,
  shadowClass = 'shadow-sm',
  zIndexClass = 'z-10',
  extraClass = '',
  ariaLabel = 'Scrolling technical highlights',
}) => {
  const palette = VARIANT_STYLES[variant] || VARIANT_STYLES.black;
  const animClass =
    direction === 'right' ? 'animate-marquee-right' : 'animate-marquee-left';

  // Repeat items twice per half so ultrawide viewports never show a gap
  const singleHalf = [...items, ...items];

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      className={`-mx-6 w-[calc(100%+3rem)] ${tiltClass} ${palette.band} border-y py-3 sm:py-3.5 ${shadowClass} ${zIndexClass} ${extraClass}`}
    >
      <div
        className={`${animClass} marquee-track`}
        style={speedSeconds ? { animationDuration: `${speedSeconds}s` } : undefined}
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
                  className={`text-[10px] sm:text-xs ${palette.separator}`}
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
  );
};

/**
 * Renders either a single angled marquee tape or a crossed dual-tape stack.
 */
const AngledMarquee = ({
  items = [],
  variant = 'black',
  direction = 'left',
  tiltClass = '-rotate-1',
  speedSeconds,
  ariaLabel = 'Scrolling technical highlights',
  crossedBackItems,
  crossedBackSpeedSeconds = 32,
}) => {
  if (crossedBackItems && crossedBackItems.length > 0) {
    return (
      <div className="w-full overflow-hidden py-8 sm:py-11 select-none">
        <div className="grid grid-cols-1 items-center">
          {/* Back layer: +rotate-1 paper tape scrolling RIGHT */}
          <MarqueeBand
            items={crossedBackItems}
            variant="paper"
            direction="right"
            tiltClass="rotate-1"
            speedSeconds={crossedBackSpeedSeconds}
            shadowClass="shadow-none"
            zIndexClass="z-0"
            extraClass="col-start-1 row-start-1 opacity-95"
            ariaLabel="Academic and engineering highlights"
          />

          {/* Front overlapping layer: -rotate-1 black tape scrolling LEFT */}
          <MarqueeBand
            items={items}
            variant={variant}
            direction={direction}
            tiltClass={tiltClass}
            speedSeconds={speedSeconds}
            shadowClass="shadow-[0_12px_30px_-8px_rgba(0,0,0,0.45)]"
            zIndexClass="z-10"
            extraClass="col-start-1 row-start-1"
            ariaLabel={ariaLabel}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden py-5 sm:py-7 select-none">
      <MarqueeBand
        items={items}
        variant={variant}
        direction={direction}
        tiltClass={tiltClass}
        speedSeconds={speedSeconds}
        ariaLabel={ariaLabel}
      />
    </div>
  );
};

export default AngledMarquee;
