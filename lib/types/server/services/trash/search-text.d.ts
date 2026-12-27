/**
 * 检索的**纯函数层**：查询归一、区间查找、开窗/摘要、游标编解码。零 I/O、不碰 deps——编排在 `src/server/services/verbs/search.ts`。
 *
 * 三条口径都不是口味：
 * ① **字面子串，不解析正则**：用户输入 `.*` 就该找那两个字面字符，不能变成模式（也不用正则去实现，省得转义漏一处就成漏洞）。
 * ② **不重叠**：`aaaa` 里找 `aa` 是两处，不是三处——重叠区段会让高亮切出互相吞并的片段，且「N 处」失去基数。
 * ③ **开窗按码点、高亮区间按 UTF-16 码元**：切窗不能切坏代理对（emoji），而 `ranges` 的坐标要在**切好的那一串**上重算，
 *    两套坐标混用就是高亮错位——所以这里从不搬运下标，只重算。
 */
/** 检索范围唯一名单住无 zod 依赖的叶子（worker 入口也吃这一格，不把整层契约拖进线程）。 */
import { type SearchScopeWire } from '../../../shared/search-scope.js';
/** 一处命中：`[start, end)`，UTF-16 码元下标（JS 字符串下标，客户端可直接 `slice`）。 */
export type SearchRange = readonly [start: number, end: number];
/** 一段被切过的文本：内容、在**这段内容上**重算的高亮区间、以及「有没有被切」。 */
export interface SlicedText {
    readonly text: string;
    readonly ranges: readonly SearchRange[];
    readonly truncated: boolean;
}
/** 归一查询串：`trim` 后小写。空串（含全空白）回 `undefined`——那不是一次检索。 */
export declare function normalizeQuery(raw: string): string | undefined;
/**
 * 会话 id 的命中判定：返回要在 id 上高亮的针（不一定等于查询串），无命中回 `undefined`。
 *
 * 宿主会话 id 有两种写法（普通会话的 `session-<uuid>`、子代理的裸 `<uuid>`）：直接在整串上做子串匹配
 * 会让 `session`、`s` 命中每一条会话，检索结果被 id 命中淹没。所以两边都按 `bareSessionId` 归一后再比，
 * 并要求有效针不少于 {@link SESSION_ID_QUERY_MIN} 个字符；完整 id 相等（归一等后）不受下限约束。
 */
export declare function sessionIdNeedleOf(sessionId: string, query: string): string | undefined;
/** 找第一处命中（O(1) 提前结束，不扫描全串）；无命中回 `undefined`。 */
export declare function findFirstRange(text: string, query: string): SearchRange | undefined;
/** 在 `text` 里找 `query` 的全部出现（大小写不敏感、字面、不重叠），按出现序。 */
export declare function findRanges(text: string, query: string): SearchRange[];
/** 以命为中心开窗，两端**不补省略号**（命中消息用：省略号会被误读成正文本身有截断标记）。 */
export declare function windowOf(text: string, query: string, before: number, after: number): SlicedText;
/** 摘要：给定已定位的首处命中 {@link SearchRange}（避免在整条长消息上重跑第二遍 `findFirstRange`）。 */
export declare function snippetOfFirst(text: string, query: string, first: SearchRange | undefined, before: number, after: number): SlicedText;
/** 摘要：与 {@link windowOf} 同一刀，但两端被切时补 `…`；区间先在正文核心上算出再按前缀长度平移，不误高亮合成省略号。 */
export declare function snippetOf(text: string, query: string, before: number, after: number): SlicedText;
/** 检索游标：记「扫到哪条会话的第几条消息」，不记语料下标（语料增删不会让整页错位）。 */
export interface SearchCursor {
    readonly v: 1;
    readonly scope: SearchScopeWire;
    readonly queryHash: string;
    /** 实际命中的行 id（回收站条目 id / 归档 sessionId）——不是组根 id。 */
    readonly rowId: string;
    /** 该行内已经扫到的消息下标；下一页从它的下一条继续。-1 = 从这条会话的第一条消息开始。 */
    readonly messageIndex: number;
    /** 出这一页时语料有几条会话：续页拿它验语料身份（规模变了就判 `incomplete`，不重建标题语料）。 */
    readonly total: number;
}
/** 查询串的稳定短哈希（FNV-1a 32 位）：游标只认同一次查询，防跨查询串页。 */
export declare function hashQuery(query: string): string;
/** 游标 → 不透明串（base64url 的 JSON）。 */
export declare function encodeCursor(cursor: SearchCursor): string;
/** 不透明串 → 游标；畸形、版本不符、字段不合法一律 `undefined`，绝不抛（请求面据此回 400）。 */
export declare function decodeCursor(raw: string): SearchCursor | undefined;
export declare function contentText(content: unknown): string;
/**
 * `command/run` 里用户敲的提问命令行：`args` 是宿主 `parseCommand` 的 verbatim rawInput（已含分隔空白），
 * 与宿主命令输入视图同一拼法。只收 `source.kind === 'user'` 且属于提问类命令，其余返回空串。
 */
export declare function userPromptCommandText(data: unknown): string;
