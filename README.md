# 念念 · 个人作品集

肖菲（念念）的个人网站。作品区收录 4 个小游戏、7 支短视频、3 个互动工具和 3 篇幕后故事。首页可以播放 20 秒的作品集锦，也可从集锦弹窗回看第一期。

## 预览与分享

在仓库根目录运行 `python3 -m http.server 8000`，打开 [本地网站](http://localhost:8000)。网站是静态页面，无需安装依赖或构建。

- [所有作品](https://niannian.minapp.xin/#works)可以按[小游戏](https://niannian.minapp.xin/#games)、[短视频](https://niannian.minapp.xin/#films)、[互动工具](https://niannian.minapp.xin/#tools)和[幕后故事](https://niannian.minapp.xin/#stories)筛选。
- 在网站上打开任意一件作品，点「复制作品链接」即可单独分享。直接打开链接时，视频等访客点击后再播放。

## 维护

本仓库的 `main` 分支是网站维护入口。发布时请保留目录结构，更新后核对正式域名的页面及新资源。

- 首页、作品顺序、个人介绍和履历在 `index.html`。每张作品卡使用唯一的 `data-id` 和分类 `data-type`。
- 桌面和手机布局在 `site.css`。修改样式或脚本时，同步更新首页引用的版本号。
- 页面动效、作品详情、工作坊演示和分享功能在 `site.js`。新增作品时在 `notes` 中补上说明。
- 封面使用 `assets/作品ID.webp`，短片和互动页分别使用同名的 MP4 与 HTML。旧版视频文件名在 `media` 里单独指定。
- 电子名片排版在 `business.html`。更新时将页面按 1080 × 1470 像素导出为 `assets/card.jpg`。

## 本期作品说明

新增短片及第二期集锦均为无声网页版。《每一步，始于毫厘》选用个人三维动画练习的部分镜头。《怪兽乐队》采用新的像素角色和随机亮键。《三张灵感牌》只使用点按操作。《蛋挞的课间时光》仅保留猫叫，素材来自 [ZJ-Davis 的 CatMeow_Small.wav](https://freesound.org/people/ZJ-Davis/sounds/618900/)（CC0）。
