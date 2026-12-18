# 梁家浩 · 个人主页与作品集

[访问主页](https://liangle0709le.github.io/personal-website/) · [浏览作品集](https://liangle0709le.github.io/personal-website/#projects) · [项目经历](https://liangle0709le.github.io/personal-website/#experience) · [个人荣誉](https://liangle0709le.github.io/personal-website/#honors) · [联系我](https://liangle0709le.github.io/personal-website/#contact)

我在南京农业大学学习设施农业科学与工程，主要做温室设计、机械建模和程序化视频。这个网站收录了我从施工图还原的温室模型、参与研发的叶菜栽培系统，以及围绕农业、校园和科研创作的短片。

## 作品集

共 22 项作品。进入[作品集](https://liangle0709le.github.io/personal-website/#projects)后，可以按「3D可视化项目」「专利项目」「程序化视频」筛选。下方链接可直接打开交互模型或播放视频。

### 温室 3D 可视化 · 10 项

[![全椒基地智能玻璃温室](assets/greenhouses/quanjiao.jpg)](https://liangle0709le.github.io/quanjiao-greenhouse/)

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

### 程序化视频 · 11 部

| 作品 | 时长 | 内容 |
| --- | ---: | --- |
| [归田](https://liangle0709le.github.io/personal-website/assets/videos/guitian.mp4) | 00:48 | 一粒稻谷穿过古籍与田野，串起南农的百年校史。 |
| [未来吃什么](https://liangle0709le.github.io/personal-website/assets/videos/future.mp4) | 00:30 | 从麦田到实验室，用实拍镜头介绍食品科学与工程。 |
| [从一颗细胞到 2000 升](https://liangle0709le.github.io/personal-website/assets/videos/cell.mp4) | 00:30 | 用动态数字和细胞图解呈现细胞培养肉的规模化生产。 |
| [食品大战僵尸](https://liangle0709le.github.io/personal-website/assets/videos/food.mp4) | 00:30 | 把食品科技学院的专业介绍做成一场闯关动画。 |
| [一页田野](https://liangle0709le.github.io/personal-website/assets/videos/page.mp4) | 00:30 | 翻开《新农科学术英语综合教程》，从目录走进书页里的田野。 |
| [一叶之间](https://liangle0709le.github.io/personal-website/assets/videos/leaf.mp4) | 01:30 | 从历史影像到科研现场，回顾南京农业大学植物保护学院的发展。 |
| [NAUers 的百变风格](https://liangle0709le.github.io/personal-website/assets/videos/nauers.mp4) | 00:14 | 双人并肩奔跑，在不同画风中演绎「诚朴勤仁」。 |
| [万物有理](https://liangle0709le.github.io/personal-website/assets/videos/science.mp4) | 00:30 | 从棱镜分光到科研论文，走进南京农业大学理学院。 |
| [南京农业大学校歌](https://liangle0709le.github.io/personal-website/assets/videos/anthem.mp4) | 00:59 | 以钟山、校园与稻田的插画演绎校歌第二段至尾声。 |
| [从一粒种子到一个世界](https://liangle0709le.github.io/personal-website/assets/videos/seed.mp4) | 00:30 | 从种子萌发开始，介绍《新农科学术英语综合教程》。 |
| [Field](https://liangle0709le.github.io/personal-website/assets/videos/field.mp4) | 00:30 | 用课堂、演讲和田野镜头介绍南京农业大学外国语学院。 |

## 本地预览

主页使用 HTML、CSS 和原生 JavaScript，无需安装前端依赖或执行构建。在仓库根目录用 Python 3 启动静态服务器。

```bash
python -m http.server 8000 --bind 127.0.0.1
```

打开 [本地主页](http://127.0.0.1:8000/) 即可预览。视频文件随仓库提供，温室和专利模型由独立站点托管，预览模型时需要联网。

## 代码与资源

| 路径 | 用途 |
| --- | --- |
| [index.html](index.html) | 个人简介、作品卡片、经历、荣誉及联系方式 |
| [css/style.css](css/style.css) | 主题色、响应式布局、卡片与弹窗样式 |
| [js/main.js](js/main.js) | 导航、分类筛选、3D 预览和视频播放 |
| [js/particle-bg.js](js/particle-bg.js) | 用 Three.js 和 GLSL 实现首屏粒子星球与螺旋变换 |
| [js/hero-bot.js](js/hero-bot.js) | 跟随光标的 3D 机械助手 |
| [assets/greenhouses/](assets/greenhouses/) | 温室与专利项目封面 |
| [assets/videos/](assets/videos/) | MP4 视频及同名 JPG 封面 |

## 新增视频

1. 将成片和封面放入 `assets/videos/`，例如 `field.mp4` 和 `field.jpg`。建议使用 H.264 视频和 AAC 音频。
2. 在 `index.html` 的 `#projects` 中复制一张 `data-cat="video"` 卡片，更新编号、标题、简介、时长、封面、播放链接及无障碍标签。保留封面和播放按钮上的 `data-film`，播放器会在点击时加载视频。
3. 同步更新首屏作品总数、「全部」和「程序化视频」的计数，以及本页作品表。
4. 本地检查分类筛选、弹窗播放、新窗口打开和关闭后停止播放。

## 发布

GitHub Pages 从 `main` 分支的仓库根目录发布。推送后可在 [Actions](https://github.com/liangle0709le/personal-website/actions) 查看部署状态，完成后打开[线上作品集](https://liangle0709le.github.io/personal-website/#projects)核对更新。
