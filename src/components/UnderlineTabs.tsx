import { useLayoutEffect, useRef, useState } from 'react';

interface UnderlineTabsProps<T extends string> {
  label: string;
  items: { id: T; label: string }[];
  activeId: T;
  onSelect: (id: T) => void;
  className?: string;
}

export function UnderlineTabs<T extends string>({ label, items, activeId, onSelect, className }: UnderlineTabsProps<T>) {
  const listRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState<{ x: number; y: number; w: number } | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const active = listRef.current?.querySelector<HTMLButtonElement>('[data-active="true"]');
      if (active) {
        const next = {
          x: active.offsetLeft,
          y: active.offsetTop + active.offsetHeight - 2,
          w: active.offsetWidth,
        };
        setIndicator((previous) =>
          previous && previous.x === next.x && previous.y === next.y && previous.w === next.w ? previous : next,
        );
      }
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [activeId]);

  return (
    <div ref={listRef} className={className ? `hero-tabs ${className}` : 'hero-tabs'} role="group" aria-label={label}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className="hero-tab"
          data-active={item.id === activeId}
          aria-pressed={item.id === activeId}
          onClick={() => onSelect(item.id)}
        >
          {item.label}
        </button>
      ))}
      {indicator && (
        <span
          aria-hidden="true"
          className="hero-tab-indicator"
          style={{ transform: `translate(${indicator.x}px, ${indicator.y}px)`, width: indicator.w }}
        />
      )}
    </div>
  );
}
