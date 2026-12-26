import type { TrashDetailBlockWire } from '../../../shared/wire.js';
import type { DetailLedger } from '../../state/detail-ledger.js';
import type { RemoteOutcome } from '../../api/remote.js';
/** 详情值的最小面：分页合并只认这两格。 */
export interface DetailBody {
    readonly blocks: readonly TrashDetailBlockWire[];
    readonly olderCursor: number | null;
}
/** 一台详情读路的状态（主体键名 `subject`：回收站实例对外映射成 `entry`，键名语义归各自视图）。 */
export type DetailState<S, D> = {
    kind: 'idle';
} | {
    kind: 'loading';
    subject: S;
} | {
    kind: 'failed';
    subject: S;
    message: string;
} | {
    kind: 'holding';
    subject: S;
    detail: D;
} | {
    kind: 'ready';
    subject: S;
    detail: D;
};
export interface DetailReaderInput<S, D extends DetailBody> {
    readonly fetch: (id: string, before?: number, signal?: AbortSignal) => Promise<RemoteOutcome<D>>;
    readonly ledger: DetailLedger<D>;
    readonly subject: S | null;
    /** 主体的身份（回收站 = 条目 id；归档 = 会话 id）。 */
    readonly idOf: (subject: S) => string;
    /** 主体是清单里的顶层行：孩子视图不保持上一条（它的返回键语义在孩子视图上，会串）。 */
    readonly topLevel: boolean;
    /** 上一条已就绪的详情是否仍在清单里：被清单换版收走就不再顶住画面。 */
    readonly present: (id: string) => boolean;
    /** 主体换成「还没读过」的那一条时要不要自动补读（兜底那一支）。窄档方向键只移选中、详情栏不在眼前：
     *  那里给 false，别为每次按键打一条 `/detail`；显式 `ensure` 一律照常读。 */
    readonly autoRead?: boolean;
}
export interface DetailReader<S, D extends DetailBody> {
    readonly detail: DetailState<S, D>;
    /** 「保持期拒绝导航/跳转」的唯一出口：holding ⇒ false，其余 true。两个控制器的守卫与
     *  `use-detail-outline` 的 `disabled` 都只问它，不再各自重推保持。 */
    readonly canNavigate: boolean;
    readonly loadingOlder: boolean;
    readonly olderFailure: string | null;
    readonly ensure: (id: string) => Promise<void>;
    readonly prefetch: (id: string) => void;
    readonly loadOlder: () => Promise<void>;
    readonly retry: () => void;
    /** 只收分页的旧失败（切主体 / 回父时）；在飞登记不动。 */
    readonly clearOlderFailure: () => void;
    readonly reset: (id: string) => void;
    readonly forget: (id: string) => void;
    /** 整本作废：丢缓存、在飞、保持与失败，回到首次读数（归档集变更时用）。 */
    readonly clearAll: () => void;
}
export declare function useDetailReader<S, D extends DetailBody>(input: DetailReaderInput<S, D>): DetailReader<S, D>;
