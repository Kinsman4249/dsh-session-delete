/** Config 的普通值和 Loader 活引用共用字段定义。未知键只在激活时剥离并告警。 */
import Schema from '@deepseek-ai/schemastery';
import { type SessionDeleteConfigWire } from '../shared/wire.js';
/** 可调项，字段名是线上契约（`SessionDeleteConfigWire` 的别名）；接受范围住 `CONFIG_LIMITS`。
 *  表单与归一必须同一格，不然会「表单说能存、激活时报越界」。 */
export type SessionDeleteConfig = Readonly<SessionDeleteConfigWire>;
export declare const DEFAULT_CONFIG: SessionDeleteConfig;
export declare const Config: Schema<Schemastery.ObjectS<NoInfer<{
    agent: Schema<Schemastery.ObjectS<NoInfer<{
        enabled: Schema<boolean, boolean, "defined">;
        list: Schema<"deny" | "ask" | "allow", "deny" | "ask" | "allow", "defined">;
        preview: Schema<"deny" | "ask" | "allow", "deny" | "ask" | "allow", "defined">;
        trash: Schema<"deny" | "ask" | "allow", "deny" | "ask" | "allow", "defined">;
        restore: Schema<"deny" | "ask" | "allow", "deny" | "ask" | "allow", "defined">;
        purge: Schema<"deny" | "ask" | "manual" | "confirm", "deny" | "ask" | "manual" | "confirm", "defined">;
    }>>, Schemastery.ObjectT<NoInfer<{
        enabled: Schema<boolean, boolean, "defined">;
        list: Schema<"deny" | "ask" | "allow", "deny" | "ask" | "allow", "defined">;
        preview: Schema<"deny" | "ask" | "allow", "deny" | "ask" | "allow", "defined">;
        trash: Schema<"deny" | "ask" | "allow", "deny" | "ask" | "allow", "defined">;
        restore: Schema<"deny" | "ask" | "allow", "deny" | "ask" | "allow", "defined">;
        purge: Schema<"deny" | "ask" | "manual" | "confirm", "deny" | "ask" | "manual" | "confirm", "defined">;
    }>>, "defined">;
    orphanPreviewLimit: Schema<number, number, "defined">;
    maxAttachmentBytes: Schema<number, number, "defined">;
    maxJsonRefBytes: Schema<number, number, "defined">;
}>>, Schemastery.ObjectT<NoInfer<{
    agent: Schema<Schemastery.ObjectS<NoInfer<{
        enabled: Schema<boolean, boolean, "defined">;
        list: Schema<"deny" | "ask" | "allow", "deny" | "ask" | "allow", "defined">;
        preview: Schema<"deny" | "ask" | "allow", "deny" | "ask" | "allow", "defined">;
        trash: Schema<"deny" | "ask" | "allow", "deny" | "ask" | "allow", "defined">;
        restore: Schema<"deny" | "ask" | "allow", "deny" | "ask" | "allow", "defined">;
        purge: Schema<"deny" | "ask" | "manual" | "confirm", "deny" | "ask" | "manual" | "confirm", "defined">;
    }>>, Schemastery.ObjectT<NoInfer<{
        enabled: Schema<boolean, boolean, "defined">;
        list: Schema<"deny" | "ask" | "allow", "deny" | "ask" | "allow", "defined">;
        preview: Schema<"deny" | "ask" | "allow", "deny" | "ask" | "allow", "defined">;
        trash: Schema<"deny" | "ask" | "allow", "deny" | "ask" | "allow", "defined">;
        restore: Schema<"deny" | "ask" | "allow", "deny" | "ask" | "allow", "defined">;
        purge: Schema<"deny" | "ask" | "manual" | "confirm", "deny" | "ask" | "manual" | "confirm", "defined">;
    }>>, "defined">;
    orphanPreviewLimit: Schema<number, number, "defined">;
    maxAttachmentBytes: Schema<number, number, "defined">;
    maxJsonRefBytes: Schema<number, number, "defined">;
}>>, "plain">;
/** 未知键的处理方式：`'reject'` 是默认（写入口与直接调用），`'strip'` 只给激活入口用（ADR-0111）。
 *  宿主 schema 的 `~standard` 桥对未知键原样穿过，所以剥离只能发生在送进 schema 之前。 */
export interface NormalizeConfigOptions {
    readonly unknownKeys?: 'reject' | 'strip';
    /** `'strip'` 真的丢掉未知键时回调一次；值校验通过后才触发，坏值不叠「忽略了某键」的噪声。 */
    readonly onUnknownKeys?: (keys: readonly string[]) => void;
}
/** 把 patch 里的 `config` 归一成完整配置：缺省取默认值（native schema 把字段的显式 `null` 也
 *  视同缺省），非整数 / 越界都抛。未知键默认也抛；激活入口显式选 `'strip'`，先滤掉未知键再交给
 *  schema，归一值不夹带任何未声明键。范围与默认值不再手写第二份。 */
export declare function normalizeConfig(value: unknown, options?: NormalizeConfigOptions): SessionDeleteConfig;
