import { isAbsentPath } from '../../adapters/ports/fs-port.js';
export interface ImageRef {
    kind: 'image';
    id: string;
    mediaType?: string;
    bytes: number;
    width?: number;
    height?: number;
    name?: string;
}
export interface FileRef {
    kind: 'file';
    id: string;
    name: string;
    bytes: number;
}
export type AttachmentRef = ImageRef | FileRef;
export type AttachmentKind = AttachmentRef['kind'];
/** 合法附件 ID：形状是 `sha256:` + 64 位小写十六进制。谓词必须收成**模板字面量形状**而不是 `string`：`attachmentPathOf` 里
 *  `!isAttachmentId(id)` 的假支若按「是 string」取反会被 TS 收成 `never`（参数本来就是 string），插值就成了 never 读数。 */
export declare function isAttachmentId(value: unknown): value is `sha256:${string}`;
/** 路径缺席的判据只有一处：`src/server/adapters/ports/fs-port.ts` 的 `isAbsentPath`（ENOENT / ENOTDIR）。`statFile` / `readFile` / `sizeOfDir` 的读错误里，
 *  "不在"只认这两枚；权限、盘挂、I/O 错误都必须露成读不出（ADR-0039），别在这里另写只有 ENOENT 的抄本。 */
export declare const isMissing: typeof isAbsentPath;
/** 图片与普通文件是两个内容寻址 store：同一个 sha256 可以同时是一张图和一份文件。
 *  引用集必须按 kind 分桶，内部映射的键也带 kind，不能拿裸 id 当唯一键。 */
export interface AttachmentRefSets {
    images: Set<string>;
    files: Set<string>;
}
export declare function emptyAttachmentRefSets(): AttachmentRefSets;
export declare function addAttachmentRefSets(target: AttachmentRefSets, source: AttachmentRefSets): void;
export declare function hasAttachmentRef(refs: AttachmentRefSets, kind: AttachmentKind, id: string): boolean;
/** 批内映射用的唯一键：`kind` 是闭集，冒号只作分隔；裸 id 自带的 `sha256:` 在分隔符之后不受影响。 */
export declare function attachmentKeyOf(kind: AttachmentKind, id: string): string;
/** `attachmentKeyOf` 的逆：只认两个已知 kind，其余形状回 `undefined`（内部键也当不可信输入校验）。 */
export declare function parseAttachmentKey(key: string): {
    readonly kind: AttachmentKind;
    readonly id: string;
} | undefined;
/** 合法附件 ID → 宿主附件库里的绝对路径。`name` 不参与拼接。 */
export declare function attachmentPathOf(home: string, kind: 'image' | 'file', id: string): string;
/** 普通文件附件另有一层按展示名建的文件名别名：`attachments/v1/files/<2hex>/<sha>/<name>`。
 *  它是与 `file-objects` 对象共享 inode 的硬链接；删对象不删别名不会释放空间，两处都要清。 */
export declare function fileAliasDirOf(home: string, id: string): string;
/** 内容块数组里的附件块（深度优先、保原序）：`image` / `file` 结构块之外，还下探带 `content[]` 的嵌套块——
 *  v0–v3 的 `tool-result` 包装把工具结果内容（含图片引用）放在自己的 `content` 里；只认结构化块，不扫任意字符串。 */
export declare function attachmentsInContent(content: unknown): AttachmentRef[];
/** 一条日志的附件 id 读数（图片与普通文件分桶），外加「这条日志是否完整」的判据。 */
interface LogAttachmentIds {
    refs: AttachmentRefSets;
    /** 有值 = 日志不完整（坏行 / 截断尾巴），它的引用集合不可信。 */
    damaged?: string;
}
/**
 * `walkSessionLog` 对坏行与截断尾巴是**跳过并计数**，不抛：引用扫描只看解析出来的记录，就会把"少读了一行"当成"那一行没有引用"。
 * `.damaged` 有值 ⇒ 调用方必须按不可读处理。
 */
export declare function scanAttachmentIdsInLog(raw: Buffer): LogAttachmentIds;
/** 宿主活体会话的事件快照 → 附件 id 集。事件已由宿主做 replay 校验，没有「坏行」可判。 */
export declare function scanAttachmentIdsInEvents(events: readonly {
    readonly data?: unknown;
}[]): AttachmentRefSets;
export {};
