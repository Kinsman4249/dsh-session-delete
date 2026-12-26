import type { Translate } from '../../lib/copy.js';
import type { AttachmentOrphanReportWire, OrphanReportWire } from '../../../shared/wire.js';
import { type SessionDeleteRemote } from '../../api/remote.js';
import type { ProjectionCacheOrphanReportWire } from '../../../shared/wire.js';
import { type FilterMoveView } from './use-filter-move.js';
import { type MaintenanceSectionView } from './use-maintenance-section.js';
import { type ProjectionWarmView } from './use-projection-warm.js';
/** 维护面需要的远程面：三段孤儿检查清理 + 按条件筛选预览 + 批量写与进度认领。 */
export type MaintenanceDeps = Pick<SessionDeleteRemote, 'capabilities' | 'scanOrphans' | 'applyOutcomes' | 'scanAttachmentOrphans' | 'cleanAttachmentOrphans' | 'scanProjectionCacheOrphans' | 'cleanProjectionCacheOrphans' | 'filterPreview' | 'progress' | 'warmProjectionCache'>;
/** 投影缓存段只吃这两格读/写面：栏目按这个窄面接。 */
export type ProjectionSectionDeps = Pick<SessionDeleteRemote, 'scanProjectionCacheOrphans' | 'cleanProjectionCacheOrphans'>;
/** 孤儿会话段只吃这两格：`/orphans` 读与 `orphan-clean` 写。 */
export type OrphanSectionDeps = Pick<SessionDeleteRemote, 'scanOrphans' | 'applyOutcomes'>;
/** 孤儿附件段只吃这两格：`/attachment-orphans` 读与聚合清理写。 */
export type AttachmentSectionDeps = Pick<SessionDeleteRemote, 'scanAttachmentOrphans' | 'cleanAttachmentOrphans'>;
export type MaintenancePaneId = 'filter' | 'orphans' | 'attachments' | 'projection' | 'config' | 'agent';
export interface MaintenancePanelState {
    readonly activePane: MaintenancePaneId;
    readonly setActivePane: (pane: MaintenancePaneId) => void;
    readonly filter: FilterMoveView;
    readonly projection: MaintenanceSectionView<ProjectionCacheOrphanReportWire>;
    readonly warm: ProjectionWarmView;
    readonly orphans: MaintenanceSectionView<OrphanReportWire>;
    readonly attachments: MaintenanceSectionView<AttachmentOrphanReportWire>;
}
/** 面板「维护」档的四项状态机与当前选中的左栏项目：切档卸载视图时仍保留输入、已查结果与回执，挂载零请求。 */
export declare function useMaintenancePanel({ deps, t }: {
    deps: MaintenanceDeps;
    t: Translate;
}): MaintenancePanelState;
/** 孤儿会话段：面板「维护」档的手动状态机（ADR-0099）。 */
export declare function useOrphansSection({ deps, t, }: {
    deps: OrphanSectionDeps;
    t: Translate;
}): MaintenanceSectionView<OrphanReportWire>;
/** 孤儿附件段：面板「孤儿附件」档的手动状态机（ADR-0099）。 */
export declare function useAttachmentsSection({ deps, t, }: {
    deps: AttachmentSectionDeps;
    t: Translate;
}): MaintenanceSectionView<AttachmentOrphanReportWire>;
/** 投影缓存段：面板「投影缓存」档的手动状态机（ADR-0099）。 */
export declare function useProjectionSection({ deps, t, }: {
    deps: ProjectionSectionDeps;
    t: Translate;
}): MaintenanceSectionView<ProjectionCacheOrphanReportWire>;
