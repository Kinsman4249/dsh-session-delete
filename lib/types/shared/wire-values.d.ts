/**
 * 线上**行形状**的 zod 声明：清单行、归档行、归档列表、归档子会话。
 *
 * 这些形状过去各写两遍（`wire.ts` 的 interface + 手写 guard），字段表一漂就得两处同步。
 * 现在一处声明：`z.infer` 出类型、`safeParse` 出判形——两半只认这一份。
 *
 * **不在这里的**：带跨分支排除的联合（`/row-titles`、`/projection-warm` 的 `available:false` 不许带
 * 计数）仍手写在 `wire.ts`：zod 默认剥掉未知键、判形也只看声明的格，这类「缺席与在场互斥」的判据
 * 用手写 guard 更直白，硬迁会把校验悄悄放宽。
 */
import { z } from 'zod';
/** 可勾选时按实际闭包给出带走每个后代的命中项。截断时只能全选，按提交块去重，避免展开每条父子关系。 */
export declare const FILTER_MOVE_SCOPE: z.ZodDiscriminatedUnion<[z.ZodObject<{
    kind: z.ZodLiteral<"selection">;
    followers: z.ZodArray<z.ZodObject<{
        sessionId: z.ZodString;
        owned: z.ZodBoolean;
        via: z.ZodArray<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"all">;
    total: z.ZodNumber;
    owned: z.ZodNumber;
    chunks: z.ZodArray<z.ZodObject<{
        size: z.ZodNumber;
        guard: z.ZodObject<{
            extraIds: z.ZodArray<z.ZodString>;
            ownedIds: z.ZodArray<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>>;
}, z.core.$strip>], "kind">;
/** `/list` 的一行：清册身份（`TRASH_ENTRY_SCHEMA` 那份字段表）+ 现算现给的只读数。
 *  只读数不落清册：它们随盘上状态随时变，「缺席」与「是 0」是两件事。 */
export declare const TRASH_ROW_VALUE: z.ZodObject<{
    id: z.ZodString;
    sessionId: z.ZodString;
    projectDir: z.ZodString;
    workspaceId: z.ZodString;
    wasArchived: z.ZodBoolean;
    deletedAt: z.ZodNumber;
    title: z.ZodString;
    sizeBytes: z.ZodNumber;
    parentEntryId: z.ZodOptional<z.ZodString>;
    label: z.ZodOptional<z.ZodString>;
    groupBytes: z.ZodNumber;
    subagentCount: z.ZodOptional<z.ZodNumber>;
    strandedSubagents: z.ZodOptional<z.ZodNumber>;
    workspaceMissing: z.ZodOptional<z.ZodBoolean>;
    projectRank: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
/** `GET /list` 的回包：一组 `TRASH_ROW_VALUE`。 */
export declare const TRASH_ROWS_VALUE: z.ZodArray<z.ZodObject<{
    id: z.ZodString;
    sessionId: z.ZodString;
    projectDir: z.ZodString;
    workspaceId: z.ZodString;
    wasArchived: z.ZodBoolean;
    deletedAt: z.ZodNumber;
    title: z.ZodString;
    sizeBytes: z.ZodNumber;
    parentEntryId: z.ZodOptional<z.ZodString>;
    label: z.ZodOptional<z.ZodString>;
    groupBytes: z.ZodNumber;
    subagentCount: z.ZodOptional<z.ZodNumber>;
    strandedSubagents: z.ZodOptional<z.ZodNumber>;
    workspaceMissing: z.ZodOptional<z.ZodBoolean>;
    projectRank: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>>;
/** `/release-preview` 的一行：组根 id + 这一组**现测**的将释放字节。缺席的 id 不出现（客户端按「无法测量」落）。 */
export declare const RELEASE_PREVIEW_VALUE: z.ZodObject<{
    groups: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        bytes: z.ZodNumber;
    }, z.core.$strip>>;
}, z.core.$strip>;
/** 归档清单的一行；大小与时间口径和回收站行不是一个数（ADR-0060 决定第 3 条）。 */
export declare const ARCHIVE_ROW_VALUE: z.ZodObject<{
    sessionId: z.ZodString;
    projectDir: z.ZodString;
    title: z.ZodString;
    label: z.ZodOptional<z.ZodString>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    updatedAtSource: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"prompt">, z.ZodLiteral<"created">]>>;
    sizeBytes: z.ZodOptional<z.ZodNumber>;
    subagent: z.ZodBoolean;
    projectRank: z.ZodOptional<z.ZodNumber>;
    cold: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strip>;
/** 归档清单：语料不可见是显式成功值（不是空列表），`totalBytes` 只加已知大小。 */
export declare const ARCHIVE_LIST_VALUE: z.ZodUnion<readonly [z.ZodObject<{
    available: z.ZodLiteral<true>;
    rows: z.ZodArray<z.ZodObject<{
        sessionId: z.ZodString;
        projectDir: z.ZodString;
        title: z.ZodString;
        label: z.ZodOptional<z.ZodString>;
        updatedAt: z.ZodOptional<z.ZodNumber>;
        updatedAtSource: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"prompt">, z.ZodLiteral<"created">]>>;
        sizeBytes: z.ZodOptional<z.ZodNumber>;
        subagent: z.ZodBoolean;
        projectRank: z.ZodOptional<z.ZodNumber>;
        cold: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strip>>;
    totalBytes: z.ZodNumber;
    missingSizeCount: z.ZodNumber;
}, z.core.$strip>, z.ZodObject<{
    available: z.ZodLiteral<false>;
}, z.core.$strip>]>;
/** 归档详情里的只读子会话行（宿主闭包 + 投影）。 */
export declare const ARCHIVE_CHILD_VALUE: z.ZodObject<{
    sessionId: z.ZodString;
    archived: z.ZodBoolean;
    projectDir: z.ZodString;
    title: z.ZodString;
    label: z.ZodOptional<z.ZodString>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    updatedAtSource: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"prompt">, z.ZodLiteral<"created">]>>;
    sizeBytes: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
