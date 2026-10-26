"use client";

import type {
  ButtonHTMLAttributes,
  FocusEvent,
  HTMLAttributes,
  KeyboardEvent,
  PointerEvent,
} from "react";
import { useCallback, useState } from "react";

export interface PaginationProps extends HTMLAttributes<HTMLElement> {
  /** 当前页（1 起始）；非受控时仅作为初始页，缺省 1。 */
  page?: number;
  /** 页码变化回调；参数已钳制到 [1, pageCount]。 */
  onPageChange?: (page: number) => void;
  /** 总页数，≥1。 */
  pageCount: number;
  /** 当前页两侧保留的页码数，默认 1。 */
  siblingCount?: number;
  /** 导航地标名称，默认"分页"。 */
  label?: string;
}

function clampPage(page: number, pageCount: number): number {
  return Math.min(Math.max(Math.trunc(page) || 1, 1), Math.max(pageCount, 1));
}

type PageSlot = number | "ellipsis-start" | "ellipsis-end";

/** 首尾页始终保留；窗口外用省略号占位（不参与 Tab 序）。 */
function pageSlots(current: number, pageCount: number, siblingCount: number): PageSlot[] {
  const windowSize = siblingCount * 2 + 5;
  if (pageCount <= windowSize) {
    return Array.from({ length: pageCount }, (_, index) => index + 1);
  }
  const start = Math.max(2, current - siblingCount);
  const end = Math.min(pageCount - 1, current + siblingCount);
  const slots: PageSlot[] = [1];
  if (start > 2) slots.push("ellipsis-start");
  for (let page = start; page <= end; page += 1) slots.push(page);
  if (end < pageCount - 1) slots.push("ellipsis-end");
  slots.push(pageCount);
  return slots;
}

function Chevron({ direction }: { direction: "prev" | "next" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      aria-hidden="true"
      focusable="false"
      style={direction === "prev" ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d="M6 3.5 10.5 8 6 12.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface PageButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  current?: boolean;
}

/** 分页按钮沿用控件按压配方：pointer-down 与键盘按住都给 data-pressed 反馈。 */
function PageButton({
  current = false,
  className,
  onPointerDown,
  onPointerUp,
  onPointerLeave,
  onPointerCancel,
  onKeyDown,
  onKeyUp,
  onBlur,
  ...rest
}: PageButtonProps) {
  const [pressed, setPressed] = useState(false);
  const release = useCallback(() => setPressed(false), []);
  return (
    <button
      {...rest}
      type={rest.type ?? "button"}
      className={className}
      aria-current={current ? "page" : undefined}
      data-pressed={pressed ? "true" : undefined}
      onPointerDown={(event: PointerEvent<HTMLButtonElement>) => {
        if (event.isPrimary) setPressed(true);
        onPointerDown?.(event);
      }}
      onPointerUp={(event: PointerEvent<HTMLButtonElement>) => {
        release();
        onPointerUp?.(event);
      }}
      onPointerLeave={(event: PointerEvent<HTMLButtonElement>) => {
        release();
        onPointerLeave?.(event);
      }}
      onPointerCancel={(event: PointerEvent<HTMLButtonElement>) => {
        release();
        onPointerCancel?.(event);
      }}
      onKeyDown={(event: KeyboardEvent<HTMLButtonElement>) => {
        if (!event.repeat && (event.key === " " || event.key === "Enter")) setPressed(true);
        onKeyDown?.(event);
      }}
      onKeyUp={(event: KeyboardEvent<HTMLButtonElement>) => {
        if (event.key === " " || event.key === "Enter") release();
        onKeyUp?.(event);
      }}
      onBlur={(event: FocusEvent<HTMLButtonElement>) => {
        release();
        onBlur?.(event);
      }}
    />
  );
}

/**
 * Pagination：分页导航。nav 地标 + aria-current 页码；首尾页保留，
 * 窗口外显示省略号；边界禁用上一页/下一页，保留原生按钮键盘语义。
 */
export function Pagination({
  page,
  onPageChange,
  pageCount,
  siblingCount = 1,
  label,
  className,
  ...rest
}: PaginationProps) {
  const safeCount = Math.max(Math.trunc(pageCount) || 1, 1);
  const [innerPage, setInnerPage] = useState(() => clampPage(page ?? 1, safeCount));
  const controlled = page !== undefined;
  const current = controlled ? clampPage(page, safeCount) : innerPage;
  const goTo = useCallback(
    (next: number) => {
      const clamped = clampPage(next, safeCount);
      if (!controlled) setInnerPage(clamped);
      onPageChange?.(clamped);
    },
    [controlled, onPageChange, safeCount],
  );
  const slots = pageSlots(current, safeCount, Math.max(siblingCount, 0));
  const classNames = ["cwa-design-pagination"];
  if (className) classNames.push(className);
  return (
    <nav {...rest} aria-label={label ?? "分页"} className={classNames.join(" ")}>
      <PageButton
        className="cwa-design-pagination__nav"
        aria-label="上一页"
        disabled={current <= 1}
        onClick={() => goTo(current - 1)}
      >
        <Chevron direction="prev" />
      </PageButton>
      {slots.map((slot) => {
        if (typeof slot !== "number") {
          return (
            <span key={slot} className="cwa-design-pagination__ellipsis" aria-hidden="true">
              …
            </span>
          );
        }
        const isCurrent = slot === current;
        return (
          <PageButton
            key={slot}
            current={isCurrent}
            className={
              isCurrent
                ? "cwa-design-pagination__page cwa-design-pagination__page--current"
                : "cwa-design-pagination__page"
            }
            aria-label={`第 ${slot} 页`}
            onClick={() => goTo(slot)}
          >
            {slot}
          </PageButton>
        );
      })}
      <PageButton
        className="cwa-design-pagination__nav"
        aria-label="下一页"
        disabled={current >= safeCount}
        onClick={() => goTo(current + 1)}
      >
        <Chevron direction="next" />
      </PageButton>
    </nav>
  );
}
