<template>
  <div 
    class="hero-block" 
    :style="heroStyle"
  >
    <h1>{{ props.title }}</h1>
    <p>{{ props.subtitle }}</p>
    <a href="#" class="btn" :style="{ backgroundColor: globalStyles.primaryColor }">
      {{ props.buttonText }}
    </a>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const { props, globalStyles } = defineProps(['props', 'globalStyles'])

const heroStyle = computed(() => {
  const style = {
    color: props.textColor,
    minHeight: props.height
  }
  
  if (props.bgImage) {
    style.backgroundImage = `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('${props.bgImage}')`
    style.backgroundSize = 'cover'
    style.backgroundPosition = 'center'
  } else {
    style.backgroundColor = props.bgColor
  }
  
  return style
})
</script>

<style scoped>
.hero-block {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 60px 24px;
}

h1 {
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 16px;
}

p {
  font-size: 16px;
  margin-bottom: 24px;
  opacity: 0.9;
}

.btn {
  display: inline-block;
  padding: 12px 28px;
  border-radius: 8px;
  font-weight: 600;
  text-decoration: none;
  color: white;
  font-size: 14px;
}
</style>
