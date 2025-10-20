# 📦 资源文件放置指南

目录结构已创建完成！请按照以下指南放置您的资源文件。

---

## 📂 资源存放位置

### 1️⃣ 图标文件
**位置**: `public/images/icons/`

请放置以下图标（SVG或PNG格式）：
- `icon-minimize.svg` - 最小化图标
- `icon-close.svg` - 关闭图标
- `icon-maximize.svg` - 最大化图标
- `icon-play.svg` - 播放图标
- `icon-pause.svg` - 暂停图标
- `icon-stop.svg` - 停止图标
- `icon-expand.svg` - 展开图标
- `icon-collapse.svg` - 收起图标

### 2️⃣ 背景图片
**位置**: `public/images/backgrounds/`

请放置以下背景图片：
- `bg-main-tech-pattern.png` - 主背景科技纹理（六边形图案）
- `bg-header-gradient.png` - 顶部渐变背景
- `bg-button-normal.png` - 按钮普通态背景
- `bg-button-hover.png` - 按钮悬停态背景
- `bg-button-active.png` - 按钮激活态背景

### 3️⃣ Logo文件
**位置**: `public/images/logos/`

请放置：
- `logo-system-main.png` - 系统主Logo（用于顶部标题）
- `logo-company.png` - 公司Logo（如果有）

### 4️⃣ 3D模型文件
**位置**: `public/models/`

请放置（GLB格式优先）：
- `model-roadheader.glb` - 掘进机主模型（**必需**）
- `model-tunnel.glb` - 隧道环境模型（可选）

### 5️⃣ 字体文件
**位置**: `public/fonts/`

如果有自定义字体，请放置：
- `SourceHanSansCN-Regular.woff2` - 思源黑体
- `RobotoMono-Regular.woff2` - 等宽数字字体

---

## ✅ 必需资源清单

**最少需要提供：**

1. ✅ 掘进机3D模型：`model-roadheader.glb`
2. ✅ 系统Logo：`logo-system-main.png`
3. ✅ 科技背景纹理：`bg-main-tech-pattern.png`

**其他资源为可选**，系统会使用默认样式替代。

---

## 📝 文件命名要求

1. **全部使用小写字母**
2. **单词之间用连字符 `-` 分隔**
3. **使用英文命名**
4. **扩展名小写**（.png .svg .glb等）

✅ 正确示例：`bg-main-tech-pattern.png`
❌ 错误示例：`BG_Main_Tech_Pattern.PNG`

---

## 🎯 文件格式建议

| 资源类型 | 推荐格式 | 备选格式 |
|---------|---------|---------|
| 图标 | SVG | PNG (透明背景) |
| 背景图 | PNG / WebP | JPG |
| Logo | PNG (透明背景) | SVG |
| 3D模型 | GLB | GLTF |
| 字体 | WOFF2 | WOFF / TTF |

---

## 🚀 放置完成后

1. ✅ 检查文件名是否符合规范
2. ✅ 确认文件已放在正确的目录
3. ✅ 告知开发人员："资源已放置完成"

---

## 📞 当前目录结构

```
public/
├── images/
│   ├── icons/          ← 图标放这里
│   ├── backgrounds/    ← 背景图放这里
│   └── logos/          ← Logo放这里
├── models/             ← 3D模型放这里
└── fonts/              ← 字体放这里
```

**准备好后请告诉我，我将开始开发页面组件！** 🎉
