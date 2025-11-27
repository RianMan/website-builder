<template>
  <div class="props-editor">
    <div class="prop-group">
      <label>标题</label>
      <input type="text" :value="props.title" @input="update('title', $event.target.value)" />
    </div>
    
    <div class="prop-group">
      <label>副标题</label>
      <input type="text" :value="props.subtitle" @input="update('subtitle', $event.target.value)" />
    </div>
    
    <div class="prop-group">
      <label>邮箱</label>
      <input type="text" :value="props.email" @input="update('email', $event.target.value)" />
    </div>
    
    <div class="prop-group">
      <label>电话</label>
      <input type="text" :value="props.phone" @input="update('phone', $event.target.value)" />
    </div>
    
    <div class="prop-group">
      <label>地址</label>
      <input type="text" :value="props.address" @input="update('address', $event.target.value)" />
    </div>
    
    <div class="prop-group">
      <label class="checkbox-label">
        <input type="checkbox" :checked="props.showForm" @change="update('showForm', $event.target.checked)" />
        显示联系表单
      </label>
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
