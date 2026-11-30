// @chatluna/ui-server 的类型声明引用 @chatluna/ui-client/client，其入口导入 locales/*.yml；client/index.ts 也直接导入文案
declare module '*.yml' {
  const data: Record<string, string>
  export default data
}
