# 《原神》AI 助手插件

启用后，AI 游戏助手首页会显示「原神」入口。当前版本读取独立的视觉资源清单，提供占位页，无需登录游戏账号。

## 安装与停用

1. 在 AI 游戏助手平台目录中运行 `npm install ./aigameassistant-gi-vision-0.1.0.tgz ./aigameassistant-gi-0.1.0.tgz`，将路径换成两个安装包的实际位置。视觉资源包是插件依赖，无需单独启用。
2. 打开平台的 `server/config/main.json`，将 `"aigameassistant-gi"` 加入 `plugins` 数组，保留已安装的其他插件。
3. 重启平台，在首页选择「原神」。如需停用，将 `"gi_helper"` 加入 `disabledPlugins` 数组并重启。

本项目为非官方插件。页面使用的[《原神》标识](server/resources/image/gi/logo.png)来自[《原神》官方网站](https://ys.mihoyo.com/main/)，相关商标及图像权利归原权利人所有。
