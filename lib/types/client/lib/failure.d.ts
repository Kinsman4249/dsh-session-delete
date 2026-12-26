/**
 * 失败文案的**唯一本地化入口**：Node 半与通道诊断只交「码 + 参数」（`shared/failure-text.ts`），
 * 句子住本插件字典的 `failure.*` 键。所有会把 `RemoteFailure` 变成上屏字符串的地方都走这里，
 * 于是「英文界面里夹一句中文错误」在结构上就发不出来。
 *
 * **翻译器在激活时装一次**（`index.tsx`）：失败文案是诊断性的短命文字，没有组件上下文可挂；
 * 语言在会话中切换时，已经落成的错误句不重译（与宿主"注册期文案只读一次"的已知限制同源）。
 * 未安装时回退内置 zh（与 `copy.ts` 的缺省一致，测试也因此不必额外接线）。
 */
import { type FailureText } from '../../shared/failure-text.js';
import type { RemoteFailure } from '../../shared/wire.js';
import { type Translate } from './copy.js';
/** 激活时调用一次：此后所有失败文案按这个 `t` 出话。交回清理函数，卸载时只还原自己装的那一任。 */
export declare function installFailureTranslator(t: Translate): () => void;
/**
 * 一条失败的**上屏原文**：带 `details.text` 就按码出话，否则回退协议原文（老服务端 / 未知码 / 脏值）。
 * 回退是设计内的：老一代收不到码，宁可显示原文，也不能显示键名或空句。
 */
export declare function localizedFailure(failure: RemoteFailure): string;
export declare function renderFailureText(spec: FailureText, t: Translate): string;
/** 同一条失败，但把 `message` 换成上屏原文（其余字段原样带走：`code` / `details` 还归诊断用）。 */
export declare function localizeFailure(failure: RemoteFailure): RemoteFailure;
