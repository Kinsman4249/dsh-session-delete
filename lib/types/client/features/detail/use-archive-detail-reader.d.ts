import type { ArchiveSubagentWire } from '../../../shared/wire.js';
import type { ArchiveDetailLike, SessionDeleteRemote } from '../../api/remote.js';
import { type DetailReader } from './use-detail-reader.js';
/** 归档详情主体：清单里的已归档行，或父详情子会话段里那条孩子（后者可缺时间读数）。
 *  形状就是线上子会话去掉 `archived`（归档态只认这一读的 `ArchiveDetailWire.archived`，ADR-0061 决定 4），
 *  不再手抄一份字段表——抄本会随 wire 漂。 */
export type ArchiveDetailSubject = Omit<ArchiveSubagentWire, 'archived'>;
/** 孩子视图的主体：只带详情投影消费的格，时间读数缺席不造 0。归档态不在主体上——
 *  状态行只认这一读的 `ArchiveDetailWire.archived`（ADR-0061 决定 4）。 */
export declare function childSubjectOf(child: ArchiveSubagentWire): ArchiveDetailSubject;
export declare function useArchiveDetailReader(input: {
    deps: Pick<SessionDeleteRemote, 'archiveDetail'>;
    /** 归档档是否在眼前：不活动时控制器交 `subject: null`（没有读需求），这里只负责订失效。 */
    active: boolean;
    subject: ArchiveDetailSubject | null;
    present: (sessionId: string) => boolean;
    /** 主体是清单里的顶层行：孩子视图不保持上一条（与回收站同一条）。 */
    topLevel: boolean;
    /** 清单行（自己已归档）回 `undefined`；离清单的 id（含孩子视图尚未打开时的意图预取）带上清单选中行作只读根。 */
    rootOf: (sessionId: string) => string | undefined;
}): DetailReader<ArchiveDetailSubject, ArchiveDetailLike>;
