# 梁家浩 · 个人主页与作品集

[访问主页](https://liangle0709le.github.io/personal-website/) · [浏览作品集](https://liangle0709le.github.io/personal-website/#projects) · [个人经历](https://liangle0709le.github.io/personal-website/#experience) · [个人荣誉](https://liangle0709le.github.io/personal-website/#honors) · [联系我](https://liangle0709le.github.io/personal-website/#contact)

我在南京农业大学学习设施农业科学与工程，主要做温室设计、机械建模和程序化视频。这个网站收录了我从施工图还原的温室模型、参与研发的叶菜栽培系统，以及围绕农业、校园和科研创作的短片。

## 作品集

共 20 项作品。进入[作品集](https://liangle0709le.github.io/personal-website/#projects)后，可以按「3D可视化项目」「专利项目」「程序化视频」筛选。下方链接可直接打开交互模型或播放视频。

### 温室 3D 可视化 · 10 项

[![全椒基地智能玻璃温室](assets/renders/quanjiao.jpg)](https://liangle0709le.github.io/quanjiao-greenhouse/)

| 01 – 05 | 06 – 10 |
| --- | --- |
| [全椒基地 1536㎡ 智能玻璃温室](https://liangle0709le.github.io/quanjiao-greenhouse/) | [8430 双层充气连栋薄膜温室](https://liangle0709le.github.io/multispan-film-greenhouse-teardown/) |
| [抗台风伸缩避雨棚](https://liangle0709le.github.io/retractable-greenhouse-teardown/) | [PC 阳光板宽跨连栋温室](https://liangle0709le.github.io/pc-sheet-greenhouse-teardown/) |
| [八连跨 Venlo 智能玻璃温室](https://liangle0709le.github.io/glass-greenhouse-teardown/) | [热带锯齿形连栋温室](https://liangle0709le.github.io/sawtooth-greenhouse-teardown/) |
| [西北节能型日光温室](https://liangle0709le.github.io/solar-greenhouse-teardown/) | [农光互补光伏温室](https://liangle0709le.github.io/photovoltaic-greenhouse-teardown/) |
| [单栋装配式塑料拱棚](https://liangle0709le.github.io/plastic-arch-greenhouse-teardown/) | [仿生鸟巢球形温室](https://liangle0709le.github.io/geodesic-dome-greenhouse-teardown/) |

### 专利项目 · 1 项

**[叶菜立体闭环栽培生产系统](https://liangle0709le.github.io/leafy-veg-closed-loop-teardown/)**（发明专利申请公布号 CN 121587206 A）

沿着「口」字形闭环产线，查看栽培板如何上架、流转和采收。交互演示可拆解龙门双机械手，观察两套机构如何配合完成顶升和取板。

### 程序化视频 · 9 部

| 作品 | 时长 | 学院或主题 |
| --- | ---: | --- |
| [归田](https://liangle0709le.github.io/personal-website/assets/videos/guitian.mp4) | 00:48 | 人文与社会发展学院 |
| [未来吃什么](https://liangle0709le.github.io/personal-website/assets/videos/future.mp4) | 00:30 | 食品科技学院 |
| [食品大战僵尸](https://liangle0709le.github.io/personal-website/assets/videos/food.mp4) | 00:30 | 食品科技学院 |
| [一页田野](https://liangle0709le.github.io/personal-website/assets/videos/page.mp4) | 00:30 | 《新农科学术英语综合教程》教材介绍 |
| [一叶之间](https://liangle0709le.github.io/personal-website/assets/videos/leaf.mp4) | 01:30 | 植物保护学院 |
| [NAUers 的百变风格](https://liangle0709le.github.io/personal-website/assets/videos/nauers.mp4) | 00:14 | 南京农业大学校训主题短片 |
| [万物有理](https://liangle0709le.github.io/personal-website/assets/videos/science.mp4) | 00:30 | 理学院 |
| [Field](https://liangle0709le.github.io/personal-website/assets/videos/field.mp4) | 00:30 | 外国语学院 |
| [瞳境](https://liangle0709le.github.io/personal-website/assets/videos/insight.mp4) | 00:43 | 动物医学院 |

## 本地预览

主页使用 HTML、CSS 和原生 JavaScript，无需安装前端依赖或执行构建。在仓库根目录用 Python 3 启动静态服务器。

```bash
python -m http.server 8000 --bind 127.0.0.1
```

打开 [本地主页](http://127.0.0.1:8000/) 即可预览。视频文件随仓库提供，温室和专利模型由独立站点托管，预览模型时需要联网。

## 页面交互

从首页进入时，12 张精选作品封面围绕姓名旋转。点击、滚动或按 Esc 可跳过开场。在页顶点击左上角标志可重播。带锚点的链接直接打开对应板块。桌面端移动鼠标时，温室概念图和作品封面会随指针轻微变形。

首屏可切换智能玻璃温室概念图、机械助手和粒子星球。首图为 AI 生成的概念示意，实际工程模型可在作品集内打开。选择「项目详情与参数」可查看设计说明、规格和技术标签。

桌面端将指针停在视频封面上可静音预览，点击可带声音播放。移动设备可直接点按播放。开启减少动态效果或节省流量模式时，页面会跳过悬停预览。

## 代码与资源

| 路径 | 用途 |
| --- | --- |
| [index.html](index.html) | 个人简介、作品卡片、经历、荣誉及联系方式 |
| [css/style.css](css/style.css) | 主题色、响应式布局、卡片与弹窗样式 |
| [js/intro.js](js/intro.js) | 作品圆环开场，使用独立的精选缩略图 [reel.webp](assets/reel.webp) |
| [js/pointer.js](js/pointer.js) | 指针跟随、操作提示与局部折射效果 |
| [js/main.js](js/main.js) | 导航、分类筛选、3D 预览和视频播放 |
| [stage.html](stage.html) | 按需加载首屏交互场景 |
| [js/particle-bg.js](js/particle-bg.js) | 用 Three.js 和 GLSL 实现首屏粒子星球与螺旋变换 |
| [js/hero-bot.js](js/hero-bot.js) | 跟随光标的 3D 机械助手 |
| [assets/greenhouses/](assets/greenhouses/) | 展开详情后的交互界面截图 |
| [assets/renders/](assets/renders/) | 温室与专利模型封面 |
| [assets/videos/](assets/videos/) | MP4 视频及同名 JPG 封面 |

## 新增视频

1. 将成片和封面放入 `assets/videos/`，例如 `field.mp4` 和 `field.jpg`。建议使用 H.264 视频和 AAC 音频。
2. 在 `index.html` 的 `#projects` 中复制一张 `data-cat="video"` 卡片，更新编号、标题、学院或主题、时长、封面、播放链接及无障碍标签。保留封面和播放按钮上的 `data-film`，播放器会在点击时加载视频。
3. 同步更新首屏作品总数、「全部」和「程序化视频」的计数，以及本页作品表。
4. 本地检查分类筛选、弹窗播放、新窗口打开和关闭后停止播放。

## 发布

GitHub Pages 从 `main` 分支的仓库根目录发布。推送后可在 [Actions](https://github.com/liangle0709le/personal-website/actions) 查看部署状态，完成后打开[线上作品集](https://liangle0709le.github.io/personal-website/#projects)核对更新。
