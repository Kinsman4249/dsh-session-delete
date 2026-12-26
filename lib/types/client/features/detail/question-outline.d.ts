/**
 * 详情右缘每条提问都显示文字预览。只有刻度时，读者得逐个悬停才能找到目标，
 * 跳转超过补页上限时也很难挑出更近的一句。
 * 宽面板用常驻右列，避免反复打开抽屉遮住正文。窄面板收成覆盖抽屉，
 * 从标题区下方开始。生产详情由外壳（`DetailPane`）在标题区放同一颗开关（`hideOwnToggle`），
 * 收起后不留窄列；独立组件不传 `hideOwnToggle` 时保留药丸 / 44px 窄列形态。三种外壳共用同一份列表。
 *
 * 判据三条：**没有提问就不画目录**（也不留药丸）；**当前那句跟着正文走**（`aria-current` + 目录自己滚到
 * 可见，不带动正文）；**保持期条目禁用、外壳仍可开合**（跳转会把别人的游标补进这一页）。
 * 当前哪句、补页循环与「太远」的账都在 `use-question-outline.ts`；这里只管画与开合。
 *
 * 几何只有一个来源：列宽上限住 `OUTLINE_WIDTH` / `OUTLINE_WIDTH_MIN`，详情栏宽度由面板量好传进来（`paneWidth`）；样式表不抄第二份。
 */
import { type RefObject } from 'react';
import { type Translate } from '../../lib/copy.js';
import type { OutlineNotice } from './use-question-outline.js';
import type { TrashDetailPromptWire } from '../../../shared/wire.js';
/** 目录列宽上限（px）：按详情栏宽度的 20% 流式取值，夹在 198–236px。 */
export declare const OUTLINE_WIDTH = 236;
export declare const OUTLINE_WIDTH_MIN = 198;
/** 详情栏至少这么宽才放得下常驻列：目录列（198–236）+ 正文可读宽。再窄就收成抽屉，不压正文。
 *  760 这一档是 1280px 窗口分栏后详情栏的实测宽度（770），再高一级就把常见笔记本挡在常驻列之外。 */
export declare const OUTLINE_MIN_PANE_WIDTH = 760;
/** 详情栏这一刻是否放不下常驻列。外壳与目录都问这一个判据，别各写一份比较。 */
export declare function outlineIsNarrow(paneWidth: number): boolean;
/** 目录壳（`DetailPane`）借给标题区按钮的切换手柄：只做开 / 收，不复制目录状态。 */
export interface OutlineControlHandle {
    readonly toggle: () => void;
}
export interface QuestionOutlineProps {
    /** 整本会话的提问索引（首次读就过线，翻页不重复搬）。 */
    readonly prompts: readonly TrashDetailPromptWire[];
    /** 已加载的块 id：未加载的那条更淡，点它要先补页。 */
    readonly loadedIds: ReadonlySet<string>;
    readonly activeId: string | null;
    readonly busyId: string | null;
    /** 跳转收手时的说明（目前只有「太远」一种）。 */
    readonly notice: OutlineNotice | null;
    readonly onJump: (id: string) => void;
    /** 详情栏这一刻的盒子宽（面板量好传进来）：决定常驻列还是药丸 + 抽屉。 */
    readonly paneWidth: number;
    /** 详情保持期：目录跟着上一条的帧顶住；条目不接受跳转，但目录仍可开合。 */
    readonly disabled?: boolean;
    /** 生产详情：开关由外壳（`DetailPane`）摆在标题区，这里不再画自己的药丸 / 浮动开关，
     *  关掉后也不留 44px 窄列（正文直接铺满）。独立单测不传，保留药丸形态。 */
    readonly hideOwnToggle?: boolean;
    /** 当前是否展开（常驻列或抽屉）：外壳据此更新标题区按钮的 aria-expanded。 */
    readonly onShownChange?: (shown: boolean) => void;
    /** 外壳取切换手柄的槽；与 `hideOwnToggle` 配套。 */
    readonly controlRef?: RefObject<OutlineControlHandle | null>;
    /** 关闭后焦点归还的兜底（生产里是标题区的「提问目录」按钮）；无药丸时不掉进 body。 */
    readonly focusFallbackRef?: RefObject<HTMLButtonElement | null>;
    readonly t: Translate;
}
export declare function QuestionOutline({ prompts, loadedIds, activeId, busyId, notice, onJump, paneWidth, disabled, hideOwnToggle, onShownChange, controlRef, focusFallbackRef, t, }: QuestionOutlineProps): import("react").JSX.Element | null;
