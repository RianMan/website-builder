<template>
  <div class="property-panel">
    <template v-if="selectedBlock">
      <h3 class="panel-title">{{ getBlockName(selectedBlock.type) }} 属性</h3>
      
      <div class="prop-section">
        <component 
          :is="getPropsEditor(selectedBlock.type)"
          :props="selectedBlock.props"
          @update="handleUpdate"
        />
      </div>
    </template>
    
    <template v-else>
      <div class="no-selection">
        <div class="no-selection-icon">👆</div>
        <p>点击画布中的组件进行编辑</p>
      </div>
      
      <div class="panel-divider"></div>
      
      <h3 class="panel-title">全局样式</h3>
      
      <div class="prop-section">
        <div class="prop-group">
          <label>主色调</label>
          <div class="color-input">
            <input type="color" v-model="globalStyles.primaryColor" />
            <input type="text" v-model="globalStyles.primaryColor" />
          </div>
        </div>
        
        <div class="prop-group">
          <label>辅助色</label>
          <div class="color-input">
            <input type="color" v-model="globalStyles.secondaryColor" />
            <input type="text" v-model="globalStyles.secondaryColor" />
          </div>
        </div>
        
        <div class="prop-group">
          <label>文字颜色</label>
          <div class="color-input">
            <input type="color" v-model="globalStyles.textColor" />
            <input type="text" v-model="globalStyles.textColor" />
          </div>
        </div>
        
        <div class="prop-group">
          <label>背景颜色</label>
          <div class="color-input">
            <input type="color" v-model="globalStyles.bgColor" />
            <input type="text" v-model="globalStyles.bgColor" />
          </div>
        </div>
        
        <div class="prop-group">
          <label>字体</label>
          <select v-model="globalStyles.fontFamily">
            <option value="Inter, sans-serif">Inter</option>
            <option value="'Noto Sans SC', sans-serif">思源黑体</option>
            <option value="system-ui, sans-serif">系统默认</option>
            <option value="Georgia, serif">Georgia</option>
          </select>
        </div>
      </div>
      
      <div class="panel-divider"></div>
      
      <button class="reset-btn" @click="resetAll">
        🔄 重置所有数据
      </button>
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { usePageStore } from '../../composables/usePageStore'

// 属性编辑器组件
import HeaderPropsEditor from './props/HeaderPropsEditor.vue'
import HeroPropsEditor from './props/HeroPropsEditor.vue'
import FeaturesPropsEditor from './props/FeaturesPropsEditor.vue'
import ImageTextPropsEditor from './props/ImageTextPropsEditor.vue'
import CardsPropsEditor from './props/CardsPropsEditor.vue'
import CtaPropsEditor from './props/CtaPropsEditor.vue'
import ContactPropsEditor from './props/ContactPropsEditor.vue'
import FooterPropsEditor from './props/FooterPropsEditor.vue'

const { globalStyles, selectedBlockId, getSelectedBlock, updateBlockProps, resetAll } = usePageStore()

const selectedBlock = computed(() => getSelectedBlock())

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

const propsEditors = {
  header: HeaderPropsEditor,
  hero: HeroPropsEditor,
  features: FeaturesPropsEditor,
  imageText: ImageTextPropsEditor,
  cards: CardsPropsEditor,
  cta: CtaPropsEditor,
  contact: ContactPropsEditor,
  footer: FooterPropsEditor
}

const getBlockName = (type) => blockNames[type] || type
const getPropsEditor = (type) => propsEditors[type]

const handleUpdate = (newProps) => {
  if (selectedBlockId.value) {
    updateBlockProps(selectedBlockId.value, newProps)
  }
}
</script>

<style scoped>
.property-panel {
  width: 300px;
  background: #1a1a1a;
  border-left: 1px solid #2a2a2a;
  padding: 16px;
  overflow-y: auto;
  flex-shrink: 0;
}

.panel-title {
  font-size: 12px;
  text-transform: uppercase;
  color: #888;
  margin-bottom: 16px;
  letter-spacing: 0.5px;
}

.no-selection {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 20px;
  color: #666;
  text-align: center;
}

.no-selection-icon {
  font-size: 32px;
  margin-bottom: 12px;
  opacity: 0.5;
}

.no-selection p {
  font-size: 14px;
}

.panel-divider {
  height: 1px;
  background: #2a2a2a;
  margin: 20px 0;
}

.prop-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.prop-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.prop-group label {
  font-size: 12px;
  color: #888;
}

.prop-group input[type="text"],
.prop-group input[type="number"],
.prop-group textarea,
.prop-group select {
  width: 100%;
  padding: 10px 12px;
  background: #252525;
  border: 1px solid #333;
  border-radius: 6px;
  color: white;
  font-size: 14px;
}

.prop-group input:focus,
.prop-group textarea:focus,
.prop-group select:focus {
  outline: none;
  border-color: #3b82f6;
}

.prop-group textarea {
  min-height: 80px;
  resize: vertical;
}

.color-input {
  display: flex;
  gap: 8px;
}

.color-input input[type="color"] {
  width: 40px;
  height: 38px;
  padding: 2px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  background: #252525;
}

.color-input input[type="text"] {
  flex: 1;
}

.reset-btn {
  width: 100%;
  padding: 12px;
  background: #ef4444;
  border: none;
  border-radius: 6px;
  color: white;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.2s;
}

.reset-btn:hover {
  background: #dc2626;
}
</style>
