/**
 * 两档共用的**详情栏外壳**：固定标题区槽位 + 正文滚动列 + 右缘提问目录。
 * 视图档位与目录开关固定在标题区右上角。若跟随居中的正文或元信息行，
 * 收起清单或换成长标题时按钮会移位，读者无法在原处再次点击。
 * 正文与目录同在下方 article 里各自滚动。几何只有一个来源：正文列宽住 `DETAIL_TEXT_MAX_WIDTH`，
 * 目录列宽由 `QuestionOutline` 按详情栏宽度算（`OUTLINE_WIDTH` 为上限）。
 */
import { type ReactNode, type RefObject } from 'react';
import type { Translate } from '../../lib/copy.js';
import { type DetailOutline } from '../detail/index.js';
import type { ListDom } from './session-list.js';
/** 详情正文的收口宽度：中央列再宽也不把文字拉成长线。 */
export declare const DETAIL_TEXT_MAX_WIDTH = 774;
export interface DetailPaneProps {
    /** 整个插件面板的宽度，含左侧清单和分栏把手。 */
    panelWidth: number;
    /** 这一档的 DOM 身份：详情容器标成 `<kind>-detail`。 */
    kind: ListDom['kind'];
    /** 详情栏的滚动容器：分页 prepend 后按高度差补偿滚动位置，提问目录也按它算当前那句。 */
    scrollRef: RefObject<HTMLDivElement | null>;
    /** 这一档的提问目录接线（`useDetailOutline`）：没有提问那一拍只画正文。 */
    outline: DetailOutline;
    children: ReactNode;
    t: Translate;
}
export declare function DetailPane({ panelWidth, kind, scrollRef, outline, children, t }: DetailPaneProps): import("react").JSX.Element;
