/**
 * 附件原始字节（`GET /attachment`，全仓唯一的二进制响应段）。
 * 寻址只认 sha256 id；kind 只认 image / file，不给「读任意文件」留入口。
 * 所有路径共用一道 `maxAttachmentBytes` 闸；直接 fs 路径按魔数给图片类型，认不出按下载处理。
 * 读取优先走宿主 `attachments` 服务（ADR-0035），缺席或元数据不够才退回直接 fs（旧宿主）。
 * 请求本身不对 ⇒ 400；对象不在 / 超限 / 读失败 ⇒ 200 + 信封。
 */
import type { FsAttachmentPort } from '../adapters/ports/fs-port.js';
import type { SessionDeleteConfig } from '../config.js';
import type { AttachmentsPort } from '../adapters/ports/attachments-port.js';
import { type AttachmentReadDeps } from '../services/trash/attachments.js';
import type { AttachmentOrphanReportWire } from '../../shared/wire.js';
import type { BinaryResponse } from './route-table.js';
/** 读附件只需要 stat + read、宿主 `attachments` 读面与响应上限；执行面（removeDir/removeFile）不给。 */
export interface AttachmentReadPorts {
    fs: FsAttachmentPort;
    home: string;
    attachments: AttachmentsPort;
    config: Pick<SessionDeleteConfig, 'maxAttachmentBytes'>;
}
export declare function readAttachmentResponse(deps: AttachmentReadPorts, query: URLSearchParams): Promise<BinaryResponse>;
/** 报告比扫描多读一只旋钮（预览条数）；扫描本体仍只认 `maxJsonRefBytes`。 */
export interface AttachmentOrphanReportDeps extends AttachmentReadDeps {
    config: AttachmentReadDeps['config'] & Pick<SessionDeleteConfig, 'orphanPreviewLimit'>;
}
export declare function reportAttachmentOrphans(deps: AttachmentOrphanReportDeps): Promise<AttachmentOrphanReportWire>;
