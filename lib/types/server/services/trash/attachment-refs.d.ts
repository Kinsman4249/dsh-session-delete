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
/** 合法附件 ID：形状是 `sha256:` + 64 位小写十六进制。谓词必须收成**模板字面量形状**而不是 `string`：`attachmentPathOf` 里
 *  `!isAttachmentId(id)` 的假支若按「是 string」取反会被 TS 收成 `never`（参数本来就是 string），插值就成了 never 读数。 */
export declare function isAttachmentId(value: unknown): value is `sha256:${string}`;
/** 路径缺席的判据只有一处：`src/server/adapters/ports/fs-port.ts` 的 `isAbsentPath`（ENOENT / ENOTDIR）。`statFile` / `readFile` / `sizeOfDir` 的读错误里，
 *  "不在"只认这两枚；权限、盘挂、I/O 错误都必须露成读不出（ADR-0039），别在这里另写只有 ENOENT 的抄本。 */
export declare const isMissing: typeof isAbsentPath;
/** 合法附件 ID → 宿主附件库里的绝对路径。`name` 不参与拼接。 */
export declare function attachmentPathOf(home: string, kind: 'image' | 'file', id: string): string;
/** 内容块数组里的附件块（深度优先、保原序）：`image` / `file` 结构块之外，还下探带 `content[]` 的嵌套块——
 *  v0–v3 的 `tool-result` 包装把工具结果内容（含图片引用）放在自己的 `content` 里；只认结构化块，不扫任意字符串。 */
export declare function attachmentsInContent(content: unknown): AttachmentRef[];
/** 一条日志的图片 id 读数，外加「这条日志是否完整」的判据。 */
interface LogImageIds {
    ids: Set<string>;
    /** 有值 = 日志不完整（坏行 / 截断尾巴），它的引用集合不可信。 */
    damaged?: string;
}
/**
 * `walkSessionLog` 对坏行与截断尾巴是**跳过并计数**，不抛：引用扫描只看解析出来的记录，就会把"少读了一行"当成"那一行没有引用"。
 * `.damaged` 有值 ⇒ 调用方必须按不可读处理。
 */
export declare function scanImageIdsInLog(raw: Buffer): LogImageIds;
export {};
