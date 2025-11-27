<template>
  <div class="image-text-block" :style="{ backgroundColor: props.bgColor, color: props.textColor }">
    <div class="container" :class="{ reverse: props.imagePosition === 'right' }">
      <img :src="props.image" :alt="props.title" />
      <div class="content">
        <h2>{{ props.title }}</h2>
        <p>{{ props.text }}</p>
        <a 
          v-if="props.buttonText" 
          href="#" 
          class="btn"
          :style="{ backgroundColor: globalStyles.primaryColor }"
        >
          {{ props.buttonText }}
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps(['props', 'globalStyles'])
</script>

<style scoped>
.image-text-block {
  padding: 60px 24px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
}

.container.reverse {
  direction: rtl;
}

.container.reverse > * {
  direction: ltr;
}

img {
  width: 100%;
  border-radius: 12px;
  object-fit: cover;
  max-height: 300px;
}

.content h2 {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 12px;
}

.content p {
  font-size: 14px;
  margin-bottom: 20px;
  opacity: 0.8;
  line-height: 1.6;
}

.btn {
  display: inline-block;
  padding: 10px 24px;
  border-radius: 6px;
  font-weight: 600;
  text-decoration: none;
  color: white;
  font-size: 14px;
}
</style>
