export declare function descriptorLabelOf(data: Record<string, unknown>): string;
export interface LogDisplayName {
    /** 最后一条 descriptor 的 label；空串 = 没有。 */
    readonly label: string;
    /** 最后一条 `session/title`；空串 = 没有。 */
    readonly title: string;
}
/**
 * 走一遍日志，折出**这条会话自己**的 descriptor label 与最后一条日志标题。折叠语义与宿主 `subagent` 投影一致：
 * 每遇一条 descriptor 就覆盖（空 label 也覆盖，祖先的会被子会话自己的盖掉）；日志标题取**最后一条**（会话改名 / 兜底之后的当前值）。
 */
export declare function displayNameOfLog(raw: Buffer): LogDisplayName;
/** 一次摘要要显示多少条孩子：`min(孩子总数, 条数闸)`；闸缺省取 {@link SUBAGENT_SUMMARY_LIMIT}。负数闸按 0 处理；调用方必须用这个数去切片。 */
