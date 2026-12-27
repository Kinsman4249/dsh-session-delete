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
/** 可勾选时按实际闭包给出带走每个后代的命中项。截断时只能全选，先按已选祖先折叠重复后代再分块。 */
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
        ids: z.ZodArray<z.ZodString>;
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
/** 只返回通过复核的组根。total 是原始组数，0 表示清单码不可用。 */
export declare const PURGE_SELECTION_VALUE: z.ZodObject<{
    total: z.ZodInt;
    entries: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        deletedAt: z.ZodNumber;
    }, z.core.$strip>>;
}, z.core.$strip>;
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
/** 详情块里的附件读数（图片/普通文件共用）。 */
export declare const TRASH_DETAIL_ATTACHMENT_SCHEMA: z.ZodObject<{
    attachmentId: z.ZodString;
    kind: z.ZodUnion<readonly [z.ZodLiteral<"image">, z.ZodLiteral<"file">]>;
    name: z.ZodOptional<z.ZodString>;
    mediaType: z.ZodOptional<z.ZodString>;
    bytes: z.ZodNumber;
    width: z.ZodOptional<z.ZodNumber>;
    height: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
/** 单块正文：`truncated` 是单块载荷闸，与分页游标 `olderCursor` 是两件事；空块不建也不出线。 */
export declare const TRASH_DETAIL_TEXT_BLOCK_SCHEMA: z.ZodObject<{
    kind: z.ZodEnum<{
        user: "user";
        assistant: "assistant";
        reasoning: "reasoning";
        system: "system";
        compaction: "compaction";
    }>;
    id: z.ZodString;
    time: z.ZodNumber;
    text: z.ZodString;
    truncated: z.ZodBoolean;
    attachments: z.ZodArray<z.ZodObject<{
        attachmentId: z.ZodString;
        kind: z.ZodUnion<readonly [z.ZodLiteral<"image">, z.ZodLiteral<"file">]>;
        name: z.ZodOptional<z.ZodString>;
        mediaType: z.ZodOptional<z.ZodString>;
        bytes: z.ZodNumber;
        width: z.ZodOptional<z.ZodNumber>;
        height: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
}, z.core.$strip>;
/** 宿主注入的上下文（`user/message` 里 `source.kind !== 'user'` 的那些）。 */
export declare const TRASH_DETAIL_INJECTION_BLOCK_SCHEMA: z.ZodObject<{
    kind: z.ZodLiteral<"injection">;
    id: z.ZodString;
    time: z.ZodNumber;
    sourceKind: z.ZodString;
    text: z.ZodString;
    truncated: z.ZodBoolean;
    attachments: z.ZodArray<z.ZodObject<{
        attachmentId: z.ZodString;
        kind: z.ZodUnion<readonly [z.ZodLiteral<"image">, z.ZodLiteral<"file">]>;
        name: z.ZodOptional<z.ZodString>;
        mediaType: z.ZodOptional<z.ZodString>;
        bytes: z.ZodNumber;
        width: z.ZodOptional<z.ZodNumber>;
        height: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
}, z.core.$strip>;
/** 一次工具调用：`tool/call` 建块、`tool/result` 按 `callId` 回填；`unfinished` 不是失败。 */
export declare const TRASH_DETAIL_TOOL_BLOCK_SCHEMA: z.ZodObject<{
    kind: z.ZodLiteral<"tool">;
    id: z.ZodString;
    time: z.ZodNumber;
    callId: z.ZodString;
    name: z.ZodString;
    status: z.ZodUnion<readonly [z.ZodLiteral<"ok">, z.ZodLiteral<"error">, z.ZodLiteral<"unfinished">]>;
    args: z.ZodString;
    argsTruncated: z.ZodBoolean;
    result: z.ZodString;
    resultTruncated: z.ZodBoolean;
    attachments: z.ZodArray<z.ZodObject<{
        attachmentId: z.ZodString;
        kind: z.ZodUnion<readonly [z.ZodLiteral<"image">, z.ZodLiteral<"file">]>;
        name: z.ZodOptional<z.ZodString>;
        mediaType: z.ZodOptional<z.ZodString>;
        bytes: z.ZodNumber;
        width: z.ZodOptional<z.ZodNumber>;
        height: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const TRASH_DETAIL_BLOCK_SCHEMA: z.ZodUnion<readonly [z.ZodObject<{
    kind: z.ZodEnum<{
        user: "user";
        assistant: "assistant";
        reasoning: "reasoning";
        system: "system";
        compaction: "compaction";
    }>;
    id: z.ZodString;
    time: z.ZodNumber;
    text: z.ZodString;
    truncated: z.ZodBoolean;
    attachments: z.ZodArray<z.ZodObject<{
        attachmentId: z.ZodString;
        kind: z.ZodUnion<readonly [z.ZodLiteral<"image">, z.ZodLiteral<"file">]>;
        name: z.ZodOptional<z.ZodString>;
        mediaType: z.ZodOptional<z.ZodString>;
        bytes: z.ZodNumber;
        width: z.ZodOptional<z.ZodNumber>;
        height: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"injection">;
    id: z.ZodString;
    time: z.ZodNumber;
    sourceKind: z.ZodString;
    text: z.ZodString;
    truncated: z.ZodBoolean;
    attachments: z.ZodArray<z.ZodObject<{
        attachmentId: z.ZodString;
        kind: z.ZodUnion<readonly [z.ZodLiteral<"image">, z.ZodLiteral<"file">]>;
        name: z.ZodOptional<z.ZodString>;
        mediaType: z.ZodOptional<z.ZodString>;
        bytes: z.ZodNumber;
        width: z.ZodOptional<z.ZodNumber>;
        height: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"tool">;
    id: z.ZodString;
    time: z.ZodNumber;
    callId: z.ZodString;
    name: z.ZodString;
    status: z.ZodUnion<readonly [z.ZodLiteral<"ok">, z.ZodLiteral<"error">, z.ZodLiteral<"unfinished">]>;
    args: z.ZodString;
    argsTruncated: z.ZodBoolean;
    result: z.ZodString;
    resultTruncated: z.ZodBoolean;
    attachments: z.ZodArray<z.ZodObject<{
        attachmentId: z.ZodString;
        kind: z.ZodUnion<readonly [z.ZodLiteral<"image">, z.ZodLiteral<"file">]>;
        name: z.ZodOptional<z.ZodString>;
        mediaType: z.ZodOptional<z.ZodString>;
        bytes: z.ZodNumber;
        width: z.ZodOptional<z.ZodNumber>;
        height: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
}, z.core.$strip>]>;
/** 提问目录的一行：`id` 与 `blocks[].id` 同一套；`preview` 有界，不是正文抄本。 */
export declare const TRASH_DETAIL_PROMPT_SCHEMA: z.ZodObject<{
    id: z.ZodString;
    at: z.ZodNumber;
    preview: z.ZodString;
}, z.core.$strip>;
/** 会话详情公共基座（回收站 / 归档两档共用）：块按页给，计数按整条日志。 */
export declare const SESSION_DETAIL_BASE_SCHEMA: z.ZodObject<{
    cwd: z.ZodString;
    createdAt: z.ZodNumber;
    lastActivity: z.ZodNumber;
    logTitle: z.ZodString;
    label: z.ZodOptional<z.ZodString>;
    models: z.ZodArray<z.ZodString>;
    turnCount: z.ZodNumber;
    userMessageCount: z.ZodNumber;
    assistantMessageCount: z.ZodNumber;
    toolCallCount: z.ZodNumber;
    injectedCount: z.ZodNumber;
    blocks: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
        kind: z.ZodEnum<{
            user: "user";
            assistant: "assistant";
            reasoning: "reasoning";
            system: "system";
            compaction: "compaction";
        }>;
        id: z.ZodString;
        time: z.ZodNumber;
        text: z.ZodString;
        truncated: z.ZodBoolean;
        attachments: z.ZodArray<z.ZodObject<{
            attachmentId: z.ZodString;
            kind: z.ZodUnion<readonly [z.ZodLiteral<"image">, z.ZodLiteral<"file">]>;
            name: z.ZodOptional<z.ZodString>;
            mediaType: z.ZodOptional<z.ZodString>;
            bytes: z.ZodNumber;
            width: z.ZodOptional<z.ZodNumber>;
            height: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"injection">;
        id: z.ZodString;
        time: z.ZodNumber;
        sourceKind: z.ZodString;
        text: z.ZodString;
        truncated: z.ZodBoolean;
        attachments: z.ZodArray<z.ZodObject<{
            attachmentId: z.ZodString;
            kind: z.ZodUnion<readonly [z.ZodLiteral<"image">, z.ZodLiteral<"file">]>;
            name: z.ZodOptional<z.ZodString>;
            mediaType: z.ZodOptional<z.ZodString>;
            bytes: z.ZodNumber;
            width: z.ZodOptional<z.ZodNumber>;
            height: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"tool">;
        id: z.ZodString;
        time: z.ZodNumber;
        callId: z.ZodString;
        name: z.ZodString;
        status: z.ZodUnion<readonly [z.ZodLiteral<"ok">, z.ZodLiteral<"error">, z.ZodLiteral<"unfinished">]>;
        args: z.ZodString;
        argsTruncated: z.ZodBoolean;
        result: z.ZodString;
        resultTruncated: z.ZodBoolean;
        attachments: z.ZodArray<z.ZodObject<{
            attachmentId: z.ZodString;
            kind: z.ZodUnion<readonly [z.ZodLiteral<"image">, z.ZodLiteral<"file">]>;
            name: z.ZodOptional<z.ZodString>;
            mediaType: z.ZodOptional<z.ZodString>;
            bytes: z.ZodNumber;
            width: z.ZodOptional<z.ZodNumber>;
            height: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>;
    }, z.core.$strip>]>>;
    olderCursor: z.ZodNullable<z.ZodNumber>;
    prompts: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        at: z.ZodNumber;
        preview: z.ZodString;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export declare const TRASH_DETAIL_SCHEMA: z.ZodObject<{
    cwd: z.ZodString;
    createdAt: z.ZodNumber;
    lastActivity: z.ZodNumber;
    logTitle: z.ZodString;
    label: z.ZodOptional<z.ZodString>;
    models: z.ZodArray<z.ZodString>;
    turnCount: z.ZodNumber;
    userMessageCount: z.ZodNumber;
    assistantMessageCount: z.ZodNumber;
    toolCallCount: z.ZodNumber;
    injectedCount: z.ZodNumber;
    blocks: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
        kind: z.ZodEnum<{
            user: "user";
            assistant: "assistant";
            reasoning: "reasoning";
            system: "system";
            compaction: "compaction";
        }>;
        id: z.ZodString;
        time: z.ZodNumber;
        text: z.ZodString;
        truncated: z.ZodBoolean;
        attachments: z.ZodArray<z.ZodObject<{
            attachmentId: z.ZodString;
            kind: z.ZodUnion<readonly [z.ZodLiteral<"image">, z.ZodLiteral<"file">]>;
            name: z.ZodOptional<z.ZodString>;
            mediaType: z.ZodOptional<z.ZodString>;
            bytes: z.ZodNumber;
            width: z.ZodOptional<z.ZodNumber>;
            height: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"injection">;
        id: z.ZodString;
        time: z.ZodNumber;
        sourceKind: z.ZodString;
        text: z.ZodString;
        truncated: z.ZodBoolean;
        attachments: z.ZodArray<z.ZodObject<{
            attachmentId: z.ZodString;
            kind: z.ZodUnion<readonly [z.ZodLiteral<"image">, z.ZodLiteral<"file">]>;
            name: z.ZodOptional<z.ZodString>;
            mediaType: z.ZodOptional<z.ZodString>;
            bytes: z.ZodNumber;
            width: z.ZodOptional<z.ZodNumber>;
            height: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"tool">;
        id: z.ZodString;
        time: z.ZodNumber;
        callId: z.ZodString;
        name: z.ZodString;
        status: z.ZodUnion<readonly [z.ZodLiteral<"ok">, z.ZodLiteral<"error">, z.ZodLiteral<"unfinished">]>;
        args: z.ZodString;
        argsTruncated: z.ZodBoolean;
        result: z.ZodString;
        resultTruncated: z.ZodBoolean;
        attachments: z.ZodArray<z.ZodObject<{
            attachmentId: z.ZodString;
            kind: z.ZodUnion<readonly [z.ZodLiteral<"image">, z.ZodLiteral<"file">]>;
            name: z.ZodOptional<z.ZodString>;
            mediaType: z.ZodOptional<z.ZodString>;
            bytes: z.ZodNumber;
            width: z.ZodOptional<z.ZodNumber>;
            height: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>;
    }, z.core.$strip>]>>;
    olderCursor: z.ZodNullable<z.ZodNumber>;
    prompts: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        at: z.ZodNumber;
        preview: z.ZodString;
    }, z.core.$strip>>>;
    entryId: z.ZodString;
    subagents: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
    }, z.core.$strip>>>;
    subagentsTotal: z.ZodOptional<z.ZodNumber>;
    subagentsSizeBytes: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export declare const ARCHIVE_DETAIL_SCHEMA: z.ZodObject<{
    cwd: z.ZodString;
    createdAt: z.ZodNumber;
    lastActivity: z.ZodNumber;
    logTitle: z.ZodString;
    label: z.ZodOptional<z.ZodString>;
    models: z.ZodArray<z.ZodString>;
    turnCount: z.ZodNumber;
    userMessageCount: z.ZodNumber;
    assistantMessageCount: z.ZodNumber;
    toolCallCount: z.ZodNumber;
    injectedCount: z.ZodNumber;
    blocks: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
        kind: z.ZodEnum<{
            user: "user";
            assistant: "assistant";
            reasoning: "reasoning";
            system: "system";
            compaction: "compaction";
        }>;
        id: z.ZodString;
        time: z.ZodNumber;
        text: z.ZodString;
        truncated: z.ZodBoolean;
        attachments: z.ZodArray<z.ZodObject<{
            attachmentId: z.ZodString;
            kind: z.ZodUnion<readonly [z.ZodLiteral<"image">, z.ZodLiteral<"file">]>;
            name: z.ZodOptional<z.ZodString>;
            mediaType: z.ZodOptional<z.ZodString>;
            bytes: z.ZodNumber;
            width: z.ZodOptional<z.ZodNumber>;
            height: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"injection">;
        id: z.ZodString;
        time: z.ZodNumber;
        sourceKind: z.ZodString;
        text: z.ZodString;
        truncated: z.ZodBoolean;
        attachments: z.ZodArray<z.ZodObject<{
            attachmentId: z.ZodString;
            kind: z.ZodUnion<readonly [z.ZodLiteral<"image">, z.ZodLiteral<"file">]>;
            name: z.ZodOptional<z.ZodString>;
            mediaType: z.ZodOptional<z.ZodString>;
            bytes: z.ZodNumber;
            width: z.ZodOptional<z.ZodNumber>;
            height: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"tool">;
        id: z.ZodString;
        time: z.ZodNumber;
        callId: z.ZodString;
        name: z.ZodString;
        status: z.ZodUnion<readonly [z.ZodLiteral<"ok">, z.ZodLiteral<"error">, z.ZodLiteral<"unfinished">]>;
        args: z.ZodString;
        argsTruncated: z.ZodBoolean;
        result: z.ZodString;
        resultTruncated: z.ZodBoolean;
        attachments: z.ZodArray<z.ZodObject<{
            attachmentId: z.ZodString;
            kind: z.ZodUnion<readonly [z.ZodLiteral<"image">, z.ZodLiteral<"file">]>;
            name: z.ZodOptional<z.ZodString>;
            mediaType: z.ZodOptional<z.ZodString>;
            bytes: z.ZodNumber;
            width: z.ZodOptional<z.ZodNumber>;
            height: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>;
    }, z.core.$strip>]>>;
    olderCursor: z.ZodNullable<z.ZodNumber>;
    prompts: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        at: z.ZodNumber;
        preview: z.ZodString;
    }, z.core.$strip>>>;
    sessionId: z.ZodString;
    archived: z.ZodBoolean;
    subagents: z.ZodOptional<z.ZodArray<z.ZodObject<{
        sessionId: z.ZodString;
        archived: z.ZodBoolean;
        projectDir: z.ZodString;
        title: z.ZodString;
        label: z.ZodOptional<z.ZodString>;
        updatedAt: z.ZodOptional<z.ZodNumber>;
        updatedAtSource: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"prompt">, z.ZodLiteral<"created">]>>;
        sizeBytes: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>>;
    subagentsTotal: z.ZodOptional<z.ZodNumber>;
    subagentsSizeBytes: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export declare const CAPABILITIES_SCHEMA: z.ZodObject<{
    warm: z.ZodBoolean;
    purgeSelection: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
/** 摘录内的高亮区间：坐标是 UTF-16 码元下标（客户端可直接 slice），start 非负且 end 大于 start。 */
export declare const SEARCH_RANGE_SCHEMA: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
/** 标题命中没有 `role/time/messageIndex`（用哨兵值冒充会误导读取方——类型层就不给）。 */
export declare const SEARCH_TITLE_HIT_SCHEMA: z.ZodObject<{
    kind: z.ZodLiteral<"title">;
    rowId: z.ZodString;
    groupId: z.ZodString;
    snippet: z.ZodString;
    ranges: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    isChild: z.ZodBoolean;
}, z.core.$strip>;
/** 会话 id 命中：与标题命中同为元数据命中（没有消息位置，不读日志），`snippet` 是 id 本身。 */
export declare const SEARCH_SESSION_ID_HIT_SCHEMA: z.ZodObject<{
    kind: z.ZodLiteral<"sessionId">;
    rowId: z.ZodString;
    groupId: z.ZodString;
    snippet: z.ZodString;
    ranges: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    isChild: z.ZodBoolean;
}, z.core.$strip>;
export declare const SEARCH_BODY_HIT_SCHEMA: z.ZodObject<{
    kind: z.ZodLiteral<"body">;
    role: z.ZodUnion<readonly [z.ZodLiteral<"user">, z.ZodLiteral<"assistant">]>;
    time: z.ZodNumber;
    messageIndex: z.ZodInt;
    rowId: z.ZodString;
    groupId: z.ZodString;
    snippet: z.ZodString;
    ranges: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    isChild: z.ZodBoolean;
}, z.core.$strip>;
/** 被跳过的会话：单位是**会话**（与 `scanned/total` 同单位），读不出或超上限——不算命中、也不算失败。 */
export declare const SEARCH_SKIPPED_SCHEMA: z.ZodObject<{
    rowId: z.ZodString;
    groupId: z.ZodString;
    reason: z.ZodUnion<readonly [z.ZodLiteral<"unreadable">, z.ZodLiteral<"too-large">]>;
}, z.core.$strip>;
/** 检索的一页：标题与会话 id 命中只出首页；正文命中按游标续扫——游标为空即扫完。 */
export declare const SEARCH_PAGE_SCHEMA: z.ZodObject<{
    titleHits: z.ZodArray<z.ZodObject<{
        kind: z.ZodLiteral<"title">;
        rowId: z.ZodString;
        groupId: z.ZodString;
        snippet: z.ZodString;
        ranges: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        isChild: z.ZodBoolean;
    }, z.core.$strip>>;
    sessionIdHits: z.ZodArray<z.ZodObject<{
        kind: z.ZodLiteral<"sessionId">;
        rowId: z.ZodString;
        groupId: z.ZodString;
        snippet: z.ZodString;
        ranges: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        isChild: z.ZodBoolean;
    }, z.core.$strip>>;
    bodyHits: z.ZodArray<z.ZodObject<{
        kind: z.ZodLiteral<"body">;
        role: z.ZodUnion<readonly [z.ZodLiteral<"user">, z.ZodLiteral<"assistant">]>;
        time: z.ZodNumber;
        messageIndex: z.ZodInt;
        rowId: z.ZodString;
        groupId: z.ZodString;
        snippet: z.ZodString;
        ranges: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
        isChild: z.ZodBoolean;
    }, z.core.$strip>>;
    cursor: z.ZodNullable<z.ZodString>;
    scanned: z.ZodNumber;
    total: z.ZodNumber;
    skipped: z.ZodArray<z.ZodObject<{
        rowId: z.ZodString;
        groupId: z.ZodString;
        reason: z.ZodUnion<readonly [z.ZodLiteral<"unreadable">, z.ZodLiteral<"too-large">]>;
    }, z.core.$strip>>;
    incomplete: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strip>;
export declare const SEARCH_PREVIEW_MESSAGE_SCHEMA: z.ZodObject<{
    messageIndex: z.ZodInt;
    role: z.ZodUnion<readonly [z.ZodLiteral<"user">, z.ZodLiteral<"assistant">]>;
    time: z.ZodNumber;
    text: z.ZodString;
    truncated: z.ZodBoolean;
    isHit: z.ZodBoolean;
    ranges: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
}, z.core.$strip>;
/** 命中预览的值：至多三条（前邻 / 命中 / 后邻）。`hitIndex/hitCount` 是整条会话内的命中序；
 *  没有上一处 / 下一处时该格是 `null`（不是缺席：缺席与没有是两件事）。 */
export declare const SEARCH_PREVIEW_SCHEMA: z.ZodObject<{
    groupId: z.ZodString;
    rowId: z.ZodString;
    hitIndex: z.ZodInt;
    hitCount: z.ZodInt;
    previousHitMessageIndex: z.ZodNullable<z.ZodInt>;
    nextHitMessageIndex: z.ZodNullable<z.ZodInt>;
    messages: z.ZodArray<z.ZodObject<{
        messageIndex: z.ZodInt;
        role: z.ZodUnion<readonly [z.ZodLiteral<"user">, z.ZodLiteral<"assistant">]>;
        time: z.ZodNumber;
        text: z.ZodString;
        truncated: z.ZodBoolean;
        isHit: z.ZodBoolean;
        ranges: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const ATTACHMENT_ORPHAN_ITEM_SCHEMA: z.ZodObject<{
    attachmentId: z.ZodString;
    kind: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"image">, z.ZodLiteral<"file">]>>;
    name: z.ZodOptional<z.ZodString>;
    bytes: z.ZodNumber;
}, z.core.$strip>;
/** 请求图片派生缓存的实测占用（可整体失效，见 `cache/attachments/request-images`）。 */
export declare const REQUEST_IMAGE_CACHE_REPORT_SCHEMA: z.ZodObject<{
    files: z.ZodNumber;
    bytes: z.ZodNumber;
}, z.core.$strip>;
/** 孤儿附件报告：任何一处引用源读不出时不返回这一形状，而是 `io` 失败——不拿 0 冒充「没有孤儿」；`cache` 是请求图片缓存占用，缺席不当 0。 */
export declare const ATTACHMENT_ORPHAN_REPORT_SCHEMA: z.ZodObject<{
    count: z.ZodNumber;
    totalBytes: z.ZodNumber;
    items: z.ZodArray<z.ZodObject<{
        attachmentId: z.ZodString;
        kind: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"image">, z.ZodLiteral<"file">]>>;
        name: z.ZodOptional<z.ZodString>;
        bytes: z.ZodNumber;
    }, z.core.$strip>>;
    cache: z.ZodOptional<z.ZodObject<{
        files: z.ZodNumber;
        bytes: z.ZodNumber;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const PROJECTION_CACHE_ORPHAN_REPORT_SCHEMA: z.ZodObject<{
    count: z.ZodNumber;
}, z.core.$strip>;
export declare const PROJECTION_CACHE_CLEANUP_SCHEMA: z.ZodObject<{
    removed: z.ZodNumber;
    failed: z.ZodNumber;
}, z.core.$strip>;
export declare const ORPHAN_PROJECT_GROUP_SCHEMA: z.ZodObject<{
    projectDir: z.ZodString;
    sessions: z.ZodNumber;
    bytes: z.ZodNumber;
}, z.core.$strip>;
/** 一次孤儿扫描的报告；`missingParents` 按去前缀后的形状去重，同一个失踪父只算一个。 */
export declare const ORPHAN_REPORT_SCHEMA: z.ZodObject<{
    roots: z.ZodArray<z.ZodString>;
    totalSessions: z.ZodNumber;
    totalBytes: z.ZodNumber;
    missingParents: z.ZodNumber;
    groups: z.ZodArray<z.ZodObject<{
        projectDir: z.ZodString;
        sessions: z.ZodNumber;
        bytes: z.ZodNumber;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const ROW_TITLE_SCHEMA: z.ZodObject<{
    sessionId: z.ZodString;
    title: z.ZodString;
    label: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const FILTER_PREVIEW_GROUP_SCHEMA: z.ZodObject<{
    projectDir: z.ZodString;
    count: z.ZodNumber;
    bytes: z.ZodNumber;
}, z.core.$strip>;
export declare const FILTER_PREVIEW_ITEM_SCHEMA: z.ZodObject<{
    sessionId: z.ZodString;
    projectDir: z.ZodString;
    title: z.ZodString;
    label: z.ZodOptional<z.ZodString>;
    updatedAt: z.ZodOptional<z.ZodNumber>;
    updatedAtSource: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"prompt">, z.ZodLiteral<"created">]>>;
    sizeBytes: z.ZodOptional<z.ZodNumber>;
    archived: z.ZodBoolean;
    owned: z.ZodBoolean;
    subagent: z.ZodBoolean;
}, z.core.$strip>;
