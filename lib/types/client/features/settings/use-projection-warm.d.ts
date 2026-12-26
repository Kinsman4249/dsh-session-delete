import type { Translate } from '../../lib/copy.js';
import type { SessionDeleteRemote } from '../../api/remote.js';
/** 这一趟累计的计数：`filled` = 折出并交给宿主写回；`failed` = 打不开 / 折不出。 */
export interface ProjectionWarmResult {
    readonly filled: number;
    readonly failed: number;
}
export interface ProjectionWarmView {
    readonly busy: boolean;
    /** 跑完（或半途停在通道失败）时的累计计数；一次都没跑 = null。 */
    readonly result: ProjectionWarmResult | null;
    /** 中性提示（宿主没有补暖面时，作为未知/迟到回写的兜底；入口本身会按 `supported` 隐藏）。 */
    readonly notice: string | null;
    readonly failure: string | null;
    /** 宿主有没有补暖面：`false` ⇒ 入口整块隐藏；`undefined` = 还没探到，保持既有 UI。 */
    readonly supported: boolean | undefined;
    run(): Promise<void>;
}
export declare function useProjectionWarm({ deps, t, }: {
    deps: Pick<SessionDeleteRemote, 'warmProjectionCache'>;
    t: Translate;
}): ProjectionWarmView;
