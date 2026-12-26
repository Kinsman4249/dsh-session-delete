/**
 * 回收站详情里的**一段会话正文 → 排版后的 DOM**。用 `react-markdown`（普通 npm 包，inline 进浏览器半
 * 产物，不是宿主包）。三条收口：① 原始 HTML 不进 DOM（默认转义成字面文本、落不成节点）；② 链接与图片
 * 不给它开新面（链接渲染成纯文本 + `title`，图片本地化占位——正文图片路径属于会话当时的 cwd）；
 * ③ 打开 GFM（表格与任务列表）。
 *
 * 围栏代码块另给一颗复制：写进剪贴板的是这一块的原文（去掉解析器补的尾换行），不是整条消息
 * （整条消息的复制在块的信息行）。
 */
import { type ReactNode } from 'react';
import type { Translate } from '../../lib/copy.js';
/**
 * `memo` 是必需的而不是优化：`react-markdown@10.1.0` 里**一处 memoization 都没有**，面板任何一次重渲
 * （悬停、↑↓、「刚刚移入回收站」那句要读 `Date.now()`）都会走到这里 ⇒ 不按住就是每条助手回复每拍重解析一遍。
 * 按住条件是 `text`、截断位与探针 `probe`（按当前 locale 现算的译文，专给 comparator 当「换语言了没」的读数；
 * 「借哪句」的知识住 `copy.ts` 的 `localeProbe`，调用方一律 `probe={localeProbe(t)}`）。
 */
export declare const MarkdownBody: import("react").MemoExoticComponent<({ text, t, truncated, }: {
    text: string;
    t: Translate;
    probe: string;
    /** 单块载荷闸：按钮上先说清拿到的是半截，与消息复制的口径一致。 */
    truncated: boolean;
}) => ReactNode>;
