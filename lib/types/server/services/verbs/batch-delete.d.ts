/**
 * 批量 `delete` / `restore`：批级实况读 → 组判据 → 波次 1 有界并发 → 第二波串行补跑。
 * 共享件（信封、去重、波次、收口槽）在 `batch-shared.ts`。
 */
import type { CoreDeps, DeleteSessionDeps } from '../../deps.js';
import { type VerifiedDeleteScope } from './delete-groups.js';
import type { FilterMoveGuard } from '../../../shared/routes.js';
import { type ApplyOutcome } from '../../../shared/wire.js';
export declare function applyDelete(deps: DeleteSessionDeps, ids: readonly string[], filterGuard?: FilterMoveGuard, verifiedScope?: VerifiedDeleteScope): Promise<ApplyOutcome[]>;
/** restore 的同批判据与视图收缩归 `batch-shared.ts`（purge 那一半归 `removal-scope.ts` 的 `createTrashScope`）；`apply` 整批只读一次清册。 */
export declare function applyRestore(deps: CoreDeps, ids: readonly string[]): Promise<ApplyOutcome[]>;
/** per-id 收口槽（回执合成前的中间形）：carried 是幂等零回执，failed 带原始错误，done 带这一组自己的计划读数。 */
