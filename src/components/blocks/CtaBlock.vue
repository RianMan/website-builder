<template>
  <div class="cta-block" :style="{ backgroundColor: props.bgColor, color: props.textColor }">
    <div class="container">
      <h2>{{ props.title }}</h2>
      <p>{{ props.subtitle }}</p>
      <a href="#" class="btn">{{ props.buttonText }}</a>
    </div>
  </div>
</template>

<script setup>
defineProps(['props', 'globalStyles'])
</script>

<style scoped>
.cta-block {
  padding: 60px 24px;
  text-align: center;
}

.container {
  max-width: 800px;
  margin: 0 auto;
}

h2 {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 12px;
}

p {
  font-size: 14px;
  margin-bottom: 24px;
  opacity: 0.9;
}

.btn {
  display: inline-block;
  padding: 12px 28px;
  background: white;
  color: #1f2937;
  border-radius: 8px;
  font-weight: 600;
  text-decoration: none;
  font-size: 14px;
}
</style>
