/**
 * 场景实例的安装状态、默认读取与 Provider（从 `scene.ts` 拆出）：本文件只许 `import type { ClientScene }`，
 * 让 `scene.ts → 本文件 → state/*` 在值依赖上单向；环由 dependency-cruiser 守。
 */
import { type ReactElement, type ReactNode } from 'react';
import type { ClientScene } from '../scene.js';
export declare function getDefaultClientScene(): ClientScene;
/** 已有就沿用（HMR 二次激活不换现场）；省略候选时只在未安装时现造一份；`replace` 只给测试。返回 Provider 要用的那一份。 */
export declare function installScene(candidate: ClientScene | undefined, createClientScene: () => ClientScene, options?: {
    readonly replace?: boolean;
}): ClientScene;
export declare function useClientScene(): ClientScene;
/** 宿主各槽位是互不相邻的 React 树（无共同父级）：每个贡献各包一次，拿到的是同一实例。 */
export declare function ClientSceneProvider({ scene, children, }: {
    readonly scene: ClientScene;
    readonly children?: ReactNode;
}): ReactElement;
