# 个人网站项目

这是一个使用React和Vite构建的个人网站模板，专为非技术用户设计。网站包含个人简介、作品集展示和联系方式等功能。

## 功能特性

- 响应式设计，适配手机和电脑
- 简洁美观的界面
- 包含以下部分：
  - 导航栏
  - 个人简介（英雄区域）
  - 关于我（技能展示）
  - 作品集（项目展示）
  - 联系方式（表单和社交链接）
  - 页脚

## 如何自定义网站内容

1. 打开 `src/App.jsx` 文件
2. 修改以下内容：
   - 姓名：搜索"张三"替换为您的姓名
   - 职位：搜索"前端开发者 & UI设计师"替换为您的职位
   - 个人描述：修改相关段落
   - 技能：修改技能标签
   - 作品集：修改项目标题、描述和技术栈
   - 联系方式：修改邮箱、GitHub和LinkedIn链接

3. 如果要更换头像：
   - 将您的头像图片复制到 `src/assets` 目录
   - 在 `App.jsx` 中导入图片：`import avatar from './assets/your-image.jpg'`
   - 将 `<div className="avatar-placeholder">` 替换为 `<img src={avatar} alt="头像" className="avatar" />`

4. 修改样式：
   - 打开 `src/App.css` 修改颜色、字体等样式

## 本地运行

1. 确保已安装Node.js（版本14以上）
2. 在项目目录下运行：
   ```bash
   npm install
   npm run dev
   ```
3. 打开浏览器访问 http://localhost:5173

## 部署到GitHub Pages

### 第一步：创建GitHub仓库

1. 登录GitHub账户
2. 点击右上角"+"号，选择"New repository"
3. 仓库名填写：`personal-website`（或其他名称）
4. 选择"Public"（公开）
5. 不要勾选"Initialize this repository with a README"
6. 点击"Create repository"

### 第二步：配置项目

1. 打开 `package.json` 文件
2. 找到 `"homepage"` 字段，将 `[your-github-username]` 替换为您的GitHub用户名
   ```json
   "homepage": "https://您的用户名.github.io/personal-website"
   ```

3. 如果您的仓库名不是 `personal-website`，请同时修改：
   - `package.json` 中的 `homepage` 字段
   - `vite.config.js` 中的 `base` 字段（改为 `'/仓库名/'`）

### 第三步：连接GitHub仓库并部署

1. 在项目目录下运行以下命令（将URL替换为您的仓库URL）：
   ```bash
   git remote add origin https://github.com/您的用户名/personal-website.git
   git branch -M main
   git push -u origin main
   ```

2. 部署网站：
   ```bash
   npm run deploy
   ```

3. 首次部署需要输入GitHub凭据

### 第四步：访问您的网站

部署完成后，访问：`https://您的用户名.github.io/personal-website`

等待几分钟（最多10分钟）让GitHub Pages完成部署。

## 更新网站内容

1. 修改网站内容后，提交更改：
   ```bash
   git add .
   git commit -m "更新网站内容"
   git push
   ```

2. 重新部署：
   ```bash
   npm run deploy
   ```

## 常见问题

1. **部署后页面空白？**
   - 检查 `package.json` 中的 `homepage` 字段是否正确
   - 检查 `vite.config.js` 中的 `base` 字段是否与仓库名匹配

2. **样式或图片不显示？**
   - 确保所有文件路径正确
   - 使用相对路径而非绝对路径

3. **需要帮助？**
   - 查看GitHub Pages文档：https://pages.github.com
   - 查看Vite文档：https://vite.dev

## 技术栈

- React 19
- Vite 8
- CSS3 (Flexbox, Grid)
- GitHub Pages (部署)

## 许可证

MIT License
