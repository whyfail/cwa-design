import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CwaProvider } from "./../provider/provider";
import { Pagination } from "./pagination";

describe("Pagination", () => {
  it("渲染 nav 地标、页码按钮与当前页 aria-current", () => {
    render(<Pagination pageCount={5} page={3} />);
    const nav = screen.getByRole("navigation", { name: "分页" });
    expect(nav).not.toBeNull();
    expect(screen.getByRole("button", { name: "第 3 页" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("button", { name: "上一页" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "下一页" })).toBeEnabled();
  });

  it("点击页码触发 onPageChange 并携带钳制后的页码", async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    render(<Pagination pageCount={5} onPageChange={onPageChange} />);
    await user.click(screen.getByRole("button", { name: "第 2 页" }));
    expect(onPageChange).toHaveBeenCalledWith(2);
    // 非受控：内部状态前进，当前页标记移动。
    expect(screen.getByRole("button", { name: "第 2 页" })).toHaveAttribute("aria-current", "page");
  });

  it("受控页码由 page 属性决定", async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    const { rerender } = render(<Pagination pageCount={4} page={1} onPageChange={onPageChange} />);
    await user.click(screen.getByRole("button", { name: "第 3 页" }));
    expect(onPageChange).toHaveBeenCalledWith(3);
    // 受控且父级未更新：当前页仍为 1。
    expect(screen.getByRole("button", { name: "第 1 页" })).toHaveAttribute("aria-current", "page");
    rerender(<Pagination pageCount={4} page={3} onPageChange={onPageChange} />);
    expect(screen.getByRole("button", { name: "第 3 页" })).toHaveAttribute("aria-current", "page");
  });

  it("边界禁用上一页/下一页并保留按钮语义", () => {
    render(<Pagination pageCount={3} page={1} />);
    expect(screen.getByRole("button", { name: "上一页" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "下一页" })).toBeEnabled();
  });

  it("窗口外显示省略号（对辅助技术隐藏），首尾页始终保留", () => {
    render(<Pagination pageCount={12} page={6} />);
    const nav = screen.getByRole("navigation", { name: "分页" });
    const ellipsis = nav.querySelectorAll(".cwa-design-pagination__ellipsis");
    expect(ellipsis).toHaveLength(2);
    for (const item of ellipsis) expect(item.getAttribute("aria-hidden")).toBe("true");
    expect(screen.getByRole("button", { name: "第 1 页" })).not.toBeNull();
    expect(screen.getByRole("button", { name: "第 12 页" })).not.toBeNull();
    // 当前页两侧保留 siblingCount=1：5、6、7。
    for (const page of [5, 6, 7])
      expect(screen.getByRole("button", { name: `第 ${page} 页` })).not.toBeNull();
    expect(screen.queryByRole("button", { name: "第 4 页" })).toBeNull();
  });

  it(" pageCount 小于窗口时展示全部页码且无省略号", () => {
    render(<Pagination pageCount={4} page={2} />);
    expect(
      screen
        .getByRole("navigation", { name: "分页" })
        .querySelectorAll(".cwa-design-pagination__ellipsis"),
    ).toHaveLength(0);
    for (const page of [1, 2, 3, 4])
      expect(screen.getByRole("button", { name: `第 ${page} 页` })).not.toBeNull();
  });

  it("page 越界时钳制渲染", () => {
    render(<Pagination pageCount={5} page={99} />);
    expect(screen.getByRole("button", { name: "第 5 页" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("button", { name: "下一页" })).toBeDisabled();
  });

  it("自定义 label 用作导航地标名称", () => {
    render(
      <CwaProvider>
        <Pagination pageCount={3} page={1} label="搜索结果分页" />
      </CwaProvider>,
    );
    expect(screen.getByRole("navigation", { name: "搜索结果分页" })).not.toBeNull();
  });
});
