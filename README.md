# 博厚机械通机消声器产品图册（网页版）

一个纯静态的产品图册网页，无需服务器、无需安装任何软件，上传到 GitHub 后用 GitHub Pages 即可公开访问。手机、电脑浏览器均可打开，也支持打印或另存为 PDF。

---

## 一、目录结构

```
bohou-muffler-catalog/
├── index.html        网页入口（一般不用改）
├── css/
│   └── style.css     排版样式（一般不用改）
├── js/
│   ├── data.js       ★ 产品数据清单：标题、分组、产品名称、图片都在这里改
│   └── app.js        页面渲染脚本（一般不用改）
└── images/           产品图片文件夹，新增图片放进这里
```

## 二、如何编辑内容（重点）

所有文字和产品信息都集中在 **`js/data.js`** 一个文件里，用记事本或任意文本编辑器即可打开修改。

### 1. 修改页面标题、公司名、简介

打开 `js/data.js`，找到 `SITE_CONFIG`，直接改引号里的文字：

```js
const SITE_CONFIG = {
  brand: "重庆博厚机械",
  title: "博厚机械通机消声器部分产品展示",
  subtitle: "你的简介文字……",
  footer: { brand: "重庆博厚机械", note: "页脚文字……" }
};
```

### 2. 新增一个产品（两步）

1. 把产品图片复制到 `images/` 文件夹，文件名建议用英文或数字，例如 `p12.jpg`；
2. 打开 `js/data.js`，在对应分组的 `items` 里复制一行，改成：

```js
{ name: "产品名称", tag: "小标签", image: "images/p12.jpg" },
```

- `name`：卡片下方显示的产品名称；
- `tag`：名称右侧的小标签（如“半包 / 全包 / 国四”），不需要可留空 `""`；
- `image`：图片路径，保持 `images/文件名` 的写法。

### 3. 新增一个分组

复制一整个分组块，改 `name`，把该组产品填进 `items` 即可。`id` 用英文、不要与其他分组重复。

### 4. 替换已有产品图片

把新图片按原文件名覆盖 `images/` 里的旧图即可；如果换了文件名，记得同步修改 `data.js` 里对应的 `image` 路径。

> 图片建议：白底产品图，JPG 或 PNG，单张建议不超过 1 MB；图片过大会拖慢打开速度。

## 三、本地预览

直接双击 `index.html`，用浏览器打开即可看到效果。
若图片或样式不显示，可在本目录起一个本地服务：

```bash
# 需已安装 Python
python -m http.server 8000
```

然后浏览器访问 <http://localhost:8000>。

## 四、推送到 GitHub 并公开访问（GitHub Pages）

### 第 1 步：新建仓库

1. 登录 GitHub（没有账号先注册 github.com）；
2. 点右上角 **+ → New repository**；
3. Repository name 填英文名称，例如 `bohou-muffler-catalog`；
4. 选择 **Public**（公开，Pages 免费访问需要公开）；
5. 暂时不要勾选 “Add a README file”，点 **Create repository**。

### 第 2 步：上传文件

1. 进入刚建好的仓库，点 **Add file → Upload files**；
2. 把本目录里的 **`index.html`、`css`、`js`、`images`** 全部拖入页面（保持目录层级，不要把文件夹压成一层）；
3. 页面底部点 **Commit changes**。

### 第 3 步：开启 GitHub Pages

1. 仓库顶部 **Settings → Pages**；
2. **Source** 选择 **Deploy from a branch**；
3. **Branch** 选择 `main`，文件夹选 `/ (root)`，点 **Save**；
4. 等待 1～2 分钟，刷新该 Pages 页面，会出现访问地址：

```
https://你的GitHub用户名.github.io/bohou-muffler-catalog/
```

这个链接就是可以发给客户的图册网址。

### 第 5 步：以后更新内容

修改 `js/data.js` 或替换 `images/` 图片后，重新在仓库里 **Upload files** 覆盖对应文件并 Commit，Pages 会自动更新（个别情况需刷新等待片刻）。

## 五、常见问题

- **图片不显示**：检查 `images/` 里文件名与 `data.js` 里 `image` 路径是否完全一致（区分大小写）。
- **页面标题没更新**：确认改的是 `js/data.js`，而不是 `index.html`；刷新时可按 `Ctrl+F5` 强制刷新。
- **想换配色**：打开 `css/style.css`，最上面 `:root` 里的颜色值可自行调整。
