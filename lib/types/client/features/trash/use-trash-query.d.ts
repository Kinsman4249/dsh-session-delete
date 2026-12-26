import { type BusyGate, type GateRun } from '../write/index.js';
import { type SessionDeleteRemote, type TrashEntryLike } from '../../api/remote.js';
import type { Translate } from '../../lib/copy.js';
import type { AttachmentCleanupWire } from '../../../shared/wire.js';
export type TrashQueryDeps = Pick<SessionDeleteRemote, 'list' | 'emptyTrash'>;
/** 清单的唯一状态：加载中 / 有行 / 未知。`unknown` 不向下游交出任何行——旧行不许继续可操作。 */
export type TrashListState = {
    readonly status: 'loading';
} | {
    readonly status: 'ready';
    readonly rows: readonly TrashEntryLike[];
} | {
    readonly status: 'unknown';
    readonly failure: string;
};
/** 清单状态的窄读：只交「可以操作的行」——`null` = 还没有行（加载中 / 未知）；"未知"不是"空"，
 *  失败不折成空态。加载 / 空 / 失败卡片各档按自己的 `status` 选（`trash-tab.tsx`），不从这里反推。 */
export declare function rowsOf(list: TrashListState): readonly TrashEntryLike[] | null;
export interface TrashQuery {
    readonly list: TrashListState;
    /** 清单已有行、重读还在飞（只给 `aria-busy`；不是第四态）。 */
    readonly refreshing: boolean;
    /** 最近一次写动作（purge / 清空）的附件读数，已拼成一句话：**最新的写赢**；没有读数或写失败都清成
     *  `null`。它是过去那一趟的回执，不是清单状态。 */
    readonly attachmentNotice: string | null;
    /** 把一份附件读数摆上屏（`undefined` = 这一趟没有读数，旧提示收掉）；句子怎么拼归这里，调用方只管转交。 */
    noteAttachmentCleanup: (a: AttachmentCleanupWire | undefined) => void;
    /** 重读清单：挂载、显式重试、写后与失效通告都走这一条（同一件事）；面板没有第二条扫描（ADR-0099）。 */
    reload: () => Promise<void>;
    /** 清空回收站（聚合回执）：成功按发起时名单熄撤销横幅、丢详情账本并重读；失败把清单置 unknown 并摆
     *  原文。blocked = 闸挡回、什么都没跑。 */
    emptyTrash: () => Promise<GateRun<boolean>>;
}
export declare function useTrashQuery({ deps, t, gate, }: {
    deps: TrashQueryDeps;
    t: Translate;
    /** 面板的一枚全局闸：清空这条写动作把整趟包在里面（面板的 `busy`）。 */
    gate: BusyGate;
}): TrashQuery;
