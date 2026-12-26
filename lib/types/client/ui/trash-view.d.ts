/**
 * 回收站界面共用的**视图词汇**：卡片配方、清单行、危险红、项目名与分组的念法（面板与两个确认框共用）。
 * **配色与圆角一律走 token，字号是字面量 px**：卡片用宿主设置面的底层 token，清单行不铺底不描边。
 */
import type { CSSProperties } from 'react';
import type { Translate } from '../lib/copy.js';
/** 卡片配方：宿主设置面的 fill/stroke 底层 token + 官方 `lg` 圆角。 */
export declare const CARD: CSSProperties;
/** 清单条目行：透明描边预留给选中卡片，行内动作绝对定位在右缘浮出。右留白归 `.sd-session-row`
 *  （桌面 36px、触屏横排动作加宽到 68px）；搜索结果覆盖自己的右留白。 */
export declare const ROW: CSSProperties;
/** 整页唯一那块实心红：`variant="primary"` + 在元素上覆盖 primary 那对填充 token（宿主
 *  `@deepseek-ai/dsh-client-ui-plugin-manager` 的 `.dangerButton` 同写法，所以 hover 仍走 `.primary:hover`）。
 *  覆盖的是**本插件别名层**（`--sd-*`）：别名在 `body` 上已把 `var(--dsw-…)` 算完，元素上再覆盖
 *  底层私有 token 传不进继承值。 */
export declare const BULK_DANGER: CSSProperties;
/** 项目名怎么念：宿主 `projectKey` 把分隔符折成一个 `-`（有损），非分隔符部分可逆（`~XXXX` 码元）。
 *  摘掉 `--…--` 裹边并还原转义；还原走 `src/shared/project-key.ts` 的 `unescapeProjectKey`，无 cwd
 *  也认同一个共享字面量 `NO_CWD_PROJECT_DIR`，不在浏览器半另写一份。 */
export declare function projectLabel(projectDir: string, t: Translate): string;
/** 清单上的一个项目组（组头 + 组内的行，组内按时间键倒序）。两档共用：行类型是参数。 */
export interface ProjectGroup<R> {
    projectDir: string;
    label: string;
    /** 组头悬停的全文：未分组组用组名，其余用有损的原始 `projectDir`。 */
    title: string;
    /** 「未分组」组：只有回收站档有（工作区已不在账本里的条目）；归档档不传 `ungroupedOf` ⇒ 恒 false。 */
    ungrouped: boolean;
    /** 平铺组（按时间排序）：唯一的组，不画组头，折叠与组勾选都不适用。 */
    flat?: boolean;
    rows: readonly R[];
}
/** 「未分组」组的键：工作区已删（`workspaceMissing`）的条目归这里；哨兵不与真实 `projectDir` 同形
 *  （空 cwd 念「未记录项目」，两者不能撞键）。 */
export declare const UNGROUPED_PROJECT_DIR = "__dsh-session-delete__ungrouped";
/** 平铺组的键：按时间排序时只有一个组，但不能复用「未分组」的键——否则文件夹方式下折起那一组的
 *  状态会跨方式生效，切到平铺就把整列收没了。 */
export declare const FLAT_GROUP_KEY = "__dsh-session-delete__flat";
/** 清单排序方式：按文件夹分组（默认），或按时间平铺（倒序 / 正序）。两档各记一份，随档位常驻。 */
export type ListSortMode = 'folder' | 'time-desc' | 'time-asc';
/** 排序开关的循环序：文件夹 → 时间倒序 → 时间正序 → 文件夹。 */
export declare function nextListSortMode(mode: ListSortMode): ListSortMode;
/** 「全部折叠」的置灰判据：只有按文件夹才有组头与折叠；两个按时间的平铺方式没有组可折叠。 */
export declare function groupsCollapsible(mode: ListSortMode): boolean;
/** 分组键：回收站传移入回收站时间 + workspaceMissing⇒未分组；归档传 `updatedAt`、不传 `ungroupedOf`。 */
export interface GroupKeys<R> {
    /** 时间键（trash: `deletedAt`；archive: `updatedAt`）：文件夹方式组内按它倒序，时间方式的方向另外给。 */
    timeOf: (row: R) => number;
    projectDirOf: (row: R) => string;
    /** 组**间**第一判据：宿主工作区显示顺序里的位置（0 起）；缺席 = 项目当前不在账本里。 */
    rankOf?: (row: R) => number | undefined;
    /** 只有回收站档传：命中 ⇒ 归「未分组」组（永远沉底）。 */
    ungroupedOf?: (row: R) => boolean;
}
/** 按项目分组：组内按时间键倒序；组间按宿主工作区顺序（无位组排在其后、按 `projectDir` 码点兜底），
 *  「未分组」组（若有）永远沉底。按最新条目排组会在恢复该条后让整组换位，按项目名排又与宿主侧栏不一致。 */
export declare function groupByProject<R>(rows: readonly R[], t: Translate, keys: GroupKeys<R>): ProjectGroup<R>[];
/** 按时间平铺：全部条目一条时间序（`direction` 倒序 / 正序），不分组、不画组头。
 *  空清单仍交空数组（不伪造一个空组）。 */
export declare function groupByTime<R>(rows: readonly R[], keys: Pick<GroupKeys<R>, 'timeOf'>, direction?: 'desc' | 'asc'): ProjectGroup<R>[];
/** 清单的组投影：`folder` 走工作区分组，两个 `time-*` 走全量时间平铺。两档 adapter 只交各自的分组键。 */
export declare function groupRows<R>(rows: readonly R[], t: Translate, keys: GroupKeys<R>, mode?: ListSortMode): ProjectGroup<R>[];
/** 按「命中的根行 id」过滤分组：多的组直接消失，组内保留命中的行。多选态里检索结果收成清单时共用这一份。 */
export declare function filterGroups<R>(groups: readonly ProjectGroup<R>[], idOf: (row: R) => string, ids: ReadonlySet<string>): ProjectGroup<R>[];
/** 归档行显示名：都空回落「未命名 · <短 id>」；清单行、详情标题与撤销提示共用这一条。 */
export declare function displayNameOf(row: {
    label?: string | undefined;
    title: string;
    sessionId: string;
}, t: Translate): string;
/** 详情标题排的显示名次序（两档共用）：行 label → 详情 label → 行标题 → 日志标题 → 调用方兜底；
 *  详情 label 补的是没有父行可兜的独立子会话。次序只住这里。 */
export declare function detailNameOf(row: {
    readonly label?: string | undefined;
    readonly title: string;
}, detail: {
    readonly label?: string | undefined;
    readonly logTitle: string;
} | undefined, fallback: string): string;
/** 确认框里那份可滚的逐条清单（两张确认框共用一份）：长清单在框内滚，标题与动作行留在框里。 */
export declare const CARD_LIST: CSSProperties;
