/**
 * 附件派生缓存：宿主为模型请求生成的 `cache/attachments/request-images/<2hex>/<hash>`。
 * 它是纯派生数据（可从附件对象重建），宿主没有删除 API；目录形状在支持窗口内一致：
 * `dsh-attachment-local` 0.2.2-rc.2（request-image-v6）与 0.3.0-rc.4（request-image-v7）。
 */
import type { FsReferenceScanPort, FsReferenceScanRemovalPort } from '../../adapters/ports/fs-port.js';
export interface RequestImageCacheDeps {
    readonly fs: Pick<FsReferenceScanPort, 'exists' | 'listDirs' | 'listFiles' | 'statFile' | 'realpath'>;
    readonly home: string;
}
export interface RequestImageCacheCleanupDeps extends RequestImageCacheDeps {
    readonly fs: RequestImageCacheDeps['fs'] & Pick<FsReferenceScanRemovalPort, 'removeFile'>;
}
export interface RequestImageCacheStats {
    readonly files: number;
    readonly bytes: number;
}
export interface RequestImageCacheCleanup {
    readonly removed: number;
    readonly freedBytes: number;
    readonly failed: number;
}
/** 请求图片缓存的唯一根；只走 `$DSH_HOME/cache/attachments/request-images`，不碰 `cache/` 下其他内容。 */
export declare function requestImageCacheRootOf(home: string): string;
export declare function scanRequestImageCache(deps: RequestImageCacheDeps): Promise<RequestImageCacheStats>;
/**
 * 整棵清掉最终缓存文件（保留目录与 `.tmp`，宿主读缓存见 ENOENT 会重新生成）。没有反向索引能知道某个 hash
 * 属于哪张图片，所以只能整体失效；这是纯性能代价，不丢数据。
 */
export declare function clearRequestImageCache(deps: RequestImageCacheCleanupDeps): Promise<RequestImageCacheCleanup>;
