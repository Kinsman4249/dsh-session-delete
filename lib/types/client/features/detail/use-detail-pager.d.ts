/**
 * 详情分页的读侧编排：手动补页、简洁档自动连翻、prepend 后的滚动锚点。
 * 取数只由**显式动作**发起（工具栏按钮、切进简洁档、提问目录点格）；滚动只管阅读，不挂 scroll 监听——
 * 「滚到顶就补一页」会让新页一页页顶在读者头上。
 */
import { type RefObject } from 'react';
import type { TrashDetailBlockWire } from '../../../shared/wire.js';
/** 简洁档一次补页最多自动连翻多少页：服务端按块翻页，一页可能全是藏起来的过程块 ⇒ 点一下什么都不
 *  出现。自动往前翻直到出现对话块、翻完或到上限——上限防"几乎全是工具调用的巨型会话"把一次点击
 *  变成几十个串行请求。 */
export declare const AUTO_OLDER_PAGE_LIMIT = 10;
interface DetailPagerOptions {
    blocks: readonly TrashDetailBlockWire[];
    olderCursor: number | null;
    loadingOlder: boolean;
    /** 更早一页读失败的原文；正文本身仍是 ready。 */
    olderFailure: string | null;
    /** 简洁档才自动连翻；标准及以上每页至少有一行可见内容（过程组头）。 */
    compact: boolean;
    onLoadOlder: () => void;
    /** 详情栏的滚动容器；prepend 更早一页后按高度差补偿滚动位置。 */
    scrollRef?: RefObject<HTMLDivElement | null> | undefined;
}
export interface DetailPagerHandle {
    /** 读者点「加载更早」，或切进简洁档时那一次联动共用的入口：记下这一批的起点与预算，再交给上层取数。 */
    loadOlder: () => void;
}
export declare function useDetailPager({ blocks, olderCursor, loadingOlder, olderFailure, compact, onLoadOlder, scrollRef, }: DetailPagerOptions): DetailPagerHandle;
export {};
