<template>
  <div class="cards-block" :style="{ backgroundColor: props.bgColor, color: props.textColor }">
    <div class="container">
      <div v-if="props.title" class="section-header">
        <h2>{{ props.title }}</h2>
        <p v-if="props.subtitle">{{ props.subtitle }}</p>
      </div>
      <div class="cards-grid" :class="`cols-${props.columns}`">
        <div v-for="item in props.items" :key="item.title" class="card">
          <img :src="item.image" :alt="item.title" />
          <div class="card-content">
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps(['props', 'globalStyles'])
</script>

<style scoped>
.cards-block {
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

.cards-grid {
  display: grid;
  gap: 20px;
}

.cards-grid.cols-2 { grid-template-columns: repeat(2, 1fr); }
.cards-grid.cols-3 { grid-template-columns: repeat(3, 1fr); }
.cards-grid.cols-4 { grid-template-columns: repeat(4, 1fr); }

.card {
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0,0,0,0.08);
}

.card img {
  width: 100%;
  height: 140px;
  object-fit: cover;
}

.card-content {
  padding: 16px;
}

.card h3 {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 6px;
  color: #1f2937;
}

.card p {
  font-size: 13px;
  color: #666;
}
</style>
