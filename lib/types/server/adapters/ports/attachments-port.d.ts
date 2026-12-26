/**
 * 宿主 `attachments` 服务的窄镜像（ADR-0035）：只声明本插件读取附件用到的两条。
 * 服务是**可选**的：`ctx.get('attachments')` 每次调用现查（服务可能晚于插件激活），`available()` 为假时调用方退回旧的直接 fs 路径。
 * `readImage` / `readFileStream` 按记录里的引用校验并分块读出，校验逻辑不在本文件重写；不 import 宿主 `attachments` 服务的类型包，形状按运行期契约抄成窄镜像。
 */
import type { Context } from '@deepseek-ai/cordis';
export type ImageMediaTypeLike = 'image/png' | 'image/jpeg' | 'image/webp' | 'image/gif';
export interface ImageAttachmentRefLike {
    readonly attachmentId: string;
    readonly mediaType: ImageMediaTypeLike;
    readonly bytes: number;
    readonly width: number;
    readonly height: number;
    readonly name?: string;
}
export interface FileAttachmentRefLike {
    readonly attachmentId: string;
    readonly name: string;
    readonly bytes: number;
}
export interface StoredImageAttachmentLike {
    readonly ref: ImageAttachmentRefLike;
    readonly data: Uint8Array;
}
export interface AttachmentsPort {
    /** 服务在场且成员形状可用；调用方用它决定走服务还是直接 fs。 */
    available(): boolean;
    readImage(ref: ImageAttachmentRefLike): Promise<StoredImageAttachmentLike>;
    readFileStream(ref: FileAttachmentRefLike): AsyncIterable<Uint8Array>;
}
/** 服务在 `available()` 之后消失/形状变了：调用方可以退回直接 fs，而不是把这次读取判成 io。 */
export declare class AttachmentsUnavailableError extends Error {
    constructor(message?: string);
}
/** 每次调用惰性解析服务：插件与 `attachments` 的激活顺序没有承诺。 */
export declare function createAttachmentsPort(ctx: Context): AttachmentsPort;
