/** 投影缓存面板（从 maintenance-settings.tsx 拆出）：孤儿投影缓存清理段与补暖入口。 */
import type { ReactElement } from 'react';
import type { ProjectionCacheOrphanReportWire } from '../../../shared/wire.js';
import type { Translate } from '../../lib/copy.js';
import { type MaintenanceStatus } from './maintenance-parts.js';
import type { MaintenanceSectionView } from './use-maintenance-section.js';
import type { ProjectionWarmView } from './use-projection-warm.js';
export declare function ProjectionWarmSection({ warm, t }: {
    warm: ProjectionWarmView;
    t: Translate;
}): ReactElement;
export declare function ProjectionPane({ status, section, warm, t, }: {
    status: MaintenanceStatus;
    section: MaintenanceSectionView<ProjectionCacheOrphanReportWire>;
    warm: ProjectionWarmView;
    t: Translate;
}): ReactElement;
