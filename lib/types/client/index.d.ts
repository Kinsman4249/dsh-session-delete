export declare const name = "@Kinsman4249/dsh-session-delete/client";
/** 只列**宿主公开面保证存在**的成员（`slots` 是冻结平台模块表里的静态键）。取数通道、`locale`、
 *  `contextMenus` 都不在这里：它们走 `ctx.get` 可选读，写进 `inject` 等于这一代缺它就不激活
 *  ⇒ 宿主进程死。contextMenus 迟到时用 ctx.inject 等待。 */
export declare const inject: string[];
/** 入口：**同步返回、绝不抛**。注册挂在探测的续拍上：前端启动自检只看 entry 声明的 `inject` 服务齐不齐，
 *  且槽位注册是注册表的一次 mutation、渲染层按微任务批量订阅，晚一拍注册照常上屏。 */
export declare function apply(ctx: unknown): void;
