/**
 * 清单的分组 / 平铺列（回收站/归档共用，各交一份行视图）：grid 容器与 ARIA、组头、行壳与三格、非就绪的三张卡。
 *
 * 只有真有行才挂 grid 与它的 aria（ADR-0028）：失败/加载/空是一块普通内容；`aria-busy` 在容器上（刷新不是第四态）。
 * 底色（详情正画这一条）与 `aria-selected`（勾选集）是两套判据，互不冒充；行 id 在这侧编码，原始身份留 `dom.idAttr`。
 */
import { type ReactNode, type RefObject } from 'react';
import { type ProjectGroup } from '../../ui/trash-view.js';
import type { ListSelection } from './use-list-selection.js';
import type { TrashNav } from './trash-nav.js';
import type { DelayedPrefetch } from '../../state/use-prefetch.js';
import type { Translate } from '../../lib/copy.js';
/** 一档清单进 DOM 的身份：档位名与行身份属性成对出现（`useRowFocus` 也读它）。 */
export interface ListDom {
    /** 档位名前缀：拼容器/行/组头的 `data-dsh-session-delete` 与 DOM id（`sd-trash-` / `sd-archive-`）。 */
    readonly kind: 'trash' | 'archive';
    /** 行原始身份写进哪个属性（条目 id / 会话 id 本是两种东西，不混名）。 */
    readonly idAttr: string;
}
/** 把焦点交还清单某一行：按属性值自己比，不把行 id 拼进选择器——宿主目录名带引号时选择器直接抛。 */
export declare function useRowFocus(listRef: RefObject<HTMLDivElement | null>, idAttr: string): (rowId: string) => void;
/** 一行的可见读数；勾选 / 活动行 / tab 落点是清单态，由本模块自己算。 */
export interface SessionRowView {
    /** 行的原始身份（回收站 = 条目 id，归档 = 会话 id）：DOM 属性、`aria-selected` 判定都走它。 */
    readonly id: string;
    readonly title: string;
    /** 标题悬停的全文；`null` ⇒ 不挂 `title`（未命名行没有可展开的原文）。 */
    readonly titleTip: string | null;
    readonly meta: string;
    readonly metaTip: string;
    readonly checkLabel: string;
    readonly failure: string | null;
    readonly actions: ReactNode;
    /** 多选态行内「预览」的可及名（含标题）：换详情，不改变勾选。 */
    readonly previewLabel: string;
    /** 多选态行内「预览」的可见短文案。 */
    readonly previewText: string;
    /** 多选态预览这一行（宽档更新右栏 / 窄档下钻），与勾选互不影响。 */
    readonly onPreview: () => void;
    /** 点行 = 选中看详情；多选态由本模块先拦成「勾 / 取消这一条」。 */
    readonly onSelect: () => void;
}
export interface SessionListProps<R> {
    listRef: RefObject<HTMLDivElement | null>;
    dom: ListDom;
    gridLabel: string;
    /** 重读在飞 ⇒ 容器 `aria-busy`（不是第四态）。 */
    refreshing: boolean;
    /** 非「有行」那一档的整块内容（加载 / 失败 / 语料缺席 / 空态）：在场就不挂 grid。 */
    notice: ReactNode;
    groups: readonly ProjectGroup<R>[];
    selection: ListSelection<R>;
    nav: TrashNav;
    /** hover / focus 的延时预取：四件事的接线只在这一处。 */
    prefetch: DelayedPrefetch<R>;
    /** 当前活动行（选中行，或窄档方向键的光标）：底色与 `aria-activedescendant` 读它。 */
    activeId: string | null;
    rowOf: (row: R) => SessionRowView;
    t: Translate;
}
/** 分组列本体：`notice` 在场时容器仍渲染（焦点与滚动要它），但 grid 的 role 与 aria 不挂。 */
export declare function SessionList<R>({ listRef, dom, gridLabel, refreshing, notice, groups, selection, nav, prefetch, activeId, rowOf, t, }: SessionListProps<R>): import("react").JSX.Element;
/** 加载那一拍：一句轻读数，不画骨架（清单还不知道有几条）。 */
export declare function ListLoading({ label }: {
    label: string;
}): import("react").JSX.Element;
export interface ListNoticeProps {
    title: string;
    /** 标题下面那句：失败原文或语料缺席的提示。 */
    detail: string;
    /** 读数是失败来的 ⇒ 红色警告图标；只是「看不见」⇒ 低调灰（看不见 ≠ 没有）。 */
    tone: 'error' | 'muted';
    onRetry: () => void;
    retryLabel: string;
}
/** 打断块：图标 + 标题 + 原文/提示 + 重试；`CARD` 那一族带底色边框，与清单行不是一套长相。 */
export declare function ListNotice({ title, detail, tone, onRetry, retryLabel }: ListNoticeProps): import("react").JSX.Element;
export interface ListEmptyProps {
    icon: ReactNode;
    title: string;
    hint: string;
}
/** 空态：居中一块，图标 + 标题 + 一句提示。空清单是读数，不是失败。 */
export declare function ListEmpty({ icon, title, hint }: ListEmptyProps): import("react").JSX.Element;
