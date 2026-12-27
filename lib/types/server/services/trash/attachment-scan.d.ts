/**
 * 附件引用扫描：一个会话目录里的图片 / 普通文件 id、剩余引用源的 fail-closed 扫描。
 */
import type { FsReferenceScanPort, FsReferenceScanRemovalPort } from '../../adapters/ports/fs-port.js';
import type { HostCorpusPort } from '../../adapters/ports/host-port.js';
import type { SessionDeleteConfig } from '../../config.js';
import type { AttachmentScopeOption } from '../../deps.js';
import { type AttachmentKind, type AttachmentRefSets } from './attachment-refs.js';
export interface AttachmentReadDeps extends AttachmentScopeOption {
    fs: FsReferenceScanPort;
    home: string;
    config: Pick<SessionDeleteConfig, 'maxJsonRefBytes'>;
    /** 只读会话语料：用于取活体会话尚未落盘的引用，以及把引用源从任意 JSON 缓存收回到会话本身。 */
    host: Pick<HostCorpusPort, 'listSessions' | 'readSession'>;
}
export interface AttachmentRemovalDeps extends AttachmentReadDeps {
    fs: FsReferenceScanRemovalPort;
}
interface AttachmentDirRead {
    refs: AttachmentRefSets;
    /** 有值 = 日志不完整（坏行 / 截断尾巴），它的引用集合不可信。 */
    unreadable?: string;
    /** 本次扫描确认目录在场；缺席或探测失败都算 false，批级补跑守卫据此 fail closed。 */
    present: boolean;
}
export declare function attachmentIdsOfDir(deps: AttachmentReadDeps, dir: string): Promise<AttachmentDirRead>;
interface RemainingAttachmentRefs {
    refs: AttachmentRefSets;
    unreadable: string[];
}
/**
 * 剩余引用扫描的 fail-closed 收口（独占计划 / 执行期复核 / 孤儿扫描三处共用同一形状）：扫描抛错或任一引用源读不出都回 `reason`，
 * 读得出才交引用集——「读不出」绝不折成「没有引用」（ADR-0020；缺席判据见 ADR-0039）。`reasonLabel` 只补前半句，后半句是读数原文。
 */
export declare function remainingRefsFailClosed(deps: AttachmentReadDeps, excludeDirs: readonly string[], reasonLabel: string): Promise<{
    ok: true;
    refs: RemainingAttachmentRefs;
} | {
    ok: false;
    reason: string;
}>;
export interface PlannedAttachmentRemoval {
    readonly kind: AttachmentKind;
    readonly id: string;
    readonly path: string;
    readonly bytes: number;
    /** 普通文件的首个文件名别名叶名；图片与没有别名时缺席。 */
    readonly name?: string;
}
export {};
