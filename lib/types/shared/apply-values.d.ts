/**
 * `/apply` 成功值的**唯一声明**：清册行、聚合回执、数字三族形状各一枚 zod schema。
 * **值形状只声明一次、guard 由 schema 派生**：`wire.ts` 的类型与 `WIRE_VALUE_GUARDS.apply` 都从这里来。
 *
 * 用 zod 而不是自研 DSL：类型与判形同源这件事 zod 天生就有，没必要自己写一遍再维护它。
 */
import { z } from 'zod';
/** 清册行的线上形状：`/list`、详情子会话段与 `delete` / `restore` 成功值共用这一份身份格。
 *  线上只发这里列的东西；落地形状另有运行期必填清单（见 `entry.ts`）。 */
export declare const TRASH_ENTRY_SCHEMA: z.ZodObject<{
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
}, z.core.$strip>;
/** 附件与请求图片缓存清理读数：`skipped` 有值 = 部分或整体没清，`removed` 仍可能 > 0（跳过不是失败）。 */
export declare const ATTACHMENT_CLEANUP_SCHEMA: z.ZodObject<{
    removed: z.ZodNumber;
    freedBytes: z.ZodNumber;
    failed: z.ZodNumber;
    skipped: z.ZodOptional<z.ZodString>;
    skipReasons: z.ZodOptional<z.ZodArray<z.ZodObject<{
        raw: z.ZodString;
        text: z.ZodUnknown;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/** 清空 / 彻底删除 / 孤儿清理的聚合回执；`attachments` 缺席 = 没有附件清理读数（不拿零冒充）。 */
export declare const PURGE_STATS_SCHEMA: z.ZodObject<{
    removed: z.ZodNumber;
    freedBytes: z.ZodNumber;
    attachments: z.ZodOptional<z.ZodObject<{
        removed: z.ZodNumber;
        freedBytes: z.ZodNumber;
        failed: z.ZodNumber;
        skipped: z.ZodOptional<z.ZodString>;
        skipReasons: z.ZodOptional<z.ZodArray<z.ZodObject<{
            raw: z.ZodString;
            text: z.ZodUnknown;
        }, z.core.$strip>>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
/** 清册行或 `null`：`null` = 这一条已被同批前一条带走（幂等 no-op），只有 delete / restore。 */
export declare const TRASH_ENTRY_OR_NULL_SCHEMA: z.ZodNullable<z.ZodObject<{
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
}, z.core.$strip>>;
/** 一个数（count / unarchive；两个数的语义各归各的动词）。 */
export declare const NUMBER_SCHEMA: z.ZodNumber;
/** 回执的窄读：只校要读的那几格，字段名与种类由 schema 的字段表派生。 */
export declare const TRASH_ENTRY_ID_SCHEMA: z.ZodObject<{
    id: z.ZodString;
}, z.core.$strip>;
export declare const TRASH_ENTRY_SESSION_ID_SCHEMA: z.ZodObject<{
    sessionId: z.ZodString;
}, z.core.$strip>;
export declare const TRASH_ENTRY_ARCHIVED_SCHEMA: z.ZodObject<{
    id: z.ZodString;
    wasArchived: z.ZodBoolean;
}, z.core.$strip>;
export declare const PURGE_STATS_ATTACHMENTS_SCHEMA: z.ZodObject<{
    attachments: z.ZodOptional<z.ZodObject<{
        removed: z.ZodNumber;
        freedBytes: z.ZodNumber;
        failed: z.ZodNumber;
        skipped: z.ZodOptional<z.ZodString>;
        skipReasons: z.ZodOptional<z.ZodArray<z.ZodObject<{
            raw: z.ZodString;
            text: z.ZodUnknown;
        }, z.core.$strip>>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
/** 六个动作的成功值：delete / restore 是清册行或 null，purge / orphan-clean 是聚合回执，
 *  count / unarchive 是一个数。**动作 → 值形状的唯一一份**（`satisfies` 是编译闸）。 */
export declare const APPLY_VALUE_SCHEMAS: {
    delete: z.ZodNullable<z.ZodObject<{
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
        movedCount: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
    restore: z.ZodNullable<z.ZodObject<{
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
    }, z.core.$strip>>;
    purge: z.ZodObject<{
        removed: z.ZodNumber;
        freedBytes: z.ZodNumber;
        attachments: z.ZodOptional<z.ZodObject<{
            removed: z.ZodNumber;
            freedBytes: z.ZodNumber;
            failed: z.ZodNumber;
            skipped: z.ZodOptional<z.ZodString>;
            skipReasons: z.ZodOptional<z.ZodArray<z.ZodObject<{
                raw: z.ZodString;
                text: z.ZodUnknown;
            }, z.core.$strip>>>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    count: z.ZodNumber;
    'orphan-clean': z.ZodObject<{
        removed: z.ZodNumber;
        freedBytes: z.ZodNumber;
        attachments: z.ZodOptional<z.ZodObject<{
            removed: z.ZodNumber;
            freedBytes: z.ZodNumber;
            failed: z.ZodNumber;
            skipped: z.ZodOptional<z.ZodString>;
            skipReasons: z.ZodOptional<z.ZodArray<z.ZodObject<{
                raw: z.ZodString;
                text: z.ZodUnknown;
            }, z.core.$strip>>>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    unarchive: z.ZodNumber;
};
