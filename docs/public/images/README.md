# 页面配图目录

这里存放各 Markdown 页面引用的图片。本文件只是目录说明，不会作为 Wiki 页面渲染。

`docs/public/` 下的文件会被 VitePress 原样拷贝到站点根目录，所以这里的图片在页面里用
`/images/...` 就能访问，不需要经过任何构建步骤。

## 按「板块 / 页面」分目录

子目录和 `docs/` 下的 Markdown 一一对应，页面文件叫什么，目录就叫什么（去掉 `.md`）：

```text
docs/public/images/
├─ guide/<页面>/          # 对应 docs/guide/*.md
├─ server/<页面>/         # 对应 docs/server/*.md
└─ community/<页面>/      # 对应 docs/community/*.md
```

例如「加入服务器」这一页是 `docs/server/joining.md`，配图就放
`docs/public/images/server/joining/`，命名为 `01-signup.png`、`02-skin-player.png`。

新开页面时顺手建同名目录即可，空目录用 `.gitkeep` 占位，否则 Git 不会记录它。

## 文件命名

- 只用小写字母、数字和短横线：`01-signup.png`、`hmcl-add-account.png`。
  不要用中文、空格或大写字母，避免链接复制后被 URL 编码成 `%E6%B3%A8...` 这种样子。
- 图上顺序重要时，加两位数字前缀，保证在目录里按页面顺序排列。
- 换图时沿用原文件名，Markdown 里的链接就不用跟着改。

## 在 Markdown 里引用

用 `/images/` 开头的绝对路径：

```markdown
![注册页：填写校园邮箱](/images/server/joining/01-signup.png)
```

- 不要写 `../` 相对路径，也不要指向 `docs/` 以外的文件，构建后都会 404。
- alt 文本（方括号里那句）写清楚图里在干什么，截图里的文字搜索引擎和读屏软件读不到，全靠它。

## 体积和格式

| 项目 | 建议 |
| --- | --- |
| 格式 | 界面截图用 `png`，照片用 `jpg`，需要透明背景用 `png`，动图用 `gif` |
| 宽度 | 不超过 1600px，正文里实际显示宽度约 900px |
| 单张体积 | 不超过 500 KB |
| 数量 | 一页控制在 5 张以内，一句话能说清的就别配图 |

截图前把窗口缩到 1400px 左右再截，比事后压缩省事。

## 不要做的事

- 不要用外链图床（`sm.ms`、`imgur` 等）。图床会失效、会加追踪，而且站点和仓库都是公开的，图片跟着仓库走最稳。
- 不要把图片放进 `docs/.vitepress/`，那里是构建配置，图片不会被发布。
- 不要提交 `.psd`、`.ai` 之类的源文件，只放导出后的成品图。
