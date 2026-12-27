import type { FsReferenceScanPort } from '../../adapters/ports/fs-port.js';
import { type AttachmentKind } from './attachment-refs.js';
export interface AttachmentStoreDeps {
    readonly fs: Pick<FsReferenceScanPort, 'exists' | 'listFiles' | 'listDirs' | 'statFile' | 'realpath' | 'verifyFileAlias'>;
    readonly home: string;
}
/** home 本身可被重定向；其下的对象、别名和请求缓存必须位于推导出的真实位置。
 *  listDirs 为会话扫描跟随软链，不能据此判定附件目录也可安全删除。 */
export declare function assertStorePath(deps: {
    readonly fs: Pick<FsReferenceScanPort, 'realpath'>;
    readonly home: string;
}, path: string): Promise<void>;
/** 枚举一个 store 下规范形状的对象 id（`objects/` 或 `file-objects/`）；不存在的根回空表。 */
export declare function listAttachmentObjectIds(deps: AttachmentStoreDeps, kind: AttachmentKind): Promise<string[]>;
/** 包含普通文件名别名的所有 id，包括对象本身已经不在的残留。 */
export declare function listFileAliasIds(deps: AttachmentStoreDeps): Promise<string[]>;
/** 普通文件附件的全部文件名别名路径；别名目录缺席 = 没有别名，读盘失败 = `unreadable`。 */
export declare function listFileAliasPaths(deps: AttachmentStoreDeps, id: string): Promise<{
    readonly paths: readonly string[];
    readonly unreadable?: string;
}>;
/** 单条附件对象的路径与实测字节：图片只有对象；普通文件始终枚举文件名别名（同时确认别名目录可读），
 *  对象缺席时允许只靠别名存活。别名首个叶名回给维护报告做预览 / 下载名。 */
export declare function probeAttachmentObject(deps: AttachmentStoreDeps, kind: AttachmentKind, id: string): Promise<{
    readonly path: string;
    readonly bytes: number;
    readonly name?: string;
}>;
