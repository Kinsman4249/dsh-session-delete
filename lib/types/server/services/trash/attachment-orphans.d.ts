import type { AttachmentCleanupWire } from '../../../shared/wire.js';
import { type AttachmentReadDeps, type AttachmentRemovalDeps } from './attachment-scan.js';
import { type AttachmentRemovalPlan } from './attachment-removal.js';
/**
 * 扫「当前没有任何引用源引用」的附件对象。引用侧与删除计划共用同一条判据（宿主当前会话语料含活体快照 +
 * 全部 `sessions/` 日志 + 全部 `session-trash` 目录；无会话语料读面的旧宿主才回退 storages/cache JSON）：
 * 任何一处读不出 ⇒ 整份报告跳过（fail closed），绝不把"读不出"折成"没有引用"。候选侧只认宿主的规范形状：
 * `objects/<2 hex>/<64 hex>`、`file-objects/<2 hex>/<64 hex>` 与 `files/<2 hex>/<64 hex>/<name>` 别名；
 * `tmp` / `v2` / `cache` 与非规范名字一律不进候选。
 * 对象列表或 stat / 别名枚举读不出同样整份跳过：报告宁可失败，也不给一份"少算了一些"的清理计划。
 */
export declare function scanOrphanAttachments(deps: AttachmentReadDeps): Promise<AttachmentRemovalPlan>;
/** 维护卡显式清理：孤儿附件对象清理之后，请求图片缓存也整体失效（纯派生、可重建、无反向索引）。
 *  即使孤儿附件这一半因为引用源读不出而跳过，缓存清理仍然安全并照常进行；计数并入同一份回执。 */
export declare function cleanOrphanAttachments(deps: AttachmentRemovalDeps): Promise<AttachmentCleanupWire>;
