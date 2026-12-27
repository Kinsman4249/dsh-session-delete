/**
 * 附件独占计划与执行：批级候选、剩余引用复核、逐对象删除。
 */
import { type FailureText } from '../../../shared/failure-text.js';
import { type AttachmentReadDeps, type AttachmentRemovalDeps, type PlannedAttachmentRemoval } from './attachment-scan.js';
export interface AttachmentRemovalPlan {
    entries: readonly PlannedAttachmentRemoval[];
    bytes: number;
    skipped?: string;
    /** 与 `skipped` **同序**的结构化原因：`skipped` 是合计句（诊断与旧客户端用），码让浏览器半按语言重拼；
     *  两格必须成对给出，客户端按「`raw` 拼回去等于 `skipped`」对齐，缺一就整体退回原文。
     *  这里用强类型（不是线上那一格的 `unknown`）：计划层知道每个码是自己在册的，宽松只发生在过线之后。 */
    skipReasons?: RemovalSkipReason[];
}
/** 一条结构化跳过原因：原文供旧客户端与诊断，码 + 参数供浏览器半按语言出话。 */
export interface RemovalSkipReason {
    readonly raw: string;
    readonly text: FailureText;
}
/** 候选日志读不出的 skip 原因句：计划面的合计与批驱动的 per-group 拆分（`src/server/services/verbs/batch-shared.ts` 的读数合成）都念它——
 *  同一句只许一个家，两处各写各的措辞会让同一批回执里长出两种说法。 */
export declare function unreadableCandidatesReason(count: number): string;
/** 附件对象 stat 读不出的 skip 原因句：同上，合计（计划面）与逐组（批驱动合成）共用这一家。 */
export declare function unreadableObjectsReason(count: number): string;
/** 批级附件计划的一组：`id` 是这一组在批里的身份（purge 按条目 id、orphan-clean 按根 id），`dirs` 是本组被删目录。 */
export interface BatchAttachmentGroup {
    readonly id: string;
    readonly dirs: readonly string[];
}
/** 一批一份的独占计划：`plan` 全批一份（候选 ∪ + **一次**剩余引用扫描），`byGroup` 是候选 → 组的映射——
 *  只收进 `plan.entries` 的对象，且对象单归属（一个对象只出现在一个组的集合里）。键带 kind（图片与普通文件
 *  是两个内容寻址 store，同一个 sha256 可以同时存在两边）。 */
export interface BatchAttachmentPlan {
    readonly plan: AttachmentRemovalPlan;
    readonly byGroup: ReadonlyMap<string, ReadonlySet<string>>;
    /** 每组候选日志读不出的次数：skipped 按组归因——随自己组的回执落（成功回执的 `value.attachments` 或失败信封的
     *  `error.details.attachments`），不串台（ADR-0070 边界）。 */
    readonly unreadableCandidatesByGroup: ReadonlyMap<string, number>;
    /** 每组 stat / 别名枚举读不出的附件对象数（按 `owner` 的单归属记）：同样是逐组归因，不进 `sharedSkipped`。 */
    readonly unreadableObjectsByGroup: ReadonlyMap<string, number>;
    /** 全批共享的 skip 原因：只有「剩余引用证明失败」这一种——候选与对象的读不出都逐组记。 */
    readonly sharedSkipped?: string;
    /** 计划期确实发现过候选附件 id 的组（按 `group.id`；空集 = 没有任何组有候选）：`sharedSkipped` 提前
     *  返回时 `byGroup` 为空，合成层用这格把全批证明失败只落到真正有候选的组，不误挂 `absent` 或无候选组。 */
    readonly candidateGroupIds: ReadonlySet<string>;
    /** 扫描时确认在场的目录；第二波只按路径 membership 放行不够，缺席时读成空集不算扫过。 */
    readonly presentDirs: ReadonlySet<string>;
}
/**
 * 批级独占计划：候选 = 各组被删目录日志里的图片 / 普通文件 id（逐组 `attachmentIdsOfDir`）；剩余引用 = 活动会话
 * （含宿主活体语料读出的未落盘事件）+ 全部 `sessions/` 日志 + 全部未删 `session-trash` 目录，**全批只扫一趟**
 * （排除面 = 全部被删目录）。宿主没有会话语料读面时回退旧的 storages/cache JSON 保守扫描。剩余引用源读不出 ⇒ 整体跳过；
 * 候选日志读不出 / 附件对象 stat 或别名枚举失败 ⇒ 只跳过那一部分，其余照常。
 * 对象单归属：一个对象被多组候选命中时只归**第一组**（组序先到先得）——批尾拆回逐条读数时批内相加才不双计。
 * 同 id 的两组按**并集**合并候选（调用点保证 id 唯一；重复时丢后一组等于静默漏删，宁可合并不静默）。
 */
export declare function planBatchAttachmentRemoval(deps: AttachmentReadDeps, groups: readonly BatchAttachmentGroup[]): Promise<BatchAttachmentPlan>;
/** 复核结果：`plan` 是这一刻仍无引用的那一份；`recheckSkipped` 只在**复核读不出**剩余引用源时给——
 *  批驱动合成 per-id 读数按这格结构化地认领原因，不拿 `skipped` 原文子串当判据。 */
export interface RecheckedRemovalPlan {
    readonly plan: AttachmentRemovalPlan;
    readonly recheckSkipped?: string;
}
/**
 * 执行期复核：计划与真删对象之间隔着一整趟目录删除（秒级），这期间别的会话可能把同一份内容（内容寻址 ⇒ 同一个
 * sha256 id）再引用一次。计划是数据、会过期：删对象之前用同一套剩余引用扫描再判一次，**只删这一刻仍无引用的那些**
 * （ADR-0041）。图片与普通文件各按自己的 store 判，裸 id 相同也不会互相保护。
 *
 * 调用时机：会话 / 回收站目录已经删掉之后、`executeAttachmentRemoval` 之前——扫到的就是真正的"剩余"。读不出照旧
 * fail closed：回空计划 + `skipped`。空计划直接返回（不为零删付一次全 home 扫描）。
 */
export declare function recheckAttachmentRemovalExclusivity(deps: AttachmentReadDeps, plan: AttachmentRemovalPlan): Promise<RecheckedRemovalPlan>;
/**
 * 逐对象删；ENOENT 由端口的 `force` 吞掉；其他错误计数并继续。删除动作只认「`home` + kind + id 自己推导出来的路径」：
 * 计划是数据，手搭的/被改过的条目只要路径与推导不一致就拒绝（计数为失败，不删），源文件因此没有删除入口。
 * 普通文件对象要连同 `files/<2hex>/<sha>/*` 的全部文件名别名一起删——别名是硬链接，只删一处不会释放空间。
 * `failedKeys` 逐个点名失败对象的 `kind:id` 键：批尾按组归失败读数要用（`failed` 计数保留）。
 */
export declare function executeAttachmentRemoval(deps: AttachmentRemovalDeps, plan: AttachmentRemovalPlan): Promise<{
    removed: number;
    freedBytes: number;
    failed: number;
    failedKeys: readonly string[];
}>;
/** 会话删除批尾的最后一次独占判定。目录搬移、对象桶枚举和 stat 都必须在此之前完成。 */
export declare function removeUnreferencedAttachments(deps: AttachmentRemovalDeps, candidates: AttachmentRemovalPlan): Promise<{
    run: {
        removed: number;
        freedBytes: number;
        failed: number;
        failedKeys: readonly string[];
    };
    plan: AttachmentRemovalPlan;
    recheckSkipped?: string;
}>;
