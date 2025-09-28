import React, { Suspense } from "react";
import "./portfolio/portfolio.css";
import ApiList from "./features/apis/ApiList";

// 非首屏的「关于我」用懒加载（代码分割）
const About = React.lazy(() => import("./portfolio/sections/About"));

const projects = [
  { title: "清单应用", stack: "React + TS + Zustand", link: "#" },
  { title: "Public APIs 列表", stack: "TanStack Query + 分页/缓存", link: "#" },
  { title: "中后台 Dashboard", stack: "AntD 表格/图表/权限", link: "#" },
];

export default function App() {
  return (
    <div className="container">
      <header className="topbar">
        <div className="brand" aria-label="站点名称">Qi Zhu</div>
        <nav aria-label="主导航">
          <ul className="menu">
            <li><a href="#projects">项目</a></li>
            <li><a href="#about">关于</a></li>
            <li><a href="#contact">联系</a></li>
          </ul>
        </nav>
      </header>

      {/* Hero：首屏唯一大图，使用预加载的 hero.webp，写死尺寸避免 CLS */}
      <section id="hero" className="hero" aria-labelledby="hero-title">
        <h1 id="hero-title">前端实习候选人 · React / TypeScript</h1>
        <p>专注中后台与性能优化，8 周内完成从小厂到大厂的实习跃迁。</p>
        <picture>
          <source srcSet="/assets/hero.webp" type="image/webp" />
          {/* width/height 告诉浏览器占位尺寸，避免布局抖动 */}
          <img src="/assets/hero.webp" alt="" width={1200} height={360} />
        </picture>
        <div className="cta">
          <a className="btn primary" href="#projects">查看项目</a>
          <a className="btn" href="#contact">联系我</a>
        </div>
      </section>

      {/* 项目：卡片图都 lazy，减首屏负载 */}
      <section id="projects" aria-labelledby="projects-title" style={{padding: "20px 0"}}>
        <h2 id="projects-title">项目</h2>
        <ul className="grid" style={{listStyle:"none", padding:0, margin:0}}>
          {projects.map(p => (
            <li key={p.title} className="card">
              {/* 用小的占位图（或 svg）+ lazy，写 width/height 防抖动 */}
              <img
                src="/vite.svg"
                alt="" loading="lazy"
                width={64} height={64}
                style={{ alignSelf: "center" }}
              />
              <h3>{p.title}</h3>
              <p className="meta">{p.stack}</p>
              <a className="btn" href={p.link} aria-label={`查看 ${p.title} 项目`}>查看</a>
            </li>
          ))}
        </ul>
      </section>

      {/* About 区块按需加载：进入视口再渲染（更稳的方式是用路由或可视懒加载，这里简单用 lazy+Suspense） */}
      <section id="about" aria-labelledby="about-title" style={{padding: "20px 0"}}>
        <Suspense fallback={<p>加载关于我…</p>}>
          <About />
        </Suspense>
      </section>

      <section id="contact" aria-labelledby="contact-title" style={{padding: "20px 0"}}>
        <h2 id="contact-title">联系</h2>
        <address>
          <a href="mailto:qzhu0033@student.monash.edu">qzhu0033@student.monash.edu</a> ·{" "}
          <a href="https://github.com/你的GitHub" rel="me">GitHub</a>
        </address>

        <ApiList />
      </section>



      <footer>
        <small>© {new Date().getFullYear()} Qi Zhu</small>
      </footer>
    </div>
  );
}
