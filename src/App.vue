<script setup>
import ComponentPanel from './components/editor/ComponentPanel.vue'
import Canvas from './components/editor/Canvas.vue'
import PropertyPanel from './components/editor/PropertyPanel.vue'
</script>

<template>
  <div class="app">
    <ComponentPanel />
    <Canvas />
    <PropertyPanel />
  </div>
</template>

<style scoped>
.app {
  display: flex;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
}
</style>
