/**
 * 成员移动：把一条（或一组）会话目录从原项目搬进回收站、再搬回去，以及围绕这一次移动的三件事——
 * 瞬态占用重试、按组的回滚 journal、离场 / 归位通告。
 *
 * 四件事为什么同一个文件：它们只服务「移动一次」这一个动作，顺序与失败面互相咬合（重试决定搬没搬成、
 * journal 决定怎么退回去、通告决定宿主列表怎么跟上）。拆成四个文件时，改一处顺序要同时翻四处。
 */
import { type HostPresencePort } from '../../adapters/ports/host-port.js';
import { type PresenceCapability } from '../../adapters/ports/presence-port.js';
/** 只短暂等待 Windows 上可能释放的目录句柄，长时间重试会堵住后续写入。每个间隔对应一次重试。 */
export declare const MOVE_DIR_RETRY_DELAYS_MS: readonly [50, 150];
export interface MoveDirectoryOptions {
    /** 覆盖重试间隔（测试用）；缺省 {@link MOVE_DIR_RETRY_DELAYS_MS}。 */
    readonly delaysMs?: readonly number[];
    /** 覆盖等待实现（测试用，免得真睡）；缺省 `setTimeout`。 */
    readonly sleep?: (ms: number) => Promise<void>;
}
/** 只重试这次目录 rename。让客户端重发会重做整趟写入，把重试放进 FsPort 又会拖慢无关操作。
 *  目标冲突或跨卷时直接失败，交给上层处理回滚。 */
export declare function moveDirectoryWithRetry(rename: (from: string, to: string) => Promise<void>, from: string, to: string, options?: MoveDirectoryOptions): Promise<void>;
export interface GroupMove<M, R> {
    /** 批量移入在清册提交前保留整组日志；其他动词只在 moveGroup 内使用。 */
    readonly journals?: Journal[];
    /** 组根：先跑，`move` 收到的 `rootResult` 是 `undefined`。 */
    readonly root: M;
    /** 跟随者：按序跑，每个都拿到根结果（彼此看不到对方的结果）。 */
    readonly followers: readonly M[];
    /** 属性声明：`move` 会被解构出来按序调用（实现不读 `this`），方法简写会带隐式 `this: GroupMove`。 */
    move: (member: M, rootResult: R | undefined) => Promise<{
        journal: Journal;
        result: R;
    }>;
}
export declare function moveGroup<M, R>({ root, followers, move, journals }: GroupMove<M, R>): Promise<R>;
/** 一步反向动作的结果：`restored` 只回答 `key` 所指那件写是否回到原样；同一步里的附属写失败仍进 `failures`。 */
export interface StepUndo {
    readonly restored: boolean;
    readonly failures: readonly string[];
}
/** 一步的领域键。`restored(key)` 用它点名要核的那件写；收成联合，手滑写错键在编译期就报。 */
export type JournalStepKey = 'read' | 'workspace' | 'dir' | 'archive' | 'manifest';
/** 一次 undo 的汇总：失败串仍按原样合并；`restored(key)` 给动词判「成员归位 / 已移除」用。 */
export interface JournalUndo {
    readonly failures: readonly string[];
    restored(key: JournalStepKey): boolean;
}
export interface JournalStep {
    /** 稳定的领域键，给 `restored(key)` 用。 */
    readonly key: JournalStepKey;
    /** 这一步在做什么。失败原文按「`<label>：<原错误>`」拼。 */
    readonly label: string;
    /** 做这一步。抛什么都由 journal 折成 `sessiondelete/io`（除非它自己已经是一个动词码）。 */
    run(): Promise<void>;
    /** 反向动作。**`run` 成功之后**才会被登记；返回这一步退没退成与原因。 */
    undo?(): Promise<StepUndo>;
    /** 这一步**自己**失败时也跑 `undo`：给"可能已经半做完"的非原子步骤用（取消归档是唯一的例子）。 */
    readonly undoOnFailure?: boolean;
}
export interface Journal {
    /** 按顺序跑完。中途失败 ⇒ 已做成的按相反顺序退回，然后把原错误（带 `rollbackFailures`）抛出去。 */
    run(): Promise<void>;
    /** 把**已经做成**的步骤按相反顺序退回去（整组回滚用：组里后面那个成员搬不动时叫这一句）。 */
    undo(): Promise<JournalUndo>;
}
/** 已经把某个前缀做成了的 journal——`undo()` 就退那一个前缀。 */
export declare function createJournal(steps: readonly JournalStep[]): Journal;
/** 跑一步反向动作并把它自己的失败收成一条原因（不抛：这些失败由调用方汇总成 `rollbackFailures`）。 */
export declare function attempt(label: string, run: () => Promise<unknown>): Promise<readonly string[]>;
/** 一步反向动作的完整结果：主写是否回到原样 + 失败串。附属写失败只进 `failures`，不推翻 `restored`。 */
export declare function stepUndo(label: string, run: () => Promise<unknown>): Promise<StepUndo>;
/**
 * **组级回滚**：把已经做成的成员按相反顺序退回；某一步退不干净时把失败并进原错误的
 * `details.rollbackFailures`，绝不让原错误独走。移入回收站与恢复两个按组走的动词共用这一处。
 */
