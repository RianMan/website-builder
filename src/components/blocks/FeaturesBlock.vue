<template>
  <div class="features-block" :style="{ backgroundColor: props.bgColor, color: props.textColor }">
    <div class="container">
      <div class="section-header">
        <h2>{{ props.title }}</h2>
        <p>{{ props.subtitle }}</p>
      </div>
      <div class="features-grid" :class="`cols-${props.columns}`">
        <div v-for="item in props.items" :key="item.title" class="feature-item">
          <div class="icon">{{ item.icon }}</div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.desc }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps(['props', 'globalStyles'])
</script>

<style scoped>
.features-block {
  padding: 60px 24px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.section-header {
  text-align: center;
  margin-bottom: 40px;
}

.section-header h2 {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 12px;
}

.section-header p {
  font-size: 14px;
  opacity: 0.8;
}

.features-grid {
  display: grid;
  gap: 24px;
}

.features-grid.cols-2 { grid-template-columns: repeat(2, 1fr); }
.features-grid.cols-3 { grid-template-columns: repeat(3, 1fr); }
.features-grid.cols-4 { grid-template-columns: repeat(4, 1fr); }

.feature-item {
  text-align: center;
  padding: 24px;
}

.feature-item .icon {
  font-size: 36px;
  margin-bottom: 12px;
}

.feature-item h3 {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 8px;
}

.feature-item p {
  font-size: 13px;
  opacity: 0.8;
}
</style>
