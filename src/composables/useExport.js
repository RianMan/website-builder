import JSZip from 'jszip'
import { saveAs } from 'file-saver'

export function useExport() {
  
  const exportProject = async (pages, globalStyles) => {
    const zip = new JSZip()
    
    // 生成 CSS
    const cssContent = generateCSS(globalStyles)
    zip.file('css/style.css', cssContent)
    
    // 生成 JS
    const jsContent = generateJS()
    zip.file('js/main.js', jsContent)
    
    // 生成每个页面的 HTML
    for (const page of pages) {
      const htmlContent = generateHTML(page, pages, globalStyles)
      if (page.path === 'index.html') {
        zip.file('index.html', htmlContent)
      } else {
        zip.file(page.path, htmlContent)
      }
    }
    
    // 生成 README
    zip.file('README.md', generateReadme())
    
    // 下载 ZIP
    const blob = await zip.generateAsync({ type: 'blob' })
    saveAs(blob, 'website-export.zip')
  }

  return { exportProject }
}

function generateCSS(globalStyles) {
  return `/* 生成的网站样式 */
:root {
  --primary-color: ${globalStyles.primaryColor};
  --secondary-color: ${globalStyles.secondaryColor};
  --text-color: ${globalStyles.textColor};
  --bg-color: ${globalStyles.bgColor};
  --font-family: ${globalStyles.fontFamily};
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: var(--font-family);
  color: var(--text-color);
  background-color: var(--bg-color);
  line-height: 1.6;
}

a {
  text-decoration: none;
  color: inherit;
}

img {
  max-width: 100%;
  height: auto;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Header */
.header {
  padding: 16px 0;
  position: sticky;
  top: 0;
  z-index: 100;
  transition: box-shadow 0.3s;
}

.header.scrolled {
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.header .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header .logo {
  font-size: 24px;
  font-weight: 700;
}

.header nav {
  display: flex;
  gap: 32px;
}

.header nav a {
  font-weight: 500;
  transition: color 0.3s;
}

.header nav a:hover {
  color: var(--primary-color);
}

/* Hero */
.hero {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 80px 20px;
  background-size: cover;
  background-position: center;
}

.hero h1 {
  font-size: 48px;
  font-weight: 700;
  margin-bottom: 24px;
}

.hero p {
  font-size: 20px;
  margin-bottom: 32px;
  opacity: 0.9;
}

/* Buttons */
.btn {
  display: inline-block;
  padding: 14px 32px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  border: none;
  font-size: 16px;
}

.btn-primary {
  background: var(--primary-color);
  color: white;
}

.btn-primary:hover {
  opacity: 0.9;
  transform: translateY(-2px);
}

/* Section */
.section {
  padding: 80px 0;
}

.section-header {
  text-align: center;
  margin-bottom: 48px;
}

.section-header h2 {
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 16px;
}

.section-header p {
  font-size: 18px;
  opacity: 0.8;
}

/* Features Grid */
.features-grid {
  display: grid;
  gap: 32px;
}

.features-grid.cols-2 { grid-template-columns: repeat(2, 1fr); }
.features-grid.cols-3 { grid-template-columns: repeat(3, 1fr); }
.features-grid.cols-4 { grid-template-columns: repeat(4, 1fr); }

.feature-item {
  text-align: center;
  padding: 32px;
}

.feature-item .icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.feature-item h3 {
  font-size: 20px;
  margin-bottom: 12px;
}

.feature-item p {
  opacity: 0.8;
}

/* Image Text */
.image-text {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: center;
}

.image-text.reverse {
  direction: rtl;
}

.image-text.reverse > * {
  direction: ltr;
}

.image-text img {
  border-radius: 12px;
}

.image-text-content h2 {
  font-size: 32px;
  margin-bottom: 16px;
}

.image-text-content p {
  margin-bottom: 24px;
  opacity: 0.8;
}

/* Cards */
.cards-grid {
  display: grid;
  gap: 24px;
}

.cards-grid.cols-2 { grid-template-columns: repeat(2, 1fr); }
.cards-grid.cols-3 { grid-template-columns: repeat(3, 1fr); }
.cards-grid.cols-4 { grid-template-columns: repeat(4, 1fr); }

.card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  transition: transform 0.3s, box-shadow 0.3s;
}

.card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 30px rgba(0,0,0,0.12);
}

.card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.card-content {
  padding: 24px;
}

.card h3 {
  font-size: 20px;
  margin-bottom: 8px;
}

.card p {
  opacity: 0.7;
}

/* CTA */
.cta {
  text-align: center;
  padding: 80px 20px;
}

.cta h2 {
  font-size: 36px;
  margin-bottom: 16px;
}

.cta p {
  font-size: 18px;
  margin-bottom: 32px;
  opacity: 0.9;
}

/* Contact */
.contact-wrapper {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
}

.contact-info h3 {
  font-size: 24px;
  margin-bottom: 24px;
}

.contact-info p {
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.contact-form input,
.contact-form textarea {
  width: 100%;
  padding: 14px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  margin-bottom: 16px;
  font-family: inherit;
  font-size: 16px;
}

.contact-form textarea {
  min-height: 120px;
  resize: vertical;
}

/* Footer */
.footer {
  padding: 48px 0 24px;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 24px;
  border-bottom: 1px solid rgba(255,255,255,0.1);
  margin-bottom: 24px;
}

.footer .logo {
  font-size: 24px;
  font-weight: 700;
}

.footer-links {
  display: flex;
  gap: 24px;
}

.footer-links a:hover {
  color: white;
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  opacity: 0.7;
}

.social-links {
  display: flex;
  gap: 16px;
}

/* Animations */
.fade-in {
  animation: fadeIn 0.8s ease-out;
}

.slide-up {
  animation: slideUp 0.8s ease-out;
}

.slide-left {
  animation: slideLeft 0.8s ease-out;
}

.slide-right {
  animation: slideRight 0.8s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slideLeft {
  from { opacity: 0; transform: translateX(30px); }
  to { opacity: 1; transform: translateX(0); }
}

@keyframes slideRight {
  from { opacity: 0; transform: translateX(-30px); }
  to { opacity: 1; transform: translateX(0); }
}

/* Responsive */
@media (max-width: 768px) {
  .hero h1 { font-size: 32px; }
  .hero p { font-size: 16px; }
  
  .features-grid,
  .cards-grid {
    grid-template-columns: 1fr !important;
  }
  
  .image-text {
    grid-template-columns: 1fr;
  }
  
  .contact-wrapper {
    grid-template-columns: 1fr;
  }
  
  .header nav {
    display: none;
  }
  
  .footer-content,
  .footer-bottom {
    flex-direction: column;
    gap: 16px;
    text-align: center;
  }
}
`
}

