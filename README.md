# campus-survey

校园地点匿名问卷。可部署到 GitHub Pages，填写者通过页面导出 JSON 或 CSV 文件。

## 文件

- `index.html`：问卷页面
- `Map.png`：地图图片
- `poi-regions.json`：地图上 POI 可点击区域配置（问卷加载用）
- `poi-regions2.json`：POI 区域配置备份
- `annotate-regions.html`：POI 可点击区域标注工具（研究者本地使用，用于编辑并导出 `poi-regions.json`）

## 使用方式

1. 在浏览器中打开 `index.html`（或通过 GitHub Pages 访问）。
2. 填写问卷后，在「5) 导出」中点击「导出 JSON」或「导出 CSV」。
3. 将导出的文件发送给研究者或用于后续分析。

## GitHub Pages

把 `index.html` 和 `Map.png` 推送到 GitHub 后，在仓库设置里开启 GitHub Pages 即可对外提供问卷链接。
