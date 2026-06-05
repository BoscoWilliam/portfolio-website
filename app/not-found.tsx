import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <section className="page-hero compact">
        <p className="eyebrow">404</p>
        <h1>页面不存在</h1>
        <p>这个页面可能已经移动，或者项目链接还没有发布。</p>
        <Link href="/" className="button button-primary">
          返回首页
        </Link>
      </section>
    </main>
  );
}
