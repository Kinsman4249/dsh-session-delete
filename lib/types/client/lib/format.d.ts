/**
 * 纯格式化函数。`fileSizeText` / `relativeTime` **逐条抄自** `@deepseek-ai/dsh-client-ui-primitives@0.2.0-rc.2` 的
 * `lib/index.js`；出处与改写规则见 `ui.css` 头注）。
 *
 * 它们是**纯函数、零 React、零 token**，所以「抄进来」在这里没有任何版本耦合的代价——真正随宿主换代
 * 会变的是组件与样式，不是这两段算术。抄而不是自己写，为的是**输出逐字相同**：本仓的用例与真机读数
 * 都钉在 `312B` / `4.2KB` / `1.5MB` 与「刚刚 / N分钟 / N小时 / N天 / N个月 / N年」这几个分桶上，
 * 自己重写一遍就等于换了一套措辞。
 *
 * `activeLocale` / `formatNumber` / `formatDateTime` **不是抄来的**：宿主把活跃语言同步进 `<html lang>`，
 * 数字与日期按它排版即可，不必订阅 locale 服务（标点、分组、月份名都归 `Intl`）。
 */
/** 时间分桶的单位词（官方 `relativeTime` 的返回联合，逐字相同）。 */
export type RelativeTimeUnit = 'now' | 'minutes' | 'hours' | 'days' | 'months' | 'years';
/**
 * 当前界面语言：宿主把活跃语言同步进 `<html lang>`（zh 是 `zh-CN`），所以这里不用订阅 locale 服务，
 * 语言切换后取到的就是新值。非浏览器环境（测试 / 非 DOM 启动）回 `en`——它是宿主字典的兜底语言。
 */
export declare function activeLocale(): string;
/** 数字按活跃语言分组（`1,234` / `1 234` / `1.234`）：插值参数里的数字都从这里过。 */
export declare function formatNumber(value: number): string;
/** 完整日期时间与消息短时间各缓存一份，缺少 Intl 时保留完整时刻。 */
export declare function formatDateTime(at: number, style?: 'full' | 'clock'): string;
/** 紧凑的字节数文本（`312B`、`4.2KB`、`1.5MB`、`2.4GB`）：整单位，选中单位小于十时带一位小数。 */
export declare function fileSizeText(bytes: number): string;
/** 时间分桶（`now` / 分钟 / 小时 / 天 / 月 / 年）；措辞由调用面自己组（见 `trash-panel.tsx`）。 */
export declare function relativeTime(at: number, now: number): {
    unit: RelativeTimeUnit;
    n: number;
};
