/**
 * 多帧 zstd 流的帧边界。会话日志是 append 出来的帧序列，而 Node 的 `zstdDecompressSync` 与流式 API 都只给第一帧（实测），
 * 所以必须自己切帧：`magic(4) + 描述符(1) + [Window] + [DID] + [FCS] + 块 + [4B 校验]`。
 *
 * **位段必须照 RFC 8878 表 3 取**：取错位段会算错头长；在产的 descriptor 是 `0x04`（非单段 + 无 FCS + 校验位），
 * 换宿主或写帧版本就可能变。帧尾校验和按 descriptor 的 `Content_Checksum_flag` 确定性跳过 4 字节 XXH32；
 * 无校验位时多出的尾巴由「下一帧 magic / EOF」自证与块界护栏拦下。
 * 块头可能被文件截断，护栏不可省：不抛的话块循环每圈只 +3 字节却永不 break，整个进程会卡死。
 */
export interface FrameRange {
    start: number;
    end: number;
}
/**
 * 惰性生成 `raw` 的帧区间（供只需头几帧或早停的调用方按需消费，不预先扫完后续数千帧）。
 * @throws 起始处不是 magic、或某帧算到的末位既不是下一帧帧头也不是 EOF——**一律抛**，绝不"尽力往下解"（半截压缩体解出的东西不可信）。
 * `tolerateTruncatedTail` 只给**前缀读**：尾巴切在帧中间不算损坏，停止并结束；默认仍严格，读整本时截断必须抛。
 */
export declare function iterFrameRanges(raw: Buffer, options?: {
    readonly tolerateTruncatedTail?: boolean;
}): Generator<FrameRange>;
/** 一次性收集 `raw` 的全部帧区间（兼容数组消费方；内部直接复用惰性生成器 {@link iterFrameRanges}）。 */
export declare function frameRanges(raw: Buffer, options?: {
    readonly tolerateTruncatedTail?: boolean;
}): FrameRange[];
