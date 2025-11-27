<template>
  <div class="props-editor">
    <div class="prop-group">
      <label>标题</label>
      <input type="text" :value="props.title" @input="update('title', $event.target.value)" />
    </div>
    
    <div class="prop-group">
      <label>副标题</label>
      <textarea
        :value="props.subtitle"
        @input="update('subtitle', $event.target.value)"
        rows="2"
      ></textarea>
    </div>
    
    <div class="prop-group">
      <label>按钮文字</label>
      <input type="text" :value="props.buttonText" @input="update('buttonText', $event.target.value)" />
    </div>
    
    <div class="prop-group">
      <label>按钮链接</label>
      <input type="text" :value="props.buttonLink" @input="update('buttonLink', $event.target.value)" />
    </div>
    
    <div class="prop-group">
      <label>背景图片 URL</label>
      <input type="text" :value="props.bgImage" @input="update('bgImage', $event.target.value)" placeholder="留空使用纯色背景" />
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
      <label>高度</label>
      <input type="text" :value="props.height" @input="update('height', $event.target.value)" placeholder="600px" />
    </div>
    
    <div class="prop-group">
      <label>入场动画</label>
      <select :value="props.animation" @change="update('animation', $event.target.value)">
        <option value="none">无</option>
        <option value="fade-in">淡入</option>
        <option value="slide-up">上滑</option>
        <option value="slide-left">左滑</option>
        <option value="slide-right">右滑</option>
      </select>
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
.prop-group textarea,
.prop-group select {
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
.prop-group textarea:focus,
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
</style>
