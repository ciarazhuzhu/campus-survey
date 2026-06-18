# 校园路线认知研究问卷

中英文交互式校园地图问卷。填写完成后在页面内导出 JSON 或 CSV，无需安装任何软件。

## 填写问卷

**在线地址：** https://ciarazhuzhu.github.io/campus-survey/

1. 打开上方链接（手机或电脑浏览器均可）
2. 选择 **中文版** 或 **English**
3. 按步骤 1–5 完成填写（建议 ≥ 3 分钟）
4. 在第 5 步点击 **导出 JSON** 或 **导出 CSV**
5. 将导出的文件发给研究者

选错语言时，可在第 1 步或页面顶部点击 **更换语言** 返回重选。

## 研究者说明

### 仓库文件

| 文件 | 用途 |
|------|------|
| `index.html` | 问卷主页面（含内嵌 POI 坐标） |
| `Chinese_Map.png` / `English_Map.png` | 中/英文地图 |
| `poi-regions-chinese.json` / `poi-regions-english.json` | POI 坐标源文件 |
| `sync-poi-data.js` | 将 JSON 同步进 `index.html` |
| `annotate-regions.html` | 本地标注 POI 区域工具 |

### 更新地图坐标

1. 用浏览器打开 `annotate-regions.html`（需本地服务器，如 `python3 -m http.server 8765`）
2. 框选各地点区域后 **导出 JSON**
3. 用导出文件覆盖项目中的 `poi-regions-chinese.json` 或 `poi-regions-english.json`
4. 运行 `node sync-poi-data.js`
5. 提交并推送到 GitHub，等待 Pages 更新后刷新问卷页

### 本地预览

```bash
python3 -m http.server 8765
# 打开 http://localhost:8765/index.html
```

## GitHub Pages 部署

本仓库已配置为从 `main` 分支根目录发布。推送后约 1–2 分钟生效：

https://ciarazhuzhu.github.io/campus-survey/
