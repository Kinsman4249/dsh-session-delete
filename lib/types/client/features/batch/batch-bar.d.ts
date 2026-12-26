/**
 * 批量移入回收站的紧凑胶囊浮条：**多选模式内常驻**（0 条也渲染），汇总「已选 N 条」+「含 K 个子会话」，
 * 点击计数即可展开按屏幕视觉顺序排列的可滚动清单。K 是勾选防抖 300ms 后的一次批量 count（`/apply` 的
 * action:count），带最新票守卫；读数与它对应的名单绑在一起存，对不上就整句不说（不拿旧读数求新名单的和）。
 * 整行点击守卫与多选态快捷键（Esc / Ctrl+A / Delete）也挂在这棵常驻宿主上；浮条住 `shell.overlay`。
 */
import { type ReactElement } from 'react';
import { type Translate } from '../../lib/copy.js';
import type { OneShotDeps } from '../../api/remote.js';
export declare function BatchBar({ deps, t }: {
    deps: OneShotDeps;
    t?: Translate;
}): ReactElement | null;
