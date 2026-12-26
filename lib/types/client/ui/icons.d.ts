/**
 * 与 dsh-novel 共用的图标在各自的 ui/icons.tsx 保存一份，保持相同的路径、笔宽与端点。
 * 16 / 20 格图标除**十枚自绘字形**（恢复箭头、开盖垃圾桶、检索放大镜、多选两态、排序三态、目录列表、导入）外逐条抄自
 * `@deepseek-ai/dsh-client-ui-primitives` 的明文产物（出处与改写规则见 `ui.css` 头注）。
 *
 * 只留本插件用到的：垃圾桶（常规与开盖）、警示、文件夹（开盖填充 / 闭盒描边）、**实心三角**（分组头悬停时的
 * 折叠指示）、关闭叉、圆圈对勾、对勾、下折/右折 chevron、恢复（自绘回退箭头）、
 * 解除归档（`unarchive-outline`）、子会话分支（branch）。
 * **官方字形几何、`viewBox`、`strokeWidth` 逐字不动**——改了就不再与宿主同屏同形。
 * 官方每个字形自带自己的格子：多数 16×16，`unarchive-outline` 是 20×20（官方默认 `size` 也跟着格子走），
 * 所以共用外框 `IconFrame` 的 `viewBox` 可覆盖，默认仍是 16×16。
 *
 * **十枚自绘字形**：
 * - `IconRestoreOutlineRegular`（回收站行的「恢复」）：官方 `unarchive-outline` 说的是
 *   "从归档里放出来"，对"把删掉的会话放回去"不表意、轮廓又与归档动作的"箱子"太近，`refresh-outline`
 *   （顺时针圆箭头）读起来是"刷新"。归档档的「解除归档」则正用官方 `unarchive-outline`——宿主工作区行的
 *   同名动作就是那一枚（同为 `size={14}`）。自绘的 ↩ 沿用宿主 16×16 / 1px 描边的一族几何，不伪装成官方图标。
 * - `IconTrashOpen`（拖放投放悬停/提交时的开盖垃圾桶）：宿主原语库没有开盖字形，按同一 16×16 / 1px 描边自绘。
 * - `IconSearchOutlineRegular`（检索框与结果视图）：官方集里没有放大镜字形，按同一 16×16 / 1px 描边自绘。
 * - `IconMultiSelectStack`（「多选」入口）：官方集里没有「多选 / 多份选择」字形，取自用户 2026-12-02 样张、
 *   按同一 16×16 / 1px 描边重画（叠层勾选框：前框 + 勾 + 右下一条叠层线，比单框更达意）。
 * - `IconMultiSelectExit`（「退出多选」）：同一份用户样张的「框 + 叉」，多选态检索框已退场，这枚叉不与
 *   清除 ✕ 同排出现。
 * - `IconSortDescOutlineRegular` / `IconSortAscOutlineRegular` / `IconSortFolderOutlineRegular`（排序三态）：
 *   官方集里没有排序字形，按同一 16×16 / 1px 描边自绘。三枚共用「三横线递减」，右下分别换下箭头 /
 *   上箭头 / 小文件夹；字形跟当前排序方式（文件夹 / 时间倒序 / 时间正序）。
 * - `IconListOutlineRegular`（窄面板里打开提问目录的药丸）：官方集里没有列表字形，按同一 16×16 / 1px
 *   描边自绘「三行圆点 + 横线」。不带走序箭头——与排序三态同形会让读者以为那也是一颗排序钮。
 * - `IconImportOutlineRegular`（回收站工具行「导入清单」）：托盘 + 向下落入箭头，沿用同一 16×16 / 1px 描边。
 *
 * 两条与官方实现的差异（都是减法，不是改写）：
 * - 只暴露 `size`：调用处只传 `size`，不摊开官方整个图标 API。
 * - 不做 stroke 常量：只有一个档位，直接写 1。
 */
import type { ReactElement } from 'react';
/** 宿主图标组件的实际使用面：一个方形边长，色走 `currentColor`。 */
export interface IconProps {
    size?: number | undefined;
}
export declare function IconTrashOutlineRegular({ size }: IconProps): ReactElement;
/**
 * 开盖垃圾桶（自绘，只在拖放悬停与提交态且可删时用——「张嘴等吞」是可删性的图标表达）。
 * 与 `IconTrashOutlineRegular` 同一 16 网格与线宽，只换几何：桶口敞开（无顶沿横线），
 * 盖子掀到左上（盖板 + 盖柄两笔）。宿主原语库无对应字形，故自绘。
 */
export declare function IconTrashOpen({ size }: IconProps): ReactElement;
export declare function IconWarningOutlineRegular({ size }: IconProps): ReactElement;
export declare function IconCloseOutlineRegular({ size }: IconProps): ReactElement;
/** 撤销提示 success 档的前导 glyph（官方 `Toast` 在 `tone="success"` 时自带的那一枚）。 */
export declare function IconCheckCircleOutlineRegular({ size }: IconProps): ReactElement;
/** 行尾兜底勾选开关那枚对勾（状态点/归档行；官方几何逐字）。 */
export declare function IconCheckOutlineRegular({ size }: IconProps): ReactElement;
/** 每条对话消息的复制（官方 `IconCopyOutlineRegular` / `copy-outline`，16×16 格、1px 描边；
 *  一张描边纸压一张实心纸）。 */
