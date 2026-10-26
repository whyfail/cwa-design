// 应用入口引入 @cwa-design/react/styles.css，并将此示例置于 CwaProvider 内。
import { Pagination, Text } from "@cwa-design/react";
import { useState } from "react";

export default function Example() {
  const [page, setPage] = useState(4);
  return (
    <div style={{ display: "grid", gap: "0.75rem", justifyItems: "center" }}>
      <Text variant="caption">第 {page} 页，共 12 页</Text>
      <Pagination pageCount={12} page={page} onPageChange={setPage} label="搜索结果分页" />
    </div>
  );
}
