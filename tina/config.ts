import { defineConfig } from "tinacms";

const branch =
  process.env.NEXT_PUBLIC_TINA_BRANCH ||
  process.env.GITHUB_REF_NAME ||
  process.env.HEAD ||
  "main";

export default defineConfig({
  branch,
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID || "local",
  token: process.env.TINA_TOKEN || "local",
  build: {
    outputFolder: "admin",
    publicFolder: "public"
  },
  media: {
    tina: {
      mediaRoot: "uploads",
      publicFolder: "public"
    }
  },
  schema: {
    collections: [
      {
        name: "profile",
        label: "个人资料",
        path: "content",
        format: "json",
        match: {
          include: "profile"
        },
        fields: [
          { type: "string", name: "name", label: "姓名 / 品牌名", required: true },
          { type: "string", name: "role", label: "职业标签", required: true },
          { type: "string", name: "headline", label: "首页主标题", required: true },
          { type: "string", name: "shortBio", label: "首页简介", ui: { component: "textarea" } },
          { type: "image", name: "heroImage", label: "首页大图" },
          { type: "string", name: "aboutTitle", label: "关于页标题" },
          { type: "string", name: "aboutIntro", label: "关于页短介绍", ui: { component: "textarea" } },
          { type: "image", name: "aboutImage", label: "关于页图片" },
          { type: "string", name: "longBio", label: "详细介绍", ui: { component: "textarea" } },
          { type: "string", name: "contactTitle", label: "联系页标题" },
          { type: "string", name: "contactIntro", label: "联系页介绍", ui: { component: "textarea" } },
          { type: "string", name: "email", label: "邮箱", required: true },
          { type: "string", name: "location", label: "所在地" },
          { type: "string", name: "footerText", label: "页脚文字" },
          {
            type: "object",
            name: "socialLinks",
            label: "社交链接",
            list: true,
            fields: [
              { type: "string", name: "label", label: "名称", required: true },
              { type: "string", name: "url", label: "链接", required: true }
            ]
          }
        ]
      },
      {
        name: "project",
        label: "作品项目",
        path: "content/projects",
        format: "json",
        ui: {
          filename: {
            readonly: false,
            slugify: (values) => {
              const raw = String(values?.slug || values?.title || "project");
              return raw
                .trim()
                .toLowerCase()
                .replace(/\s+/g, "-")
                .replace(/[^a-z0-9-]/g, "")
                .replace(/-+/g, "-")
                .replace(/^-|-$/g, "");
            }
          }
        },
        fields: [
          { type: "string", name: "title", label: "项目名称", required: true },
          {
            type: "string",
            name: "slug",
            label: "网址路径",
            description: "建议使用英文小写和短横线，例如 brand-system。",
            required: true
          },
          { type: "string", name: "year", label: "年份", required: true },
          { type: "string", name: "category", label: "分类", required: true },
          { type: "string", name: "summary", label: "项目摘要", ui: { component: "textarea" } },
          { type: "image", name: "coverImage", label: "封面图", required: true },
          {
            type: "image",
            name: "gallery",
            label: "详情图片",
            list: true
          },
          { type: "string", name: "description", label: "项目详情", ui: { component: "textarea" } },
          { type: "boolean", name: "featured", label: "首页精选" },
          { type: "string", name: "externalUrl", label: "外部链接" },
          { type: "string", name: "client", label: "客户 / 主题" },
          { type: "string", name: "services", label: "服务内容", list: true },
          { type: "string", name: "tags", label: "标签", list: true }
        ]
      }
    ]
  }
});
