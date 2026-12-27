/** 详情壳与对话块共用的版面常量。工作步骤的对齐、响应式布局与交互样式见 layout-*.css。 */
import type { CSSProperties } from 'react';
export declare const JUMP_MISSING: CSSProperties;
export declare const SHELL: CSSProperties;
/** 左列为标题或返回入口，右列固定放视图工具。文字可以换行，不能把开关推到下一行。 */
export declare const HEAD: CSSProperties;
export declare const HEAD_TITLE_ROW: CSSProperties;
export declare const TITLE_LINE: CSSProperties;
/** 标题下的元信息可以使用两列的宽度。 */
export declare const HEAD_META: CSSProperties;
/** 元信息行里的项目 / 模型值：长路径与长模型串在行内收口，全文走 title。 */
export declare const HEAD_META_FACT: CSSProperties;
/** 保持超过 300ms 才出「正在读…」：本地读数通常在这之前落地；与宿主慢扫描提示同档。 */
export declare const HOLD_NOTICE_DELAY_MS = 300;
export declare const HOLD_NOTICE: CSSProperties;
/** 会话信息弹层属性表的一行（标签 + 值）：值可换成多行完整显示，不靠悬停看全。 */
export declare const META_LABEL: CSSProperties;
/** 值单元格：正文吃满剩余宽度，右侧留给复制钮；`alignItems: flex-start` 让钮跟着首行走。 */
export declare const META_ROW: CSSProperties;
export declare const META_VALUE: CSSProperties;
export declare const META_CODE: CSSProperties;
/** 会话信息弹层的计量网格格（标签 + 值）。 */
export declare const METRIC_LABEL: CSSProperties;
export declare const METRIC_VALUE: CSSProperties;
/** 正文线程：块之间的留白由各块的边距与轮次分隔线给。 */
export declare const THREAD: CSSProperties;
/** 提问行：编号徽标 + 提问标题 + 悬停复制的原文读写。 */
export declare const USER_ROW: CSSProperties;
export declare const ASK_BODY: CSSProperties;
export declare const ASK_NUM: CSSProperties;
export declare const ASK_TEXT: CSSProperties;
/** 助手信息行：星标 + 助手 + 时间 + 悬停在右侧的复制。 */
export declare const ASSISTANT_ROW: CSSProperties;
export declare const ASSISTANT_BY: CSSProperties;
export declare const BY_STAR: CSSProperties;
export declare const BY_ROLE: CSSProperties;
/** 宿主的次级行字阶（`.referenceSummary` / `.retryRow` 那一族）：角色与时间就归它，不再自造 11px。 */
export declare const META_LINE: CSSProperties;
/** 读失败与写失败共用的那块（`role="status"`；播报口径与其未验证的边界以代码与测试为准）。 */
export declare const STATUS_BLOCK: CSSProperties;
export declare const PLAIN_BODY: CSSProperties;
/** 工具参数/结果：等宽、保留换行、限高自滚——一段工具输出可能比整页还长。 */
export declare const CODE_BLOCK: CSSProperties;
export declare const SECTION_LABEL: CSSProperties;
export declare const TOOLBAR: CSSProperties;
export declare const TRUNCATED: CSSProperties;
