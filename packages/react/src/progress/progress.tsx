import type { CSSProperties, HTMLAttributes } from "react";

export interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  /** 进度值 0..max；缺省为不确定进度（indeterminate）。 */
  value?: number;
  /** 进度上限，默认 100。 */
  max?: number;
  /** 可访问名称；缺省不播报（装饰性用法）。 */
  label?: string;
  /** 显示可见百分比文本（仅确定性进度）。 */
  showValueLabel?: boolean;
  /** 条高：sm（细）/ md（标准）。 */
  size?: "sm" | "md";
}

function clamp(value: number, max: number): number {
  return Math.min(Math.max(value, 0), max);
}

/**
 * Progress：确定性进度条；value 缺省时为不确定进度。
 * 填充只动画 transform；reduced-motion 降低不确定动画速度。
 */
export function Progress({
  value,
  max = 100,
  label,
  showValueLabel = false,
  size = "md",
  className,
  style,
  ...rest
}: ProgressProps) {
  const indeterminate = value === undefined;
  const bounded = indeterminate ? 0 : clamp(value, max);
  const percent = max > 0 ? Math.round((bounded / max) * 100) : 0;
  const classNames = ["cwa-design-progress", `cwa-design-progress--${size}`];
  if (indeterminate) classNames.push("cwa-design-progress--indeterminate");
  if (className) classNames.push(className);
  const ariaProps = indeterminate
    ? {}
    : { "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": bounded };
  const fillStyle: CSSProperties | undefined = indeterminate
    ? undefined
    : { transform: `scaleX(${max > 0 ? bounded / max : 0})` };
  return (
    <div
      {...rest}
      {...ariaProps}
      role="progressbar"
      aria-label={label}
      data-indeterminate={indeterminate || undefined}
      className={classNames.join(" ")}
      style={style}
    >
      <div className="cwa-design-progress__track">
        <div className="cwa-design-progress__fill" style={fillStyle} />
      </div>
      {showValueLabel && !indeterminate ? (
        <span className="cwa-design-progress__value">{percent}%</span>
      ) : null}
    </div>
  );
}
