<template>
  <div class="footer-block" :style="{ backgroundColor: props.bgColor, color: props.textColor }">
    <div class="container">
      <div class="footer-content">
        <div class="logo">{{ props.logo }}</div>
        <div class="footer-links">
          <a v-for="link in props.links" :key="link.text" href="#">{{ link.text }}</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>{{ props.copyright }}</p>
        <div class="social-links">
          <a v-for="social in props.socials" :key="social.icon" href="#">{{ social.icon }}</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps(['props', 'globalStyles'])
</script>

<style scoped>
.footer-block {
  padding: 40px 24px 20px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(255,255,255,0.1);
  margin-bottom: 20px;
}

.logo {
  font-size: 20px;
  font-weight: 700;
}

.footer-links {
  display: flex;
  gap: 20px;
}

.footer-links a {
  text-decoration: none;
  color: inherit;
  font-size: 14px;
  opacity: 0.8;
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  opacity: 0.7;
}

.social-links {
  display: flex;
  gap: 12px;
}

.social-links a {
  text-decoration: none;
  color: inherit;
}
</style>
