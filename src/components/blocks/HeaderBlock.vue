<template>
  <div class="header-block" :style="{ backgroundColor: props.bgColor, color: props.textColor }">
    <div class="header-container">
      <div class="logo">{{ props.logo }}</div>
      <nav class="nav">
        <a v-for="item in props.navItems" :key="item" href="#">{{ item }}</a>
      </nav>
    </div>
  </div>
</template>

<script setup>
defineProps(['props', 'globalStyles'])
</script>

<style scoped>
.header-block {
  padding: 16px 24px;
}

.header-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 20px;
  font-weight: 700;
}

.nav {
  display: flex;
  gap: 24px;
}

.nav a {
  text-decoration: none;
  color: inherit;
  font-weight: 500;
  font-size: 14px;
}
</style>
