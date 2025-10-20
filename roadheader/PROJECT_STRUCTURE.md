# 掘进机导航控制系统 - 项目目录结构与资源命名规范

## 📁 目录结构

```
roadheader/
├── public/
│   ├── images/                    # 图片资源
│   │   ├── icons/                # 图标文件
│   │   ├── backgrounds/          # 背景图片
│   │   └── logos/                # Logo文件
│   ├── models/                   # 3D模型文件
│   └── fonts/                    # 字体文件
│
├── src/
│   └── app/
│       ├── components/           # React组件
│       │   ├── common/          # 通用组件
│       │   ├── layout/          # 布局组件
│       │   ├── panels/          # 面板组件
│       │   ├── controls/        # 控制组件
│       │   ├── charts/          # 图表组件
│       │   └── 3d/              # 3D相关组件
│       ├── hooks/               # 自定义Hooks
│       ├── utils/               # 工具函数
│       ├── types/               # TypeScript类型定义
│       ├── constants/           # 常量配置
│       ├── styles/              # 样式文件
│       ├── data/                # 模拟数据
│       └── services/            # API服务
```

---

## 🏷️ 资源命名规范

### 1. 图标文件 (public/images/icons/)

**格式**: `icon-{功能}-{状态}.{扩展名}`

```
icon-minimize.svg              # 最小化图标
icon-close.svg                 # 关闭图标
icon-maximize.svg              # 最大化图标
icon-play.svg                  # 播放图标
icon-pause.svg                 # 暂停图标
icon-stop.svg                  # 停止图标
icon-expand.svg                # 展开图标
icon-collapse.svg              # 收起图标
icon-warning.svg               # 警告图标
icon-success.svg               # 成功图标
icon-error.svg                 # 错误图标
icon-info.svg                  # 信息图标
```

### 2. 背景图片 (public/images/backgrounds/)

**格式**: `bg-{位置/用途}-{描述}.{扩展名}`

```
bg-main-tech-pattern.png       # 主背景科技纹理
bg-main-hexagon.png            # 六边形背景纹理
bg-header-gradient.png         # 顶部渐变背景
bg-panel-dark.png              # 面板深色背景
bg-button-normal.png           # 按钮普通态背景
bg-button-hover.png            # 按钮悬停态背景
bg-button-active.png           # 按钮激活态背景
bg-button-disabled.png         # 按钮禁用态背景
```

### 3. Logo文件 (public/images/logos/)

**格式**: `logo-{名称}-{颜色/大小}.{扩展名}`

```
logo-system-main.png           # 系统主Logo
logo-system-white.png          # 白色Logo
logo-system-small.png          # 小尺寸Logo
logo-company.png               # 公司Logo
```

### 4. 3D模型文件 (public/models/)

**格式**: `model-{对象名称}.{扩展名}`

```
model-roadheader.glb           # 掘进机主模型
model-roadheader-lod1.glb      # 掘进机LOD1（低精度）
model-roadheader-lod2.glb      # 掘进机LOD2（更低精度）
model-tunnel.glb               # 隧道环境模型
model-tunnel-wall.glb          # 隧道墙壁
model-cutting-head.glb         # 截割头模型
model-support-arm.glb          # 支撑臂模型
```

### 5. 字体文件 (public/fonts/)

**格式**: `{字体名称}-{样式}.{扩展名}`

```
SourceHanSansCN-Regular.woff2  # 思源黑体-常规
SourceHanSansCN-Bold.woff2     # 思源黑体-粗体
RobotoMono-Regular.woff2       # 等宽字体-常规（用于数字）
RobotoMono-Bold.woff2          # 等宽字体-粗体
```

---

## 📝 组件命名规范

### 布局组件 (src/app/components/layout/)

```
Header.tsx                     # 顶部导航
ControlPanel.tsx               # 控制按钮面板
LeftPanel.tsx                  # 左侧面板
RightPanel.tsx                 # 右侧面板
BottomPanel.tsx                # 底部面板
MainLayout.tsx                 # 主布局容器
```

### 通用组件 (src/app/components/common/)

```
Button.tsx                     # 按钮组件
Card.tsx                       # 卡片组件
Select.tsx                     # 下拉选择框
ProgressBar.tsx                # 进度条
DataDisplay.tsx                # 数据显示组件
StatusIndicator.tsx            # 状态指示器
```

### 面板组件 (src/app/components/panels/)

```
SensorDataPanel.tsx            # 传感器数据面板
MonitorChartPanel.tsx          # 监测图表面板
CurrentCardsPanel.tsx          # 电流卡片面板
TrajectoryPanel.tsx            # 轨迹面板
RadarPanel.tsx                 # 雷达导航面板
FencePanel.tsx                 # 电子围栏面板
LogPanel.tsx                   # 日志面板
```

### 控制组件 (src/app/components/controls/)

```
ControlButton.tsx              # 控制按钮
ButtonGroup.tsx                # 按钮组
EmergencyStop.tsx              # 急停按钮
ModeSwitch.tsx                 # 模式切换
```

### 图表组件 (src/app/components/charts/)

```
LineChart.tsx                  # 折线图
RadarChart.tsx                 # 雷达图
TrajectoryChart.tsx            # 轨迹图
ProgressChart.tsx              # 进度图
```

### 3D组件 (src/app/components/3d/)

```
Scene3D.tsx                    # 3D场景容器
RoadheaderModel.tsx            # 掘进机模型
TunnelEnvironment.tsx          # 隧道环境
AngleIndicator.tsx             # 角度指示器
CameraControls.tsx             # 相机控制
LightingSetup.tsx              # 光照设置
```

---

## 🎨 样式文件命名 (src/app/styles/)

```
globals.css                    # 全局样式
variables.css                  # CSS变量定义
animations.css                 # 动画效果
theme.css                      # 主题配置
```

---

## 📊 数据文件命名 (src/app/data/)

```
sensorData.ts                  # 传感器模拟数据
chartData.ts                   # 图表模拟数据
mockApi.ts                     # Mock API数据
constants.ts                   # 常量数据
```

---

## 🔧 类型定义命名 (src/app/types/)

```
sensor.types.ts                # 传感器类型
control.types.ts               # 控制类型
chart.types.ts                 # 图表类型
model.types.ts                 # 3D模型类型
common.types.ts                # 通用类型
```

---

## 🎯 Hooks命名 (src/app/hooks/)

```
useSensorData.ts               # 传感器数据Hook
useWebSocket.ts                # WebSocket连接Hook
use3DScene.ts                  # 3D场景Hook
useChartData.ts                # 图表数据Hook
useControlState.ts             # 控制状态Hook
```

---

## 📌 注意事项

1. **文件命名一律使用小写字母、连字符分隔**（图片、模型等资源文件）
2. **组件文件使用PascalCase命名**（React组件）
3. **所有文件名使用英文**，避免中文
4. **图片格式优先使用**: PNG（透明图标）、WebP（照片）、SVG（矢量图标）
5. **3D模型格式**: GLB优先（二进制，体积小）
6. **字体格式**: WOFF2优先（现代浏览器支持，压缩率高）

---

## 🚀 准备好资源后的步骤

1. 将资源文件放入对应目录
2. 检查文件命名是否符合规范
3. 通知开发人员资源已就位
4. 开发人员将根据资源创建对应组件

---

**目录结构已创建完成，请按照上述命名规范放置资源文件！**
