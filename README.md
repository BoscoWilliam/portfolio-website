# 无水印免费作品集网站

这是一个自定义作品集网站模板：页面用 Next.js 静态导出，内容后台用 TinaCMS，主站发布到 Tencent EdgeOne Pages，GitHub Pages 作为备用镜像。上线后不会出现 Framer/Wix 这类平台水印。

## 本地预览

```bash
npm install
npm run dev
```

打开 `http://localhost:3000` 查看网站，打开 `http://localhost:3000/admin/` 进入 TinaCMS 后台。

## 后台内容

- 个人资料：`content/profile.json`
- 作品项目：`content/projects/*.json`
- 图片资源：`public/uploads/`

进入后台后，你可以新增作品、修改标题文字、替换封面图、追加详情图，并控制项目是否显示在首页精选区域。

## EdgeOne Pages 主站发布

EdgeOne Pages 使用仓库根目录的 `edgeone.json` 构建配置：

- 安装命令：`npm ci`
- 构建命令：`npm run build`
- 输出目录：`./out`
- Node 版本：`22.11.0`

发布步骤：

1. 在 GitHub 创建仓库，并把本项目推送到 `main` 分支。
2. 在 EdgeOne Pages 控制台导入这个 GitHub 仓库。
3. 生产分支选择 `main`。
4. 构建配置使用仓库里的 `edgeone.json`。
5. 在 EdgeOne Pages 项目环境变量中添加：
   - `NEXT_PUBLIC_TINA_CLIENT_ID`
   - `TINA_TOKEN`
   - `NEXT_PUBLIC_TINA_BRANCH=main`
6. 每次 push 到 `main` 后，EdgeOne Pages 会自动构建并发布主站。

## GitHub Pages 备用镜像

仓库已包含 `.github/workflows/deploy.yml`。推送到 `main` 后，GitHub Actions 会构建同一份 `out/` 静态文件并发布到 GitHub Pages。

启用步骤：

1. 打开 GitHub 仓库的 Settings -> Pages。
2. Source 选择 GitHub Actions。
3. 在 Settings -> Secrets and variables -> Actions 中添加：
   - `NEXT_PUBLIC_TINA_CLIENT_ID`
   - `TINA_TOKEN`
4. Actions 成功后，GitHub Pages 会提供备用访问地址。

## TinaCMS 设置

TinaCMS 负责后台编辑和内容保存。第一次上线前需要：

1. 注册 TinaCloud。
2. 在 TinaCloud 中连接 GitHub 仓库。
3. 获取 `NEXT_PUBLIC_TINA_CLIENT_ID` 和 `TINA_TOKEN`。
4. 同时把这两个值填到 EdgeOne Pages 和 GitHub Actions 的环境变量/Secrets 中。

## 重要说明

- 主站优先使用 EdgeOne Pages 默认域名，更适合中国大陆观众直连访问。
- GitHub Pages 保留为备用镜像，但中国大陆访问稳定性不如 EdgeOne。
- 如果以后购买自己的域名，可以优先绑定到 EdgeOne Pages。
