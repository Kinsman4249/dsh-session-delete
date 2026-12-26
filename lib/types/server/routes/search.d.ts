import { type SearchBodyFields, type SearchPreviewBodyFields } from '../../shared/routes.js';
import type { SearchPreviewRequest, SearchRequest } from '../services/verbs/search.js';
export type { SearchPreviewRequest, SearchRequest };
/** 检索两段的请求体解析：形状已由通用解析手保证，这里只查语义。 */
export declare function searchBodyOf(fields: SearchBodyFields): SearchRequest;
/** 预览两段的请求体解析：`rowId` 非空与 `messageIndex` 非负整数由字段组保证。 */
export declare function searchPreviewBodyOf(fields: SearchPreviewBodyFields): SearchPreviewRequest;
