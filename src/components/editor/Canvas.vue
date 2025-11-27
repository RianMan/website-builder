<template>
  <div class="canvas-wrapper">
    <div class="canvas-toolbar">
      <span class="page-indicator">{{ getCurrentPage()?.name || '首页' }}</span>
      <div class="toolbar-actions">
        <button class="toolbar-btn" @click="handlePreview" title="预览">
          👁️ 预览
        </button>
        <button class="toolbar-btn primary" @click="handleExport" title="导出">
          📦 导出代码
        </button>
      </div>
    </div>
    
    <div 
      class="canvas"
      @dragover.prevent
      @drop="onDrop"
    >
      <div v-if="blocks.length === 0" class="empty-state">
        <div class="empty-icon">📦</div>
        <p>从左侧拖入或点击组件开始构建</p>
      </div>
      
      <draggable
        v-else
        v-model="blocks"
        item-key="id"
        ghost-class="sortable-ghost"
        handle=".block-handle"
        animation="200"
      >
        <template #item="{ element }">
          <div 
            class="block-wrapper"
            :class="{ selected: element.id === selectedBlockId }"
            @click="selectBlock(element.id)"
          >
            <div class="block-toolbar">
              <span class="block-handle">⋮⋮</span>
              <span class="block-type">{{ getBlockName(element.type) }}</span>
              <div class="block-actions">
                <button @click.stop="duplicateBlock(element.id)" title="复制">📋</button>
                <button @click.stop="deleteBlock(element.id)" title="删除">🗑️</button>
              </div>
            </div>
            <div class="block-preview">
              <component 
                :is="getBlockComponent(element.type)"
                :props="element.props"
                :globalStyles="globalStyles"
              />
            </div>
          </div>
        </template>
      </draggable>
    </div>
    
    <!-- 预览弹窗 -->
    <div v-if="showPreview" class="preview-overlay" @click="showPreview = false">
      <div class="preview-container" @click.stop>
        <div class="preview-header">
          <span>页面预览</span>
          <button @click="showPreview = false">×</button>
        </div>
        <iframe 
          :srcdoc="previewHTML" 
          class="preview-iframe"
        ></iframe>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import draggable from 'vuedraggable'
import { usePageStore } from '../../composables/usePageStore'
import { useExport } from '../../composables/useExport'

// Block preview components
import HeaderBlock from '../blocks/HeaderBlock.vue'
import HeroBlock from '../blocks/HeroBlock.vue'
import FeaturesBlock from '../blocks/FeaturesBlock.vue'
import ImageTextBlock from '../blocks/ImageTextBlock.vue'
import CardsBlock from '../blocks/CardsBlock.vue'
import CtaBlock from '../blocks/CtaBlock.vue'
import ContactBlock from '../blocks/ContactBlock.vue'
import FooterBlock from '../blocks/FooterBlock.vue'

const { 
  pages, 
  globalStyles, 
  selectedBlockId, 
  getCurrentPage,
  getCurrentBlocks,
  addBlock, 
  deleteBlock, 
  duplicateBlock 
} = usePageStore()

const { exportProject } = useExport()

const showPreview = ref(false)
const previewHTML = ref('')

// 使用 computed 来追踪 blocks，并通过 set 来更新
const blocks = computed({
  get: () => getCurrentBlocks(),
  set: (newBlocks) => {
    const page = getCurrentPage()
    if (page) {
      page.blocks = newBlocks
    }
  }
})

const blockComponents = {
  header: HeaderBlock,
  hero: HeroBlock,
  features: FeaturesBlock,
  imageText: ImageTextBlock,
  cards: CardsBlock,
  cta: CtaBlock,
  contact: ContactBlock,
  footer: FooterBlock
}

const blockNames = {
  header: '导航头部',
  hero: 'Hero横幅',
  features: '特性列表',
  imageText: '图文混排',
  cards: '卡片网格',
  cta: '行动号召',
  contact: '联系我们',
  footer: '页脚'
}

const getBlockComponent = (type) => blockComponents[type]
const getBlockName = (type) => blockNames[type] || type

const selectBlock = (id) => {
  selectedBlockId.value = id
}

const onDrop = (event) => {
  const type = event.dataTransfer.getData('blockType')
  if (type) {
    addBlock(type)
  }
}

const handlePreview = () => {
  // 生成预览 HTML
  previewHTML.value = generatePreviewHTML()
  showPreview.value = true
}

const handleExport = () => {
  exportProject(pages.value, globalStyles.value)
}

