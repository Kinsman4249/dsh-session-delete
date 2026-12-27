/**
 * Agent 工具回执的跨半值形状：Node 半与浏览器半共用 `PURGE_MANUAL_REASONS` / `PurgeManualReason`；
 * `manual-required` 与逐条删除回执的 zod 判形供浏览器工具视图使用（Node 的工具 JSON Schema 在 `agent-contracts.ts`）。
 * 只描述工具输出 JSON 的形状；HTTP 通道、信封与路由不在这里。
 */
import { z } from 'zod';
/** `manual-required` 的分流原因；toolview 与模型提示据此解释为何未直接弹窗或未删除。
 *  0.23.0 的 `policy-never` 只在读取旧工具回执时兼容，不属于当前工具的原因枚举。 */
export declare const PURGE_MANUAL_REASONS: readonly ["manual-policy", "scope-too-large", "confirm-unavailable", "confirm-timeout", "confirm-dismissed"];
declare const PURGE_MANUAL_REASON_SCHEMA: z.ZodEnum<{
    "manual-policy": "manual-policy";
    "scope-too-large": "scope-too-large";
    "confirm-unavailable": "confirm-unavailable";
    "confirm-timeout": "confirm-timeout";
    "confirm-dismissed": "confirm-dismissed";
}>;
export type PurgeManualReason = z.infer<typeof PURGE_MANUAL_REASON_SCHEMA>;
/** 仅生成清单码的回执；后加的 `reason` 缺席时按旧回执兼容处理。 */
export declare const PURGE_MANUAL_RESULT_SCHEMA: z.ZodObject<{
    status: z.ZodLiteral<"manual-required">;
    selectionCode: z.ZodString;
    groupCount: z.ZodInt;
    expiresIn: z.ZodInt;
    deleted: z.ZodLiteral<false>;
    reason: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
        "manual-policy": "manual-policy";
        "scope-too-large": "scope-too-large";
        "confirm-unavailable": "confirm-unavailable";
        "confirm-timeout": "confirm-timeout";
        "confirm-dismissed": "confirm-dismissed";
    }>, z.ZodLiteral<"policy-never">]>>;
}, z.core.$strip>;
export type PurgeManualResult = z.infer<typeof PURGE_MANUAL_RESULT_SCHEMA>;
/** 逐组彻底删除回执的一行；`action` 必须是 `purge`，其余动作形状交给未知回执回退。 */
declare const PURGE_TOOL_ROW_SCHEMA: z.ZodDiscriminatedUnion<[z.ZodObject<{
    id: z.ZodString;
    action: z.ZodLiteral<"purge">;
    ok: z.ZodLiteral<true>;
    value: z.ZodObject<{
        removed: z.ZodNumber;
        freedBytes: z.ZodNumber;
        attachments: z.ZodOptional<z.ZodObject<{
            removed: z.ZodNumber;
            failed: z.ZodNumber;
            freedBytes: z.ZodNumber;
            skipped: z.ZodBoolean;
        }, z.core.$strip>>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    id: z.ZodString;
    action: z.ZodLiteral<"purge">;
    ok: z.ZodLiteral<false>;
    error: z.ZodObject<{
        code: z.ZodString;
        reason: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>], "ok">;
export type PurgeToolRow = z.infer<typeof PURGE_TOOL_ROW_SCHEMA>;
export declare const PURGE_TOOL_ROWS_SCHEMA: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
    id: z.ZodString;
    action: z.ZodLiteral<"purge">;
    ok: z.ZodLiteral<true>;
    value: z.ZodObject<{
        removed: z.ZodNumber;
        freedBytes: z.ZodNumber;
        attachments: z.ZodOptional<z.ZodObject<{
            removed: z.ZodNumber;
            failed: z.ZodNumber;
            freedBytes: z.ZodNumber;
            skipped: z.ZodBoolean;
        }, z.core.$strip>>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    id: z.ZodString;
    action: z.ZodLiteral<"purge">;
    ok: z.ZodLiteral<false>;
    error: z.ZodObject<{
        code: z.ZodString;
        reason: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>], "ok">>;
export type PurgeToolRows = z.infer<typeof PURGE_TOOL_ROWS_SCHEMA>;
export {};
