import type { TrashDetailLike, TrashEntryLike } from '../api/remote.js';
/** 快照的形状：只搬清册/详情线上已有的只读事实，不带时间戳或"读了几次"这类读数。 */
export interface TrashSnapshot {
    readonly rows: readonly TrashEntryLike[];
    readonly selectedId: string | null;
    readonly details: ReadonlyMap<string, TrashDetailLike>;
}
/** 一台首帧快照 + 详情账本：意图名与可观察规则住类型，实例互不串味。 */
export interface TrashSnapshotScene {
    /** 读当前快照；没有（或已 clear）⇒ null。只在挂载首帧读一次，不做订阅。 */
    read(): TrashSnapshot | null;
    /** 读一条已成功读到的详情：详情账本的唯一读口，清单快照是否存在不影响它。 */
    readDetail(entryId: string): TrashDetailLike | undefined;
    /** 写入一份**成功**的清单读数：复制数组、按上一份清单修剪详情账本，选中行不在了就置空。 */
    reloadSucceeded(rows: readonly TrashEntryLike[]): void;
    /** 记下选中行；没有清单快照时无处可挂，直接忽略。 */
    noteSelection(entryId: string | null): void;
    /** 记下一条成功读到的详情（写时复制）；失败不写。 */
    writeDetail(entryId: string, detail: TrashDetailLike): void;
    /** 丢掉一条详情（恢复 / 彻底删除成功、或那一条的读数失败）。 */
    rowGone(entryId: string): void;
    /** 按写动作的成功名单丢一组详情。 */
    writeSucceeded(entryIds: readonly string[]): void;
    /** 丢掉整份快照与详情账本：清单读失败、清空失败，以及测试/HMR 复位。 */
    reloadFailed(): void;
    /** 只丢详情账本，清单快照原样留着：清空回收站**成功**后走这一条。 */
    emptiedTrash(): void;
    /** 场景收场：与 `reloadFailed` 同一条（快照/账本没有额外的在飞票要作废）。 */
    reset(): void;
}
export declare function createTrashSnapshotScene(): TrashSnapshotScene;
export declare function readTrashSnapshot(): TrashSnapshot | null;
/** 读一条已成功读到的详情（默认场景）。名字带 `Cached`：Node 半的 `trash/detail.ts` 也有一个
 *  `readTrashDetail`（读会话日志），两个「唯一实现」不是同一个东西，grep 不该把它们混在一起。 */
export declare function readCachedTrashDetail(entryId: string): TrashDetailLike | undefined;
/** 写回成功读数：失败支不许调（默认场景）。 */
export declare function reloadSucceeded(rows: readonly TrashEntryLike[]): void;
export declare function noteSelection(entryId: string | null): void;
export declare function writeTrashDetail(entryId: string, detail: TrashDetailLike): void;
export declare function rowGone(entryId: string): void;
export declare function writeSucceeded(entryIds: readonly string[], scene?: {
    readonly snapshot: TrashSnapshotScene;
}): void;
export declare function reloadFailed(): void;
export declare function emptiedTrash(): void;
