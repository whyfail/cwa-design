"use client";

import type { HTMLAttributes, ReactElement } from "react";
import { Children, cloneElement, isValidElement } from "react";
import type { AvatarProps } from "../avatar/avatar";

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** 最多直显的头像数，默认 3；其余合并为溢出指示。 */
  max?: number;
  /** 溢出数量的可访问名称模板；{count} 替换为剩余数量。 */
  overflowLabel?: string;
  /** 统一子头像尺寸；子元素已显式指定 size 时不覆盖。 */
  size?: "sm" | "md" | "lg";
}

const DEFAULT_OVERFLOW_LABEL = "还有 {count} 位成员";

/**
 * AvatarGroup：重叠头像列 + 溢出计数。
 * 视觉 "+N" 对辅助技术隐藏，由 visually-hidden 文本播报剩余数量。
 */
export function AvatarGroup({
  max = 3,
  overflowLabel,
  size,
  className,
  children,
  ...rest
}: AvatarGroupProps) {
  const boundedMax = Math.max(Math.trunc(max) || 1, 1);
  const members = Children.toArray(children).filter(isValidElement) as Array<
    ReactElement<AvatarProps>
  >;
  const shown = members.slice(0, boundedMax);
  const overflow = members.length - shown.length;
  const classNames = ["cwa-design-avatar-group"];
  if (className) classNames.push(className);
  const overflowSize = size ?? "md";
  return (
    <div {...rest} role="group" className={classNames.join(" ")}>
      {shown.map((member, index) => {
        const resolved =
          size !== undefined && member.props.size === undefined
            ? cloneElement(member, { size })
            : member;
        return (
          <span key={member.key ?? index} className="cwa-design-avatar-group__item">
            {resolved}
          </span>
        );
      })}
      {overflow > 0 ? (
        <span className="cwa-design-avatar-group__item">
          <span
            className={[
              "cwa-design-avatar-group__overflow",
              `cwa-design-avatar-group__overflow--${overflowSize}`,
            ].join(" ")}
            aria-hidden="true"
          >
            +{overflow}
          </span>
          <span className="cwa-design-visually-hidden">
            {(overflowLabel ?? DEFAULT_OVERFLOW_LABEL).replace("{count}", String(overflow))}
          </span>
        </span>
      ) : null}
    </div>
  );
}
