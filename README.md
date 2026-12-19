# 官方遭遇战地图 MOD

`index.ts` 导出 `official` 和 `mapSource`，标识 `ww:official-maps`，依赖原版内容。`maps/index.json` 列出 154 张标准官方遭遇战地图，保留原始哈希、玩法、人数、气候和来源版本。`sourcePack` 表示当前供应库，`mapMod` 表示原始版本。经典图属于原版及扩展库。无自制图、生成变体或战役数据。

启用本包后由 `@ra2remake/game/node.js` 枚举和验证压缩正文。停用只隐藏本库地图。私有 `assets/official-maps/logic` 提供地图正文，`assets/official-maps/maps` 提供同名场景。用父级 `npm run test:maps` 检查。

## 构建与迁移

包名 `@ra2remake/official-maps`。声明的运行和类型依赖包括 `@ra2remake/engine`、`@ra2remake/ra2`。使用 Node.js 22 以上版本和 npm。多库工作区先在根目录执行 `npm ci` 和 `npm run build`。单独迁移时保留源码层级，将内部依赖按包名放入目标 npm workspace，先构建依赖，再在本库运行 `npm run build`。`dist` 提供 ESM，导入路径使用 `.js`。

本库有独立的 Git 历史，允许通过 npm 发布代码和规则，官方地图正文与媒体不进入发布包。迁移时核对依赖版本和本地资源，发布前检查授权及 `npm pack --dry-run` 清单。
