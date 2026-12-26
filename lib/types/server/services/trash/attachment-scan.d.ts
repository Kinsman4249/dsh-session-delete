/**
 * 附件引用扫描：一个会话目录里的图片 id、剩余引用源的 fail-closed 扫描。
 */
import type { FsReferenceScanPort, FsReferenceScanRemovalPort } from '../../adapters/ports/fs-port.js';
import type { SessionDeleteConfig } from '../../config.js';
export interface AttachmentReadDeps {
    fs: FsReferenceScanPort;
    home: string;
    config: Pick<SessionDeleteConfig, 'maxJsonRefBytes'>;
}
export interface AttachmentRemovalDeps extends AttachmentReadDeps {
    fs: FsReferenceScanRemovalPort;
}
interface ImageDirRead {
    ids: Set<string>;
    /** 有值 = 日志不完整（坏行 / 截断尾巴），它的引用集合不可信。 */
    unreadable?: string;
    /** 本次扫描确认目录在场；缺席或探测失败都算 false，批级补跑守卫据此 fail closed。 */
    present: boolean;
}
export declare function imageIdsOfDir(deps: AttachmentReadDeps, dir: string): Promise<ImageDirRead>;
interface RemainingImageRefs {
    ids: Set<string>;
    unreadable: string[];
}
/**
 * 剩余引用扫描的 fail-closed 收口（独占计划 / 执行期复核 / 孤儿扫描三处共用同一形状）：扫描抛错或任一引用源读不出都回 `reason`，
 * 读得出才交引用集——「读不出」绝不折成「没有引用」（ADR-0020；缺席判据见 ADR-0039）。`reasonLabel` 只补前半句，后半句是读数原文。
 */
export declare function remainingRefsFailClosed(deps: AttachmentReadDeps, excludeDirs: readonly string[], reasonLabel: string): Promise<{
    ok: true;
    refs: RemainingImageRefs;
} | {
    ok: false;
    reason: string;
}>;
export interface PlannedImageRemoval {
    id: string;
    path: string;
    bytes: number;
}
export {};
