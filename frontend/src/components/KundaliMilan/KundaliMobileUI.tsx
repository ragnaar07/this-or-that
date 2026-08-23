import type { PointerEvent, ReactNode } from 'react';
import { Fragment, useRef } from 'react';

type TouchTabTone = 'game' | 'kundali' | 'pink' | 'gold' | 'violet';

export interface KundaliTouchTabItem<T extends string> {
  id: T;
  buttonId?: string;
  icon: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  tone?: TouchTabTone;
}

interface KundaliTouchTabsProps<T extends string> {
  items: KundaliTouchTabItem<T>[];
  activeId: T;
  onChange: (id: T) => void;
  ariaLabel: string;
  className?: string;
  itemClassName?: string;
  centerNode?: ReactNode;
}

export function KundaliTouchTabs<T extends string,>({
  items,
  activeId,
  onChange,
  ariaLabel,
  className = '',
  itemClassName = '',
  centerNode,
}: KundaliTouchTabsProps<T>) {
  return (
    <div className={`kundali-touch-tabs ${className}`} role="tablist" aria-label={ariaLabel}>
      {items.map((item, index) => (
        <Fragment key={item.id}>
          <button
            id={item.buttonId}
            type="button"
            role="tab"
            aria-selected={activeId === item.id}
            className={[
              'kundali-touch-tab',
              itemClassName,
              item.tone ? `kundali-touch-tab--${item.tone}` : '',
              activeId === item.id ? 'active' : '',
            ].filter(Boolean).join(' ')}
            onClick={() => onChange(item.id)}
          >
            <span className="touch-tab-icon pill-avatar">{item.icon}</span>
            <span className="touch-tab-copy pill-text">
              <strong>{item.title}</strong>
              {item.subtitle && <small>{item.subtitle}</small>}
            </span>
          </button>

          {centerNode && index === 0 && (
            <div className="kundali-touch-center" aria-hidden="true">
              {centerNode}
            </div>
          )}
        </Fragment>
      ))}
    </div>
  );
}

interface KundaliStepDotsProps<T extends string> {
  items: Array<{ id: T; label: string }>;
  activeId: T;
  onChange: (id: T) => void;
  ariaLabel: string;
}

export function KundaliStepDots<T extends string,>({
  items,
  activeId,
  onChange,
  ariaLabel,
}: KundaliStepDotsProps<T>) {
  return (
    <div className="kundali-step-dots" role="tablist" aria-label={ariaLabel}>
      {items.map((item, index) => (
        <button
          key={item.id}
          type="button"
          role="tab"
          aria-selected={activeId === item.id}
          aria-label={item.label}
          className={`kundali-step-dot ${activeId === item.id ? 'active' : ''}`}
          onClick={() => onChange(item.id)}
        >
          <span>{index + 1}</span>
        </button>
      ))}
    </div>
  );
}

interface KundaliSwipeSurfaceProps {
  children: ReactNode;
  className?: string;
  ariaLabel: string;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
}

export function KundaliSwipeSurface({
  children,
  className = '',
  ariaLabel,
  onSwipeLeft,
  onSwipeRight,
}: KundaliSwipeSurfaceProps) {
  const startRef = useRef<{ x: number; y: number; at: number } | null>(null);

  function isInteractiveTarget(target: EventTarget | null) {
    if (!(target instanceof Element)) return false;
    return Boolean(target.closest('input, textarea, select, button, a, [role="button"], [data-no-swipe="true"]'));
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (isInteractiveTarget(event.target)) {
      startRef.current = null;
      return;
    }

    startRef.current = {
      x: event.clientX,
      y: event.clientY,
      at: Date.now(),
    };
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    const start = startRef.current;
    startRef.current = null;
    if (!start || isInteractiveTarget(event.target)) return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    const elapsed = Date.now() - start.at;
    const isHorizontalSwipe = Math.abs(dx) >= 56 && Math.abs(dx) > Math.abs(dy) * 1.25 && elapsed <= 800;

    if (!isHorizontalSwipe) return;

    if (dx < 0 && onSwipeLeft) {
      navigator.vibrate?.(12);
      onSwipeLeft();
    }

    if (dx > 0 && onSwipeRight) {
      navigator.vibrate?.(12);
      onSwipeRight();
    }
  }

  return (
    <div
      className={`kundali-swipe-surface ${className}`}
      aria-label={ariaLabel}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        startRef.current = null;
      }}
    >
      {children}
    </div>
  );
}

interface KundaliActionRowProps {
  children: ReactNode;
  className?: string;
}

export function KundaliActionRow({ children, className = '' }: KundaliActionRowProps) {
  return (
    <div className={`kundali-action-row ${className}`}>
      {children}
    </div>
  );
}
