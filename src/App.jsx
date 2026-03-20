import './App.css'

function App() {
  return (
    <div className="app">
      {/* 导航栏 */}
      <nav className="navbar">
        <div className="container">
          <h1 className="logo">我的个人网站</h1>
          <ul className="nav-links">
            <li><a href="#home">首页</a></li>
            <li><a href="#about">关于我</a></li>
            <li><a href="#portfolio">作品集</a></li>
            <li><a href="#contact">联系方式</a></li>
          </ul>
        </div>
      </nav>

      {/* 英雄区域 */}
      <section id="home" className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h2>您好，我是Ryu</h2>
              <p className="subtitle">前端开发者 & UI设计师</p>
              <p className="description">
                我专注于创建美观、响应式的网站和应用程序。热爱学习新技术，享受将创意转化为现实的过程。
              </p>
              <a href="#portfolio" className="btn">查看我的作品</a>
            </div>
            <div className="hero-image">
              <div className="avatar-placeholder">
                <span>头像</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 关于我 */}
      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">关于我</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                我是一名充满热情的前端开发者，拥有3年React开发经验。擅长使用现代Web技术构建用户友好的界面。
              </p>
              <p>
                我的技能包括HTML、CSS、JavaScript、React、Vue.js、Git等。我注重代码质量和用户体验，喜欢解决复杂问题。
              </p>
              <h3>技能</h3>
              <div className="skills">
                <span className="skill-tag">HTML/CSS</span>
                <span className="skill-tag">JavaScript</span>
                <span className="skill-tag">React</span>
                <span className="skill-tag">Vue.js</span>
                <span className="skill-tag">Git</span>
                <span className="skill-tag">响应式设计</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 作品集 */}
      <section id="portfolio" className="portfolio">
        <div className="container">
          <h2 className="section-title">作品集</h2>
          <p className="section-subtitle">以下是我的一些项目展示</p>

          <div className="projects">
            <div className="project-card">
              <div className="project-image">
                <div className="image-placeholder">项目1</div>
              </div>
              <div className="project-info">
                <h3>电子商务网站</h3>
                <p>使用React和Node.js构建的全功能电商平台，包含用户认证、购物车和支付功能。</p>
                <div className="project-tags">
                  <span>React</span>
                  <span>Node.js</span>
                  <span>MongoDB</span>
                </div>
              </div>
            </div>

            <div className="project-card">
              <div className="project-image">
                <div className="image-placeholder">项目2</div>
              </div>
              <div className="project-info">
                <h3>任务管理应用</h3>
                <p>一个美观的任务管理工具，支持拖放、标签过滤和实时协作功能。</p>
                <div className="project-tags">
                  <span>Vue.js</span>
                  <span>Firebase</span>
                  <span>CSS3</span>
                </div>
              </div>
            </div>

            <div className="project-card">
              <div className="project-image">
                <div className="image-placeholder">项目3</div>
              </div>
              <div className="project-info">
                <h3>个人博客平台</h3>
                <p>使用Next.js和Markdown构建的静态博客系统，支持文章分类和搜索功能。</p>
                <div className="project-tags">
                  <span>Next.js</span>
                  <span>Markdown</span>
                  <span>Tailwind CSS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 联系方式 */}
      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">联系方式</h2>
          <p className="section-subtitle">如果您有项目合作或工作机会，欢迎联系我</p>

          <div className="contact-content">
            <div className="contact-info">
              <div className="contact-item">
                <h3>邮箱</h3>
                <p>example@email.com</p>
              </div>
              <div className="contact-item">
                <h3>GitHub</h3>
                <p><a href="https://github.com/username" target="_blank" rel="noopener noreferrer">github.com/username</a></p>
              </div>
              <div className="contact-item">
                <h3>LinkedIn</h3>
                <p><a href="https://linkedin.com/in/username" target="_blank" rel="noopener noreferrer">linkedin.com/in/username</a></p>
              </div>
            </div>

            <form className="contact-form">
              <div className="form-group">
                <label htmlFor="name">姓名</label>
                <input type="text" id="name" placeholder="请输入您的姓名" />
              </div>
              <div className="form-group">
                <label htmlFor="email">邮箱</label>
                <input type="email" id="email" placeholder="请输入您的邮箱" />
              </div>
              <div className="form-group">
                <label htmlFor="message">留言</label>
                <textarea id="message" rows="4" placeholder="请输入您的留言"></textarea>
              </div>
              <button type="submit" className="btn">发送消息</button>
            </form>
          </div>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} 我的个人网站. 保留所有权利.</p>
          <p>使用React和Vite构建</p>
        </div>
      </footer>
    </div>
  )
}

export default App