const generatePreviewHTML = () => {
  const page = getCurrentPage()
  if (!page) return ''
  
  let blocksHTML = page.blocks.map(block => {
    return generateBlockPreviewHTML(block)
  }).join('\n')
  
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: ${globalStyles.value.fontFamily}; }
    .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
    .header { padding: 16px 0; }
    .header .container { display: flex; justify-content: space-between; align-items: center; }
    .header .logo { font-size: 24px; font-weight: 700; }
    .header nav { display: flex; gap: 32px; }
    .header nav a { text-decoration: none; color: inherit; font-weight: 500; }
    .hero { display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; padding: 80px 20px; background-size: cover; background-position: center; }
    .hero h1 { font-size: 48px; font-weight: 700; margin-bottom: 24px; }
    .hero p { font-size: 20px; margin-bottom: 32px; opacity: 0.9; }
    .btn { display: inline-block; padding: 14px 32px; border-radius: 8px; font-weight: 600; text-decoration: none; transition: all 0.3s; }
    .btn-primary { background: ${globalStyles.value.primaryColor}; color: white; }
    .section { padding: 80px 0; }
    .section-header { text-align: center; margin-bottom: 48px; }
    .section-header h2 { font-size: 36px; font-weight: 700; margin-bottom: 16px; }
    .section-header p { font-size: 18px; opacity: 0.8; }
    .features-grid { display: grid; gap: 32px; }
    .features-grid.cols-2 { grid-template-columns: repeat(2, 1fr); }
    .features-grid.cols-3 { grid-template-columns: repeat(3, 1fr); }
    .features-grid.cols-4 { grid-template-columns: repeat(4, 1fr); }
    .feature-item { text-align: center; padding: 32px; }
    .feature-item .icon { font-size: 48px; margin-bottom: 16px; }
    .feature-item h3 { font-size: 20px; margin-bottom: 12px; }
    .feature-item p { opacity: 0.8; }
    .image-text { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; }
    .image-text.reverse { direction: rtl; }
    .image-text.reverse > * { direction: ltr; }
    .image-text img { border-radius: 12px; max-width: 100%; }
    .image-text-content h2 { font-size: 32px; margin-bottom: 16px; }
    .image-text-content p { margin-bottom: 24px; opacity: 0.8; }
    .cards-grid { display: grid; gap: 24px; }
    .cards-grid.cols-2 { grid-template-columns: repeat(2, 1fr); }
    .cards-grid.cols-3 { grid-template-columns: repeat(3, 1fr); }
    .cards-grid.cols-4 { grid-template-columns: repeat(4, 1fr); }
    .card { background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
    .card img { width: 100%; height: 200px; object-fit: cover; }
    .card-content { padding: 24px; }
    .card h3 { font-size: 20px; margin-bottom: 8px; }
    .card p { opacity: 0.7; }
    .cta { text-align: center; padding: 80px 20px; }
    .cta h2 { font-size: 36px; margin-bottom: 16px; }
    .cta p { font-size: 18px; margin-bottom: 32px; opacity: 0.9; }
    .contact-wrapper { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; }
    .contact-info h3 { font-size: 24px; margin-bottom: 24px; }
    .contact-info p { margin-bottom: 16px; }
    .contact-form input, .contact-form textarea { width: 100%; padding: 14px; border: 1px solid #e5e7eb; border-radius: 8px; margin-bottom: 16px; font-size: 16px; }
    .contact-form textarea { min-height: 120px; }
    .footer { padding: 48px 0 24px; }
    .footer-content { display: flex; justify-content: space-between; align-items: center; padding-bottom: 24px; border-bottom: 1px solid rgba(255,255,255,0.1); margin-bottom: 24px; }
    .footer .logo { font-size: 24px; font-weight: 700; }
    .footer-links { display: flex; gap: 24px; }
    .footer-links a { text-decoration: none; color: inherit; }
    .footer-bottom { display: flex; justify-content: space-between; align-items: center; font-size: 14px; opacity: 0.7; }
    .social-links { display: flex; gap: 16px; }
  </style>
</head>
<body>
  ${blocksHTML}
</body>
</html>`
}

const generateBlockPreviewHTML = (block) => {
  const { type, props } = block
  
  switch (type) {
    case 'header':
      return `<header class="header" style="background-color: ${props.bgColor}; color: ${props.textColor};">
        <div class="container">
          <div class="logo">${props.logo}</div>
          <nav>${props.navItems.map(item => `<a href="#">${item}</a>`).join('')}</nav>
        </div>
      </header>`
    case 'hero':
      const heroBg = props.bgImage 
        ? `background-image: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('${props.bgImage}');`
        : `background-color: ${props.bgColor};`
      return `<section class="hero" style="${heroBg} color: ${props.textColor}; min-height: ${props.height};">
        <h1>${props.title}</h1>
        <p>${props.subtitle}</p>
        <a href="${props.buttonLink}" class="btn btn-primary">${props.buttonText}</a>
      </section>`
    case 'features':
      return `<section class="section" style="background-color: ${props.bgColor}; color: ${props.textColor};">
        <div class="container">
          <div class="section-header">
            <h2>${props.title}</h2>
            <p>${props.subtitle}</p>
          </div>
          <div class="features-grid cols-${props.columns}">
            ${props.items.map(item => `<div class="feature-item"><div class="icon">${item.icon}</div><h3>${item.title}</h3><p>${item.desc}</p></div>`).join('')}
          </div>
        </div>
      </section>`
    case 'imageText':
      return `<section class="section" style="background-color: ${props.bgColor}; color: ${props.textColor};">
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
      return `<section class="section" style="background-color: ${props.bgColor}; color: ${props.textColor};">
        <div class="container">
          ${props.title ? `<div class="section-header"><h2>${props.title}</h2>${props.subtitle ? `<p>${props.subtitle}</p>` : ''}</div>` : ''}
          <div class="cards-grid cols-${props.columns}">
            ${props.items.map(item => `<div class="card"><img src="${item.image}" alt="${item.title}"><div class="card-content"><h3>${item.title}</h3><p>${item.desc}</p></div></div>`).join('')}
          </div>
        </div>
      </section>`
    case 'cta':
      return `<section class="cta" style="background-color: ${props.bgColor}; color: ${props.textColor};">
        <div class="container">
          <h2>${props.title}</h2>
          <p>${props.subtitle}</p>
          <a href="${props.buttonLink}" class="btn btn-primary">${props.buttonText}</a>
        </div>
      </section>`
    case 'contact':
      return `<section class="section" style="background-color: ${props.bgColor}; color: ${props.textColor};">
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
            ${props.showForm ? `<form class="contact-form"><input type="text" placeholder="您的姓名"><input type="email" placeholder="您的邮箱"><textarea placeholder="留言内容"></textarea><button type="submit" class="btn btn-primary">发送消息</button></form>` : ''}
          </div>
        </div>
      </section>`
    case 'footer':
      return `<footer class="footer" style="background-color: ${props.bgColor}; color: ${props.textColor};">
        <div class="container">
          <div class="footer-content">
            <div class="logo">${props.logo}</div>
            <div class="footer-links">${props.links.map(link => `<a href="${link.url}">${link.text}</a>`).join('')}</div>
          </div>
          <div class="footer-bottom">
            <p>${props.copyright}</p>
            <div class="social-links">${props.socials.map(s => `<a href="${s.url}">${s.icon}</a>`).join('')}</div>
          </div>
        </div>
      </footer>`
    default:
      return ''
  }
}
</script>

