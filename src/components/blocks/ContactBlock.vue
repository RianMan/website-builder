<template>
  <div class="contact-block" :style="{ backgroundColor: props.bgColor, color: props.textColor }">
    <div class="container">
      <div class="section-header">
        <h2>{{ props.title }}</h2>
        <p>{{ props.subtitle }}</p>
      </div>
      <div class="contact-wrapper">
        <div class="contact-info">
          <h3>联系方式</h3>
          <p>📧 {{ props.email }}</p>
          <p>📞 {{ props.phone }}</p>
          <p>📍 {{ props.address }}</p>
        </div>
        <div v-if="props.showForm" class="contact-form">
          <input type="text" placeholder="您的姓名" />
          <input type="email" placeholder="您的邮箱" />
          <textarea placeholder="留言内容"></textarea>
          <button :style="{ backgroundColor: globalStyles.primaryColor }">发送消息</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps(['props', 'globalStyles'])
</script>

<style scoped>
.contact-block {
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

.contact-wrapper {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
}

.contact-info h3 {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 16px;
}

.contact-info p {
  margin-bottom: 12px;
  font-size: 14px;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.contact-form input,
.contact-form textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
}

.contact-form textarea {
  min-height: 100px;
  resize: vertical;
}

.contact-form button {
  padding: 12px;
  border: none;
  border-radius: 6px;
  color: white;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
}
</style>
