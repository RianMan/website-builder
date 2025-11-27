<template>
  <div class="component-panel">
    <h3 class="panel-title">组件库</h3>
    
    <div class="component-list">
      <div
        v-for="comp in components"
        :key="comp.type"
        class="component-item"
        draggable="true"
        @dragstart="onDragStart($event, comp.type)"
        @click="addBlock(comp.type)"
      >
        <span class="comp-icon">{{ comp.icon }}</span>
        <span class="comp-name">{{ comp.name }}</span>
      </div>
    </div>
    
    <div class="panel-divider"></div>
    
    <h3 class="panel-title">页面管理</h3>
    
    <div class="page-list">
      <div
        v-for="page in pages"
        :key="page.id"
        class="page-item"
        :class="{ active: page.id === currentPageId }"
        @click="switchPage(page.id)"
      >
        <span class="page-name">{{ page.name }}</span>
        <button
          v-if="pages.length > 1"
          class="page-delete"
          @click.stop="deletePage(page.id)"
        >×</button>
      </div>
    </div>
    
    <button class="add-page-btn" @click="showAddPage = true">
      + 添加页面
    </button>
    
    <!-- 添加页面弹窗 -->
    <div v-if="showAddPage" class="modal-overlay" @click="showAddPage = false">
      <div class="modal" @click.stop>
        <h4>添加新页面</h4>
        <input
          v-model="newPageName"
          type="text"
          placeholder="页面名称"
          @keyup.enter="handleAddPage"
        />
        <div class="modal-actions">
          <button class="btn-cancel" @click="showAddPage = false">取消</button>
          <button class="btn-confirm" @click="handleAddPage">确定</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { usePageStore } from '../../composables/usePageStore'

const { pages, currentPageId, addPage, deletePage, switchPage, addBlock } = usePageStore()

const showAddPage = ref(false)
const newPageName = ref('')

const components = [
  { type: 'header', name: '导航头部', icon: '📌' },
  { type: 'hero', name: 'Hero横幅', icon: '🎯' },
  { type: 'features', name: '特性列表', icon: '⭐' },
  { type: 'imageText', name: '图文混排', icon: '🖼️' },
  { type: 'cards', name: '卡片网格', icon: '📦' },
  { type: 'cta', name: '行动号召', icon: '📢' },
  { type: 'contact', name: '联系我们', icon: '📧' },
  { type: 'footer', name: '页脚', icon: '📋' }
]

const onDragStart = (event, type) => {
  event.dataTransfer.setData('blockType', type)
}

const handleAddPage = () => {
  if (newPageName.value.trim()) {
    addPage(newPageName.value.trim())
    newPageName.value = ''
    showAddPage.value = false
  }
}
</script>

<style scoped>
.component-panel {
  width: 240px;
  background: #1a1a1a;
  border-right: 1px solid #2a2a2a;
  padding: 16px;
  overflow-y: auto;
  flex-shrink: 0;
}

.panel-title {
  font-size: 12px;
  text-transform: uppercase;
  color: #888;
  margin-bottom: 12px;
  letter-spacing: 0.5px;
}

.component-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.component-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  background: #252525;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  border: 1px solid transparent;
}

.component-item:hover {
  background: #303030;
  border-color: #3b82f6;
}

.comp-icon {
  font-size: 18px;
}

.comp-name {
  font-size: 14px;
  color: #ccc;
}

.panel-divider {
  height: 1px;
  background: #2a2a2a;
  margin: 20px 0;
}

.page-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.page-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  background: #252525;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
}

.page-item:hover {
  background: #303030;
}

.page-item.active {
  background: #3b82f6;
}

.page-name {
  font-size: 14px;
}

.page-delete {
  background: none;
  border: none;
  color: #888;
  font-size: 16px;
  cursor: pointer;
  padding: 0 4px;
  line-height: 1;
}

.page-delete:hover {
  color: #ef4444;
}

.add-page-btn {
  width: 100%;
  padding: 10px;
  margin-top: 8px;
  background: transparent;
  border: 1px dashed #444;
  border-radius: 6px;
  color: #888;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.add-page-btn:hover {
  border-color: #3b82f6;
  color: #3b82f6;
}

/* Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: #1a1a1a;
  border-radius: 12px;
  padding: 24px;
  width: 300px;
}

.modal h4 {
  margin: 0 0 16px;
  font-size: 16px;
}

.modal input {
  width: 100%;
  padding: 10px 12px;
  background: #252525;
  border: 1px solid #333;
  border-radius: 6px;
  color: white;
  font-size: 14px;
}

.modal input:focus {
  outline: none;
  border-color: #3b82f6;
}

.modal-actions {
  display: flex;
  gap: 12px;
  margin-top: 16px;
  justify-content: flex-end;
}

.btn-cancel, .btn-confirm {
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  border: none;
}

.btn-cancel {
  background: #333;
  color: #ccc;
}

.btn-confirm {
  background: #3b82f6;
  color: white;
}
</style>
