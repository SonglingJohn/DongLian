# donglian（东联）

基于 [uni-app](https://uniapp.dcloud.net.cn/) 的多端应用（Vue 2），集成 **uView UI**、**uni-id 用户中心** 与 **uniCloud（阿里云）**，支持 App、各端小程序与 H5 等发行目标。

## 技术栈

| 项目 | 说明 |
|------|------|
| 框架 | uni-app，Vue 2 (`manifest.json` 中 `vueVersion: "2"`) |
| UI | [uView 2.x](https://www.uviewui.com/)（`easycom` + 全局 `main.js` 注册） |
| 云服务 | `uniCloud-aliyun`：云函数、数据库 schema / 索引 |
| 样式 | SCSS（`sass`、`sass-loader`） |

## 主要功能模块（页面概览）

- **首页 / 附近 / 消息 / 服务**：主 Tab 与业务入口（`pages/home`、`pages/fj`、`pages/xx`、`pages/all`）
- **登录注册与用户资料**：`uni_modules/uni-id-pages`（账号密码、验证码、注册、绑定手机等）
- **活动与组队**：活动列表、发布、详情与地图等（`pagesA`、`pagesC` 等分包）
- **聊天、订单、商城、建议反馈**：对应分包内页面及 uniCloud 数据集合

具体路由以根目录 `pages.json` 为准。

## 环境要求

- [HBuilderX](https://www.dcloud.io/hbuilderx.html)（推荐官方 IDE，便于运行、调试与云打包）
- Node.js（用于安装根目录依赖，如 SCSS 编译相关包）

## 本地开发

1. 使用 HBuilderX 打开本目录（或「文件 → 导入」该项目）。
2. 在终端于项目根目录执行：

   ```bash
   npm install
   ```

3. 在 HBuilderX 中选择运行到浏览器、微信开发者工具或模拟器（菜单 **运行**）。

### uniCloud

- 云函数与数据库定义位于 `uniCloud-aliyun/`。
- 首次使用需在 HBuilderX 中关联云服务空间，并按 [uniCloud 文档](https://uniapp.dcloud.net.cn/uniCloud/) 上传云函数、初始化数据库与权限规则。
- 各云函数目录下如有 `node_modules`，一般由本地 `npm install` 生成，勿提交到版本库（已列入 `.gitignore`）。

## 配置说明

- **应用标识**：`manifest.json` 中的 `appid`、`versionName` 等。
- **微信小程序等**：在 `manifest.json` 的 `mp-weixin`（等）中填写对应平台 `appid` 与合法域名。
- **地图等第三方 SDK**：在 `manifest.json` 的 `h5.sdkConfigs`（或其他端配置）中填写密钥；**请勿将生产密钥提交到公开仓库**，建议使用团队规范的管理方式替换占位或私有机密配置。

## 目录结构（简要）

```text
donglian/
├── pages/              # 主包业务页面
├── pagesA/ ~ pagesC/   # 分包页面
├── uni_modules/        # uni 插件（含 uni-id-pages 等）
├── uniCloud-aliyun/    # 阿里云 uniCloud（云函数、database）
├── static/             # 静态资源（若存在）
├── App.vue
├── main.js
├── manifest.json
├── pages.json
└── package.json
```

## 许可证

`package.json` 中为 `ISC`；若与仓库实际约定不一致，请以仓库维护者说明为准。