function generateJS() {
  return `// 网站交互脚本
document.addEventListener('DOMContentLoaded', function() {
  // Header 滚动效果
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // 滚动动画
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.animate-on-scroll').forEach(function(el) {
    observer.observe(el);
  });

  // 平滑滚动
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // 表单提交
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('感谢您的留言！我们会尽快与您联系。');
      this.reset();
    });
  }
});
`
}

function generateHTML(page, allPages, globalStyles) {
  const isSubPage = page.path !== 'index.html'
  const basePath = isSubPage ? '../' : './'
  
  // 生成导航
  const navHTML = allPages.map(p => {
    const href = p.path === 'index.html' ? (isSubPage ? '../index.html' : 'index.html') : (isSubPage ? '../' + p.path : p.path)
    return `<a href="${href}">${p.name}</a>`
  }).join('\n          ')

  // 生成各个组件块的 HTML
  const blocksHTML = page.blocks.map(block => generateBlockHTML(block, globalStyles, allPages, isSubPage)).join('\n\n  ')

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${page.name}</title>
  <link rel="stylesheet" href="${basePath}css/style.css">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
</head>
<body>
  ${blocksHTML}

  <script src="${basePath}js/main.js"></script>
</body>
</html>`
}

function generateBlockHTML(block, globalStyles, allPages, isSubPage) {
  const { type, props } = block
  const basePath = isSubPage ? '../' : './'
  
  switch (type) {
    case 'header':
      return `<!-- Header -->
  <header class="header" style="background-color: ${props.bgColor}; color: ${props.textColor};">
    <div class="container">
      <div class="logo">${props.logo}</div>
      <nav>
        ${props.navItems.map(item => `<a href="#">${item}</a>`).join('\n        ')}
      </nav>
    </div>
  </header>`

    case 'hero':
      const heroBg = props.bgImage 
        ? `background-image: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('${props.bgImage}');`
        : `background-color: ${props.bgColor};`
      return `<!-- Hero Section -->
  <section class="hero ${props.animation}" style="${heroBg} color: ${props.textColor}; min-height: ${props.height};">
    <h1>${props.title}</h1>
    <p>${props.subtitle}</p>
    <a href="${props.buttonLink}" class="btn btn-primary">${props.buttonText}</a>
  </section>`

    case 'features':
      return `<!-- Features Section -->
  <section class="section" style="background-color: ${props.bgColor}; color: ${props.textColor};">
    <div class="container">
      <div class="section-header">
        <h2>${props.title}</h2>
        <p>${props.subtitle}</p>
      </div>
      <div class="features-grid cols-${props.columns}">
        ${props.items.map(item => `
        <div class="feature-item">
          <div class="icon">${item.icon}</div>
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
        </div>`).join('')}
      </div>
    </div>
  </section>`

    case 'imageText':
      return `<!-- Image Text Section -->
  <section class="section" style="background-color: ${props.bgColor}; color: ${props.textColor};">
    <div class="container">
      <div class="image-text ${props.imagePosition === 'right' ? 'reverse' : ''}">
        <img src="${props.image}" alt="${props.title}">
        <div class="image-text-content">
          <h2>${props.title}</h2>
          <p>${props.text}</p>
          ${props.buttonText ? `<a href="${props.buttonLink}" class="btn btn-primary">${props.buttonText}</a>` : ''}
        </div>
      </div>
    </div>
  </section>`

    case 'cards':
      return `<!-- Cards Section -->
  <section class="section" style="background-color: ${props.bgColor}; color: ${props.textColor};">
    <div class="container">
      ${props.title ? `
      <div class="section-header">
        <h2>${props.title}</h2>
        ${props.subtitle ? `<p>${props.subtitle}</p>` : ''}
      </div>` : ''}
      <div class="cards-grid cols-${props.columns}">
        ${props.items.map(item => `
        <div class="card">
          <img src="${item.image}" alt="${item.title}">
          <div class="card-content">
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
          </div>
        </div>`).join('')}
      </div>
    </div>
  </section>`

    case 'cta':
      return `<!-- CTA Section -->
  <section class="cta" style="background-color: ${props.bgColor}; color: ${props.textColor};">
    <div class="container">
      <h2>${props.title}</h2>
      <p>${props.subtitle}</p>
      <a href="${props.buttonLink}" class="btn btn-primary">${props.buttonText}</a>
    </div>
  </section>`

    case 'contact':
      return `<!-- Contact Section -->
  <section class="section" id="contact" style="background-color: ${props.bgColor}; color: ${props.textColor};">
    <div class="container">
      <div class="section-header">
        <h2>${props.title}</h2>
        <p>${props.subtitle}</p>
      </div>
      <div class="contact-wrapper">
        <div class="contact-info">
          <h3>联系方式</h3>
          <p>📧 ${props.email}</p>
          <p>📞 ${props.phone}</p>
          <p>📍 ${props.address}</p>
        </div>
        ${props.showForm ? `
        <form class="contact-form">
          <input type="text" placeholder="您的姓名" required>
          <input type="email" placeholder="您的邮箱" required>
          <textarea placeholder="留言内容" required></textarea>
          <button type="submit" class="btn btn-primary">发送消息</button>
        </form>` : ''}
      </div>
    </div>
  </section>`

    case 'footer':
      return `<!-- Footer -->
  <footer class="footer" style="background-color: ${props.bgColor}; color: ${props.textColor};">
    <div class="container">
      <div class="footer-content">
        <div class="logo">${props.logo}</div>
        <div class="footer-links">
          ${props.links.map(link => `<a href="${link.url}">${link.text}</a>`).join('\n          ')}
        </div>
      </div>
      <div class="footer-bottom">
        <p>${props.copyright}</p>
        <div class="social-links">
          ${props.socials.map(s => `<a href="${s.url}">${s.icon}</a>`).join('\n          ')}
        </div>
      </div>
    </div>
  </footer>`

    default:
      return ''
  }
}

function generateReadme() {
  return `# 导出的网站项目

## 文件结构

\`\`\`
├── index.html          # 首页
├── css/
│   └── style.css       # 样式文件
├── js/
│   └── main.js         # 交互脚本
└── [其他页面]/
    └── index.html      # 子页面
\`\`\`

## 使用方法

1. 解压文件
2. 直接在浏览器中打开 index.html 即可预览
3. 如需部署，上传所有文件到服务器即可

## 自定义

- 修改 \`css/style.css\` 中的 CSS 变量可快速更改主题色
- 修改 HTML 文件中的文案和图片链接
- 修改 \`js/main.js\` 添加更多交互功能

---
由 Website Builder 生成
`
}