<style scoped>
.canvas-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #0a0a0a;
  overflow: hidden;
}

.canvas-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  background: #1a1a1a;
  border-bottom: 1px solid #2a2a2a;
}

.page-indicator {
  font-size: 14px;
  color: #888;
}

.toolbar-actions {
  display: flex;
  gap: 12px;
}

.toolbar-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: #252525;
  border: 1px solid #333;
  border-radius: 6px;
  color: #ccc;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}

.toolbar-btn:hover {
  background: #303030;
  border-color: #444;
}

.toolbar-btn.primary {
  background: #3b82f6;
  border-color: #3b82f6;
  color: white;
}

.toolbar-btn.primary:hover {
  background: #2563eb;
}

.canvas {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 400px;
  color: #666;
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 16px;
  opacity: 0.5;
}

.empty-state p {
  font-size: 16px;
}

.block-wrapper {
  margin-bottom: 12px;
  border-radius: 8px;
  overflow: hidden;
  border: 2px solid transparent;
  transition: border-color 0.2s;
}

.block-wrapper:hover {
  border-color: #333;
}

.block-wrapper.selected {
  border-color: #3b82f6;
}

.block-toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  background: #1a1a1a;
}

.block-handle {
  cursor: grab;
  color: #666;
  font-size: 14px;
  user-select: none;
}

.block-type {
  font-size: 12px;
  color: #888;
  flex: 1;
}

.block-actions {
  display: flex;
  gap: 4px;
}

.block-actions button {
  background: none;
  border: none;
  padding: 4px 8px;
  cursor: pointer;
  opacity: 0.6;
  transition: opacity 0.2s;
}

.block-actions button:hover {
  opacity: 1;
}

.block-preview {
  background: white;
  min-height: 100px;
  overflow: hidden;
}

/* Preview Modal */
.preview-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 40px;
}

.preview-container {
  width: 100%;
  max-width: 1200px;
  height: 90vh;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.preview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background: #1a1a1a;
  color: white;
}

.preview-header button {
  background: none;
  border: none;
  color: white;
  font-size: 24px;
  cursor: pointer;
}

.preview-iframe {
  flex: 1;
  border: none;
  width: 100%;
}
</style>
