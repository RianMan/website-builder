<template>
  <div class="props-editor">
    <div class="prop-group">
      <label>Logo 文字</label>
      <input type="text" :value="props.logo" @input="update('logo', $event.target.value)" />
    </div>
    
    <div class="prop-group">
      <label>版权信息</label>
      <input type="text" :value="props.copyright" @input="update('copyright', $event.target.value)" />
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
      <label>页脚链接</label>
      <div v-for="(link, index) in props.links" :key="index" class="item-card">
        <div class="item-header">
          <span>链接 {{ index + 1 }}</span>
          <button class="delete-btn" @click="removeLink(index)">×</button>
        </div>
        <input type="text" :value="link.text" @input="updateLink(index, 'text', $event.target.value)" placeholder="链接文字" />
        <input type="text" :value="link.url" @input="updateLink(index, 'url', $event.target.value)" placeholder="链接地址" />
      </div>
      <button class="add-btn" @click="addLink">+ 添加链接</button>
    </div>
    
    <div class="items-section">
      <label>社交媒体</label>
      <div v-for="(social, index) in props.socials" :key="index" class="item-card">
        <div class="item-header">
          <span>社交 {{ index + 1 }}</span>
          <button class="delete-btn" @click="removeSocial(index)">×</button>
        </div>
        <input type="text" :value="social.icon" @input="updateSocial(index, 'icon', $event.target.value)" placeholder="图标/名称" />
        <input type="text" :value="social.url" @input="updateSocial(index, 'url', $event.target.value)" placeholder="链接地址" />
      </div>
      <button class="add-btn" @click="addSocial">+ 添加社交</button>
    </div>
  </div>
</template>

<script setup>
const props = defineProps(['props'])
const emit = defineEmits(['update'])

const update = (key, value) => {
  emit('update', { [key]: value })
}

// Links
const updateLink = (index, key, value) => {
  const newLinks = [...props.props.links]
  newLinks[index] = { ...newLinks[index], [key]: value }
  emit('update', { links: newLinks })
}

const addLink = () => {
  const newLinks = [...props.props.links, { text: '新链接', url: '#' }]
  emit('update', { links: newLinks })
}

const removeLink = (index) => {
  const newLinks = props.props.links.filter((_, i) => i !== index)
  emit('update', { links: newLinks })
}

// Socials
const updateSocial = (index, key, value) => {
  const newSocials = [...props.props.socials]
  newSocials[index] = { ...newSocials[index], [key]: value }
  emit('update', { socials: newSocials })
}

const addSocial = () => {
  const newSocials = [...props.props.socials, { icon: '📱', url: '#' }]
  emit('update', { socials: newSocials })
}

const removeSocial = (index) => {
  const newSocials = props.props.socials.filter((_, i) => i !== index)
  emit('update', { socials: newSocials })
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

.prop-group input[type="text"] {
  width: 100%;
  padding: 10px 12px;
  background: #252525;
  border: 1px solid #333;
  border-radius: 6px;
  color: white;
  font-size: 14px;
}

.prop-group input:focus {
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
