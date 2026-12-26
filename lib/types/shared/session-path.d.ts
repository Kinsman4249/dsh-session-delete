/** 宿主会话目录的**段编码**：`sessionId` → `sessions/<projectDir>/<段>` 里那一段。
 *  这是宿主 `encodeSegment` 的逐字镜像（出处 asar `dsh-session-persistence-jsonl/src/format.ts`），
 *  跨插件不能 import，宿主换代先复核算法；原始 id 拼路径只在常见 id 上同形，含 `~`、空格或非 ASCII
 *  就会指向一个不存在的目录。
 *  口径与宿主逐字一致：空串抛、整段 `.`/`..` 特判、安全字符原样、其余（含字面 `~`）编成 `~XXXX`；
 *  按 UTF-16 码元处理。**唯一调用点归 `src/server/services/trash/entry.ts`**；反解只给对账重建与回收站目录名保护（投影缓存 / 孤儿会话）。 */
export declare function encodeSessionSegment(raw: string): string;
/** {@link encodeSessionSegment} 的逆：每个 `~` + 4 位大写十六进制都一定是转义。
 *  手改目录留下的 `a~007Eb` 这类文本会误判，刻意接受。 */
export declare function decodeSessionSegment(encoded: string): string;
