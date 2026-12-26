import type { ArchiveRowWire } from '../../../shared/wire.js';
import type { SessionDeleteRemote } from '../../api/remote.js';
import { type ArchiveTitlePatch } from './archive-titles.js';
export type ArchiveListState = {
    readonly status: 'loading';
} | {
    readonly status: 'ready';
    readonly rows: readonly ArchiveRowWire[];
    readonly totalBytes: number;
    readonly missingSizeCount: number;
} | {
    readonly status: 'failure';
    readonly message: string;
} | {
    readonly status: 'corpus-missing';
};
/** 归档清单状态对视图行的唯一解读：只有 `ready` 交出行；缺席与失败都不折成空清单。 */
export declare function archiveRowsOf(list: ArchiveListState): readonly ArchiveRowWire[] | null;
export interface ArchiveQuery {
    readonly list: ArchiveListState;
    /** 清单行与补丁合并后的**唯一一份**行派生（按 `[list, titles]` memo）：视图与控制器都读它，
     *  不再各自从 `list` 重算一遍（否则补丁到不了选中行 / 父标题）。 */
    readonly rows: readonly ArchiveRowWire[] | null;
    /** 窗口补读回来的标题补丁（按 id）；非冷行只填空格，冷行的非空补丁覆盖回退标题（判据住 `mergeArchiveTitles`）。 */
    readonly titles: ReadonlyMap<string, ArchiveTitlePatch>;
    /** 合并一批补丁：只增改、不删；同值补丁不换表（memo 的下游不白重算）。 */
    readonly setTitles: (patch: ReadonlyMap<string, ArchiveTitlePatch>) => void;
    /** 清单已有行、重读还在飞；只给 `aria-busy` 用，**不是第五态**。 */
    readonly refreshing: boolean;
    /** M 的惰性读数：首次成功读取前是 `null`（不摆假 0），之后随每次成功读数更新。 */
    readonly count: number | null;
    /** 唯一重读入口：挂载/切档、两台修订、自救动作、显式重试全走这一条。 */
    reload: () => Promise<void>;
}
export declare function useArchiveQuery({ deps, active, }: {
    deps: Pick<SessionDeleteRemote, 'archiveList'>;
    /** 归档档活动（面板挂载且档位在归档）：不活动只置脏不读。 */
    active: boolean;
}): ArchiveQuery;
