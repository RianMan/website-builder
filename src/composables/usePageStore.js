import { ref, watch } from 'vue'

// 默认页面数据
const defaultPages = [
  {
    id: 'home',
    name: '首页',
    path: 'index.html',
    blocks: []
  }
]

// 默认全局样式
const defaultGlobalStyles = {
  primaryColor: '#3b82f6',
  secondaryColor: '#10b981',
  textColor: '#1f2937',
  bgColor: '#ffffff',
  fontFamily: 'Inter, sans-serif'
}

// 从 localStorage 加载数据
const loadFromStorage = (key, defaultValue) => {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : defaultValue
  } catch {
    return defaultValue
  }
}

// 页面数据
const pages = ref(loadFromStorage('wb_pages', defaultPages))
const currentPageId = ref(loadFromStorage('wb_currentPageId', 'home'))
const globalStyles = ref(loadFromStorage('wb_globalStyles', defaultGlobalStyles))
const selectedBlockId = ref(null)

// 自动保存到 localStorage
watch(pages, (val) => {
  localStorage.setItem('wb_pages', JSON.stringify(val))
}, { deep: true })

watch(currentPageId, (val) => {
  localStorage.setItem('wb_currentPageId', JSON.stringify(val))
})

watch(globalStyles, (val) => {
  localStorage.setItem('wb_globalStyles', JSON.stringify(val))
}, { deep: true })

export function usePageStore() {
  // 获取当前页面
  const getCurrentPage = () => {
    return pages.value.find(p => p.id === currentPageId.value) || pages.value[0]
  }

  // 获取当前页面的 blocks
  const getCurrentBlocks = () => {
    const page = getCurrentPage()
    return page ? page.blocks : []
  }

  // 添加页面
  const addPage = (name) => {
    const id = 'page_' + Date.now()
    const path = name.toLowerCase().replace(/\s+/g, '-') + '/index.html'
    pages.value.push({
      id,
      name,
      path,
      blocks: []
    })
    currentPageId.value = id
    return id
  }

  // 删除页面
  const deletePage = (pageId) => {
    if (pages.value.length <= 1) return false
    const index = pages.value.findIndex(p => p.id === pageId)
    if (index > -1) {
      pages.value.splice(index, 1)
      if (currentPageId.value === pageId) {
        currentPageId.value = pages.value[0].id
      }
      return true
    }
    return false
  }

  // 切换页面
  const switchPage = (pageId) => {
    currentPageId.value = pageId
    selectedBlockId.value = null
  }

  // 添加组件块
  const addBlock = (blockType) => {
    const page = getCurrentPage()
    if (!page) return

    const block = createBlock(blockType)
    page.blocks.push(block)
    selectedBlockId.value = block.id
    return block.id
  }

  // 删除组件块
  const deleteBlock = (blockId) => {
    const page = getCurrentPage()
    if (!page) return

    const index = page.blocks.findIndex(b => b.id === blockId)
    if (index > -1) {
      page.blocks.splice(index, 1)
      if (selectedBlockId.value === blockId) {
        selectedBlockId.value = null
      }
    }
  }

  // 复制组件块
  const duplicateBlock = (blockId) => {
    const page = getCurrentPage()
    if (!page) return

    const block = page.blocks.find(b => b.id === blockId)
    if (block) {
      const newBlock = JSON.parse(JSON.stringify(block))
      newBlock.id = 'block_' + Date.now()
      const index = page.blocks.findIndex(b => b.id === blockId)
      page.blocks.splice(index + 1, 0, newBlock)
      selectedBlockId.value = newBlock.id
    }
  }

  // 获取选中的组件块
  const getSelectedBlock = () => {
    const page = getCurrentPage()
    if (!page || !selectedBlockId.value) return null
    return page.blocks.find(b => b.id === selectedBlockId.value)
  }

  // 更新组件块属性
  const updateBlockProps = (blockId, props) => {
    const page = getCurrentPage()
    if (!page) return

    const block = page.blocks.find(b => b.id === blockId)
    if (block) {
      Object.assign(block.props, props)
    }
  }

  // 重置数据
  const resetAll = () => {
    pages.value = JSON.parse(JSON.stringify(defaultPages))
    currentPageId.value = 'home'
    globalStyles.value = JSON.parse(JSON.stringify(defaultGlobalStyles))
    selectedBlockId.value = null
  }

  return {
    pages,
    currentPageId,
    globalStyles,
    selectedBlockId,
    getCurrentPage,
    getCurrentBlocks,
    addPage,
    deletePage,
    switchPage,
    addBlock,
    deleteBlock,
    duplicateBlock,
    getSelectedBlock,
    updateBlockProps,
    resetAll
  }
}