export declare function IconCopyOutlineRegular({ size }: IconProps): ReactElement;
/** 提问目录的药丸：**本插件自绘**的列表字形（16×16 / 1px；三行「圆点 + 横线」）。 */
export declare function IconListOutlineRegular({ size }: IconProps): ReactElement;
/** 导入清单：**本插件自绘**的导入字形（16×16 / 1px；托盘 + 向下落入箭头）。 */
export declare function IconImportOutlineRegular({ size }: IconProps): ReactElement;
/** 分组头：展开时（官方 `IconFolderOpenRegular`，16×16；开盖那一片带 0.16 透明度）。 */
export declare function IconFolderOpenRegular({ size }: IconProps): ReactElement;
/** 分组头：收起时（官方 `IconFolderCloseRegular`，16×16）。 */
export declare function IconFolderCloseRegular({ size }: IconProps): ReactElement;
/** 分组头悬停时替换文件夹的折叠指示（官方 `IconTriangleRightFillRegular`）；展开时旋转 90°。 */
export declare function IconTriangleRightFillRegular({ size }: IconProps): ReactElement;
/** 折叠头与标准档「工作步骤」组「展开中」那一枚（官方 `IconChevronDownOutlineRegular`，`viewBox`/`d` 逐字）。 */
export declare function IconChevronDownOutlineRegular({ size }: IconProps): ReactElement;
/** 折叠头与子会话导航行「已折叠 / 前进」那一枚（官方 `IconChevronRightOutlineRegular`）。 */
export declare function IconChevronRightOutlineRegular({ size }: IconProps): ReactElement;
/** 检索：**本插件自绘**的放大镜（16×16 / 1px，与宿主图标同一族几何）——官方原语集里没有放大镜字形。 */
export declare function IconSearchOutlineRegular({ size }: IconProps): ReactElement;
/** 行内「恢复」：**本插件自绘**的回退箭头（↩，16×16 / 1px，与宿主图标同一族几何）。
 *  官方集里的 `unarchive` 与归档动作的"箱子"轮廓太近、`refresh` 读作"刷新"，都不合适。 */
export declare function IconRestoreOutlineRegular({ size }: IconProps): ReactElement;
/** 归档档行内「解除归档」：**官方 `IconUnarchiveOutlineRegular`**（`unarchive-outline`）——20×20 格、
 *  1px 描边（regular 档），官方默认 `size` 也是 20；宿主工作区行的同名动作就是这一枚。 */
export declare function IconUnarchiveOutlineRegular({ size }: IconProps): ReactElement;
/** 子会话行的前导：官方 `IconBranchOutlineRegular`（16×16）。 */
export declare function IconBranchOutlineRegular({ size }: IconProps): ReactElement;
/** 进入多选：**本插件自绘**的叠层勾选框（16×16 / 1px；源自用户 2026-12-02 样张，按本族重画）。 */
export declare function IconMultiSelectStack({ size }: IconProps): ReactElement;
/** 退出多选：**本插件自绘**的框 + 叉（16×16 / 1px；同一份用户样张）。 */
export declare function IconMultiSelectExit({ size }: IconProps): ReactElement;
/** 时间倒序：**本插件自绘**的「三横线 + 下箭头」（16×16 / 1px）。 */
export declare function IconSortDescOutlineRegular({ size }: IconProps): ReactElement;
/** 时间正序：**本插件自绘**的「三横线 + 上箭头」（16×16 / 1px）。 */
export declare function IconSortAscOutlineRegular({ size }: IconProps): ReactElement;
/** 按文件夹：**本插件自绘**的「三横线 + 小文件夹」（16×16 / 1px）。 */
export declare function IconSortFolderOutlineRegular({ size }: IconProps): ReactElement;
/** 顶栏归档页签。 */
export declare function IconArchiveOutlineRegular({ size }: IconProps): ReactElement;
/** 顶栏维护页签 / 可调项。 */
export declare function IconToolsOutlineRegular({ size }: IconProps): ReactElement;
/** 问题反馈入口。 */
export declare function IconFeedbackOutlineRegular({ size }: IconProps): ReactElement;
/** 清单页脚合计前导。 */
export declare function IconDriveOutlineRegular({ size }: IconProps): ReactElement;
/** Agent 权限和助手信息共用小说插件「AI 工具」的星芒。 */
export declare function IconSparkOutlineRegular({ size }: IconProps): ReactElement;
/** 组头 / 清单里的素文件夹。 */
export declare function IconFolderOutlineRegular({ size }: IconProps): ReactElement;
/** 维护导航：按条件移入。 */
export declare function IconFiltersOutlineRegular({ size }: IconProps): ReactElement;
/** 维护导航：孤儿会话。 */
export declare function IconFileOutlineRegular({ size }: IconProps): ReactElement;
/** 维护导航：孤儿附件。 */
export declare function IconLinkOutlineRegular({ size }: IconProps): ReactElement;
/** 维护导航脚注 / 空态的信息图标。 */
export declare function IconInfoOutlineRegular({ size }: IconProps): ReactElement;
