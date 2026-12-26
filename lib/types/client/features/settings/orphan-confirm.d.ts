import type { OrphanReportWire } from '../../../shared/wire.js';
import type { OneShotDeps } from '../../api/remote.js';
import type { Translate } from '../../lib/copy.js';
/** 无主子会话的清理确认框。 */
export declare function OrphanConfirm({ deps, report, busy, t, onCancel, onConfirm, }: {
    deps: OneShotDeps;
    report: OrphanReportWire;
    busy: boolean;
    t: Translate;
    onCancel: () => void;
    onConfirm: () => void;
}): import("react").JSX.Element;
