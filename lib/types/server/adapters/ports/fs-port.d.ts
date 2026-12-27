/**
 * **缺席**只认 ENOENT 与 ENOTDIR（"路径中间有一截不是目录"与"不存在"同一种回答）。EACCES / EIO / ELOOP / 断挂载**不是缺席**——
 * 这些读数说明"我们看不见"，不是"那里没有"；破坏性动作据此做决定，把读不出折成没有就是数据消失（ADR-0039）。
 */
export declare function isAbsentPath(error: unknown): boolean;
export interface FsPort {
    /** 全部成员写成属性声明：端口方法会被**解构出来单独调**（见下方模块级递归的注释），实现体一律不读 `this`；
     *  方法简写的隐式 `this: FsPort` 会让 `unbound-method` 把这种正常用法报成可疑。 */
    /** 路径在不在。**只有 ENOENT / ENOTDIR 回 `false`**；其余读错误照抛——读不出必须是失败，不是"没有"（ADR-0039）。 */
    exists: (p: string) => Promise<boolean>;
    /** 建目录（含中间层）。首删时 `~/.dsh/session-trash/` 还不存在，而 `rename` 不建父目录。 */
    ensureDir: (p: string) => Promise<void>;
    /** 搬目录：**目标已存在一律失败**，跨卷（EXDEV）也失败并说清楚——不替换、也不偷偷改成复制
     *  （Linux 会静默替代空目录而 Windows 不会，这个差别不能交给操作系统决定）。 */
    rename: (from: string, to: string) => Promise<void>;
    removeDir: (p: string) => Promise<void>;
    sizeOfDir: (p: string) => Promise<number>;
    /** 目录下的条目名（**不递归**）。回收站详情要用它在那条目录里挑 `*.jsonl.zstd`。 */
    listFiles: (p: string) => Promise<string[]>;
    /** 目录下的**子目录**名（不递归；**跟随软链**）：对账用它找出"清单里还没有行"的条目目录——
     *  与 `listFiles` 分开是为了让"拒收文件"发生在挑选阶段（回收站根里落进来的杂散文件当外人）。 */
    listDirs: (p: string) => Promise<string[]>;
    /** 解析符号链接后的真实路径。递归走目录时防环用：跟随软链之后，目录图不再是树。 */
    realpath: (p: string) => Promise<string>;
    /** 整个文件读进内存。**内存口径由逐帧解压把住**（见 `src/server/services/log/session-log.ts`）；本方法不做任何上限判断，整本读取走 `readWholeSessionLog`。 */
    readFile: (p: string) => Promise<Buffer>;
    /** **有界头读**：只读文件开头至多 `maxBytes` 字节。对账只为读日志 header，不必为一行付整本内存；只做字节切取，
     *  不保证落在帧边界——需要的调用方按自己的容忍度判（对账丢掉最后那个不完整帧，见 `src/server/services/trash/ledger.ts`）。 */
    readFileHead: (p: string, maxBytes: number) => Promise<Buffer>;
    /** 只读的单文件读数：附件渲染与独占计划都用它（不递归、不跟随目录）。 */
    statFile: (p: string) => Promise<{
        size: number;
    }>;
    /** 别名必须是对象的硬链接，或是内容摘要相同的普通文件（如对象已缺席的残留）。 */
    verifyFileAlias: (alias: string, object: string, sha256: string) => Promise<void>;
    /** 删单个文件（不是目录）。危险能力，只挂到 `RemovalDeps` 上。 */
    removeFile: (p: string) => Promise<void>;
}
/** 动词的基础面：读与搬移都有，**不拿删除**。名单是运行期收窄的**唯一依据**：`src/server/routes/dispatch.ts` 的
 *  `coreDepsOf` 按它挑方法，所以「基础面不含删除」既在类型上、也在运行期成立。 */
export declare const FS_CORE_METHODS: readonly ["exists", "ensureDir", "rename", "sizeOfDir", "listFiles", "listDirs", "realpath", "readFile", "readFileHead", "statFile", "verifyFileAlias"];
/** 删除能力（目录 / 单文件）：只挂在 `RemovalDeps` 与孤儿附件清理段上。 */
export declare const FS_REMOVAL_METHODS: readonly ["removeDir", "removeFile"];
/** 附件渲染：读一个文件的大小与有界头字节。 */
export declare const FS_ATTACHMENT_METHODS: readonly ["statFile", "readFile", "readFileHead"];
/** 详情读取：目录在不在、挑日志文件、读日志（整本读取经 `readWholeSessionLog`，stat / 上限的顺序不在这里判）。 */
export declare const FS_DETAIL_METHODS: readonly ["exists", "listFiles", "readFile", "statFile"];
/** 对账：目录存在性、枚举、有界头读、量尺寸。**不读整本日志**——只要 header，`readFileHead` 就是为它长出来的口径。 */
export declare const FS_RECONCILE_METHODS: readonly ["exists", "listDirs", "listFiles", "readFileHead", "sizeOfDir"];
export declare const FS_REFERENCE_SCAN_METHODS: readonly ["exists", "listFiles", "listDirs", "readFile", "readFileHead", "statFile", "realpath", "verifyFileAlias"];
export declare const FS_REFERENCE_SCAN_REMOVAL_METHODS: readonly ["exists", "listFiles", "listDirs", "readFile", "readFileHead", "statFile", "realpath", "verifyFileAlias", "removeFile"];
export type CoreFsPort = Pick<FsPort, (typeof FS_CORE_METHODS)[number]>;
export type RemovalFsPort = CoreFsPort & Pick<FsPort, (typeof FS_REMOVAL_METHODS)[number]>;
export type FsAttachmentPort = Pick<FsPort, (typeof FS_ATTACHMENT_METHODS)[number]>;
export type FsDetailPort = Pick<FsPort, (typeof FS_DETAIL_METHODS)[number]>;
export type FsReconcilePort = Pick<FsPort, (typeof FS_RECONCILE_METHODS)[number]>;
export type FsReferenceScanPort = Pick<FsPort, (typeof FS_REFERENCE_SCAN_METHODS)[number]>;
export type FsReferenceScanRemovalPort = Pick<FsPort, (typeof FS_REFERENCE_SCAN_REMOVAL_METHODS)[number]>;
/** 按名单从全量端口切一片（复制方法引用；端口方法都是属性、不读 `this`）。**运行期真的只带这些方法**（收窄
 *  不是类型投影）；入参按 **K 的键集**收窄，`RemovalDeps` 那样已切过一片的面不必先长回全量面才能再切。 */
export declare function fsSlice<const K extends readonly (keyof FsPort)[]>(port: Pick<FsPort, K[number]>, keys: K): Pick<FsPort, K[number]>;
export declare function createFsPort(): FsPort;
