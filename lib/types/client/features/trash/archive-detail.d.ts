/**
 * 归档详情投影：信息表恰五行（项目 / 日志末条 / 会话 id / 大小 / 状态），无「回收站目录」「原本归档」；
 * 状态行认主体自己的归档态（wire 的 `archived`），不认导航道或旧快照。
 */
import type { ArchiveDetailLike } from '../../api/remote.js';
import { type ArchiveDetailSubject, type DetailFrame, type DetailShellProps } from '../detail/index.js';
export interface ArchiveDetailProps extends DetailShellProps {
    readonly frame: DetailFrame<ArchiveDetailSubject, ArchiveDetailLike>;
}
export declare function ArchiveDetail({ frame, ...shell }: ArchiveDetailProps): import("react").JSX.Element;
