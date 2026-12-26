/**
 * 面板「维护」档里的「按条件移入回收站」工作区：
 * 上方填写筛选条件并点「筛选预览」，命中汇总、按项目分布与完整命中会话清单直接内联铺在右区滚动域里，
 * 支持行内逐条勾选或全选/取消全选；底部操作条常驻汇总与执行按钮，点击只出紧凑确认框与写入进度行。
 */
import { type ReactElement } from 'react';
import type { Translate } from '../../lib/copy.js';
import type { ProgressDeps } from '../../api/remote.js';
import { type MaintenanceStatus } from './maintenance-parts.js';
import type { FilterMoveView } from './use-filter-move.js';
export interface FilterMovePaneProps {
    readonly filter: FilterMoveView;
    readonly status: MaintenanceStatus;
    readonly deps: ProgressDeps;
    readonly t: Translate;
}
export declare function FilterMovePane({ filter, status, deps, t }: FilterMovePaneProps): ReactElement;
