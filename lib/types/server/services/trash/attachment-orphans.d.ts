import type { AttachmentCleanupWire } from '../../../shared/wire.js';
import { type AttachmentReadDeps, type AttachmentRemovalDeps } from './attachment-scan.js';
import { type ImageRemovalPlan } from './attachment-removal.js';
/**
 * 扫「当前没有任何引用源引用」的图片对象。引用侧与删除计划共用同一条判据（活动会话 + 全部 `session-trash` 目录 + `storages/cache` JSON）：
 * 任何一处读不出 ⇒ 整份报告跳过（fail closed），绝不把"读不出"折成"没有引用"。候选侧只认 `attachments/v1/objects` 下 `<2 hex>/<64 hex>`
 * 这一种真实形状：`file-objects` / `tmp` / `v2` / `cache` 与非规范名字一律不进候选——清理只处理 `.dsh` 内的图片副本。
 * 对象列表或 stat 读不出同样整份跳过：报告宁可失败，也不给一份"少算了一些"的清理计划。
 */
export declare function scanOrphanImageAttachments(deps: AttachmentReadDeps): Promise<ImageRemovalPlan>;
/** 清理时重新扫描全部对象（ADR-0021）。预览会截断，且预览后可能新增引用。扫描跳过时零删并返回原因。
 *  线上读数就 `AttachmentCleanupWire` 那三格（外加可选 `skipped`）：执行回执的 `failedIds` 是批尾的内部读数，不过线。
 *  fail-closed 口径不变（删前必做一次全量引用扫描）；把原「计划扫描 + 复核扫描」两趟全盘引用扫描合成一趟：
 *  先探测全部对象（含 stat，失败记在对象上），再把唯一一趟引用扫描当删除前最后一次准入——扫完到删除之间不再有 I/O 等待。
 *  被引用对象的 stat 失败不影响清理（它不在候选里）；未引用候选的 stat 失败仍整趟跳过。 */
export declare function cleanOrphanImageAttachments(deps: AttachmentRemovalDeps): Promise<AttachmentCleanupWire>;
