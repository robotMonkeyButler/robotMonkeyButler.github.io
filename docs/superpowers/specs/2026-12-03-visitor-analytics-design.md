# 访客统计（私人后台）设计

日期：2026-12-03 · 规模：小改动

## 目的
想知道主页有多少人访问、访客来自哪些国家/地区。数据只给自己看，主页上不展示任何东西。

## 目标 / 非目标
- 目标：统计访问量（PV / 独立访客）、访客国家和地区、来源链接，在私人后台查看。
- 非目标：主页上公开展示计数或地图；历史数据回溯（从上线当天开始计）。
- 反目标：改变主页外观；引入 cookie 弹窗；拖慢页面加载。

## 约束
- 网站是 vinext 静态导出，部署在 GitHub Pages，没有可运行的后端，只能用第三方统计服务。

## 方案
| 方案 | 取舍 | 结论 |
|---|---|---|
| GoatCounter（私人后台） | 免费、无 cookie、后台简单，有国家/地区和来源；精度到地区，不到城市 | **选用**（用户选“私人看”，具体服务为 Claude 的推荐） |
| Google Analytics 4 | 可到城市、可关联 Search Console；后台复杂、用 cookie | 备选 |
| MapMyVisitors / ClustrMaps（公开地图） | 访客可见、样式不可控 | 用户不需要公开展示，不选 |

## 已决定的做法
- 在 `app/content.ts` 加一个配置项 `goatcounterCode`（GoatCounter 的站点代码，比如 `xxx` 对应 `xxx.goatcounter.com`）。
- 在 `app/layout.tsx` 中，当这个配置不为空时，插入 GoatCounter 官方脚本：
  `<script data-goatcounter="https://<code>.goatcounter.com/count" async src="//gc.zgo.at/count.js">`
- 配置为空时不插入任何脚本，保持模板可复用。

## 留给实现者
- 本地 `localhost` 访问 GoatCounter 默认不计数，无需额外区分开发 / 生产环境。
- 验证：`npm run build:pages` 后检查 `dist/client/index.html` 含有该脚本；上线后在 GoatCounter 后台确认有访问记录。

## 需要用户做的
- 在 goatcounter.com 注册账号并创建站点，把站点代码告诉 Claude。
- （可选）在自己的浏览器访问 `https://<主页域名>/#toggle-goatcounter`，排除自己的访问。