export declare function rollbackJournals(journals: readonly Journal[], error: unknown): Promise<never>;
/** 批量通告每多少条让出一拍：既让客户端有机会提交渲染，也不把一个几万条的通告做成一个超长任务。 */
export declare const ANNOUNCE_REMOVED_CHUNK = 1000;
/** 本模块实际用到的三条宿主能力；`Pick` 是闸：端口多出第四条时这里不会被动跟着变宽。 */
export type MemberPresenceHost = Pick<HostPresencePort, 'evictLive' | 'announceRemoved' | 'announceRestored'>;
/** 本仓**唯一**盖 `PresenceCapability` 品牌的地方：品牌是类型层的（unique symbol 不导出），手拼同样三件满足不了那个面
 *  （`tests/server/deps.test.ts` 钉住）；`announceRestored` 直接交宿主那一手，不再包转调。 */
export declare function createMemberPresence(host: MemberPresenceHost): PresenceCapability;
/** 一次 undo 之后要发哪一条通告：`leave` = 成员已不在可见面，`return` = 已回到原可见状态。 */
export type PresenceAnnounce = {
    readonly kind: 'leave';
    readonly backInTrash: boolean;
} | {
    readonly kind: 'return';
    readonly diskBack: boolean;
    readonly workspaceBack: boolean;
};
/** 动词给工厂的那一格：哪个成员、run 成不成功要不要补离场、undo 之后按逐步结果发哪一条。 */
export interface PresenceTail {
    readonly sessionId: string;
    /** `run()` 成功后补离场通告（删除用）。省略 = run 不动在场（恢复的 run 本来就不该发东西）。
     *  `'leave-deferred'` = 只摘活体、把该通告的 id 记进 {@link goneSink}，由批尾一次发。 */
    readonly onDone?: 'leave' | 'leave-deferred';
    /** 延迟通告的收集处（`onDone: 'leave-deferred'` 时给；回滚会把本成员从中撤掉）。 */
    readonly goneSink?: Set<string>;
    /** 归位也合并到批尾，避免逐条扫描宿主全表。 */
    readonly backSink?: Set<string>;
    /** 这个成员在不在宿主客户端的可见面里（未归档 + 有工作区归属）。缺省 true（单条/旧行为）。
     *  无归属的冷会话与已归档会话从不上客户端侧栏（按工作区分组、归档即隐藏），给它们发 removed 只会让宿主
     *  客户端逐条重建整表；刚摘掉的**活体**例外：它可能以「运行中」出现在客户端，必须通告。 */
    readonly announceVisible?: boolean;
    /** `undo()` 完成后按逐步结果发通告。 */
    onUndone(undo: JournalUndo): PresenceAnnounce;
}
/**
 * 给一次成员移动的 journal 补上「在场那条尾巴」：run 完全成功之后离场，undo 后只有目录和工作区归属都恢复才通告归位（ADR-0005）。
 * `memberGone` 的早退与 `memberBack` 的两件齐备真值表归 `createMemberPresence`；这里只把事实原样递过去。
 */
export declare function withPresenceTail(presence: PresenceCapability, journal: Journal, tail: PresenceTail): Journal;
