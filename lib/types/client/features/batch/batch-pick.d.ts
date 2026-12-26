import { type PickItem } from '../../state/batch-selection-store.js';
/** 全选：按登记序追加当前可见行；已在名单里的由 `addPicks` 跳过，原有选中保持在前。 */
export declare function selectAllVisible(): void;
/** 将已选清单按当前屏幕视觉顺序排列；当前不在 DOM 的条目按原序附在末尾。 */
export declare function orderPicksVisually(picks: readonly PickItem[]): PickItem[];
/** Shift+点的范围勾选：以最近一次翻转的那条为锚，按屏幕可见行序对齐到锚点状态；扩选区间若跨过运行中的行则记录跳过数。 */
export declare function rangePick(item: PickItem): void;
/** 切换口显示「全选」还是「取消全选」：有选中而没有可见行时也算「取消全选」（此时点它只能清空）。 */
export declare function areAllVisibleRowsSelected(rows: readonly PickItem[], picks: readonly PickItem[]): boolean;
/**
 * 多选态内的整行点击守卫（document 捕获阶段）。行里的按钮 / 链接 / 输入 / 菜单项一律放行；双击的第二下
 * 与 dblclick 不翻转；模式外不挂监听（点行仍是宿主的「打开会话」）。
 * 认行靠 `data-row-key="session:…"`（受约束偏离）：宿主改掉它是可接受的降级。
 * **先查登记再吞事件**：没登记的行一个默认行为都不改（吞掉会让它们静默失效）。
 */
export declare function useSelectionRowClickGuard(): void;
