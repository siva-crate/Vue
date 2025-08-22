<!-- <template>
    <h3>Mike is on</h3>
</template> -->

<!-- MC.vue -->
<script setup>
import { onMounted, onUnmounted, onActivated, onDeactivated } from 'vue'
import Modal from '@/components/Utils/modal.vue'

onMounted(() => console.log("Mike mounted"))
onUnmounted(() => console.log("Mike unmounted"))
onActivated(() => console.log("Mike activated"))
onDeactivated(() => console.log("Mike deactivated"))
</script>

<template>
  <h2>Mike is alive 🎤</h2>
  <!-- wrap in teleport and where it to put -->
  <teleport to="#dialog_here">
    <Modal />
  </teleport>
</template>
