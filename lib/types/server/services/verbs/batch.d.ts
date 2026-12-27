import type { AttachmentScopeOption, DeleteDeps } from '../../deps.js';
import type { ApplyAction, FilterMoveGuard } from '../../../shared/routes.js';
import type { ApplyOutcome } from '../../../shared/wire.js';
import type { VerifiedDeleteScope } from './delete-groups.js';
export { createEntryCarried, createSessionCarried, preAdjudicateSession, synthesizeAttachmentReadings, } from './batch-shared.js';
export type { EntryBatchCarried, SessionBatchCarried, SessionClaim, SessionPreClaim, StatsOutcome, } from './batch-shared.js';
export { runOrphanBatch, runPurgeBatch } from './batch-purge.js';
/** `POST /apply` 的落点：进度记录的 begin/finish 包在最外层；`count` 是纯读、不 begin。 */
export declare function applyActions(deps: DeleteDeps & AttachmentScopeOption, action: ApplyAction, ids: readonly string[], filterGuard?: FilterMoveGuard, verifiedDelete?: VerifiedDeleteScope): Promise<ApplyOutcome[]>;
