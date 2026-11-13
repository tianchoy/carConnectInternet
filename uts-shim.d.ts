/**
 * UTS 全局类型垫片（仅给编辑器的 TS 语言服务用）
 *
 * 背景：.uts 在 Wu/Zed 里按 TypeScript 处理，但 TS 不认识 uni-app x 的
 * UTS 专属全局类型（UTSJSONObject、uni 等），会误报 ts2304 "Cannot find name"。
 * 本文件只消除编辑器误报、提供基础提示，对 uni-app x 的编译完全无影响。
 * 若后续项目接入官方类型包（如 @dcloudio/uni-app-x 类型），可删除本文件。
 */

/** UTSJSONObject：UTS 里解析/操作 JSON 的内置类 */
declare class UTSJSONObject {
  /** 解析 JSON 字符串，失败返回 null */
  static parse(json: string): UTSJSONObject | null;
  /** 解析 JSON 字符串为指定类型对象，失败返回 null */
  static parseObject<T>(json: string): T | null;
  /** 解析 JSON 字符串为数组，失败返回 null */
  static parseArray<T>(json: string): Array<T> | null;

  /** 取 string 值，可带默认值 */
  getString(key: string, defaultValue?: string): string;
  /** 取 number 值，可带默认值 */
  getNumber(key: string, defaultValue?: number): number;
  /** 取 boolean 值，可带默认值 */
  getBoolean(key: string, defaultValue?: boolean): boolean;
  /** 取数组值 */
  getArray(key: string): Array<any> | null;
  /** 取 JSON 子对象 */
  getJSON(key: string): any | null;
  /** 取任意值 */
  get(key: string): any | null;

  /** 是否包含该字段 */
  has(key: string): boolean;
  /** 所有字段名 */
  keys(): Array<string>;
  /** 删除字段 */
  remove(key: string): boolean;
  /** 转换为指定类型对象 */
  toObject<T>(): T | null;
}

/** uni API 命名空间（声明为 any 消除误报；如需精细提示可后续扩展） */
declare const uni: any;

/** uniCloud 命名空间 */
declare const uniCloud: any;
