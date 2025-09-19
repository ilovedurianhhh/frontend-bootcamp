1) 选择器特异度管理：
   - 基样式用 :where(.btn) { ... }  // 0 特异度，易覆盖
   - 分支合并用 :is(.btn.primary, .btn.secondary) { ... }
   - 避免过度嵌套；BEM 命名（.block__elem--mod）> 后代链

2) Flex 常用：
   - 主轴分布：justify-content；交叉轴对齐：align-items
   - 平分剩余：flex: 1 1 0;  固定栏：flex: 0 0 280px;
   - 防撑爆：min-width: 0;

3) Grid 常用：
   - 自适应列：repeat(auto-fit, minmax(220px, 1fr))
   - 间距优先用 gap

4) 响应式单位：
   - 字号/间距：rem（根字体变，整体随之变）
   - 流式尺寸：clamp(最小, 视口vw基准, 最大)
   - 容器查询优先于视口查询（组件更独立）

5) 可访问性：
   - 焦点可见：:focus { outline }；颜色对比 ≥ 4.5:1
   - 链接/按钮可点区域足够；不要仅靠颜色区分状态
