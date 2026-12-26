import { type Translate } from '../../lib/copy.js';
import type { OneShotDeps, SessionDeleteRemote, TrashEntryLike } from '../../api/remote.js';
import type { PendingAction } from './use-trash-panel-controller.js';
/** 批量确认展示完整勾选名单，包括当前检索词未命中的条目。 */
export declare function TrashConfirm({ deps, pending, pendingEntries, busy, t, onCancel, onConfirmPurge, onConfirmRestore, }: {
    deps: OneShotDeps & Pick<SessionDeleteRemote, 'releasePreview'>;
    pending: PendingAction;
    pendingEntries: readonly TrashEntryLike[];
    busy: boolean;
    t: Translate;
    onCancel: () => void;
    onConfirmPurge: () => void;
    onConfirmRestore: (ids: readonly string[]) => void;
}): import("react").JSX.Element;
