import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Avatar } from "./../avatar/avatar";
import { AvatarGroup } from "./avatar-group";

describe("AvatarGroup", () => {
  it("渲染 role=group 与重叠头像项", () => {
    render(
      <AvatarGroup aria-label="项目成员">
        <Avatar fallback="李" />
        <Avatar fallback="王" />
      </AvatarGroup>,
    );
    expect(screen.getByRole("group", { name: "项目成员" })).not.toBeNull();
    expect(screen.getAllByText(/李|王/).length).toBeGreaterThan(0);
    expect(screen.queryByText(/^\+\d+$/)).toBeNull();
  });

  it("超出 max 的头像合并为溢出指示并播报剩余数量", () => {
    render(
      <AvatarGroup max={2}>
        <Avatar fallback="李" />
        <Avatar fallback="王" />
        <Avatar fallback="陈" />
        <Avatar fallback="赵" />
      </AvatarGroup>,
    );
    const group = screen.getByRole("group");
    expect(group.querySelectorAll(".cwa-design-avatar-group__item")).toHaveLength(3);
    const overflow = group.querySelector(".cwa-design-avatar-group__overflow");
    expect(overflow?.textContent).toBe("+2");
    expect(overflow?.getAttribute("aria-hidden")).toBe("true");
    expect(screen.getByText("还有 2 位成员")).not.toBeNull();
  });

  it("overflowLabel 模板支持 {count} 替换", () => {
    render(
      <AvatarGroup max={1} overflowLabel="其他 {count} 位协作者">
        <Avatar fallback="李" />
        <Avatar fallback="王" />
        <Avatar fallback="陈" />
      </AvatarGroup>,
    );
    expect(screen.getByText("其他 2 位协作者")).not.toBeNull();
  });

  it("size 统一覆盖未显式指定尺寸的子头像，不影响显式尺寸", () => {
    render(
      <AvatarGroup size="sm">
        <Avatar fallback="李" />
        <Avatar fallback="王" size="lg" />
      </AvatarGroup>,
    );
    const group = screen.getByRole("group");
    expect(group.querySelector(".cwa-design-avatar--sm")).not.toBeNull();
    expect(group.querySelector(".cwa-design-avatar--lg")).not.toBeNull();
  });

  it("max 钳制到 ≥1", () => {
    render(
      <AvatarGroup max={0}>
        <Avatar fallback="李" />
        <Avatar fallback="王" />
      </AvatarGroup>,
    );
    const group = screen.getByRole("group");
    // max=0 钳制为 1：直显 1 个，其余 1 个进入溢出指示。
    expect(group.querySelectorAll(".cwa-design-avatar-group__item")).toHaveLength(2);
    expect(group.querySelector(".cwa-design-avatar-group__overflow")?.textContent).toBe("+1");
    expect(screen.getByText("还有 1 位成员")).not.toBeNull();
  });

  it("溢出指示尺寸跟随分组 size", () => {
    render(
      <AvatarGroup size="lg">
        <Avatar fallback="李" />
        <Avatar fallback="王" />
        <Avatar fallback="陈" />
        <Avatar fallback="赵" />
      </AvatarGroup>,
    );
    expect(
      screen.getByRole("group").querySelector(".cwa-design-avatar-group__overflow--lg"),
    ).not.toBeNull();
  });
});
