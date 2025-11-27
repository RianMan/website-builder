<template>
  <div class="props-editor">
    <div class="prop-group">
      <label>Logo 文字</label>
      <input type="text" :value="props.logo" @input="update('logo', $event.target.value)" />
    </div>
    
    <div class="prop-group">
      <label>导航菜单（每行一个）</label>
      <textarea
        :value="props.navItems.join('\n')"
        @input="update('navItems', $event.target.value.split('\n').filter(i => i.trim()))"
        rows="4"
      ></textarea>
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
    
    <div class="prop-group">
      <label class="checkbox-label">
        <input type="checkbox" :checked="props.sticky" @change="update('sticky', $event.target.checked)" />
        固定在顶部
      </label>
    </div>
  </div>
</template>

<script setup>
const props = defineProps(['props'])
const emit = defineEmits(['update'])

const update = (key, value) => {
  emit('update', { [key]: value })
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
.prop-group textarea {
  width: 100%;
  padding: 10px 12px;
  background: #252525;
  border: 1px solid #333;
  border-radius: 6px;
  color: white;
  font-size: 14px;
  font-family: inherit;
}

.prop-group input:focus,
.prop-group textarea:focus {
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

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.checkbox-label input[type="checkbox"] {
  width: 16px;
  height: 16px;
  cursor: pointer;
}
</style>
