import { useCallback, useLayoutEffect, useRef, useState } from 'react';

export interface PillNavItem {
  label: string;
}

interface PillNavProps {
  items: PillNavItem[];
  activeIndex: number;
  onChange: (index: number) => void;
  theme: 'dark' | 'light';
  ariaLabel?: string;
}

export default function PillNav({
  items,
  activeIndex,
  onChange,
  theme,
  ariaLabel = 'Navegação principal',
}: PillNavProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });
  const [enableTransition, setEnableTransition] = useState(false);

  const measureIndicator = useCallback(() => {
    const activeButton = buttonRefs.current[activeIndex];
    if (!activeButton) {
      setIndicator((prev) => (prev.ready ? { ...prev, ready: false } : prev));
      return;
    }

    const left = activeButton.offsetLeft;
    const width = activeButton.offsetWidth;
    setIndicator((prev) =>
      prev.ready && prev.left === left && prev.width === width
        ? prev
        : { left, width, ready: true }
    );
  }, [activeIndex]);

  useLayoutEffect(() => {
    measureIndicator();
  }, [measureIndicator, items.length]);

  useLayoutEffect(() => {
    if (!indicator.ready || enableTransition) return;
    const rafId = window.requestAnimationFrame(() => {
      setEnableTransition(true);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [indicator.ready, enableTransition]);

  useLayoutEffect(() => {
    const listEl = listRef.current;
    if (!listEl) return;

    const handleResize = () => measureIndicator();

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    observer?.observe(listEl);

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measureIndicator();
      });
    }

    window.addEventListener('resize', handleResize);
    return () => {
      cancelled = true;
      observer?.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [measureIndicator]);

  const isDark = theme === 'dark';

  return (
    <nav
      aria-label={ariaLabel}
      className={`rounded-full border p-[5px] backdrop-blur-xl transition-colors duration-300 ${
        isDark
          ? 'border-white/14 bg-[#061618]/74 shadow-[0_18px_36px_-16px_rgba(0,0,0,0.75)]'
          : 'border-[#0f172a]/8 bg-white/84 shadow-[0_16px_34px_-16px_rgba(7,21,39,0.18)]'
      }`}
    >
      <ul ref={listRef} className="relative m-0 flex list-none items-center gap-[2px] p-0">
        {indicator.ready && (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute top-0 bottom-0 left-0 rounded-full ${
              enableTransition
                ? 'transition-[transform,width,background-color,box-shadow] duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none'
                : ''
            } ${
              isDark
                ? 'bg-[#00bfa5] shadow-[0_6px_18px_-6px_rgba(0,191,165,0.52),inset_0_1px_0_rgba(255,255,255,0.35)]'
                : 'bg-[#007f73] shadow-[0_6px_16px_-6px_rgba(0,127,115,0.42),inset_0_1px_0_rgba(255,255,255,0.22)]'
            }`}
            style={{
              width: `${indicator.width}px`,
              transform: `translate3d(${indicator.left}px, 0, 0)`,
            }}
          />
        )}

        {items.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <li key={item.label} className="flex">
              <button
                ref={(el) => {
                  buttonRefs.current[index] = el;
                }}
                type="button"
                aria-current={isActive ? 'location' : undefined}
                onClick={() => onChange(index)}
                className={`relative z-10 inline-flex h-[34px] cursor-pointer items-center rounded-full px-3.5 text-[13px] font-semibold tracking-[-0.01em] whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isActive
                    ? isDark
                      ? 'text-[#031514] focus-visible:outline-white'
                      : 'text-white focus-visible:outline-[#007f73]'
                    : isDark
                      ? 'text-[#e8f8f5]/78 hover:bg-white/[0.07] hover:text-white focus-visible:outline-[#00bfa5]'
                      : 'text-[#0f172a]/72 hover:bg-[#0f172a]/[0.045] hover:text-[#0f172a] focus-visible:outline-[#007f73]'
                }`}
              >
                {item.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
