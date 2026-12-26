/** 属性选择器里安全嵌入一个值：优先原生 `CSS.escape`，缺席环境（jsdom）按引号 / 反斜杠兜底。 */
export declare function cssEscape(value: string): string;