// 创建组件块的默认数据
function createBlock(type) {
  const id = 'block_' + Date.now()
  const defaults = {
    header: {
      type: 'header',
      props: {
        logo: 'YourLogo',
        navItems: ['首页', '关于我们', '服务', '联系'],
        bgColor: '#ffffff',
        textColor: '#1f2937',
        sticky: true
      }
    },
    hero: {
      type: 'hero',
      props: {
        title: '打造卓越数字体验',
        subtitle: '我们提供专业的解决方案，助力您的业务增长',
        buttonText: '立即开始',
        buttonLink: '#',
        bgImage: '',
        bgColor: '#1f2937',
        textColor: '#ffffff',
        animation: 'fadeIn',
        height: '600px'
      }
    },
    features: {
      type: 'features',
      props: {
        title: '我们的优势',
        subtitle: '为什么选择我们',
        items: [
          { icon: '🚀', title: '快速部署', desc: '高效的开发流程，快速上线' },
          { icon: '🔒', title: '安全可靠', desc: '多重安全保障，数据安全无忧' },
          { icon: '💡', title: '创新技术', desc: '采用最新技术栈，保持竞争力' },
          { icon: '🎯', title: '精准服务', desc: '专业团队，定制化解决方案' }
        ],
        bgColor: '#ffffff',
        textColor: '#1f2937',
        columns: 4
      }
    },
    imageText: {
      type: 'imageText',
      props: {
        title: '关于我们',
        text: '我们是一家专注于数字化转型的科技公司，拥有多年行业经验，致力于为客户提供最优质的服务和解决方案。',
        image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600',
        imagePosition: 'left',
        bgColor: '#f9fafb',
        textColor: '#1f2937',
        buttonText: '了解更多',
        buttonLink: '#'
      }
    },
    cards: {
      type: 'cards',
      props: {
        title: '我们的服务',
        subtitle: '',
        items: [
          { image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400', title: '网站开发', desc: '响应式网站设计与开发' },
          { image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400', title: '移动应用', desc: 'iOS/Android 应用开发' },
          { image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=400', title: '数据分析', desc: '商业智能与数据可视化' }
        ],
        bgColor: '#ffffff',
        textColor: '#1f2937',
        columns: 3
      }
    },
    cta: {
      type: 'cta',
      props: {
        title: '准备好开始了吗？',
        subtitle: '立即联系我们，获取免费咨询',
        buttonText: '联系我们',
        buttonLink: '#contact',
        bgColor: '#3b82f6',
        textColor: '#ffffff'
      }
    },
    contact: {
      type: 'contact',
      props: {
        title: '联系我们',
        subtitle: '有任何问题？随时与我们联系',
        email: 'contact@example.com',
        phone: '+86 123 4567 8900',
        address: '上海市浦东新区xxx路xxx号',
        bgColor: '#f9fafb',
        textColor: '#1f2937',
        showForm: true
      }
    },
    footer: {
      type: 'footer',
      props: {
        logo: 'YourLogo',
        copyright: '© 2024 YourCompany. All rights reserved.',
        links: [
          { text: '关于我们', url: '#' },
          { text: '服务条款', url: '#' },
          { text: '隐私政策', url: '#' }
        ],
        socials: [
          { icon: '微信', url: '#' },
          { icon: '微博', url: '#' }
        ],
        bgColor: '#1f2937',
        textColor: '#9ca3af'
      }
    }
  }

  return {
    id,
    ...defaults[type]
  }
}
