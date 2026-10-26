// T24 前置校验：所有公共导出与 metadata 一致（公共 API 计数以本测试为准）。
/// <reference types="vite/client" />
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { componentRecordSchema } from "@cwa-design/registry";
import { describe, expect, it } from "vitest";
import * as publicApi from "./index";

const pkgRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.join(pkgRoot, "src");
const metadataModules = import.meta.glob("./**/*.meta.ts", { eager: true });
const sourceMetadataSchema = componentRecordSchema.omit({ libraryVersion: true });

// 组件根 API 名称 → 所在目录（一个目录一个公共组件，compound 部件不计独立组件）
const rootComponents: Record<string, string> = {
  CwaProvider: "provider",
  Surface: "surface",
  Button: "button",
  IconButton: "icon-button",
  Stack: "stack",
  Text: "text",
  Heading: "heading",
  Field: "field",
  Input: "input",
  Textarea: "textarea",
  Separator: "separator",
  Badge: "badge",
  Avatar: "avatar",
  AvatarGroup: "avatar-group",
  Card: "card",
  Spinner: "spinner",
  Skeleton: "skeleton",
  Progress: "progress",
  Pagination: "pagination",
  Checkbox: "checkbox",
  RadioGroup: "radio-group",
  Switch: "switch",
  Select: "select",
  Slider: "slider",
  Tabs: "tabs",
  SegmentedControl: "segmented-control",
  Tooltip: "tooltip",
  Popover: "popover",
  DropdownMenu: "dropdown-menu",
  Dialog: "dialog",
  Sheet: "sheet",
  ToastProvider: "toast",
  Alert: "alert",
};

describe("P0 公共 API 计数与 metadata 一致性", () => {
  it("33 个公共根组件全部实现并导出", () => {
    const missing = Object.keys(rootComponents).filter((name) => !(name in publicApi));
    expect(missing, "未导出的公共组件").toEqual([]);
    const exportedRoots = Object.keys(publicApi).filter((k) => k in rootComponents);
    expect(exportedRoots.length).toBe(33);
  });

  it("每个公共组件目录都有通过 schema 校验的 metadata", () => {
    const failures: string[] = [];
    for (const [name, dir] of Object.entries(rootComponents)) {
      const module = metadataModules[`./${dir}/${dir}.meta.ts`];
      if (!module) {
        failures.push(`${name}: 缺少 ${dir}.meta.ts`);
        continue;
      }
      const records = Object.values(module as Record<string, unknown>);
      const result = sourceMetadataSchema.safeParse(records[0]);
      if (!result.success) {
        failures.push(`${name}: schema 校验失败 ${result.error.message}`);
        continue;
      }
      if (result.data.id !== dir) failures.push(`${name}: meta id 与目录不一致`);
      if (result.data.name !== name) failures.push(`${name}: meta name=${name} 不匹配`);
    }
    expect(failures).toEqual([]);
  });

  it("styles.css 汇总入口覆盖每个组件目录", () => {
    const styles = readFileSync(path.join(srcDir, "styles.css"), "utf8");
    // textarea 样式与 Input 共享 input.css（.cwa-design-textarea 选择器同文件）
    const missing = Object.values(rootComponents).filter(
      (dir) => dir !== "textarea" && !styles.includes(`${dir}/`),
    );
    expect(missing, "styles.css 缺少的组件样式").toEqual([]);
    const inputCss = readFileSync(path.join(srcDir, "input", "input.css"), "utf8");
    expect(inputCss.includes(".cwa-design-textarea")).toBe(true);
    // Overlay positioning and display:contents scopes must ship in the public entry.
    expect(styles).toContain("./overlay/overlay.css");
  });
});
