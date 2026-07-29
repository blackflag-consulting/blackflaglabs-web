interface GridBackdropProps {
  /** Where the accent glow sits horizontally, as a CSS length or percentage. */
  glowX?: string
}

/**
 * Decorative grid and accent glow sitting behind a section. The grid is masked
 * with a radial gradient so it dissolves toward the edges instead of ending on
 * a hard line.
 */
export function GridBackdrop({ glowX = '50%' }: GridBackdropProps) {
  const mask = 'radial-gradient(ellipse 75% 55% at 50% 0%, black, transparent)'

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      />
      <div
        className="bg-accent/20 absolute -top-40 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full blur-[128px]"
        style={{ left: glowX }}
      />
    </div>
  )
}
