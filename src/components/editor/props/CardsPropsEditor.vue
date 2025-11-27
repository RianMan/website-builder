<template>
  <div class="props-editor">
    <div class="prop-group">
      <label>标题（留空隐藏）</label>
      <input type="text" :value="props.title" @input="update('title', $event.target.value)" />
    </div>
    
    <div class="prop-group">
      <label>副标题</label>
      <input type="text" :value="props.subtitle" @input="update('subtitle', $event.target.value)" />
    </div>
    
    <div class="prop-group">
      <label>列数</label>
      <select :value="props.columns" @change="update('columns', parseInt($event.target.value))">
        <option :value="2">2 列</option>
        <option :value="3">3 列</option>
        <option :value="4">4 列</option>
      </select>
    </div>
    
    <div class="prop-group">
      <label>背景颜色</label>
      <div class="color-input">
        <input type="color" :value="props.bgColor" @input="update('bgColor', $event.target.value)" />
        <input type="text" :value="props.bgColor" @input="update('bgColor', $event.target.value)" />
      </div>
    </div>
    
    <div class="prop-group">
      <label>文字颜色</label>
      <div class="color-input">
        <input type="color" :value="props.textColor" @input="update('textColor', $event.target.value)" />
        <input type="text" :value="props.textColor" @input="update('textColor', $event.target.value)" />
      </div>
    </div>
    
    <div class="items-section">
      <label>卡片项目</label>
      <div v-for="(item, index) in props.items" :key="index" class="item-card">
        <div class="item-header">
          <span>卡片 {{ index + 1 }}</span>
          <button class="delete-btn" @click="removeItem(index)">×</button>
        </div>
        <input type="text" :value="item.image" @input="updateItem(index, 'image', $event.target.value)" placeholder="图片 URL" />
        <input type="text" :value="item.title" @input="updateItem(index, 'title', $event.target.value)" placeholder="标题" />
        <input type="text" :value="item.desc" @input="updateItem(index, 'desc', $event.target.value)" placeholder="描述" />
      </div>
      <button class="add-btn" @click="addItem">+ 添加卡片</button>
    </div>
  </div>
</template>

<script setup>
const props = defineProps(['props'])
const emit = defineEmits(['update'])

const update = (key, value) => {
  emit('update', { [key]: value })
}

const updateItem = (index, key, value) => {
  const newItems = [...props.props.items]
  newItems[index] = { ...newItems[index], [key]: value }
  emit('update', { items: newItems })
}

const addItem = () => {
  const newItems = [...props.props.items, { 
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400', 
    title: '新卡片', 
    desc: '卡片描述' 
  }]
  emit('update', { items: newItems })
}

const removeItem = (index) => {
  const newItems = props.props.items.filter((_, i) => i !== index)
  emit('update', { items: newItems })
}
</script>

<style scoped>
.props-editor {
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
.prop-group select:focus {
  outline: none;
  border-color: #3b82f6;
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

.items-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.items-section > label {
  font-size: 12px;
  color: #888;
}

.item-card {
  background: #252525;
  border-radius: 8px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  color: #666;
}

.delete-btn {
  background: none;
  border: none;
  color: #ef4444;
  font-size: 18px;
  cursor: pointer;
  padding: 0 4px;
}

.item-card input {
  width: 100%;
  padding: 8px 10px;
  background: #1a1a1a;
  border: 1px solid #333;
  border-radius: 4px;
  color: white;
  font-size: 13px;
}

.item-card input:focus {
  outline: none;
  border-color: #3b82f6;
}

.add-btn {
  padding: 10px;
  background: transparent;
  border: 1px dashed #444;
  border-radius: 6px;
  color: #888;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}

.add-btn:hover {
  border-color: #3b82f6;
  color: #3b82f6;
}
</style>
