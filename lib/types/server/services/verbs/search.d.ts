/**
 * 检索的**编排层**：把语料扫成「元数据命中（标题 / 会话 id，首页即给全）+ 正文命中（按游标分页）」。
 *
 * 四条口径：
 * ① **不建索引、不缓存**：回收站每次请求都现解压走帧，归档读宿主 `readSession` 事件流。索引是第二份事实源，会因会话继续写入 / 压缩 / 修复而失效，
 *    而回收站的语义是"永不自动过期、随时可恢复"——维护一份会腐烂的副本比多解几次便宜得多（ADR-0074）。
 * ② **扫描序 = 可见组序**：组根按清册原序、根接住的孩子紧跟其根；服务端不复刻界面的项目分组排序（那是视图语义），
 *    标题命中只认组根标题、会话 id 命中按行（含孩子，`groupId` 归组根）、正文区按这条扫描序，分页也稳定。
 *    游标记「下一条待扫的会话 + 该会话内已扫到的消息」，不记语料下标。
 * ③ **读不出的会话不是"没有"**：解不开、超上限的进 `skipped` 单列，单位是**会话**（与 `scanned/total` 同单位），
 *    界面必须说出来（否则用户以为自己搜全了）。
 * ④ **预算是会话的属性、分页是传输的属性**：字符预算归抽取器（停机只停"收命中"、不停"计字符"），
 *    编排层只负责一页扫多少会话。这样任何页都不会出现「先给了命中、后来又说没搜完」的半截结论。
 *
 * 两档的语料与读面不同，**由段名分开**（`/search` = 回收站、`/archive-search` = 归档）：回收站读清册目录里的
 * 日志文件（`readWholeSessionLog`），归档读宿主 `readSession` 的整本事件流；归档档是**平铺**的（一行一条会话、
 * 不折孩子，`groupId` 就是 `sessionId`），且只认归档集成员（ADR-0061 的寻址边界）。分页 / 预算 / 游标的状态机
 * 只写一遍（{@link runPagedSearch}），档差异由 {@link SearchSource} 的七格适配器注入。
 */
import { type TrashEntry } from '../trash/entry.js';
import { SEARCH_MAX_LOG_BYTES, SEARCH_MAX_TEXT_CHARS } from '../search/scan.js';
import { type SearchCursor } from '../trash/search-text.js';
import type { CoreDeps } from '../../deps.js';
import type { SearchPageWire, SearchPreviewWire } from '../../../shared/wire.js';
/** `/search` 与 `/archive-search` 的请求。 */
export interface SearchRequest {
    /** 已归一（trim + 小写）的查询串；匹配与哈希都认它。 */
    readonly query: string;
    readonly cursor: SearchCursor | undefined;
}
/** `/search-preview` 与 `/archive-search-preview` 的请求。 */
export interface SearchPreviewRequest {
    readonly query: string;
    readonly rowId: string;
    readonly messageIndex: number;
}
/** 一页最多回多少条正文命中。 */
export declare const SEARCH_PAGE_HITS = 20;
/** 一页最多扫多少条会话（防单个请求被一个大回收站拖死）。 */
export declare const SEARCH_PAGE_SESSIONS = 40;
/** 一页的软时限：到点先回这一页，剩下的走游标续扫。 */
export declare const SEARCH_PAGE_MS = 1500;
/** 归档档一页最多扫多少条会话：`readSession` 是整本事件流（没有字节读数、也没有流式），单页条数压小。 */
export declare const SEARCH_ARCHIVE_PAGE_SESSIONS = 8;
/** 两道预算闸的数值住 `src/server/services/search/scan.ts`（worker 与主线程回退共用同一对值）；这里只是对外再导出。 */
export { SEARCH_MAX_LOG_BYTES, SEARCH_MAX_TEXT_CHARS };
/** 回收站档的一页检索（段名 `/search`）：标题 / 会话 id 命中首页给全，正文命中按实体游标续扫。 */
export declare function runSearch(deps: CoreDeps, request: SearchRequest, rows: readonly TrashEntry[], signal?: AbortSignal): Promise<SearchPageWire>;
/** 归档档的一页检索（段名 `/archive-search`）：与回收站同一条分页协议，语料换成归档集成员（ghost 占一格）。 */
export declare function runArchiveSearch(deps: CoreDeps, request: SearchRequest, signal?: AbortSignal): Promise<SearchPageWire>;
/** 回收站档的命中预览（段名 `/search-preview`）：寻址只认清册行（外部输入进不了文件系统）。 */
export declare function runSearchPreview(deps: CoreDeps, request: SearchPreviewRequest, rows: readonly TrashEntry[], signal?: AbortSignal): Promise<SearchPreviewWire>;
/** 归档档的命中预览（段名 `/archive-search-preview`）：只认归档集成员（与 `/archive-detail` 同一条寻址边界，ADR-0061）。 */
export declare function runArchivePreview(deps: CoreDeps, request: SearchPreviewRequest, signal?: AbortSignal): Promise<SearchPreviewWire>;
