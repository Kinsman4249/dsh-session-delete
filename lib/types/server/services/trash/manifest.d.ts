/**
 * 回收站清单的 **raw 索引端口**：只给 `src/server/services/trash/ledger.ts` 与对账实现；动词与路由只认 ledger，不认 storage domain 的形状（本文件同时拥有宿主 storage domain 的绑定 `createHostStorageManifest`）
 *  （`list()` 不保证与 `session-trash/` 目录一致；对账在 ledger 的 `list()`）。
 *
 * **介质按「批」分记录（ADR-0087）**：单条搬移还是一条记录（键=条目 id，形状与旧装机一致，迁移零动作）；
 * 批量搬移把整段缓冲写成**一条 chunk 记录**（键 `chunk-*`，值 `{ entries }`）。这样：
 * - 批量 N 条只有一次原子写（宿主 per-record 介质的一次调用一次 fsync 不再乘 N）；
 * - 单条增删只动自己那一条小记录，不必重写整份清单；
 * - 从一条 chunk 里摘一行只重写那一条 chunk（几百条 · 几十 KB），不是 O(全部条目)。
 *
 * 旧装机的 per-record 行本来就是「一条记录一条行」，读时按同一套形状折进来，**没有迁移步骤**、没有一次性重写。
 */
import type { Context } from '@deepseek-ai/cordis';
import { type TrashEntry } from './entry.js';
/** chunk 记录的键前缀：宿主的 per-record 键必须过 `[a-zA-Z0-9_-]+`，所以不用冒号分隔。 */
export declare const MANIFEST_CHUNK_KEY_PREFIX = "chunk-";
/** 批内缓冲的落盘水位：攒到这么多条就写一条 chunk 记录。
 *  它同时是**崩溃时的元数据窗口**：进程崩在「目录已搬、这段缓冲还没落盘」之间，最多这么多行要由对账按目录重建
 *  （`title` / `workspaceId` / `wasArchived` 降级，会话本体不丢）。取小值把窗口压到与单条搬移同一量级，
 *  写次数仍远低于每条一次（10k 条目 / 256 ≈ 40 条 chunk 记录）。摘除侧反过来：目录已删而清册行还在，
 *  由对账按「目录不在」收掉。 */
export declare const MANIFEST_BATCH_FLUSH_SIZE = 256;
/** 一条 chunk 记录：批量搬移时一段缓冲里的全部行。 */
export interface ManifestChunk {
    readonly entries: readonly TrashEntry[];
}
/** 域里能读到的两种记录：chunk（批量写）与单条行（单条搬移 / 旧装机）。 */
export type ManifestRecord = TrashEntry | ManifestChunk;
/** 一条记录是不是 chunk：只认 `entries` 数组这一格（单条行没有它）。 */
export declare function isManifestChunk(value: ManifestRecord): value is ManifestChunk;
/** 一条记录是不是单条行：以 `ManifestRecord` 为输入，判别只服务「单条记录」这一支。 */
export declare function isTrashEntryRecord(value: ManifestRecord): value is TrashEntry;
/** 宿主 storage domain 的最小面。这是**接缝**，不是对宿主 API 的断言：探针只枚举到 `ctx.storageDomain` 有 `open` / `get` / `domains` / `reserved`
 *  等成员，**没有**枚举 `open()` 返回的 domain 句柄面 ⇒ 真实绑定由 同文件的 `createHostStorageManifest` 写一层薄适配。
 *
 *  读写都带键：chunk 与单条行靠键归属；`deleteMany` 是宿主的单写槽批量删（一次 fsync）。 */
export interface StorageDomainLike {
    readAll(): Promise<ReadonlyArray<{
        readonly key: string;
        readonly value: ManifestRecord;
    }>>;
    put(key: string, value: ManifestRecord): Promise<void>;
    deleteMany(keys: readonly string[]): Promise<void>;
}
/** 批内缓冲写的把手（**双向**）：`add` / `remove` 只进内存，攒到 {@link MANIFEST_BATCH_FLUSH_SIZE} 或显式
 *  `flush` 才落盘。flush 先按批删的 id 归并它们所在的记录，再把批加的条目写成一条 chunk：两半各走一次
 *  端口整批写（同一批同时有加有删时就是两次 `readAll`；当前调用方一批只加或只删）。
 *  只在一个 `/apply` 批 / 一次 `/empty` 的范围内存在——跨批共享会让失败批的行与下一批抢同一段缓冲。 */
export interface ManifestBatch {
    /** 到水位才写。失败时逐行通知原搬移组；没有接收者时仍向 flush 调用方抛出。 */
    add(entry: TrashEntry, onFailure?: (error: unknown) => void): Promise<void>;
    /** 记一条要摘掉的行；到水位时**等这一次原子写**落定后返回。id 不在域里是 no-op（与 `remove` 幂等同义）。 */
    remove(id: string): Promise<void>;
    /** 回滚撤销：目录已回去时连同落盘行摘掉；仍在回收站时只撤销缓冲，避免批尾覆盖单条补记。 */
    discard(id: string, mode?: 'pending-only'): Promise<void>;
    /** 把剩下的缓冲全部落盘（批尾与失败路都调一次；空缓冲是 no-op）。 */
    flush(): Promise<void>;
    /** 取走「已成功落盘的批删 id」（取后清空）：调用方据此在**提交之后**补通告 / 清缓存。
     *  只有删那半真的写成功才记录；失败不记录。一次 flush 最多一段。 */
    takeCommittedRemoves(): readonly string[];
}
export interface ManifestPort {
    /** 属性声明：`list` 会被摘下来转交给对账（`manifest: { list: manifest.list, … }`），实现不读 `this`。 */
    list: () => Promise<TrashEntry[]>;
    add: (entry: TrashEntry) => Promise<void>;
    addMany: (entries: readonly TrashEntry[]) => Promise<void>;
    remove: (id: string) => Promise<void>;
    removeMany: (ids: readonly string[]) => Promise<void>;
    /** 开一个批内缓冲（ADR-0087、ADR-0089）：批量搬移与批量摘除用它把每条一次写收成一段一次写。 */
    beginBatch: () => ManifestBatch;
}
/** 一批一份，原子写、逐组失败和回滚均通过同一清册端口。 */
export declare function createManifestBatch(port: Pick<ManifestPort, 'addMany' | 'removeMany' | 'remove'>): ManifestBatch;
/**
 * 「一批记录」模型上的清单实现。写全部经一条本进程内的串行队列：宿主的域写链只保证「一次写」之间有序，
 * 管不了「读到的记录 + 这次要写的记录」之间的交错；并发批先读后写时必须串起来。
 */
export declare function createStorageManifest(domain: StorageDomainLike): ManifestPort;
/**
 * 清单的真实绑定：官方 storage domain → `ManifestPort`。域**懒开**且成功句柄只开一次（`apply` 是同步的，而 `open()` 是异步的），
 * 并挂一条 `ctx.effect` 清理：卸载时关掉句柄（句柄归调用方所有；不能 `void` 走掉——没关严会让下一份同名域撞 `already-open`）。
 * **失败不缓存**：`open()` 被拒是瞬态（域被别的持有者占着、装载竞态），缓存 rejected promise 等于"这个会话永远删不掉"——
 * 下一次读重新走 `open()`，成功才落下活句柄。
 */
export declare function createHostStorageManifest(ctx: Context): ManifestPort;
