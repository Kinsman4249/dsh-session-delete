/**
 * 面板读的行投影与确认测量：`/list` 行、`/archive-list` 行、`/row-titles` 窗口补读、`/release-preview`
 * 确认框现测，以及两档共用的工作区顺序表。这一层只装配读模型，不写清册、不量盘（除确认预览的显式测量）。
 */
import type { CoreDeps } from '../deps.js';
import type { HostIdentityPort } from '../adapters/ports/host-port.js';
import { type TrashEntry } from '../services/trash/entry.js';
import { BODY_SCHEMAS } from '../../shared/routes.js';
import type { z } from 'zod';
import { type ArchiveListWire, type ReleasePreviewWire, type RowTitlesWire, type TrashRowWire } from '../../shared/wire.js';
/** 行投影的只读数容器：`groupBytes` 必填；其余缺席 = 这次没算，不是 0。 */
type TrashRowReadouts = {
    readonly groupBytes: number;
} & Partial<Pick<TrashRowWire, 'subagentCount' | 'strandedSubagents' | 'workspaceMissing' | 'projectRank'>>;
/** 清册行 → 线上行：清册字段走 `entryWire`（多一个必填字段会编译错），这里只补 `/list` 只读数。 */
export declare function toWire(row: TrashEntry, readouts: TrashRowReadouts): TrashRowWire;
/** 装配成「一行 = 一组」：孩子折进父行，父行不在时孩子自己占一行（否则看不见也清不掉）。
 *  派生值只加在这次回信上、不落清册；取数失败照抛。字节与计数只由 `planGroups` 一处算。 */
export declare function assembleTrashRows(deps: CoreDeps, rows: readonly TrashEntry[]): Promise<TrashRowWire[]>;
export declare function assembleArchiveRows(deps: CoreDeps): Promise<ArchiveListWire>;
export declare function projectRankTableOf(host: Pick<HostIdentityPort, 'projectOrder'>): Promise<ReadonlyMap<string, number>>;
/** 请求面：去重去空保序；空集与超上限都回 400（请求本身不对，不静默截断）。 */
export declare function rowTitlesBodyOf(fields: z.infer<typeof BODY_SCHEMAS.rowTitles>): readonly string[];
/** 一次窗口补读：只为这几行付钱；失败行与「空标题且无 label」的行都不进 `rows`。 */
export declare function readRowTitles(deps: CoreDeps, ids: readonly string[]): Promise<RowTitlesWire>;
export declare function loadReleasePreview(deps: CoreDeps, rows: readonly TrashEntry[], ids: readonly string[], signal?: AbortSignal): Promise<ReleasePreviewWire>;
export {};
