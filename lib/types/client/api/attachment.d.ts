import { type TrashDetailAttachmentWire } from '../../shared/wire.js';
import type { Translate } from '../lib/copy.js';
/** 取数地址只从校验过的 id 与 kind 派生：不接受路径与任意查询串，故不存在「读任意文件」的入口。 */
export declare function attachmentUrl(a: TrashDetailAttachmentWire): string;
/**
 * 保存附件：图片收 `image/*`，普通文件收服务端固定的 `application/octet-stream`；两者都先校验响应，
 * 200 + JSON 失败信封按服务端原文上屏，不落成".json 假文件"或零字节文件。
 */
export declare function fetchAttachment(attachment: TrashDetailAttachmentWire, t: Translate, signal: AbortSignal): Promise<{
    blob: Blob;
    type: string;
    disposition: string;
}>;
