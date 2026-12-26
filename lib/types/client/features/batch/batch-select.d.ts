/**
 * 宿主列表批量移入回收站的**控件面**：行首勾选框、行尾兜底开关，以及计数问句 `fetchCounts`。
 * 入口在「⋯」菜单：按下才进入多选模式，模式内才渲染勾选框并把整行点击变成勾/取消；退出模式清空名单。
 * 选中集只住 `batch-selection-store.ts`；可见行住 `host-rows.ts`；点行算不算选中住 `batch-pick.ts`。
 * **主勾选在行首**：宿主对行尾 `.rowActions` 是 `display:none`，只有行尾悬停/菜单打开才出现（app.asar 0.2.0-rc.2 的 `Rows` 渲染）；
 * 有状态点与归档行不渲染行首格，走行尾兜底（两条不会同时出现，靠 `ui.css` 的 `:has` 隐藏规则）。
 */
import { type ReactElement } from 'react';
import { type Translate } from '../../lib/copy.js';
import { type SessionDeleteRemote } from '../../api/remote.js';
/**
 * 一组会话的子会话计数（`/apply` 的 `action:'count'`，纯读、不进串行链）。
 * **一条读不到就整份返回 null**：界面上的合计缺一条就是假数（不许拿 0 冒充没有）。
 */
export declare function fetchCounts(deps: Pick<SessionDeleteRemote, 'applyOutcomes'>, ids: readonly string[], signal?: AbortSignal): Promise<Map<string, number> | null>;
export interface BatchPickCheckboxProps {
    sessionId: string;
    /** 槽位只投 `sessionId`；标题由宿主侧的 root hook 读出来再传进来（见 `index.tsx` 的 `PickLeadingRow`）。 */
    title: string;
    /** 运行态同样由 root hook 读：登记表里的 `live` 与行尾兜底保持同一口径。 */
    live?: boolean;
    t?: Translate;
}
/**
 * 行首 16px 格里的主勾选框：**只在多选模式内渲染**。原生 `Checkbox` 自己会 `stopPropagation`，
 * 所以点框不会顺带打开会话；宿主对「有状态点」与归档行不渲染这一格，走 `BatchPickButton` 兜底。
 */
export declare function BatchPickCheckbox({ sessionId, title, live, t, }: BatchPickCheckboxProps): ReactElement | null;
export interface BatchPickButtonProps {
    sessionId: string;
    title: string;
    /** 会话在跑：置灰 + 悬停原因（与单条移入的菜单行同款——级联遇在跑成员整组拒绝，先说清再让人点不动）。 */
    live?: boolean;
    /** 文案（缺省 = 内置 zh，见 `copy.ts`：这不是"忘了传"，而是"这次没有 locale 服务"）。 */
    t?: Translate;
}
/**
 * 多选态里行尾悬停排的**兜底**勾选开关：只在宿主不渲染行首格的行上露头。
 * 座位原文保证「排内点击不误开会话」（`rowActions` 那层自己挡住冒泡），所以这里不需要 `stopPropagation`。
 */
export declare function BatchPickButton({ sessionId, title, live, t, }: BatchPickButtonProps): ReactElement | null;
