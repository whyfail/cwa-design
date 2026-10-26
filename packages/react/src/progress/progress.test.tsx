import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Progress } from "./progress";

describe("Progress", () => {
  it("确定性进度暴露 progressbar 语义与 aria 值", () => {
    render(<Progress value={50} label="下载进度" />);
    const bar = screen.getByRole("progressbar", { name: "下载进度" });
    expect(bar).toHaveAttribute("aria-valuemin", "0");
    expect(bar).toHaveAttribute("aria-valuemax", "100");
    expect(bar).toHaveAttribute("aria-valuenow", "50");
    expect(bar).not.toHaveAttribute("data-indeterminate");
    const fill = bar.querySelector<HTMLElement>(".cwa-design-progress__fill");
    expect(fill).not.toBeNull();
    expect(fill?.style.transform).toBe("scaleX(0.5)");
  });

  it("value 越界时钳制到 [0, max]", () => {
    const { rerender } = render(<Progress value={150} label="进度" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
    rerender(<Progress value={-5} label="进度" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");
  });

  it("自定义 max 按比例计算 aria 值与百分比", () => {
    render(<Progress value={100} max={200} label="配额" showValueLabel />);
    const bar = screen.getByRole("progressbar", { name: "配额" });
    expect(bar).toHaveAttribute("aria-valuemax", "200");
    expect(bar).toHaveAttribute("aria-valuenow", "100");
    expect(bar.querySelector(".cwa-design-progress__value")?.textContent).toBe("50%");
  });

  it("缺省 value 为不确定进度：无 aria-valuenow、无百分比文本", () => {
    render(<Progress label="处理中" />);
    const bar = screen.getByRole("progressbar", { name: "处理中" });
    expect(bar).toHaveAttribute("data-indeterminate");
    expect(bar).not.toHaveAttribute("aria-valuenow");
    expect(bar.querySelector(".cwa-design-progress__value")).toBeNull();
  });

  it("showValueLabel 显示四舍五入的可见百分比", () => {
    render(<Progress value={66.4} label="上传" showValueLabel />);
    expect(
      screen.getByRole("progressbar").querySelector(".cwa-design-progress__value")?.textContent,
    ).toBe("66%");
  });

  it("size 与自定义类名透传到根元素", () => {
    render(<Progress value={25} size="sm" className="custom-progress" data-testid="bar" />);
    const bar = screen.getByTestId("bar");
    expect(bar.className).toContain("cwa-design-progress--sm");
    expect(bar.className).toContain("custom-progress");
  });
});
